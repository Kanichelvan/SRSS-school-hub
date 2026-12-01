// Complete Staff & Teacher operational modules backed by Firestore:
// - Human Values Observations (humanValuesObservations — strictly non-numeric, PRD §26 / POR-001)
// - Parent–Teacher Meetings (appointments — teachers & parents)
// - Teaching & School Resources (documents — audience-scoped governed Drive links)
// - School Assets & Equipment Register (assets, assetAssignments, assetMaintenance)
// - Role-scoped Hub Search & Help
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { addDoc, collection, doc, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "../../lib/firebase-firestore";
import { useAuth } from "../../auth/AuthProvider";
import { ROLES, can, canOpen } from "../../auth/permissions";
import { announcementsFor, currentYearId, eventsFor, getMany, list, listIn, today, useLoad } from "../data";
import { HUMAN_VALUES } from "../logic/dashboard";
import { OFFICE_CONTACT } from "../logic/signIn";
import { RecordManager, saveErrorMessage } from "../manage";
import { hubRoutes } from "../routes";
import { DataTable, EmptyState, ErrorNote, Loading, PageHeader, Section, StatusBadge, formatDate } from "../ui";

const OBSERVATION_TYPES = [
  ["positive", "Positive moment"],
  ["growth", "Growth opportunity"],
  ["reflectionPrompt", "Reflection prompt"],
];
const OBSERVATION_TYPE_LABEL = Object.fromEntries(OBSERVATION_TYPES);
const MEETING_MODES = [
  ["inPerson", "In-person at school"],
  ["meet", "Google Meet"],
  ["phone", "Phone call"],
];
const MEETING_MODE_LABEL = Object.fromEntries(MEETING_MODES);
const ASSET_CATEGORIES = [
  ["ict", "ICT & Computers"],
  ["classroom", "Classroom furniture & tools"],
  ["av", "Audio-visual & Hall"],
  ["sports", "Sports & PE equipment"],
  ["library", "Library & Learning labs"],
  ["facilities", "Facilities & Maintenance"],
  ["office", "Office equipment"],
];
const ASSET_CONDITIONS = [
  ["good", "Good"],
  ["fair", "Fair"],
  ["needsRepair", "Needs repair"],
  ["retired", "Retired"],
];

const byName = (a, b) => String(a.name || "").localeCompare(String(b.name || ""));
const byStandard = (a, b) => (a.standard || 0) - (b.standard || 0) || byName(a, b);

// ---------- 1 · Teacher: Human Values Observations (humanValuesObservations) ----------
// Matches firestore.rules exactly (13 allowed keys; qualitative observations only, never numeric scores).
export function HumanValuesObservations() {
  const auth = useAuth();
  const classIds = auth.scope?.classIds || [];
  const params = new URLSearchParams(window.location.search);
  const startClass = params.get("class") || "";

  const [editing, setEditing] = useState(null); // null | "new" | row
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const { data, loading, error, reload } = useLoad(async () => {
    const [classes, students, observations, yearId] = await Promise.all([
      getMany("classes", classIds),
      listIn("students", "currentClassId", classIds),
      listIn("humanValuesObservations", "classId", classIds),
      currentYearId(),
    ]);
    return {
      classes: classes.sort(byStandard),
      students: students.filter((s) => s.status === "active").sort(byName),
      observations: observations.sort((a, b) => (b.updatedAt?.seconds || b.createdAt?.seconds || 0) - (a.updatedAt?.seconds || a.createdAt?.seconds || 0)),
      yearId,
    };
  }, [classIds.join("|")]);

  const openNew = () => {
    const defaultClass = (startClass && data?.classes.some((c) => c.id === startClass) ? startClass : data?.classes[0]?.id) || "";
    setDraft({
      classId: defaultClass,
      studentId: "",
      value: "truth",
      type: "positive",
      context: "",
      observation: "",
      familyVisible: true,
      status: "active",
    });
    setEditing("new");
    setSaveError(null);
  };

  const openEdit = (row) => {
    setDraft({
      classId: row.classId,
      studentId: row.studentId,
      value: row.value || "truth",
      type: row.type || "positive",
      context: row.context || "",
      observation: row.observation || "",
      familyVisible: Boolean(row.familyVisible),
      status: row.status || "active",
    });
    setEditing(row);
    setSaveError(null);
  };

  async function save(event) {
    event.preventDefault();
    if (!draft.classId || !draft.studentId || !draft.observation.trim()) {
      setSaveError("Choose the class and pupil, and enter a specific observation.");
      return;
    }
    setSaving(true);
    setSaveError(null);
    try {
      const cls = data.classes.find((c) => c.id === draft.classId);
      const academicYearId = (editing !== "new" && editing.academicYearId) || cls?.academicYearId || data.yearId || "";
      if (editing === "new") {
        await addDoc(collection(db, "humanValuesObservations"), {
          studentId: draft.studentId,
          classId: draft.classId,
          academicYearId,
          value: draft.value,
          observation: draft.observation.trim().slice(0, 2000),
          context: draft.context.trim().slice(0, 300),
          type: draft.type,
          familyVisible: Boolean(draft.familyVisible),
          status: "active",
          createdAt: serverTimestamp(),
          createdBy: auth.user.uid,
          updatedAt: serverTimestamp(),
          updatedBy: auth.user.uid,
        });
      } else {
        await updateDoc(doc(db, "humanValuesObservations", editing.id), {
          studentId: editing.studentId,
          classId: editing.classId,
          academicYearId,
          value: draft.value,
          observation: draft.observation.trim().slice(0, 2000),
          context: draft.context.trim().slice(0, 300),
          type: draft.type,
          familyVisible: Boolean(draft.familyVisible),
          status: draft.status || "active",
          updatedAt: serverTimestamp(),
          updatedBy: auth.user.uid,
        });
      }
      setEditing(null);
      setDraft(null);
      reload();
    } catch (err) {
      setSaveError(saveErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  const pupilName = (id) => data?.students.find((s) => s.id === id)?.name || "Pupil";
  const className = (id) => data?.classes.find((c) => c.id === id)?.name || id;
  const classPupils = (data?.students || []).filter((s) => !draft?.classId || s.currentClassId === draft.classId);

  return <>
    <PageHeader
      kicker="Teaching · Human Excellence"
      title="Human Values observations"
      actions={classIds.length > 0 && !editing && <button type="button" className="hub-button" onClick={openNew}>Record observation</button>}
    >
      Record specific, encouraging observations of Truth, Right Conduct, Peace, Love and Non-violence in daily school life — never numeric scores or labels. Family-visible notes appear in the pupil’s My SRSS Journey and Student 360 profile.
    </PageHeader>
    <ErrorNote error={error} />
    {loading ? <Loading /> : !data.classes.length ? (
      <EmptyState title="No classes assigned to you yet.">Once the school office assigns your classes for this year, you can record Human Values observations here.</EmptyState>
    ) : <>
      {editing && draft && (
        <Section title={editing === "new" ? "New Human Values observation" : `Edit observation · ${pupilName(editing.studentId)}`}>
          <form className="hub-form" onSubmit={save}>
            <div className="hub-form-grid">
              <div className="hub-field">
                <label htmlFor="hv-class">Class <span className="hub-required">*</span></label>
                <select id="hv-class" disabled={editing !== "new"} value={draft.classId} onChange={(e) => setDraft({ ...draft, classId: e.target.value, studentId: "" })} required>
                  <option value="">Choose class…</option>
                  {data.classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="hub-field">
                <label htmlFor="hv-student">Pupil <span className="hub-required">*</span></label>
                <select id="hv-student" disabled={editing !== "new"} value={draft.studentId} onChange={(e) => setDraft({ ...draft, studentId: e.target.value })} required>
                  <option value="">Choose pupil…</option>
                  {classPupils.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div className="hub-field">
                <label htmlFor="hv-value">Human Value <span className="hub-required">*</span></label>
                <select id="hv-value" value={draft.value} onChange={(e) => setDraft({ ...draft, value: e.target.value })} required>
                  {Object.entries(HUMAN_VALUES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div className="hub-field">
                <label htmlFor="hv-type">Observation kind <span className="hub-required">*</span></label>
                <select id="hv-type" value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })} required>
                  {OBSERVATION_TYPES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div className="hub-field hub-field-wide">
                <label htmlFor="hv-context">Where it happened (optional)</label>
                <input id="hv-context" type="text" maxLength={300} placeholder="e.g., Morning assembly, Group Science work, Recess, Sports practice" value={draft.context} onChange={(e) => setDraft({ ...draft, context: e.target.value })} />
              </div>
              <div className="hub-field hub-field-wide">
                <label htmlFor="hv-obs">Specific observation <span className="hub-required">*</span></label>
                <textarea id="hv-obs" rows={4} maxLength={2000} required placeholder="Describe what the pupil did, said or reflected on — concrete, warm and respectful." value={draft.observation} onChange={(e) => setDraft({ ...draft, observation: e.target.value })} />
              </div>
              <div className="hub-field hub-field-wide">
                <label className="hub-check">
                  <input type="checkbox" checked={draft.familyVisible} onChange={(e) => setDraft({ ...draft, familyVisible: e.target.checked })} />
                  Share with the pupil’s parents / guardians on their dashboard
                </label>
              </div>
              {editing !== "new" && (
                <div className="hub-field">
                  <label htmlFor="hv-status">Status</label>
                  <select id="hv-status" value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
                    <option value="active">Active</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              )}
            </div>
            {saveError && <p className="hub-error" role="alert">{saveError}</p>}
            <div className="hub-form-actions">
              <button type="submit" className="hub-button" disabled={saving}>{saving ? "Saving…" : "Save observation"}</button>
              <button type="button" className="hub-button hub-button-quiet" onClick={() => { setEditing(null); setDraft(null); }}>Cancel</button>
            </div>
          </form>
        </Section>
      )}
      <DataTable
        rows={data.observations}
        searchKeys={["observation", "context"]}
        initialFilters={startClass && data.classes.some((c) => c.id === startClass) ? { classId: startClass, status: "active" } : { status: "active" }}
        filters={[
          { key: "classId", label: "Class", options: data.classes.map((c) => [c.id, c.name]) },
          { key: "value", label: "Value", options: Object.entries(HUMAN_VALUES) },
          { key: "type", label: "Kind", options: OBSERVATION_TYPES },
          { key: "status", label: "Status", options: [["active", "Active"], ["archived", "Archived"]] },
        ]}
        columns={[
          { key: "createdAt", label: "Recorded", sortValue: (r) => r.createdAt?.seconds || 0, csv: (r) => formatDate(r.createdAt), render: (r) => formatDate(r.createdAt, { day: "numeric", month: "short", year: "numeric" }) },
          { key: "studentId", label: "Pupil", sortValue: (r) => pupilName(r.studentId), csv: (r) => pupilName(r.studentId), render: (r) => <><Link className="hub-cell-strong" to={`/hub/students/${r.studentId}`}>{pupilName(r.studentId)}</Link><br /><small>{className(r.classId)}</small></> },
          { key: "value", label: "Value", render: (r) => <StatusBadge status="info" label={HUMAN_VALUES[r.value] || r.value} /> },
          { key: "type", label: "Kind", render: (r) => OBSERVATION_TYPE_LABEL[r.type] || r.type },
          { key: "observation", label: "Observation", sortable: false, render: (r) => <span>{r.observation}{r.context ? <><br /><small>{r.context}</small></> : null}</span> },
          { key: "familyVisible", label: "Visibility", render: (r) => <StatusBadge status={r.familyVisible ? "family" : "internal"} /> },
          { key: "actions", label: "", sortable: false, render: (r) => <button type="button" className="hub-button hub-button-quiet hub-button-small" onClick={() => openEdit(r)}>Edit</button> },
        ]}
        exportName="human-values-observations"
        empty="No Human Values observations recorded yet."
      />
    </>}
  </>;
}

// ---------- 2 · Teacher: Parents & Meetings (appointments) ----------
export function TeacherMeetings() {
  const auth = useAuth();
  const classIds = auth.scope?.classIds || [];
  const homeroomIds = auth.scope?.homeroomClassIds || [];
  const [tab, setTab] = useState("meetings");
  const [form, setForm] = useState({ classId: "", studentId: "", guardianId: "", date: today(), time: "14:00", mode: "inPerson", locationOrLink: "", agenda: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  const { data, loading, error, reload } = useLoad(async () => {
    const [classes, students, appointments, links] = await Promise.all([
      getMany("classes", classIds),
      listIn("students", "currentClassId", classIds),
      list("appointments", where("participantUids", "array-contains", auth.user.uid)),
      homeroomIds.length ? listIn("studentGuardianLinks", "classId", homeroomIds) : [],
    ]);
    const activeLinks = links.filter((l) => (l.status ?? "active") === "active");
    const guardians = activeLinks.length ? await getMany("guardians", activeLinks.map((l) => l.guardianId)) : [];
    return {
      classes: classes.sort(byStandard),
      students: students.filter((s) => s.status === "active").sort(byName),
      appointments: appointments.sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))),
      links: activeLinks,
      guardians,
    };
  }, [auth.user.uid, classIds.join("|"), homeroomIds.join("|")]);

  const studentName = (id) => data?.students.find((s) => s.id === id)?.name || "Pupil";
  const guardiansForStudent = (studentId) =>
    (data?.links || [])
      .filter((l) => l.studentId === studentId)
      .map((l) => ({ link: l, guardian: data.guardians.find((g) => g.id === l.guardianId) }))
      .filter((x) => x.guardian);

  async function schedule(event) {
    event.preventDefault();
    if (!form.studentId || !form.date) {
      setErr("Choose a pupil and meeting date.");
      return;
    }
    setSaving(true);
    setErr(null);
    setMsg(null);
    try {
      const student = data.students.find((s) => s.id === form.studentId);
      const chosenGuardian = data.guardians.find((g) => g.id === form.guardianId) || null;
      const participantUids = [...new Set([auth.user.uid, chosenGuardian?.uid].filter(Boolean))];
      await addDoc(collection(db, "appointments"), {
        participantUids,
        studentId: form.studentId,
        classId: student?.currentClassId || form.classId || null,
        guardianId: chosenGuardian?.id || null,
        guardianName: chosenGuardian?.name || "Parent / Guardian",
        teacherUid: auth.user.uid,
        teacherName: auth.user.displayName || auth.user.email || "Teacher",
        date: form.date,
        time: form.time || "",
        mode: form.mode,
        locationOrLink: form.locationOrLink.trim().slice(0, 500),
        agenda: form.agenda.trim().slice(0, 1000),
        notes: "",
        status: "scheduled",
        createdBy: auth.user.uid,
        createdAt: serverTimestamp(),
        updatedBy: auth.user.uid,
        updatedAt: serverTimestamp(),
      });
      setForm({ classId: form.classId, studentId: "", guardianId: "", date: today(), time: "14:00", mode: "inPerson", locationOrLink: "", agenda: "" });
      setMsg("Meeting scheduled.");
      setTab("meetings");
      reload();
    } catch (e) {
      setErr(saveErrorMessage(e));
    } finally {
      setSaving(false);
    }
  }

  async function updateStatus(row, status) {
    try {
      await updateDoc(doc(db, "appointments", row.id), {
        status,
        updatedBy: auth.user.uid,
        updatedAt: serverTimestamp(),
      });
      reload();
    } catch (e) {
      setErr(saveErrorMessage(e));
    }
  }

  const classPupils = (data?.students || []).filter((s) => !form.classId || s.currentClassId === form.classId);

  return <>
    <PageHeader
      kicker="Teaching · Family partnership"
      title="Parents & meetings"
      actions={<div className="hub-tabs">
        <button type="button" className={tab === "meetings" ? "is-active" : ""} onClick={() => setTab("meetings")}>Meetings ({data?.appointments?.length || 0})</button>
        <button type="button" className={tab === "schedule" ? "is-active" : ""} onClick={() => setTab("schedule")}>Schedule meeting</button>
        {homeroomIds.length > 0 && <button type="button" className={tab === "contacts" ? "is-active" : ""} onClick={() => setTab("contacts")}>Class family contacts</button>}
      </div>}
    >
      Arrange parent–teacher check-ins, review family meeting requests and keep clear notes for your classes.
    </PageHeader>
    <ErrorNote error={error} />
    {msg && <p className="hub-note" role="status">{msg}</p>}
    {err && <p className="hub-error" role="alert">{err}</p>}
    {loading ? <Loading /> : tab === "schedule" ? (
      <Section title="Schedule a parent–teacher meeting">
        <form className="hub-form" onSubmit={schedule}>
          <div className="hub-form-grid">
            <div className="hub-field">
              <label htmlFor="mt-class">Class</label>
              <select id="mt-class" value={form.classId} onChange={(e) => setForm({ ...form, classId: e.target.value, studentId: "", guardianId: "" })}>
                <option value="">All my classes</option>
                {data.classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="hub-field">
              <label htmlFor="mt-student">Pupil <span className="hub-required">*</span></label>
              <select id="mt-student" required value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value, guardianId: "" })}>
                <option value="">Choose pupil…</option>
                {classPupils.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            {form.studentId && guardiansForStudent(form.studentId).length > 0 && (
              <div className="hub-field">
                <label htmlFor="mt-guardian">Parent / guardian</label>
                <select id="mt-guardian" value={form.guardianId} onChange={(e) => setForm({ ...form, guardianId: e.target.value })}>
                  <option value="">Choose parent / guardian…</option>
                  {guardiansForStudent(form.studentId).map(({ guardian, link }) => (
                    <option key={link.id} value={guardian.id}>{guardian.name}{guardian.uid ? " (Hub account linked)" : " (No hub account yet)"}</option>
                  ))}
                </select>
              </div>
            )}
            <div className="hub-field">
              <label htmlFor="mt-date">Date <span className="hub-required">*</span></label>
              <input id="mt-date" type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
            <div className="hub-field">
              <label htmlFor="mt-time">Time</label>
              <input id="mt-time" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
            </div>
            <div className="hub-field">
              <label htmlFor="mt-mode">Format</label>
              <select id="mt-mode" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
                {MEETING_MODES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div className="hub-field hub-field-wide">
              <label htmlFor="mt-loc">Room, phone number or Google Meet link</label>
              <input id="mt-loc" type="text" maxLength={500} placeholder="e.g., Library meeting corner or https://meet.google.com/…" value={form.locationOrLink} onChange={(e) => setForm({ ...form, locationOrLink: e.target.value })} />
            </div>
            <div className="hub-field hub-field-wide">
              <label htmlFor="mt-agenda">Agenda / discussion points</label>
              <textarea id="mt-agenda" rows={3} maxLength={1000} placeholder="Learning progress, reading habits, support steps…" value={form.agenda} onChange={(e) => setForm({ ...form, agenda: e.target.value })} />
            </div>
          </div>
          <div className="hub-form-actions">
            <button type="submit" className="hub-button" disabled={saving}>{saving ? "Saving…" : "Save meeting"}</button>
            <button type="button" className="hub-button hub-button-quiet" onClick={() => setTab("meetings")}>Cancel</button>
          </div>
        </form>
      </Section>
    ) : tab === "contacts" ? (
      <DataTable
        rows={data.students.filter((s) => homeroomIds.includes(s.currentClassId)).map((s) => ({ ...s, family: guardiansForStudent(s.id) }))}
        searchKeys={["name", "studentNumber"]}
        columns={[
          { key: "name", label: "Pupil", render: (r) => <Link className="hub-cell-strong" to={`/hub/students/${r.id}`}>{r.name}</Link> },
          { key: "family", label: "Parents & guardians", sortable: false, render: (r) => r.family.length ? r.family.map(({ guardian, link }) => (
            <div key={link.id} className="hub-contact">
              <strong>{guardian.name}</strong> ({link.relationship || "Guardian"})
              {guardian.phone && <> · <a href={`tel:${guardian.phone.replace(/\s/g, "")}`}>{guardian.phone}</a></>}
              {guardian.email && <> · <a href={`mailto:${guardian.email}`}>{guardian.email}</a></>}
            </div>
          )) : <span className="hub-cell-muted">None linked</span> },
          { key: "act", label: "", sortable: false, render: (r) => <button type="button" className="hub-button hub-button-quiet hub-button-small" onClick={() => { setForm({ ...form, classId: r.currentClassId, studentId: r.id, guardianId: r.family[0]?.guardian?.id || "" }); setTab("schedule"); }}>Schedule</button> },
        ]}
        exportName="class-family-contacts"
        empty="No pupils found in your homeroom classes."
      />
    ) : (
      <DataTable
        rows={data.appointments}
        searchKeys={["guardianName", "agenda", "locationOrLink"]}
        filters={[{ key: "status", label: "Status", options: [["requested", "Requested"], ["scheduled", "Scheduled"], ["completed", "Completed"], ["cancelled", "Cancelled"]] }]}
        columns={[
          { key: "date", label: "When", render: (r) => `${formatDate(r.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}${r.time ? ` · ${r.time}` : ""}` },
          { key: "studentId", label: "Pupil & Parent", render: (r) => <><Link className="hub-cell-strong" to={`/hub/students/${r.studentId}`}>{studentName(r.studentId)}</Link><br /><small>{r.guardianName || "Parent / Guardian"}</small></> },
          { key: "mode", label: "Format", render: (r) => <span>{MEETING_MODE_LABEL[r.mode] || r.mode}{r.locationOrLink ? <><br /><small>{/^https:\/\//.test(r.locationOrLink) ? <a href={r.locationOrLink} target="_blank" rel="noreferrer">Open meeting link</a> : r.locationOrLink}</small></> : null}</span> },
          { key: "agenda", label: "Agenda", sortable: false, render: (r) => r.agenda || "—" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          { key: "actions", label: "Actions", sortable: false, render: (r) => (
            <div className="hub-form-actions">
              {r.status === "requested" && <button type="button" className="hub-button hub-button-small" onClick={() => updateStatus(r, "scheduled")}>Confirm</button>}
              {["requested", "scheduled"].includes(r.status) && <button type="button" className="hub-button hub-button-quiet hub-button-small" onClick={() => updateStatus(r, "completed")}>Complete</button>}
              {["requested", "scheduled"].includes(r.status) && <button type="button" className="hub-button hub-button-quiet hub-button-small" onClick={() => updateStatus(r, "cancelled")}>Cancel</button>}
            </div>
          ) },
        ]}
        exportName="parent-teacher-meetings"
        empty="No meetings scheduled yet. Use Schedule meeting to arrange one with a parent."
      />
    )}
  </>;
}

// ---------- 2b · Parent: Meetings (appointments) ----------
export function ParentMeetings() {
  const auth = useAuth();
  const childIds = auth.scope?.childIds || [];
  const [form, setForm] = useState({ studentId: "", date: today(), time: "14:00", mode: "inPerson", agenda: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  const { data, loading, error, reload } = useLoad(async () => {
    const [children, appointments] = await Promise.all([
      getMany("students", childIds),
      list("appointments", where("participantUids", "array-contains", auth.user.uid)),
    ]);
    const classes = await getMany("classes", children.map((c) => c.currentClassId).filter(Boolean));
    return { children, classes, appointments: appointments.sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))) };
  }, [auth.user.uid, childIds.join("|")]);

  async function requestMeeting(event) {
    event.preventDefault();
    const child = data.children.find((c) => c.id === (form.studentId || data.children[0]?.id));
    if (!child) return;
    const cls = data.classes.find((c) => c.id === child.currentClassId);
    setSaving(true);
    setErr(null);
    setMsg(null);
    try {
      const participantUids = [...new Set([auth.user.uid, cls?.classTeacherUid].filter(Boolean))];
      await addDoc(collection(db, "appointments"), {
        participantUids,
        studentId: child.id,
        classId: child.currentClassId || null,
        guardianName: auth.user.displayName || auth.user.email || "Parent",
        teacherUid: cls?.classTeacherUid || null,
        teacherName: cls?.name ? `${cls.name} class teacher` : "Class teacher",
        date: form.date,
        time: form.time || "",
        mode: form.mode,
        locationOrLink: "",
        agenda: form.agenda.trim().slice(0, 1000),
        notes: "",
        status: "requested",
        createdBy: auth.user.uid,
        createdAt: serverTimestamp(),
        updatedBy: auth.user.uid,
        updatedAt: serverTimestamp(),
      });
      setForm({ studentId: child.id, date: today(), time: "14:00", mode: "inPerson", agenda: "" });
      setMsg("Your meeting request has been sent to the class teacher.");
      reload();
    } catch (e) {
      setErr(saveErrorMessage(e));
    } finally {
      setSaving(false);
    }
  }

  return <>
    <PageHeader kicker="My Family" title="Parent–teacher meetings">View scheduled meetings and request a check-in with your child’s class teacher.</PageHeader>
    <ErrorNote error={error} />
    {msg && <p className="hub-note" role="status">{msg}</p>}
    {err && <p className="hub-error" role="alert">{err}</p>}
    {loading ? <Loading /> : <>
      <Section title="Your meetings">
        {data.appointments.length ? (
          <ul className="hub-list">
            {data.appointments.map((m) => (
              <li key={m.id}>
                <strong>{formatDate(m.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}{m.time ? ` · ${m.time}` : ""} — {MEETING_MODE_LABEL[m.mode] || m.mode}</strong>
                <p>{m.agenda || "Parent–teacher check-in"}</p>
                <small><StatusBadge status={m.status} /> {m.locationOrLink && (/^https:\/\//.test(m.locationOrLink) ? <> · <a href={m.locationOrLink} target="_blank" rel="noreferrer">Join link</a></> : <> · {m.locationOrLink}</>)}</small>
              </li>
            ))}
          </ul>
        ) : <EmptyState title="No meetings scheduled yet." />}
      </Section>
      {data.children.length > 0 && (
        <Section title="Request a meeting">
          <form className="hub-form" onSubmit={requestMeeting}>
            <div className="hub-form-grid">
              <div className="hub-field">
                <label htmlFor="pm-child">Child</label>
                <select id="pm-child" value={form.studentId || data.children[0].id} onChange={(e) => setForm({ ...form, studentId: e.target.value })}>
                  {data.children.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="hub-field">
                <label htmlFor="pm-date">Preferred date</label>
                <input id="pm-date" type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>
              <div className="hub-field">
                <label htmlFor="pm-time">Preferred time</label>
                <input id="pm-time" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
              </div>
              <div className="hub-field">
                <label htmlFor="pm-mode">Format</label>
                <select id="pm-mode" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
                  {MEETING_MODES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div className="hub-field hub-field-wide">
                <label htmlFor="pm-agenda">What would you like to discuss?</label>
                <textarea id="pm-agenda" rows={3} maxLength={1000} required value={form.agenda} onChange={(e) => setForm({ ...form, agenda: e.target.value })} />
              </div>
            </div>
            <div className="hub-form-actions"><button type="submit" className="hub-button" disabled={saving}>{saving ? "Sending…" : "Request meeting"}</button></div>
          </form>
        </Section>
      )}
    </>}
  </>;
}

// ---------- 3 · Teacher: Resources & School Documents (documents) ----------
export function TeacherResources() {
  const auth = useAuth();
  const keys = auth.scope?.audienceKeys?.length ? auth.scope.audienceKeys : ["school", "role:staff", "role:teachers"];
  const { data, loading, error } = useLoad(async () => {
    const [pub, internal] = await Promise.all([
      list("documents", where("classification", "==", "public")).catch(() => []),
      list("documents", where("classification", "==", "internal"), where("audienceKeys", "array-contains-any", keys.slice(0, 30))).catch(() => []),
    ]);
    const seen = new Map();
    for (const item of [...internal, ...pub]) {
      if ((item.status ?? "active") !== "archived") seen.set(item.id, item);
    }
    return [...seen.values()].sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
  }, [keys.join("|")]);

  return <>
    <PageHeader
      kicker="Teaching · Resources"
      title="Teaching resources & school documents"
      actions={<><Link className="hub-button hub-button-quiet" to="/hub/teacher/teaching">Weekly lesson plans</Link><Link className="hub-button hub-button-quiet" to="/hub/forms">Activity forms</Link></>}
    >
      Governed school templates, teaching guides, SSEHV resources and shared Drive links published by the school office.
    </PageHeader>
    <ErrorNote error={error} />
    {loading ? <Loading /> : (
      <DataTable
        rows={data || []}
        searchKeys={["title", "description", "retention"]}
        filters={[{ key: "classification", label: "Visibility", options: [["internal", "Internal staff / teachers"], ["public", "Public school download"]] }]}
        columns={[
          { key: "title", label: "Document", render: (r) => <><span className="hub-cell-strong">{r.title}</span>{r.description ? <><br /><small>{r.description}</small></> : null}</> },
          { key: "classification", label: "Audience", render: (r) => <StatusBadge status={r.classification === "public" ? "published" : "internal"} label={r.classification === "public" ? "Public" : "Staff & Teachers"} /> },
          { key: "retention", label: "Notes", render: (r) => r.retention || "—" },
          { key: "url", label: "Open", sortable: false, render: (r) => <a className="hub-button hub-button-quiet hub-button-small" href={r.url} target="_blank" rel="noreferrer">Open Drive link</a> },
        ]}
        exportName="teaching-resources"
        empty="No documents have been published yet. The school office publishes governed links under Admin › Downloads."
      />
    )}
  </>;
}

// ---------- 4 · Admin / Staff: School Assets & Equipment Register ----------
export function AssetsManager() {
  const auth = useAuth();
  const [tab, setTab] = useState("inventory");
  const canEdit = auth.roles.some((r) => ["schoolAdmin", "technicalAdmin", "superAdmin"].includes(r));

  const headerTabs = () => (
    <div className="hub-tabs">
      <button type="button" className={tab === "inventory" ? "is-active" : ""} onClick={() => setTab("inventory")}>Inventory</button>
      <button type="button" className={tab === "assignments" ? "is-active" : ""} onClick={() => setTab("assignments")}>Assignments</button>
      <button type="button" className={tab === "maintenance" ? "is-active" : ""} onClick={() => setTab("maintenance")}>Maintenance log</button>
    </div>
  );

  if (tab === "assignments") {
    return (
      <RecordManager
        kicker="School operations · Assets"
        title="Asset assignments"
        noun="assignment"
        collection="assetAssignments"
        nameOf={(r) => r.assignee || r.assetTag || "Assignment"}
        canEdit={canEdit}
        headerActions={headerTabs}
        intro="Track which teacher, staff member or room currently holds school equipment."
        lookups={async () => {
          const [assets, staff] = await Promise.all([list("assets"), list("staff")]);
          return { assets: assets.sort(byName), staff: staff.filter((s) => (s.status ?? "active") === "active").sort(byName) };
        }}
        fields={[
          { key: "assetId", label: "Asset", type: "select", required: true, options: (l) => l.assets.map((a) => [a.id, `${a.tag ? `[${a.tag}] ` : ""}${a.name}`]) },
          { key: "assignee", label: "Assigned to (person or room)", type: "text", required: true, maxLength: 140 },
          { key: "staffUid", label: "Staff member (optional)", type: "select", options: (l) => l.staff.filter((s) => s.uid).map((s) => [s.uid, s.name]), placeholder: "Not tied to one account" },
          { key: "assignedOn", label: "Date issued", type: "date", required: true },
          { key: "returnBy", label: "Expected return (optional)", type: "date" },
          { key: "notes", label: "Notes", type: "textarea", maxLength: 1000, wide: true },
          { key: "status", label: "Status", type: "select", required: true, options: [["active", "Issued"], ["returned", "Returned"], ["archived", "Archived"]] },
        ]}
        defaults={() => ({ assignedOn: today(), status: "active" })}
        columns={(l) => [
          { key: "assetId", label: "Asset", render: (r) => l.assets.find((a) => a.id === r.assetId)?.name || r.assetId },
          { key: "assignee", label: "Assigned to" },
          { key: "assignedOn", label: "Issued", render: (r) => formatDate(r.assignedOn, { day: "numeric", month: "short", year: "numeric" }) },
          { key: "returnBy", label: "Return by", render: (r) => (r.returnBy ? formatDate(r.returnBy, { day: "numeric", month: "short", year: "numeric" }) : "Ongoing") },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        ]}
        statusOptions={[["active", "Issued"], ["returned", "Returned"], ["archived", "Archived"]]}
        searchKeys={["assignee", "notes"]}
        exportName="asset-assignments"
        createLabel="Assign asset"
      />
    );
  }

  if (tab === "maintenance") {
    return (
      <RecordManager
        kicker="School operations · Assets"
        title="Asset maintenance log"
        noun="maintenance record"
        collection="assetMaintenance"
        nameOf={(r) => r.summary || "Maintenance"}
        canEdit={canEdit}
        headerActions={headerTabs}
        intro="Log faults, routine servicing and repairs for school equipment and facilities."
        lookups={async () => ({ assets: (await list("assets")).sort(byName) })}
        fields={[
          { key: "assetId", label: "Asset", type: "select", required: true, options: (l) => l.assets.map((a) => [a.id, `${a.tag ? `[${a.tag}] ` : ""}${a.name}`]) },
          { key: "summary", label: "Issue or service needed", type: "text", required: true, maxLength: 160, wide: true },
          { key: "reportedOn", label: "Reported date", type: "date", required: true },
          { key: "status", label: "Status", type: "select", required: true, options: [["open", "Open"], ["inProgress", "In progress"], ["completed", "Resolved"], ["archived", "Archived"]] },
          { key: "vendorNote", label: "Vendor / technician note", type: "text", maxLength: 200, wide: true },
          { key: "notes", label: "Resolution details", type: "textarea", maxLength: 1500, wide: true },
        ]}
        defaults={() => ({ reportedOn: today(), status: "open" })}
        columns={(l) => [
          { key: "reportedOn", label: "Date", render: (r) => formatDate(r.reportedOn, { day: "numeric", month: "short", year: "numeric" }) },
          { key: "assetId", label: "Asset", render: (r) => l.assets.find((a) => a.id === r.assetId)?.name || r.assetId },
          { key: "summary", label: "Issue / Service" },
          { key: "vendorNote", label: "Vendor / Note", render: (r) => r.vendorNote || "—" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        ]}
        statusOptions={[["open", "Open"], ["inProgress", "In progress"], ["completed", "Resolved"], ["archived", "Archived"]]}
        searchKeys={["summary", "vendorNote", "notes"]}
        exportName="asset-maintenance"
        createLabel="Log maintenance"
      />
    );
  }

  return (
    <RecordManager
      kicker="School operations"
      title="School assets & equipment"
      noun="asset"
      collection="assets"
      canEdit={canEdit}
      headerActions={headerTabs}
      intro="Register computers, projectors, classroom equipment, sports gear and facilities assets. Changes are recorded in the school audit trail."
      fields={[
        { key: "tag", label: "Asset tag / code", type: "text", required: true, maxLength: 40, placeholder: "e.g., SRSS-ICT-014" },
        { key: "name", label: "Item name", type: "text", required: true, maxLength: 140 },
        { key: "category", label: "Category", type: "select", required: true, options: ASSET_CATEGORIES },
        { key: "location", label: "Location / room", type: "text", required: true, maxLength: 120, placeholder: "e.g., Computer Lab, Main Hall, Store" },
        { key: "condition", label: "Condition", type: "select", required: true, options: ASSET_CONDITIONS },
        { key: "serial", label: "Serial / model number", type: "text", maxLength: 80 },
        { key: "acquiredOn", label: "Acquired date", type: "date" },
        { key: "notes", label: "Notes", type: "textarea", maxLength: 1000, wide: true },
      ]}
      defaults={() => ({ category: "ict", condition: "good", status: "active" })}
      columns={() => [
        { key: "tag", label: "Tag" },
        { key: "name", label: "Item", render: (r) => <><span className="hub-cell-strong">{r.name}</span>{r.serial ? <><br /><small>{r.serial}</small></> : null}</> },
        { key: "category", label: "Category", render: (r) => ASSET_CATEGORIES.find(([k]) => k === r.category)?.[1] || r.category },
        { key: "location", label: "Location" },
        { key: "condition", label: "Condition", render: (r) => <StatusBadge status={r.condition === "good" ? "active" : r.condition === "needsRepair" ? "warn" : "neutral"} label={ASSET_CONDITIONS.find(([k]) => k === r.condition)?.[1] || r.condition} /> },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      filters={() => [
        { key: "category", label: "Category", options: ASSET_CATEGORIES },
        { key: "condition", label: "Condition", options: ASSET_CONDITIONS },
      ]}
      searchKeys={["tag", "name", "location", "serial", "notes"]}
      exportName="srss-assets"
      createLabel="Add asset"
    />
  );
}

// ---------- 5 · Shared: Role-scoped Hub Search ----------
export function HubSearch() {
  const auth = useAuth();
  const [queryText, setQueryText] = useState("");
  const keys = auth.scope?.audienceKeys || ["school"];
  const isStaff = auth.roles.some((r) => !["parent", "student"].includes(r));
  const wideStudents = can(auth.roles, "students", "V") === "all";
  const isOffice = auth.roles.some((r) => ["schoolAdmin", "superAdmin", "leadership"].includes(r));

  const { data, loading, error } = useLoad(async () => {
    const [students, staff, notices, docs, events, cases] = await Promise.all([
      wideStudents ? list("students", where("status", "==", "active")).catch(() => [])
        : auth.scope?.classIds?.length ? listIn("students", "currentClassId", auth.scope.classIds).catch(() => [])
        : auth.scope?.childIds?.length ? getMany("students", auth.scope.childIds).catch(() => []) : [],
      isStaff ? list("staff", where("status", "==", "active")).catch(() => []) : [],
      announcementsFor(keys, 25).catch(() => []),
      list("documents", where("classification", "==", "public")).catch(() => []),
      eventsFor(keys, today()).catch(() => []),
      isOffice ? list("formCases").catch(() => []) : list("formCases", where("submitterUid", "==", auth.user.uid)).catch(() => []),
    ]);
    return { students, staff, notices, docs, events, cases };
  }, [auth.user.uid, keys.join("|"), wideStudents, isStaff, isOffice]);

  const allowedRoutes = useMemo(
    () => hubRoutes.filter((r) => !r.hidden && !r.path.includes(":") && (r.hub === "shared" || auth.hubs.includes(r.hub)) && canOpen(auth.roles, r.module)),
    [auth.hubs, auth.roles],
  );

  const needle = queryText.trim().toLowerCase();
  const match = (...fields) => !needle || fields.some((f) => String(f || "").toLowerCase().includes(needle));

  const tools = allowedRoutes.filter((r) => match(r.label, r.group, r.path)).slice(0, 10);
  const students = (data?.students || []).filter((s) => match(s.name, s.preferredName, s.studentNumber)).slice(0, 10);
  const staff = (data?.staff || []).filter((s) => match(s.name, s.roleTitle, s.email)).slice(0, 10);
  const notices = (data?.notices || []).filter((n) => match(n.title, n.summary, n.body)).slice(0, 8);
  const docs = (data?.docs || []).filter((d) => match(d.title, d.description)).slice(0, 8);
  const events = (data?.events || []).filter((e) => match(e.title, e.location, e.description)).slice(0, 8);
  const cases = (data?.cases || []).filter((c) => match(c.reference, c.formTitle, c.submitterName, c.studentName, c.summary)).slice(0, 10);

  return <>
    <PageHeader kicker="My SRSS" title="Search the hub">Search pages, form cases &amp; references, pupils in your scope, staff, announcements, calendar events and documents.</PageHeader>
    <div className="hub-filterbar" role="search">
      <label className="hub-search">
        <span className="hub-visually-hidden">Search hub</span>
        <input type="search" autoFocus placeholder="Type a reference (SRSS-…), name, tool, event, notice or document…" value={queryText} onChange={(e) => setQueryText(e.target.value)} />
      </label>
    </div>
    <ErrorNote error={error} />
    {loading ? <Loading /> : (
      <div className="hub-grid-2">
        <Section title={`Hub pages & tools (${tools.length})`}>
          {tools.length ? <ul className="hub-list hub-list-compact">{tools.map((r) => <li key={r.path}><Link to={r.path}><strong>{r.label}</strong></Link><small>{r.group || r.hub}</small></li>)}</ul> : <EmptyState title="No matching pages." />}
        </Section>
        {cases.length > 0 && (
          <Section title={`Forms & cases (${cases.length})`}>
            <ul className="hub-list hub-list-compact">{cases.map((c) => <li key={c.id}><Link to={isOffice ? `/hub/admin/forms/case/${c.id}` : `/hub/requests/${c.id}`}><strong>{c.reference} · {c.formTitle}</strong></Link><small>{[c.submitterName, c.studentName, c.status].filter(Boolean).join(" · ")}</small></li>)}</ul>
          </Section>
        )}
        {students.length > 0 && (
          <Section title={`Pupils (${students.length})`}>
            <ul className="hub-list hub-list-compact">{students.map((s) => <li key={s.id}><Link to={`/hub/students/${s.id}`}><strong>{s.name}</strong></Link><small>{s.studentNumber || s.currentStandard || "Pupil"}</small></li>)}</ul>
          </Section>
        )}
        {isStaff && (
          <Section title={`Staff (${staff.length})`}>
            {staff.length ? <ul className="hub-list hub-list-compact">{staff.map((s) => <li key={s.id}><strong>{s.name}</strong><small>{s.roleTitle || s.staffType || "Staff"}</small></li>)}</ul> : <EmptyState title="No matching staff." />}
          </Section>
        )}
        <Section title={`Announcements (${notices.length})`}>
          {notices.length ? <ul className="hub-list hub-list-compact">{notices.map((n) => <li key={n.id}><Link to={`/hub/announcements/${n.id}`}><strong>{n.title}</strong></Link><small>{formatDate(n.publishedAt)}</small></li>)}</ul> : <EmptyState title="No matching announcements." />}
        </Section>
        {events.length > 0 && (
          <Section title={`Upcoming events (${events.length})`}>
            <ul className="hub-list hub-list-compact">{events.map((e) => <li key={e.id}><Link to="/hub/calendar"><strong>{e.title}</strong></Link><small>{formatDate(e.date)}{e.location ? ` · ${e.location}` : ""}</small></li>)}</ul>
          </Section>
        )}
        {docs.length > 0 && (
          <Section title={`Documents (${docs.length})`}>
            <ul className="hub-list hub-list-compact">{docs.map((d) => <li key={d.id}><a href={d.url} target="_blank" rel="noreferrer"><strong>{d.title}</strong></a><small>{d.description || "School document"}</small></li>)}</ul>
          </Section>
        )}
      </div>
    )}
  </>;
}

// ---------- 6 · Shared: Help & Support ----------
export function HubHelp() {
  const auth = useAuth();
  const isStaff = auth.roles.some((r) => !["parent", "student"].includes(r));
  return <>
    <PageHeader kicker="My SRSS" title="Help & hub guide">Quick answers for signing in, daily school workflows and who to contact for support.</PageHeader>
    <div className="hub-grid-2">
      <Section title="Your current access">
        <dl className="hub-facts">
          <div><dt>Signed in as</dt><dd>{auth.user.displayName || auth.user.email}</dd></div>
          <div><dt>Active roles</dt><dd>{auth.roles.map((r) => ROLES[r]?.label || r).join(", ")}</dd></div>
          <div><dt>Welcome guide</dt><dd><Link to="/hub/welcome">Open your role Welcome Pack</Link></dd></div>
        </dl>
      </Section>
      <Section title="School office & governance contacts">
        <dl className="hub-facts">
          <div><dt>School office</dt><dd><a href={OFFICE_CONTACT.phoneHref}>{OFFICE_CONTACT.phone}</a> · <a href={`mailto:${OFFICE_CONTACT.email}`}>{OFFICE_CONTACT.email}</a></dd></div>
          <div><dt>Child Safeguarding</dt><dd><a href="/legal/child-safeguarding#s-4">Designated Safeguarding Lead &amp; reporting routes</a></dd></div>
          <div><dt>Data Protection</dt><dd><a href="/legal/privacy">Privacy Policy &amp; Data Protection Officer</a></dd></div>
        </dl>
      </Section>
    </div>
    {isStaff && (
      <Section title="Common staff & teacher tasks">
        <ul className="hub-list hub-list-compact">
          <li><Link to="/hub/teacher/attendance"><strong>Take daily attendance</strong></Link><small>Defaults to Present; record absences/lates and submit once complete</small></li>
          <li><Link to="/hub/teacher/values"><strong>Record Human Values observations</strong></Link><small>Qualitative Truth, Right Conduct, Peace, Love &amp; Non-violence notes</small></li>
          <li><Link to="/hub/teacher/portfolios"><strong>Add portfolio entries</strong></Link><small>Share pupil growth with families or nominate for showcase moderation</small></li>
          <li><Link to="/hub/admin/forms"><strong>Handle Forms &amp; Response Centre cases</strong></Link><small>Review enquiries, uniform orders, leave requests and parent submissions</small></li>
          <li><Link to="/hub/admin/operations"><strong>School setup &amp; upkeep</strong></Link><small>Annual setup wizard, record import and maintenance checklists</small></li>
        </ul>
      </Section>
    )}
  </>;
}
