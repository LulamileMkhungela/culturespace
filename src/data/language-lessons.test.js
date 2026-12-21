import test from 'node:test';
import assert from 'node:assert/strict';
import { LANGUAGE_LESSONS } from './language-lessons.js';

test('starter lessons cover five distinct South African languages with scannable labels', () => {
  assert.deepEqual(LANGUAGE_LESSONS.map(({ id }) => id), [
    'isizulu',
    'isixhosa',
    'sesotho',
    'setswana',
    'sesotho-sa-leboa',
  ]);
  assert.equal(new Set(LANGUAGE_LESSONS.map(({ id }) => id)).size, LANGUAGE_LESSONS.length);
  assert.equal(new Set(LANGUAGE_LESSONS.map(({ shortLabel }) => shortLabel)).size, LANGUAGE_LESSONS.length);
  assert.ok(LANGUAGE_LESSONS.every(({ shortLabel }) => shortLabel.length === 2));
});

test('each lesson has a source-linked three-phrase path with source-checked conversation moments', () => {
  const expectedMoments = {
    isizulu: ['greeting', 'check-in', 'reply'],
    isixhosa: ['greeting', 'check-in', 'reply'],
    sesotho: ['greeting', 'check-in', 'farewell'],
    setswana: ['greeting', 'check-in', 'reply'],
    'sesotho-sa-leboa': ['greeting', 'check-in', 'reply'],
  };

  for (const lesson of LANGUAGE_LESSONS) {
    assert.equal(lesson.phrases.length, 3, `${lesson.name} should have three starter phrases`);
    assert.ok(lesson.phrases.every(({ text, meaning, moment }) => text && meaning && moment));
    assert.deepEqual(lesson.phrases.map(({ moment }) => moment), expectedMoments[lesson.id]);
    assert.match(lesson.sourceHref, /^https:\/\/www\.unisa\.ac\.za\//);
    assert.ok(lesson.note.length > 40);
  }
});
