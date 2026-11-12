// Which pupils have a parent who can sign in to the hub, and what the School still has to collect.
// Pure: takes the records, returns one row per pupil and a count per class. Used by the office and by class teachers.
//
// The hub signs parents in with Google, so a Gmail address is known to work. Any other address may or may not be a
// Google account, so it is flagged for the family to confirm rather than guessed at.

const active = (record) => (record.status ?? "active") === "active";
export const isGoogleAddress = (email) => /@(gmail|googlemail)\.com$/i.test(String(email || "").trim());

// Order = how urgent the follow-up is. `tone` matches the hub's badge tones.
export const SIGN_IN_STATUSES = {
  noGuardian: { label: "No parent or guardian on record", tone: "bad", todo: "Add a parent or guardian with a phone number and Google (Gmail) address." },
  noEmail: { label: "No email address", tone: "bad", todo: "Ask the family for a Google (Gmail) address." },
  confirmGoogle: { label: "Email may not be a Google account", tone: "warn", todo: "Ask the family whether this address is a Google account, or for a Gmail address." },
  noAccount: { label: "Ready for an account", tone: "info", todo: "The office can create the parent account." },
  accessOff: { label: "Account ready · access not switched on", tone: "info", todo: "Switch on hub access for this family when invitations go out." },
  ready: { label: "Parent can sign in", tone: "good", todo: "" },
};
const ORDER = Object.keys(SIGN_IN_STATUSES);

function statusFor(mine, guardiansById) {
  const people = mine.map((link) => ({ link, guardian: guardiansById.get(link.guardianId) })).filter((entry) => entry.guardian && active(entry.guardian))
    .sort((a, b) => Number(Boolean(b.link.contactFirst)) - Number(Boolean(a.link.contactFirst)));
  if (!people.length) return { status: "noGuardian", contact: null };
  const pick = (test) => people.find(test);
  const signedUp = pick((entry) => entry.guardian.uid && entry.link.hasPortalAccess);
  if (signedUp) return { status: "ready", contact: signedUp.guardian };
  const account = pick((entry) => entry.guardian.uid);
  if (account) return { status: "accessOff", contact: account.guardian };
  const google = pick((entry) => isGoogleAddress(entry.guardian.email));
  if (google) return { status: "noAccount", contact: google.guardian };
  const email = pick((entry) => entry.guardian.email);
  if (email) return { status: "confirmGoogle", contact: email.guardian };
  return { status: "noEmail", contact: people[0].guardian };
}

export function familyReadiness({ students = [], links = [], guardians = [], classes = [] }) {
  const guardiansById = new Map(guardians.map((guardian) => [guardian.id, guardian]));
  const linksByPupil = new Map();
  for (const link of links.filter(active)) linksByPupil.set(link.studentId, [...(linksByPupil.get(link.studentId) || []), link]);
  const classNames = new Map(classes.map((cls) => [cls.id, cls.name]));
  const rows = students.filter((student) => active(student) && student.currentClassId).map((student) => {
    const { status, contact } = statusFor(linksByPupil.get(student.id) || [], guardiansById);
    return { id: student.id, name: student.name, rollNumber: student.rollNumber || "", classId: student.currentClassId, className: classNames.get(student.currentClassId) || "",
      status, statusLabel: SIGN_IN_STATUSES[status].label, todo: SIGN_IN_STATUSES[status].todo, contactName: contact?.name || "", contactPhone: contact?.phone || "", contactEmail: contact?.email || "" };
  }).sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status) || a.className.localeCompare(b.className) || a.name.localeCompare(b.name));
  // Every class is listed, so a class with no pupils yet (a new intake that has not been entered) is visible too.
  const byClass = classes.filter(active).sort((a, b) => (a.standard ?? 0) - (b.standard ?? 0) || a.name.localeCompare(b.name)).map((cls) => {
    const mine = rows.filter((row) => row.classId === cls.id);
    return { classId: cls.id, name: cls.name, pupils: mine.length, toFollowUp: mine.filter((row) => ["noGuardian", "noEmail", "confirmGoogle"].includes(row.status)).length,
      counts: Object.fromEntries(ORDER.map((status) => [status, mine.filter((row) => row.status === status).length])) };
  });
  return { rows, byClass, toFollowUp: rows.filter((row) => ["noGuardian", "noEmail", "confirmGoogle"].includes(row.status)).length };
}
