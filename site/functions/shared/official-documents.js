export const DOCUMENT_TYPES = {
  letter: { label: "Official letter", description: "Parent correspondence, confirmations and approvals", code: "LTR" },
  letterhead: { label: "Letterhead", description: "Blank school stationery for printing", code: "LHD" },
  certificate: { label: "Certificate", description: "Awards, participation and appreciation", code: "CRT" },
  memo: { label: "Memo", description: "Internal updates, meetings and duty assignments", code: "MEM" },
  invitation: { label: "Invitation", description: "School events, guest invitations and parent meetings", code: "INV" },
};

export const DOCUMENT_ISSUERS = ["superAdmin", "schoolAdmin", "leadership"];
export const DOCUMENT_TEACHERS = ["teacher", "classTeacher", "specialistTeacher"];
const field = (id, label, max = 160, type = "text") => ({ id, label, max, type });
const pupil = field("pupil", "Pupil’s full name");
const standard = field("standard", "Standard / class");
const details = field("details", "Message", 3200, "textarea");
const programme = field("programme", "Event or programme");
const when = field("when", "Date and time");
const where = field("where", "Venue");
const rsvp = field("rsvp", "RSVP instructions", 300);
const template = (id, kind, name, title, fields, body, options = {}) =>
  ({ id, kind, name, title, fields, body, version: 1, ...options });

export const DOCUMENT_TEMPLATES = [
  template("parent-letter", "letter", "General letter to parents", "", [details], "{{details}}"),
  template("enrolment", "letter", "Confirmation of enrolment", "Confirmation of enrolment", [pupil, standard, field("year", "Academic year")],
    "We confirm that {{pupil}} is enrolled in {{standard}} at Sekolah Rendah Sathya Sai for the {{year}} academic year.", { officeOnly: true }),
  template("leave-approval", "letter", "Approval of leave", "Approval of leave", [pupil, field("period", "Approved dates"), field("returnDate", "Return date")],
    "The school has approved leave for {{pupil}} for {{period}}. Please ensure the pupil returns to school on {{returnDate}} and checks with the class teacher about any missed work.", { officeOnly: true }),
  template("fee-reminder", "letter", "Fee reminder", "School fee reminder", [pupil, field("amount", "Outstanding amount"), field("due", "Payment due date"), field("payment", "Payment instructions", 300)],
    "Our records show an outstanding school fee balance of {{amount}} for {{pupil}}. Please arrange payment by {{due}}.\n\n{{payment}}\n\nIf you have already made payment, please contact the school office so we can check our records.", { officeOnly: true }),
  template("standard-stationery", "letterhead", "Standard school letterhead", "Standard school letterhead", [], "", { officeOnly: true }),
  template("jubilee-stationery", "letterhead", "SRSS25 letterhead", "SRSS25 letterhead", [], "", { officeOnly: true, jubilee: true }),
  template("achievement", "certificate", "Achievement", "Certificate of Achievement", [field("achievement", "Achievement or award"), programme],
    "In recognition of {{achievement}} in {{programme}}."),
  template("participation", "certificate", "Participation", "Certificate of Participation", [programme],
    "For taking part in {{programme}}."),
  template("appreciation", "certificate", "Appreciation", "Certificate of Appreciation", [field("contribution", "Contribution", 240)],
    "With appreciation for {{contribution}}."),
  template("staff-notice", "memo", "Staff update", "", [details], "{{details}}"),
  template("staff-meeting", "memo", "Staff meeting", "Staff meeting", [when, where, field("agenda", "Agenda and preparation", 1600, "textarea")],
    "A staff meeting will be held on {{when}} at {{where}}.\n\n{{agenda}}"),
  template("duty-memo", "memo", "Duty assignment", "Duty assignment", [programme, when, where, field("duties", "Duties and reporting instructions", 1600, "textarea")],
    "Please report for {{programme}} on {{when}} at {{where}}.\n\n{{duties}}"),
  template("school-event", "invitation", "School event", "", [when, where, rsvp],
    "Sekolah Rendah Sathya Sai invites you to join us. We look forward to welcoming you."),
  template("guest-invitation", "invitation", "Guest of honour", "", [when, where, rsvp],
    "Sekolah Rendah Sathya Sai cordially invites you to join us as our guest of honour."),
  template("parent-meeting", "invitation", "Parent–teacher meeting", "Parent–teacher meeting", [when, where, rsvp],
    "We invite you to meet with your child’s teacher to discuss their progress and agree how we can support their learning."),
];

export function officialDocumentSignatories(profile) {
  const configuredName = profile.headmistress?.name;
  const principal = typeof configuredName === "string" ? configuredName.trim().slice(0, 120) : "";
  return [
    { id: "principal", name: principal || "Uma Devi Jenes Nayagam", title: "Principal" },
    { id: "board-chair", name: "Dr Maniam", title: "Chair of the Board of Governors" },
  ];
}

export function canUseDocumentTemplate(template, roles) {
  return roles.some((role) => DOCUMENT_ISSUERS.includes(role))
    || (template.id === "fee-reminder" && roles.includes("financeOfficer"))
    || (!template.officeOnly && roles.some((role) => DOCUMENT_TEACHERS.includes(role)));
}

export function canIssueDocument(template, roles) {
  return roles.some((role) => DOCUMENT_ISSUERS.includes(role))
    || (template.id === "fee-reminder" && roles.includes("financeOfficer"));
}

export function schoolDocumentDate(date = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kuala_Lumpur", dateStyle: "short" }).format(date);
}

export function mergeDocumentBody(template, values) {
  return template.body.replace(/\{\{(\w+)\}\}/g, (_, id) => values[id] || "");
}
