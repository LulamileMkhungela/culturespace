import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERITAGE_ACTIVITY_SCOPE_NOTE,
  SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS,
  SOUTH_AFRICAN_INDIGENOUS_GAMES,
} from './heritage-activities.js';

const requiredActivityAreas = [
  'oral-traditions',
  'performing-arts',
  'rituals-and-ceremony',
  'festivals-and-gatherings',
  'craftsmanship',
  'foodways',
  'land-and-knowledge',
  'games-and-play',
];

test('the selected heritage activity guide covers distinct, source-linked domains', () => {
  assert.equal(SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.length, 8);
  assert.deepEqual(
    SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.map(({ id }) => id).sort(),
    [...requiredActivityAreas].sort(),
  );
  assert.equal(new Set(SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.map(({ id }) => id)).size, 8);
  assert.match(HERITAGE_ACTIVITY_SCOPE_NOTE, /selected, source-linked starting point/i);
  assert.match(HERITAGE_ACTIVITY_SCOPE_NOTE, /not a complete record/i);
  assert.match(HERITAGE_ACTIVITY_SCOPE_NOTE, /community, place and context/i);

  for (const domain of SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS) {
    assert.ok(domain.title);
    assert.ok(domain.summary);
    assert.ok(domain.kicker);
    assert.ok(domain.icon);
    assert.ok((domain.sources?.length || 0) + (domain.examples?.length || 0) > 0);
    for (const source of [
      ...(domain.sources || []),
      ...(domain.examples || []).flatMap(({ sources = [] }) => sources),
    ]) {
      assert.ok(source.label);
      assert.match(source.href, /^https:\/\//);
    }
    for (const example of domain.examples || []) {
      assert.ok(example.title);
      assert.ok(example.context, `${domain.id} example names its community or place context`);
      assert.ok(example.description);
      assert.ok(example.sources?.length, `${domain.id} example has a direct source`);
    }
  }
});

test('the games list and event references remain bounded to their sources and dates', () => {
  assert.equal(SOUTH_AFRICAN_INDIGENOUS_GAMES.length, 9);
  assert.equal(new Set(SOUTH_AFRICAN_INDIGENOUS_GAMES.map(({ id }) => id)).size, 9);
  assert.ok(SOUTH_AFRICAN_INDIGENOUS_GAMES.some(({ name }) => name === 'Diketo'));
  assert.ok(SOUTH_AFRICAN_INDIGENOUS_GAMES.some(({ name }) => name === 'Morabaraba'));

  const games = SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.find(({ id }) => id === 'games-and-play');
  assert.match(games.summary, /2015 South African Government account/i);
  assert.match(games.summary, /not an inventory/i);

  const macufe = SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS
    .find(({ id }) => id === 'festivals-and-gatherings')
    .examples.find(({ title }) => title === 'MACUFE');
  assert.match(macufe.description, /19 June 2026/i);
  assert.match(macufe.description, /3–13 September/i);
  assert.match(macufe.description, /past programme details, not a current listing/i);
});

test('community examples do not present ceremony, sacred knowledge or traditional medicine as unrestricted content', () => {
  const ceremony = SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.find(({ id }) => id === 'rituals-and-ceremony');
  const lake = ceremony.examples.find(({ title }) => title === 'Lake Fundudzi');
  const land = SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.find(({ id }) => id === 'land-and-knowledge');
  const medicine = land.examples.find(({ title }) => title === 'Medicinal-plant stewardship');

  assert.match(ceremony.summary, /private or culturally restricted/i);
  assert.match(lake.description, /Respect local custodians and access protocols/i);
  assert.match(land.examples[0].description, /active reclamation of knowledge and practice today/i);
  assert.match(medicine.description, /not medical advice/i);
});
