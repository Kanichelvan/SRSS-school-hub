// Family sign-in follow-up: which pupils have a parent who can sign in, and what is still missing.
// The office sees every class; a class teacher sees their own class, to chase the families they know.
import { Link } from "react-router-dom";
import { where } from "firebase/firestore";
import { useAuth } from "../../auth/AuthProvider";
import { currentYearId, getMany, list, useLoad } from "../data";
import { SIGN_IN_STATUSES, familyReadiness } from "../logic/familyReadiness";
import { DataTable, EmptyState, ErrorNote, Loading, PageHeader, Section, StatCard, StatusBadge } from "../ui";

const FOLLOW_UP = ["noGuardian", "noEmail", "confirmGoogle"];
// The shared badge picks its colour from a status name; these are the names for each tone.
const BADGE = { bad: "missing", warn: "returned", info: "scheduled", good: "active" };

function Report({ data, kicker, title, intro, admin }) {
  const { rows, byClass, toFollowUp } = familyReadiness(data);
  const ready = rows.filter((row) => !FOLLOW_UP.includes(row.status)).length;
  const empty = byClass.filter((cls) => !cls.pupils);
  return <>
    <PageHeader kicker={kicker} title={title}>{intro}</PageHeader>
    <div className="hub-stats">
      <StatCard label="Pupils" value={rows.length} />
      <StatCard label="To follow up" value={toFollowUp} tone={toFollowUp ? "warn" : "good"} detail="A parent's Google address is missing or unconfirmed" />
      <StatCard label="Parent account ready" value={ready} tone="good" />
    </div>
    {empty.length > 0 && <p className="hub-hint" role="status">No pupils entered yet for {empty.map((cls) => cls.name).join(", ")}. {admin ? <>Add them in <Link to="/hub/admin/import?dataset=students">Import school records</Link>.</> : "The office adds new pupils."}</p>}
    {byClass.length > 1 && <Section title="By class"><div style={{ overflowX: "auto" }}><table className="hub-table"><thead><tr><th>Class</th><th>Pupils</th><th>To follow up</th><th>No parent on record</th><th>No email</th><th>Email to confirm</th><th>Account ready</th></tr></thead>
      <tbody>{byClass.map((cls) => <tr key={cls.classId}><td>{cls.name}</td><td>{cls.pupils}</td><td>{cls.toFollowUp}</td><td>{cls.counts.noGuardian}</td><td>{cls.counts.noEmail}</td><td>{cls.counts.confirmGoogle}</td><td>{cls.counts.noAccount + cls.counts.accessOff + cls.counts.ready}</td></tr>)}</tbody></table></div></Section>}
    <Section title="Pupils">
      {rows.length ? <DataTable rows={rows} pageSize={40} exportName="srss-family-sign-in-follow-up" searchKeys={["name", "contactName", "rollNumber"]} initialSort={{ key: "status", dir: 1 }}
        filters={[{ key: "status", label: "Status", options: Object.entries(SIGN_IN_STATUSES).map(([key, item]) => [key, item.label]) }, ...(byClass.length > 1 ? [{ key: "classId", label: "Class", options: byClass.map((cls) => [cls.classId, cls.name]) }] : [])]}
        columns={[
          { key: "name", label: "Pupil", render: (row) => <Link className="hub-cell-strong" to={`/hub/students/${row.id}`}>{row.name}</Link> },
          { key: "rollNumber", label: "Roll no." },
          { key: "className", label: "Class" },
          { key: "status", label: "Sign-in", sortValue: (row) => Object.keys(SIGN_IN_STATUSES).indexOf(row.status), csv: (row) => row.statusLabel, render: (row) => <StatusBadge status={BADGE[SIGN_IN_STATUSES[row.status].tone]} label={row.statusLabel} /> },
          { key: "todo", label: "What to do", sortable: false },
          { key: "contactName", label: "Parent to contact" },
          { key: "contactPhone", label: "Phone" },
          { key: "contactEmail", label: "Email on record" },
        ]} /> : <EmptyState title="No pupils to show yet">Pupils appear here once they are enrolled in a class.</EmptyState>}
    </Section>
  </>;
}

export function FamilySignIn() {
  const { data, error } = useLoad(async () => {
    const yearId = await currentYearId();
    const [students, links, guardians, classes] = await Promise.all([list("students", where("status", "==", "active")), list("studentGuardianLinks", where("status", "==", "active")), list("guardians"), list("classes", where("academicYearId", "==", yearId))]);
    return { students, links, guardians, classes };
  }, []);
  if (error) return <ErrorNote error={error} />;
  if (!data) return <Loading />;
  return <Report data={data} admin kicker="Assignments" title="Family sign-in follow-up"
    intro="Each pupil needs one parent or guardian with a Google (Gmail) address so the family can sign in. This list shows who is ready and who still needs to give the School their details. Parent invitations go out on 20 December." />;
}

export function TeacherFamilySignIn() {
  const auth = useAuth();
  const classIds = auth.scope?.homeroomClassIds || [];
  const { data, error } = useLoad(async () => {
    if (!classIds.length) return { students: [], links: [], guardians: [], classes: [] };
    const classes = await getMany("classes", classIds);
    const [students, links] = await Promise.all([
      Promise.all(classIds.map((id) => list("students", where("currentClassId", "==", id)))).then((sets) => sets.flat()),
      Promise.all(classIds.map((id) => list("studentGuardianLinks", where("classId", "==", id)))).then((sets) => sets.flat()),
    ]);
    const guardians = await getMany("guardians", [...new Set(links.filter((link) => (link.status ?? "active") === "active").map((link) => link.guardianId))]);
    return { students, links, guardians, classes };
  }, [classIds.join(",")]);
  if (error) return <ErrorNote error={error} />;
  if (!data) return <Loading />;
  if (!classIds.length) return <><PageHeader kicker="My class" title="Family details to complete" /><EmptyState title="You are not a class teacher this year">This list is for class teachers. The office keeps the whole-school list.</EmptyState></>;
  return <Report data={data} kicker="My class" title="Family details to complete"
    intro="Each pupil needs one parent or guardian with a Google (Gmail) address so the family can sign in. Please ask the families marked below, and pass what they give you to the school office. Parent invitations go out on 20 December." />;
}
