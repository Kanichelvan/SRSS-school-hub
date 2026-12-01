import { isDeepStrictEqual } from "node:util";
import { getAuth } from "firebase-admin/auth";
import { FieldPath, FieldValue } from "firebase-admin/firestore";
import { HttpsError } from "firebase-functions/v2/https";
import {
  DOCUMENT_ISSUERS, DOCUMENT_TEMPLATES, DOCUMENT_TYPES, canIssueDocument, canUseDocumentTemplate,
  mergeDocumentBody, officialDocumentSignatories, schoolDocumentDate,
} from "./shared/official-documents.js";

const COLLECTION = "officialDocuments";
const PAGE_SIZE = 25;
const templates = new Map(DOCUMENT_TEMPLATES.map((template) => [template.id, template]));

function fail(code, message) {
  throw new HttpsError(code, message);
}

function clean(value, max, label, required = false, multiline = false) {
  if (value == null) value = "";
  if (typeof value !== "string" || value.length > max) {
    fail("invalid-argument", `${label} must be ${max} characters or fewer.`);
  }
  const result = multiline ? value.trim().replace(/\r\n?/g, "\n") : value.trim().replace(/\s+/g, " ");
  if (required && !result) fail("invalid-argument", `Enter ${label.toLowerCase()}.`);
  return result;
}

function documentId(value) {
  if (typeof value !== "string" || !/^[a-f0-9-]{36}$/.test(value)) fail("invalid-argument", "Invalid document ID.");
  return value;
}

function draftInput(template, input, complete = false) {
  const blank = template.kind === "letterhead";
  const date = blank ? "" : clean(input.date, 10, "Document date", complete);
  if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date)
    || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date)) {
    fail("invalid-argument", "Enter a valid document date.");
  }
  return {
    title: blank ? template.title : clean(input.title, template.kind === "certificate" ? 90 : 180, "Title", complete),
    date,
    recipient: blank ? "" : clean(input.recipient, 180, "Recipient", complete),
    address: template.kind === "letter" ? clean(input.address, 400, "Postal address", false, true) : "",
    from: template.kind === "memo" ? clean(input.from, 120, "Sender", complete) : "",
    note: blank ? "" : clean(input.note, template.kind === "certificate" ? 240 : 1400, "Additional message", false, true),
    signatoryId: blank ? "" : clean(input.signatoryId, 80, "Signatory"),
    values: Object.fromEntries(template.fields.map(({ id, label, max, type }) =>
      [id, clean(input.values?.[id], max, label, complete, type === "textarea")])),
  };
}

function schoolDetails(profile) {
  return {
    name: profile.name || "Sekolah Rendah Sathya Sai",
    code: profile.schoolCode || "WDA0001",
    motto: profile.motto || "Human Excellence · Kecemerlangan Insan",
    address: profile.address || "6, Jalan Puchong, 58200 Kuala Lumpur",
    phone: profile.phone || "+60 12-600 1926",
    email: profile.email || "saischoolpuchong@gmail.com",
  };
}

function view(snapshot) {
  const { updatedAt, ...data } = snapshot.data();
  return { ...data, id: snapshot.id, updatedAt: updatedAt.toDate().toISOString() };
}

function summary(snapshot) {
  const { id, kind, status, authorName, reference, draft, updatedAt } = view(snapshot);
  return { id, kind, status, authorName, reference, title: draft.title, recipient: draft.recipient, updatedAt };
}

function assertReadable(record, uid, roles) {
  if (!record || !templates.has(record.templateId) || !canUseDocumentTemplate(templates.get(record.templateId), roles)
    || (record.authorUid !== uid && !roles.some((role) => DOCUMENT_ISSUERS.includes(role)))) {
    fail("not-found", "This document could not be found.");
  }
}

export async function handleOfficialDocuments(db, request) {
  const uid = request.auth?.uid;
  const claims = request.auth?.token;
  if (!uid) fail("unauthenticated", "Sign in to use official documents.");
  const [account, actorSnapshot] = await Promise.all([
    getAuth().getUser(uid).catch((error) => {
      if (error.code === "auth/user-not-found") fail("permission-denied", "Your staff account is inactive.");
      throw error;
    }),
    db.collection("users").doc(uid).get(),
  ]);
  const actor = actorSnapshot.data();
  if (!actor || actor.status === "disabled" || account.disabled) fail("permission-denied", "Your staff account is inactive.");
  const currentClaims = account.customClaims;
  const roles = Array.isArray(currentClaims?.roles) ? [...currentClaims.roles] : [];
  if (currentClaims?.accessAdmin === true) roles.push("superAdmin");
  if (!DOCUMENT_TEMPLATES.some((template) => canUseDocumentTemplate(template, roles))) {
    fail("permission-denied", "Official documents are available to authorised staff.");
  }

  const input = request.data || {};
  const collection = db.collection(COLLECTION);
  const profileRef = db.doc("settings/school");
  const office = roles.some((role) => DOCUMENT_ISSUERS.includes(role));
  const available = DOCUMENT_TEMPLATES.filter((template) => canUseDocumentTemplate(template, roles));
  switch (input.action) {
    case "list": {
      let query = collection;
      if (!office) {
        query = query.where("authorUid", "==", uid);
        query = query.where("templateId", "in", available.map(({ id }) => id));
      }
      query = query.orderBy("updatedAt", "desc").orderBy(FieldPath.documentId(), "desc");
      if (input.after) {
        const cursor = await collection.doc(documentId(input.after)).get();
        assertReadable(cursor.data(), uid, roles);
        query = query.startAfter(cursor);
      }
      const [page, profile] = await Promise.all([query.limit(PAGE_SIZE + 1).get(), profileRef.get()]);
      const rows = page.docs.slice(0, PAGE_SIZE);
      return {
        documents: rows.map(summary),
        next: page.size > PAGE_SIZE ? rows.at(-1).id : null,
        signatories: officialDocumentSignatories(profile.data() || {}),
        school: schoolDetails(profile.data() || {}),
        date: schoolDocumentDate(),
      };
    }
    case "get": {
      const snapshot = await collection.doc(documentId(input.id)).get();
      assertReadable(snapshot.data(), uid, roles);
      return view(snapshot);
    }
    case "save":
    case "submit":
    case "issue":
    case "discard":
      break;
    default:
      fail("invalid-argument", "Choose a document action.");
  }

  const ref = collection.doc(documentId(input.id));
  const revision = input.revision;
  if (!Number.isSafeInteger(revision) || revision < 0) fail("invalid-argument", "Invalid document revision.");
  const actorName = actor.displayName || claims.name || actor.email || "Staff member";
  return db.runTransaction(async (transaction) => {
    const previous = (await transaction.get(ref)).data();
    if (previous) assertReadable(previous, uid, roles);
    const template = templates.get(previous?.templateId ?? input.templateId);
    if (!template || !canUseDocumentTemplate(template, roles)) fail("permission-denied", "You cannot use this template.");
    if (!previous && input.action !== "save") fail("not-found", "Save the draft first.");
    if (previous?.status === "issued" && input.action === "issue"
      && previous.issuedBy === uid && previous.revision === revision + 1) return { id: ref.id };
    if (previous?.status === "issued") fail("failed-precondition", "Issued documents cannot be changed.");
    const authorUid = previous?.authorUid || uid;
    const status = previous?.status || "draft";
    const canEdit = status === "draft" ? authorUid === uid : office;
    const draft = input.action === "save" && canEdit ? draftInput(template, input.draft || {}) : null;
    const savedView = { id: ref.id, templateId: template.id, kind: template.kind, status, draft, authorUid, revision: revision + 1 };
    if ((previous?.revision ?? 0) !== revision) {
      if (draft && previous?.revision === savedView.revision && previous.updatedBy === uid
        && isDeepStrictEqual(previous.draft, draft)) return savedView;
      fail("aborted", "This document changed. Reopen it and review the latest version.");
    }
    const now = FieldValue.serverTimestamp();
    const auditRef = db.collection("auditLogs").doc();
    const audit = (action, extra = {}) => transaction.create(auditRef, {
      type: `officialDocuments.${action}`, path: ref.path, actorUid: uid, at: now, ...extra,
    });

    if (input.action === "discard") {
      if (status !== "draft" || authorUid !== uid) fail("permission-denied", "Only your own unsubmitted drafts can be discarded.");
      transaction.delete(ref);
      audit("discard");
    } else if (input.action === "save") {
      if (!canEdit) fail("permission-denied", "This draft is with the school office.");
      transaction.set(ref, {
        templateId: template.id, kind: template.kind, status, draft,
        authorUid, authorName: previous?.authorName || actorName,
        revision: revision + 1, updatedAt: now, updatedBy: uid,
      }, { merge: true });
      audit("save");
      return savedView;
    } else if (input.action === "submit") {
      if (status !== "draft" || authorUid !== uid || canIssueDocument(template, roles)) {
        fail("permission-denied", "Only the author can submit a teacher draft for review.");
      }
      draftInput(template, previous.draft, true);
      transaction.update(ref, { status: "submitted", revision: revision + 1, updatedAt: now, updatedBy: uid });
      audit("submit");
    } else {
      if (!canIssueDocument(template, roles) || (status !== "submitted" && authorUid !== uid)) {
        fail("permission-denied", "The author must submit this document before the office can issue it.");
      }
      const date = schoolDocumentDate();
      const counterKey = `SRSS-${DOCUMENT_TYPES[template.kind].code}-${date.slice(0, 4)}`;
      const counterRef = db.collection("officialDocumentCounters").doc(counterKey);
      const [profileSnapshot, counter] = await Promise.all([transaction.get(profileRef), transaction.get(counterRef)]);
      const profile = profileSnapshot.data() || {};
      const draft = draftInput(template, previous.draft, true);
      const signatory = officialDocumentSignatories(profile).find(({ id }) => id === draft.signatoryId) || null;
      if (template.kind !== "letterhead" && !signatory) {
        fail("failed-precondition", "Choose the Principal or Dr Maniam before issuing.");
      }
      const next = (counter.data()?.lastNumber ?? 0) + 1;
      const reference = `${counterKey}-${String(next).padStart(4, "0")}`;
      transaction.set(counterRef, { lastNumber: next });
      transaction.update(ref, {
        status: "issued", reference, issuedBy: uid, issuedDate: date,
        revision: revision + 1, updatedAt: now, updatedBy: uid,
        output: {
          ...draft, kind: template.kind, body: mergeDocumentBody(template, draft.values),
          templateVersion: template.version, school: schoolDetails(profile), signatory,
          reference, jubilee: template.jubilee === true,
        },
      });
      audit("issue", { reference });
    }
    return { id: ref.id };
  });
}
