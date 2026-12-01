// Staff employment records: the private details kept for each staff member and governor, and what is still missing.
// Pure module (no React or Firebase), used by the Staff & teachers screen and the loading script.
//
// Where things live:
// - staff/{id}: the directory record every staff member can see (name, display name, position, phone, school email).
// - staff/{id}/private/employment: identity, pay, contract, qualifications and acknowledgements. Readable by the
//   school office, school leadership and the staff member themself only (firestore.rules, staff/{id}/private).

export const EMPLOYMENT_DOC = "employment";
export const CONTRACT_TYPES = [["permanent", "Permanent"], ["probation", "Probation"], ["contract", "Fixed-term contract"], ["bogTerm", "Board of Governors term"], ["volunteer", "Volunteer"]];
export const GENDERS_STAFF = [["female", "Female"], ["male", "Male"]];
export const MARITAL = [["single", "Single"], ["married", "Married"], ["separated", "Separated"], ["divorced", "Divorced"], ["widowed", "Widowed"]];

// Form fields for the private record. Keys are stored without the prefix; the form uses `hr_` so they never mix with
// the directory record's own fields.
export const EMPLOYMENT_FIELDS = [
  { key: "nric", label: "MyKad (NRIC) number", type: "text", maxLength: 14, placeholder: "12 digits, no dashes", help: "Private: seen only by the school office, school leadership and this staff member." },
  { key: "dateOfBirth", label: "Date of birth", type: "date" },
  { key: "gender", label: "Gender", type: "select", options: GENDERS_STAFF, placeholder: "Not recorded" },
  { key: "maritalStatus", label: "Marital status", type: "select", options: MARITAL, placeholder: "Not recorded" },
  { key: "personalEmail", label: "Personal email (account recovery)", type: "email", maxLength: 200 },
  { key: "address", label: "Home address", type: "textarea", maxLength: 300, wide: true },
  { key: "emergencyContact", label: "Emergency contact number", type: "tel", maxLength: 30 },
  { key: "dateOfEmployment", label: "Date of employment or appointment", type: "date" },
  { key: "contractType", label: "Contract", type: "select", options: CONTRACT_TYPES, placeholder: "Not recorded" },
  { key: "epfNo", label: "EPF number", type: "text", maxLength: 20 },
  { key: "basicSalary", label: "Basic salary (RM a month)", type: "text", maxLength: 12, placeholder: "1234.56" },
  { key: "annualLeaveDays", label: "Annual leave (days a year)", type: "number", min: 0, max: 60 },
  { key: "hospitalisationLeaveDays", label: "Hospitalisation leave (days a year)", type: "number", min: 0, max: 90 },
  { key: "qualifications", label: "Qualifications", type: "textarea", maxLength: 1000, wide: true },
  { key: "workExperience", label: "Work experience", type: "textarea", maxLength: 1000, wide: true },
  { key: "aupAcknowledgedOn", label: "Acceptable use policy acknowledged on", type: "date" },
  { key: "confidentialityAcknowledgedOn", label: "Confidentiality agreement acknowledged on", type: "date" },
  { key: "hrNotes", label: "Office notes", type: "textarea", maxLength: 500, wide: true },
];
export const EMPLOYMENT_KEYS = EMPLOYMENT_FIELDS.map((field) => field.key);

const blank = (value) => value === undefined || value === null || String(value).trim() === "";
export const isGovernor = (staff = {}, hr = {}) => hr.contractType === "bogTerm" || /board of governors/i.test(staff.position || "");
export const isTeacher = (staff = {}) => staff.staffType === "teaching" || /\bteacher\b/i.test(staff.position || "");

// A Malaysian MyKad number begins with the holder's date of birth (YYMMDD). Returns "YYYY-MM-DD" or null.
export function dateFromNric(nric, today = new Date()) {
  const digits = String(nric || "").replace(/\D/g, "");
  if (digits.length !== 12) return null;
  const [yy, mm, dd] = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 6)].map(Number);
  const century = 2000 + yy > today.getFullYear() ? 1900 : 2000;
  const date = new Date(Date.UTC(century + yy, mm - 1, dd));
  if (date.getUTCMonth() !== mm - 1 || date.getUTCDate() !== dd) return null;
  return date.toISOString().slice(0, 10);
}

// What still has to be collected. `urgent` items are needed for the record to be usable (pay, contact, identity,
// teaching); `later` items can follow. Each item is a short phrase for the office.
export function staffGaps(staff = {}, hr = {}, { hasAccount = false, assignmentCount = 0, today = new Date() } = {}) {
  const urgent = [], later = [];
  const governor = isGovernor(staff, hr);
  if (blank(staff.phone)) urgent.push("phone number");
  if (blank(hr.address)) urgent.push("home address");
  if (blank(hr.nric)) urgent.push("MyKad (NRIC) number");
  else if (!dateFromNric(hr.nric, today)) urgent.push("MyKad (NRIC) number looks wrong");
  if (blank(hr.dateOfEmployment)) urgent.push(governor ? "date of appointment" : "date of employment");
  if (blank(hr.dateOfBirth)) urgent.push("date of birth");
  else if (dateFromNric(hr.nric, today) && dateFromNric(hr.nric, today) !== hr.dateOfBirth) urgent.push(`date of birth differs from the MyKad number (${dateFromNric(hr.nric, today)})`);
  if (!governor) {
    if (blank(hr.qualifications)) urgent.push("qualifications");
    if (blank(hr.workExperience)) urgent.push("work experience");
    if (hr.contractType === "probation" && hr.dateOfEmployment) {
      const sixMonths = new Date(today); sixMonths.setMonth(sixMonths.getMonth() - 6);
      if (hr.dateOfEmployment < sixMonths.toISOString().slice(0, 10)) urgent.push(`still on probation since ${hr.dateOfEmployment}: confirm the contract`);
    }
    if (isTeacher(staff)) {
      if (!hasAccount) urgent.push("hub account (needed before classes and subjects can be assigned)");
      else if (!assignmentCount) urgent.push("classes and subjects for 2027");
    }
    if (blank(hr.emergencyContact)) later.push("emergency contact");
    if (blank(hr.epfNo)) later.push("EPF number");
    if (blank(hr.basicSalary)) later.push("basic salary");
    if (blank(hr.contractType)) later.push("contract type");
    if (blank(hr.annualLeaveDays) || blank(hr.hospitalisationLeaveDays)) later.push("leave entitlement");
  }
  if (blank(staff.workEmail)) later.push("school email address");
  if (blank(hr.aupAcknowledgedOn)) later.push("acceptable use policy acknowledgement");
  if (blank(hr.confidentialityAcknowledgedOn)) later.push("confidentiality acknowledgement");
  return { urgent, later, complete: !urgent.length && !later.length };
}

// Splits the record form's values into the directory record and the private employment record.
export function splitStaffValues(values) {
  const directory = {}, employment = {};
  for (const [key, value] of Object.entries(values)) {
    if (key.startsWith("hr_")) employment[key.slice(3)] = blank(value) ? null : (typeof value === "string" ? value.trim() : value);
    else directory[key] = value;
  }
  return { directory, employment };
}
export const toEmploymentDraft = (hr = {}) => Object.fromEntries(EMPLOYMENT_KEYS.map((key) => [`hr_${key}`, hr[key] ?? ""]));
