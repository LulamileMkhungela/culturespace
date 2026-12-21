import test from 'node:test';
import assert from 'node:assert/strict';
import { searchCultureSpace } from './site-search.js';

test('site search reaches culture guides, languages, video, journal and shop from one query', () => {
  const pantsula = searchCultureSpace('Pantsula');
  assert.ok(pantsula.groups.some(({ name, results }) => name === 'Discover' && results.some(({ title }) => /Pantsula/i.test(title))));
  assert.ok(pantsula.groups.some(({ name }) => name === 'Shop'));

  const signLanguage = searchCultureSpace('South African Sign Language');
  const languageReference = signLanguage.groups.find(({ name }) => name === 'Discover')?.results.find(({ title }) => /South African Sign Language/i.test(title));
  assert.ok(languageReference);
  assert.match(languageReference.type, /Discover list/);
  assert.match(languageReference.summary, /Learn currently offers five short, source-linked language starters/);

  const gushedVideo = searchCultureSpace('Gusheshe');
  assert.ok(gushedVideo.groups.some(({ name, results }) => name === 'Watch' && results.some(({ title }) => /Gusheshe/i.test(title))));

  const lesson = searchCultureSpace('Tsamaya hantle');
  assert.ok(lesson.groups.some(({ name, results }) => name === 'Learn' && results.some(({ title }) => /Sesotho/i.test(title))));

  const journal = searchCultureSpace('beadwork');
  assert.ok(journal.groups.some(({ name, results }) => name === 'Journal' && results.some(({ title }) => /Beadwork/i.test(title))));
});

test('site search reaches the expanded, source-linked activities and community examples', () => {
  const cases = [
    ['Diketo', /Games, play and physical skill/i, 'games-and-play'],
    ['Isicathamiya competition', /Music, song, dance and performance/i, 'performing-arts'],
    ['Amadiba ilima', /Foodways, farming and shared work/i, 'foodways'],
    ['Lake Fundudzi', /Ritual, ceremony and social practice/i, 'rituals-and-ceremony'],
    ['ǂKhomani landscape', /Knowledge of land, plants and seasons/i, 'land-and-knowledge'],
  ];

  for (const [query, titlePattern, id] of cases) {
    const result = searchCultureSpace(query);
    const discoverGroup = result.groups.find(({ name }) => name === 'Discover');
    const activity = discoverGroup?.results.find(({ title }) => titlePattern.test(title));
    assert.ok(activity, `search for ${query} returns its Discover activity`);
    assert.equal(activity.href, `/discover#activity-${id}`);
    assert.match(activity.type, /Heritage activity/);
  }

  const gamesVideo = searchCultureSpace('Preserving Indigenous Games');
  assert.ok(gamesVideo.groups.some(({ name, results }) => name === 'Watch' && results.some(({ title }) => /Western Cape Festival, 2025/i.test(title))));
  const isicathamiyaVideo = searchCultureSpace('Isicathamiya competition');
  assert.ok(isicathamiyaVideo.groups.some(({ name, results }) => name === 'Watch' && results.some(({ title }) => /Isicathamiya competition/i.test(title))));
});

test('site search reaches language-specific activities and Culture Space field notes', () => {
  const mantlwane = searchCultureSpace('Mantlwane');
  const learnActivity = mantlwane.groups.find(({ name }) => name === 'Learn')?.results.find(({ title }) => /Mantlwane/i.test(title));
  assert.ok(learnActivity);
  assert.match(learnActivity.type, /activity/i);
  assert.equal(learnActivity.href, '/learn');

  const jozi = searchCultureSpace('Main Street Sundays');
  const fieldNote = jozi.groups.find(({ name }) => name === 'Discover')?.results.find(({ type }) => /Culture Space field note/i.test(type));
  assert.ok(fieldNote);
  assert.equal(fieldNote.title, 'A car-free day for making, walking and performance');
  assert.equal(fieldNote.href, '/discover#culture-space-field-notes');
  assert.match(fieldNote.subtitle, /29 November 2026/);
  assert.match(fieldNote.subtitle, /past programme/i);
  assert.match(fieldNote.summary, /completed car-free day/i);
});

test('site search handles blank queries, unmatched terms, diacritics and result limits', () => {
  assert.equal(searchCultureSpace('   ').total, 0);
  assert.equal(searchCultureSpace('no-match-possible-987654').total, 0);
  assert.ok(searchCultureSpace('Kaapse Klopse').total > 0);
  const limited = searchCultureSpace('South African Sign Language', { perGroup: 2 });
  assert.ok(limited.groups.every(({ results }) => results.length <= 2));
});
