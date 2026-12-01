import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EMPLOYMENT_FIELDS, dateFromNric, isGovernor, splitStaffValues, staffGaps, toEmploymentDraft } from '../src/hub/logic/staffRecords.js';
import { STAFF_FIELDS } from '../src/hub/logic/peopleFields.js';
const today = new Date('2026-12-01T00:00:00Z');
const full = { nric: '800102105678', dateOfBirth: '1980-01-02', address: '15 Jalan A', dateOfEmployment: '2022-01-03', qualifications: 'M.Ed', workExperience: '20 years', emergencyContact: '+60120000002', epfNo: '10000001', basicSalary: '1234.56', contractType: 'permanent', annualLeaveDays: 14, hospitalisationLeaveDays: 14, aupAcknowledgedOn: '2026-12-01', confidentialityAcknowledgedOn: '2026-12-01' };
const principal = { name: 'P', position: 'Principal', phone: '+60120000001', workEmail: 'srss.p@ssiomya.com' };

test('the MyKad number gives the date of birth, and impossible numbers are refused', () => {
  assert.equal(dateFromNric('800102105678', today), '1980-01-02');
  assert.equal(dateFromNric('010203105678', today), '2001-02-03');
  assert.equal(dateFromNric('030405105678', today), '2003-04-05');
  for (const bad of ['95031510567', '801302105678', '800231105678', '', 'NRIC_MISSING']) assert.equal(dateFromNric(bad, today), null, bad);
});
test('a complete record has nothing to chase', () => {
  assert.deepEqual(staffGaps(principal, full, { today }), { urgent: [], later: [], complete: true });
});
test('urgent gaps follow what the School asked to be completed first', () => {
  const teacher = { name: 'T', position: 'Teacher', staffType: 'teaching' };
  const gaps = staffGaps(teacher, { nric: '950315105678', dateOfBirth: '2024-03-15', contractType: 'probation', dateOfEmployment: '2023-06-01' }, { today });
  assert.deepEqual(gaps.urgent, ['phone number', 'home address', 'date of birth differs from the MyKad number (1995-03-15)', 'qualifications', 'work experience', 'still on probation since 2023-06-01: confirm the contract', 'hub account (needed before classes and subjects can be assigned)']);
  assert.ok(staffGaps(teacher, full, { today, hasAccount: true }).urgent.includes('classes and subjects for 2027'));
  assert.ok(!staffGaps(teacher, full, { today, hasAccount: true, assignmentCount: 2 }).urgent.some((item) => /classes/.test(item)));
});
test('governors are asked only for what applies to a governor', () => {
  const governor = { name: 'G', position: 'Board of Governors' };
  assert.ok(isGovernor(governor, {}) && isGovernor({}, { contractType: 'bogTerm' }));
  const gaps = staffGaps(governor, { address: 'x', dateOfBirth: '1975-05-05' }, { today });
  assert.deepEqual(gaps.urgent, ['phone number', 'MyKad (NRIC) number', 'date of appointment']);
  assert.ok(!gaps.later.some((item) => /EPF|salary|leave|emergency/.test(item)));
});
test('the form keeps private employment details apart from the directory record', () => {
  const { directory, employment } = splitStaffValues({ name: 'A', phone: '+60', hr_nric: ' 800102105678 ', hr_basicSalary: '', hr_annualLeaveDays: 0 });
  assert.deepEqual(directory, { name: 'A', phone: '+60' });
  assert.deepEqual(employment, { nric: '800102105678', basicSalary: null, annualLeaveDays: 0 });
  assert.equal(Object.keys(toEmploymentDraft({ nric: 'x' })).length, EMPLOYMENT_FIELDS.length);
  assert.ok(STAFF_FIELDS.some((field) => field.key === 'workEmail'));
});
test('only the office and leadership load or edit employment details on the staff screen', () => {
  const screen = readFileSync(new URL('../src/hub/screens/people.jsx', import.meta.url), 'utf8');
  assert.match(screen, /const seesEmployment = auth\.roles\.some\(\(role\) => \["schoolAdmin", "superAdmin", "leadership"\]\.includes\(role\)\);/);
  assert.match(screen, /fields=\{seesEmployment && canEdit \?/);
  const rules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
  assert.match(rules, /match \/private\/\{docId\} \{\s*allow read: if isAdmin\(\) \|\| isLeader\(\) \|\| \(signedIn\(\) && resource\.data\.get\('staffUid', ''\) == uid\(\)\);\s*allow create, update: if isAdmin\(\);/);
});
