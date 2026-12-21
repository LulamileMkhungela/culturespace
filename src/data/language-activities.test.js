import test from 'node:test';
import assert from 'node:assert/strict';
import { LANGUAGE_LESSONS } from './language-lessons.js';
import {
  LANGUAGE_ACTIVITY_MODES,
  LANGUAGE_ACTIVITY_PATHWAYS,
  LANGUAGE_ACTIVITY_SCOPE_NOTE,
  LANGUAGE_ACTIVITY_SOURCES,
} from './language-activities.js';

test('each current language starter has play, make, share and perform activities', () => {
  assert.deepEqual(Object.keys(LANGUAGE_ACTIVITY_PATHWAYS).sort(), LANGUAGE_LESSONS.map(({ id }) => id).sort());
  const expectedModes = Object.keys(LANGUAGE_ACTIVITY_MODES).sort();
  for (const mode of Object.values(LANGUAGE_ACTIVITY_MODES)) {
    assert.ok(mode.image, `${mode.label} has an illustrative image`);
    assert.match(mode.imageAlt, /illustrative/i);
  }

  for (const lesson of LANGUAGE_LESSONS) {
    const pathway = LANGUAGE_ACTIVITY_PATHWAYS[lesson.id];
    assert.ok(pathway.contextNote, `${lesson.name} has language-specific context`);
    assert.equal(pathway.activities.length, expectedModes.length);
    assert.deepEqual(pathway.activities.map(({ mode }) => mode).sort(), expectedModes);
    assert.equal(new Set(pathway.activities.map(({ id }) => id)).size, pathway.activities.length);

    for (const activity of pathway.activities) {
      assert.ok(activity.title, `${lesson.name} ${activity.mode} has a title`);
      assert.ok(activity.cardPrompt, `${lesson.name} ${activity.mode} has a short card prompt`);
      assert.ok(activity.cardPrompt.length <= 90, `${lesson.name} ${activity.mode} stays scannable`);
      assert.ok(activity.description, `${lesson.name} ${activity.mode} has full instructions for progressive disclosure`);
      assert.ok(activity.sourceNote, `${lesson.name} ${activity.mode} explains its source context`);
      for (const source of activity.sources) {
        assert.ok(source.label);
        assert.match(source.href, /^https:\/\//);
      }
    }
  }
});

test('language activities do not confuse the Northern Sotho starter with one Sepedi classroom study', () => {
  const pathway = LANGUAGE_ACTIVITY_PATHWAYS['sesotho-sa-leboa'];
  assert.match(pathway.contextNote, /UNISA starter is labelled Northern Sotho/i);
  assert.match(pathway.contextNote, /speaker’s preferred language or variety name/i);
  const mantlwane = pathway.activities.find(({ id }) => id === 'mantlwane-story-world');
  assert.match(mantlwane.sourceNote, /Sepedi Foundation Phase/i);
  assert.match(mantlwane.sourceNote, /not a claim that every community plays Mantlwane the same way/i);
});

test('community and recording cautions are explicit and source links are valid', () => {
  assert.match(LANGUAGE_ACTIVITY_SCOPE_NOTE, /Ask before recording or sharing/i);
  assert.match(LANGUAGE_ACTIVITY_SCOPE_NOTE, /private or restricted knowledge/i);
  for (const source of Object.values(LANGUAGE_ACTIVITY_SOURCES)) {
    assert.ok(source.label);
    assert.match(source.href, /^https:\/\//);
  }
  assert.match(LANGUAGE_ACTIVITY_SOURCES.digiHeritageEthics.href, /data-governance-ethics/);
});
