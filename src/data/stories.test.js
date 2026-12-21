import test from 'node:test';
import assert from 'node:assert/strict';
import { STORIES } from './stories.js';

test('every journal story has named source links and a distinct article route', () => {
  assert.ok(STORIES.length >= 5);
  assert.equal(new Set(STORIES.map(({ id }) => id)).size, STORIES.length);

  for (const story of STORIES) {
    assert.ok(story.title);
    assert.ok(story.excerpt);
    assert.ok(story.body?.length >= 3);
    assert.ok(story.sources?.length, `${story.id} should provide further reading`);
    assert.equal(new Set(story.sources.map(({ href }) => href)).size, story.sources.length);
    for (const source of story.sources) {
      assert.ok(source.label);
      assert.match(source.href, /^https:\/\//);
    }
  }
});

test('heritage stories avoid single-story cultural claims in their key topics', () => {
  const beadwork = STORIES.find(({ id }) => id === 'language-of-beads');
  const ndebele = STORIES.find(({ id }) => id === 'ndebele-geometry');
  const music = STORIES.find(({ id }) => id === 'sounds-of-the-soil');

  assert.match(beadwork.excerpt, /no universal colour code/i);
  assert.match(ndebele.excerpt, /not a stand-in/i);
  assert.match(music.excerpt, /not one national soundtrack/i);
});
