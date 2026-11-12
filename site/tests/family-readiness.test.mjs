import test from 'node:test'; import assert from 'node:assert/strict';
import { familyReadiness, isGoogleAddress } from '../src/hub/logic/familyReadiness.js';
import { hubRoutes } from '../src/hub/routes.js';

const classes = [{ id: 'c1', name: 'Standard 1 Prema', standard: 1 }, { id: 'c2', name: 'Standard 2 Sathya', standard: 2 }];
const pupil = (id, extra = {}) => ({ id, name: `Pupil ${id}`, status: 'active', currentClassId: 'c2', ...extra });
const link = (studentId, guardianId, extra = {}) => ({ studentId, guardianId, status: 'active', hasPortalAccess: false, ...extra });

test('only Gmail addresses are treated as known Google accounts', () => {
  for (const ok of ['a@gmail.com', ' A@GMAIL.COM ', 'a@googlemail.com']) assert.ok(isGoogleAddress(ok), ok);
  for (const no of ['a@yahoo.com', 'a@gmail.com.my', 'a@notgmail.com.au', '', null]) assert.ok(!isGoogleAddress(no), String(no));
});
test('each pupil gets the most advanced status any linked parent has, and the list starts with the most urgent', () => {
  const guardians = [{ id: 'g1', name: 'A', email: 'a@gmail.com', uid: 'u1' }, { id: 'g2', name: 'B', email: 'b@gmail.com' }, { id: 'g3', name: 'C', email: 'c@yahoo.com' }, { id: 'g4', name: 'D', email: '' }, { id: 'g5', name: 'E', email: 'e@gmail.com', uid: 'u5' }];
  const students = ['ready', 'off', 'noacc', 'confirm', 'noemail', 'none'].map((id) => pupil(id));
  const links = [link('ready', 'g5', { hasPortalAccess: true }), link('off', 'g1'), link('noacc', 'g4', { contactFirst: true }), link('noacc', 'g2'), link('confirm', 'g3'), link('noemail', 'g4')];
  const { rows, toFollowUp } = familyReadiness({ students, links, guardians, classes });
  assert.deepEqual(Object.fromEntries(rows.map((r) => [r.id, r.status])), { none: 'noGuardian', noemail: 'noEmail', confirm: 'confirmGoogle', noacc: 'noAccount', off: 'accessOff', ready: 'ready' });
  assert.deepEqual(rows.map((r) => r.id), ['none', 'noemail', 'confirm', 'noacc', 'off', 'ready']);
  assert.equal(toFollowUp, 3);
  assert.equal(rows.find((r) => r.id === 'noacc').contactName, 'B', 'the parent who has the Gmail address is the one to set up');
});
test('archived links, inactive guardians, leavers and unenrolled pupils do not count', () => {
  const guardians = [{ id: 'g1', name: 'A', email: 'a@gmail.com', status: 'archived' }, { id: 'g2', name: 'B', email: 'b@gmail.com' }];
  const students = [pupil('p1'), pupil('p2'), pupil('gone', { status: 'graduated' }), pupil('new', { currentClassId: null })];
  const { rows } = familyReadiness({ students, links: [link('p1', 'g1'), link('p2', 'g2', { status: 'archived' })], guardians, classes });
  assert.deepEqual(rows.map((r) => [r.id, r.status]), [['p1', 'noGuardian'], ['p2', 'noGuardian']]);
});
test('a class with no pupils entered yet is still listed', () => {
  const { byClass } = familyReadiness({ students: [pupil('p1')], links: [], guardians: [], classes });
  assert.deepEqual(byClass.map((c) => [c.name, c.pupils, c.toFollowUp]), [['Standard 1 Prema', 0, 0], ['Standard 2 Sathya', 1, 1]]);
});
test('the office and class teachers each have the follow-up list in their hub', () => {
  assert.ok(hubRoutes.some((r) => r.path === '/hub/admin/family-sign-in' && r.hub === 'admin' && r.screen === 'familySignIn'));
  assert.ok(hubRoutes.some((r) => r.path === '/hub/teacher/family-details' && r.hub === 'teacher' && r.screen === 'teacherFamilySignIn'));
});
