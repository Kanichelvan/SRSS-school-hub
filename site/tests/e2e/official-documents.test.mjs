import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { after, before, test } from "node:test";
import { initializeApp as initAdmin, deleteApp as deleteAdmin } from "firebase-admin/app";
import { getAuth as adminAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { initializeApp, deleteApp } from "firebase/app";
import { connectAuthEmulator, getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { connectFirestoreEmulator, doc, getDoc, getFirestore as clientFirestore, setDoc, terminate } from "firebase/firestore";
import { connectFunctionsEmulator, getFunctions, httpsCallable } from "firebase/functions";
import { DOCUMENT_TEMPLATES } from "../../functions/shared/official-documents.js";

const projectId = process.env.GCLOUD_PROJECT || "demo-srss";
if (!projectId.startsWith("demo-") || !process.env.FIRESTORE_EMULATOR_HOST || !process.env.FIREBASE_AUTH_EMULATOR_HOST) {
  throw new Error("Official document tests require local demo emulators.");
}
const run = randomUUID();
const admin = initAdmin({ projectId }, "official-documents-e2e");
const db = getFirestore(admin);
const clients = [];
const accountIds = [];
const records = [];
const profile = db.doc("settings/school");
const signatory = { id: "principal", name: "Example Principal", title: "Principal" };
const boardChair = { id: "board-chair", name: "Dr Maniam", title: "Chair of the Board of Governors" };
const legacySigner = { id: run, name: "Other signer", title: "Senior Assistant", active: true };
const password = "document-test-only";
const endpoint = (address) => {
  const [host, port] = address.split(":");
  return [host, Number(port)];
};
let office, teacher, peer, parent, finance, previousProfile;

async function session(role, key = role) {
  const uid = `docs-${run}-${key}`;
  const email = `${uid}@docs.example.test`;
  await adminAuth(admin).createUser({ uid, email, password });
  accountIds.push(uid);
  await adminAuth(admin).setCustomUserClaims(uid, { roles: [role] });
  await db.doc(`users/${uid}`).set({ roles: [role], status: "active", displayName: key });
  const app = initializeApp({ apiKey: "demo-key", projectId }, uid);
  const auth = getAuth(app);
  connectAuthEmulator(auth, `http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}`, { disableWarnings: true });
  const clientDb = clientFirestore(app);
  connectFirestoreEmulator(clientDb, ...endpoint(process.env.FIRESTORE_EMULATOR_HOST));
  const functions = getFunctions(app, "asia-southeast1");
  connectFunctionsEmulator(functions, ...endpoint(process.env.QUEST_FUNCTIONS_EMULATOR_HOST || "127.0.0.1:5001"));
  const client = { app, db: clientDb, uid, call: (action, data = {}) => httpsCallable(functions, "officialDocuments")({ action, ...data }).then((result) => result.data) };
  clients.push(client);
  await signInWithEmailAndPassword(auth, email, password);
  return client;
}

function newId() {
  const id = randomUUID();
  records.push(id);
  return id;
}

before(async () => {
  previousProfile = (await profile.get()).data();
  await profile.set({ headmistress: { name: signatory.name }, signatories: [legacySigner] }, { merge: true });
  [office, teacher, peer, parent, finance] = await Promise.all([
    session("schoolAdmin"), session("classTeacher"), session("teacher", "peer"), session("parent"), session("financeOfficer"),
  ]);
});

after(async () => {
  await Promise.all(clients.map(async (client) => { await terminate(client.db); await deleteApp(client.app); }));
  await Promise.all(accountIds.map(async (uid) => { await adminAuth(admin).deleteUser(uid); await db.doc(`users/${uid}`).delete(); }));
  await Promise.all(records.map((id) => db.collection("officialDocuments").doc(id).delete()));
  if (previousProfile) await profile.set(previousProfile);
  else await profile.delete();
  await deleteAdmin(admin);
});

test("teacher drafts stay scoped and require review before a signed, immutable issue", async () => {
  const id = newId();
  const draft = {
    title: "Sample participation", recipient: "Sample Pupil", date: "2026-11-12",
    signatoryId: signatory.id, values: { programme: "Sample reading workshop" },
  };
  const create = { id, templateId: "participation", revision: 0, draft: {} };
  const saved = await teacher.call("save", create);
  assert.equal(saved.status, "draft");
  assert.equal((await teacher.call("save", create)).revision, 1);
  await assert.rejects(teacher.call("submit", { id, revision: 1 }), { code: "functions/invalid-argument" });
  await assert.rejects(office.call("issue", { id, revision: 1 }), { code: "functions/permission-denied" });
  await assert.rejects(peer.call("get", { id }), { code: "functions/not-found" });
  await assert.rejects(parent.call("list"), { code: "functions/permission-denied" });
  await assert.rejects(finance.call("get", { id }), { code: "functions/not-found" });
  await assert.rejects(getDoc(doc(office.db, "officialDocuments", id)), { code: "permission-denied" });
  await assert.rejects(setDoc(doc(office.db, "officialDocumentCounters", "fake"), { lastNumber: 0 }), { code: "permission-denied" });
  assert.equal((await teacher.call("list")).documents[0].id, id);

  await teacher.call("save", { id, revision: 1, draft });
  await assert.rejects(teacher.call("save", { id, revision: 1, draft: { title: "Out of date" } }), { code: "functions/aborted" });
  await teacher.call("submit", { id, revision: 2 });
  await assert.rejects(teacher.call("issue", { id, revision: 3 }), { code: "functions/permission-denied" });
  assert.equal((await office.call("list")).documents.find((record) => record.id === id)?.status, "submitted");

  assert.deepEqual((await office.call("list")).signatories, [signatory, boardChair]);
  await office.call("save", { id, revision: 3, draft: { ...draft, signatoryId: legacySigner.id } });
  await assert.rejects(office.call("issue", { id, revision: 4 }), { code: "functions/failed-precondition" });
  await office.call("save", { id, revision: 4, draft });
  await Promise.all([office.call("issue", { id, revision: 5 }), office.call("issue", { id, revision: 5 })]);
  const issued = await teacher.call("get", { id });
  assert.equal(issued.status, "issued");
  assert.match(issued.reference, /^SRSS-CRT-\d{4}-\d{4,}$/);
  assert.equal(issued.output.body, "For taking part in Sample reading workshop.");
  assert.equal(issued.output.signatory.name, signatory.name);
  await assert.rejects(office.call("save", { id, revision: 4, draft }), { code: "functions/failed-precondition" });
  await profile.update({ headmistress: { name: "A different Principal" } });
  assert.deepEqual((await office.call("get", { id })).output, issued.output);
  await profile.update({ headmistress: { name: signatory.name } });
});

test("staff can issue each category and finance can only issue fee reminders", async () => {
  const references = await Promise.all(DOCUMENT_TEMPLATES.map(async (template) => {
    const id = newId();
    const actor = template.id === "fee-reminder" ? finance : office;
    const draft = {
      title: template.title || template.name, recipient: "Sample recipient", from: "School office",
      date: "2026-11-12", signatoryId: boardChair.id,
      values: Object.fromEntries(template.fields.map(({ id }) => [id, `Sample ${id}`])),
    };
    const saved = await actor.call("save", { id, templateId: template.id, revision: 0, draft });
    await actor.call("issue", { id, revision: saved.revision });
    const record = await actor.call("get", { id });
    assert.equal(record.output.kind, template.kind);
    if (template.kind !== "letterhead") assert.deepEqual(record.output.signatory, boardChair);
    assert.equal(record.output.jubilee, template.id === "jubilee-stationery");
    assert.ok(!record.output.body.includes("{{"));
    return record.reference;
  }));
  assert.equal(new Set(references).size, DOCUMENT_TEMPLATES.length);
  await assert.rejects(finance.call("save", { id: newId(), templateId: "parent-letter", revision: 0 }), { code: "functions/permission-denied" });
  assert.ok((await finance.call("list")).documents.every(({ title }) => title === "School fee reminder"));
});
