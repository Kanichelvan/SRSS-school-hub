import test from 'node:test'; import assert from 'node:assert/strict';
import { officialDocumentSignatories } from '../functions/shared/official-documents.js';
import { profilePatch } from '../src/hub/logic/schoolProfile.js';
test('profile patch trims, nulls blanks and normalises the parent phone', () => {
  assert.deepEqual(profilePatch({ officeHours: ' Mon–Fri 7.30 am–2.30 pm ', parentPhone: '012-600 1926', schoolCode: '', headmistress: { name: ' A ', title: ' Headmistress ' } }),
    { officeHours: 'Mon–Fri 7.30 am–2.30 pm', parentPhone: '+60126001926', schoolCode: null, headmistress: { name: 'A', title: 'Headmistress' } });
  assert.equal(profilePatch({ headmistress: { name: '', title: '' } }).headmistress, null);
  assert.throws(() => profilePatch({ parentPhone: '12345' }), /country code/);
});
test('a school profile saved before this phase produces an empty, valid patch', () => {
  assert.deepEqual(profilePatch({ name: 'Sekolah Rendah Sathya Sai' }), { officeHours: null, parentPhone: null, schoolCode: null, headmistress: null });
});
test('official documents offer the Principal and Board chair from the first use', () => {
  assert.deepEqual(officialDocumentSignatories({}), [
    { id: 'principal', name: 'Uma Devi Jenes Nayagam', title: 'Principal' },
    { id: 'board-chair', name: 'Dr Maniam', title: 'Chair of the Board of Governors' },
  ]);
  const profile = { headmistress: { name: ' Updated Principal ' }, signatories: [{ id: 'legacy', name: 'Other signer', active: true }] };
  assert.equal(officialDocumentSignatories(profile)[0].name, 'Updated Principal');
  assert.deepEqual(officialDocumentSignatories(profile).map(({ id }) => id), ['principal', 'board-chair']);
  assert.equal(Object.hasOwn(profilePatch(profile), 'signatories'), false);
});
