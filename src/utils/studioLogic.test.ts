import test from 'node:test';
import assert from 'node:assert/strict';
import { STUDIO_PROJECTS } from '../data/studioData';
import {
  filterProjectsByDiscipline,
  resolveNavigationPanel,
  validateInquiryDraft,
} from './studioLogic';

test('filterProjectsByDiscipline returns all projects for All', () => {
  const result = filterProjectsByDiscipline(STUDIO_PROJECTS, 'All');
  assert.equal(result.length, STUDIO_PROJECTS.length);
});

test('filterProjectsByDiscipline narrows results to requested discipline', () => {
  const motion = filterProjectsByDiscipline(STUDIO_PROJECTS, 'Motion');
  assert.equal(motion.length, 2);
  assert.ok(motion.every((p) => p.discipline === 'Motion'));

  const digital = filterProjectsByDiscipline(STUDIO_PROJECTS, 'Digital');
  assert.equal(digital.length, 1);
  assert.equal(digital[0].id, 'monolith-press');
});

test('resolveNavigationPanel maps nav items to overlay panels or closes on home', () => {
  assert.equal(resolveNavigationPanel('home'), null);
  assert.equal(resolveNavigationPanel('projects'), 'projects');
  assert.equal(resolveNavigationPanel('studio'), 'studio');
  assert.equal(resolveNavigationPanel('contact'), 'contact');
});

test('validateInquiryDraft rejects empty or malformed fields', () => {
  const result = validateInquiryDraft({
    name: 'A',
    email: 'invalid-email',
    scope: '',
    message: 'Short',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.scope);
  assert.ok(result.errors.message);
});

test('validateInquiryDraft accepts complete, valid inquiry payload', () => {
  const result = validateInquiryDraft({
    name: 'Elena Vance',
    email: 'elena@kestrel.audio',
    scope: 'Brand Identity',
    message: 'We are launching a new acoustic product line in Q3 and need brand direction.',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});
