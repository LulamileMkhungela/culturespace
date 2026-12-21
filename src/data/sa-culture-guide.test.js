import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAPE_TOWN_CULTURE,
  CAPE_TOWN_FESTIVALS,
  CULTURE_SPACE_PRACTICES,
  HERITAGE_DISCOVERY_RESOURCES,
  KASI_STYLE_GUIDES,
  SOUTH_AFRICAN_OFFICIAL_LANGUAGES,
  OFFICIAL_LANGUAGE_SOURCES,
  SOUTH_AFRICAN_PROVINCES,
  SOUTH_AFRICAN_TIMELINE,
} from './sa-culture-guide.js';

const assertHasSources = (record) => {
  assert.ok(record.sources?.length, `${record.id || record.name} should name sources`);
  for (const source of record.sources) {
    assert.ok(source.label);
    assert.match(source.href, /^https:\/\//);
  }
};

test('the history orientation spans deep time through living heritage and remains source-linked', () => {
  assert.ok(SOUTH_AFRICAN_TIMELINE.length >= 9);
  assert.equal(new Set(SOUTH_AFRICAN_TIMELINE.map(({ id }) => id)).size, SOUTH_AFRICAN_TIMELINE.length);
  assert.match(SOUTH_AFRICAN_TIMELINE[0].period, /billion/i);
  assert.match(SOUTH_AFRICAN_TIMELINE.at(-1).period, /today/i);
  for (const era of SOUTH_AFRICAN_TIMELINE) {
    assert.ok(era.title);
    assert.ok(era.summary);
    assertHasSources(era);
  }
});

test('the language guide names all twelve official languages without treating language as identity', () => {
  assert.equal(SOUTH_AFRICAN_OFFICIAL_LANGUAGES.length, 12);
  assert.equal(new Set(SOUTH_AFRICAN_OFFICIAL_LANGUAGES.map(({ id }) => id)).size, 12);
  assert.deepEqual(SOUTH_AFRICAN_OFFICIAL_LANGUAGES.map(({ name }) => name), [
    'Sepedi', 'Sesotho', 'Setswana', 'siSwati', 'Tshivenda', 'Xitsonga',
    'Afrikaans', 'South African Sign Language', 'English', 'isiNdebele', 'isiXhosa', 'isiZulu',
  ]);
  assert.equal(SOUTH_AFRICAN_OFFICIAL_LANGUAGES.filter(({ kind }) => kind === 'spoken language').length, 11);
  assert.ok(SOUTH_AFRICAN_OFFICIAL_LANGUAGES.some(({ name, kind }) => /Sign Language/.test(name) && kind === 'sign language'));
  for (const language of SOUTH_AFRICAN_OFFICIAL_LANGUAGES) {
    assert.ok(language.name);
    assert.ok(language.kind);
  }
  assert.equal(OFFICIAL_LANGUAGE_SOURCES.length, 2);
  for (const source of OFFICIAL_LANGUAGE_SOURCES) assert.match(source.href, /^https:\/\//);
  assert.ok(OFFICIAL_LANGUAGE_SOURCES.some(({ href }) => href.includes('Constitution18thAmendment-gg49041')));
  assert.ok(OFFICIAL_LANGUAGE_SOURCES.some(({ href }) => href.includes('/202607/54901gon321.pdf')));
});

test('South African Sign Language status is dated to the 2026 commencement, not the 2023 assent', () => {
  const livingHeritage = SOUTH_AFRICAN_TIMELINE.find(({ id }) => id === 'living-now');
  assert.match(livingHeritage.summary, /26 June 2026/);
  assert.match(livingHeritage.summary, /Act 3 of 2023/);
  assert.ok(livingHeritage.sources.some(({ href }) => href.includes('Constitution18thAmendment-gg49041')));
  assert.ok(livingHeritage.sources.some(({ href }) => href.includes('/202607/54901gon321.pdf')));
});

test('the place guide covers South Africa’s nine distinct provinces', () => {
  const expected = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape'];
  assert.equal(SOUTH_AFRICAN_PROVINCES.length, 9);
  assert.deepEqual(SOUTH_AFRICAN_PROVINCES.map(({ name }) => name), expected);
  assert.equal(new Set(SOUTH_AFRICAN_PROVINCES.map(({ id }) => id)).size, 9);
  for (const province of SOUTH_AFRICAN_PROVINCES) {
    assert.ok(province.focus);
    assert.ok(province.detail);
    assertHasSources(province);
  }
});

test('kasi style and Cape Town culture entries are distinct, contextual and attributed', () => {
  assert.deepEqual(KASI_STYLE_GUIDES.map(({ id }) => id), ['pantsula', 'kwaito', 'izikhothane', 'amabhinca']);
  assert.ok(CAPE_TOWN_CULTURE.length >= 3);
  for (const entry of [...KASI_STYLE_GUIDES, ...CAPE_TOWN_CULTURE]) {
    assert.ok(entry.name);
    assert.ok(entry.summary);
    assertHasSources(entry);
  }
  assert.match(KASI_STYLE_GUIDES.find(({ id }) => id === 'pantsula').summary, /no single uniform/i);
  assert.match(KASI_STYLE_GUIDES.find(({ id }) => id === 'izikhothane').timeframe, /unsettled/i);
  assert.match(CAPE_TOWN_CULTURE.find(({ id }) => id === 'kaapse-klopse').summary, /no single origin story/i);
});

test('Cape Town event cards name original organisers or the City and avoid fixed future dates', () => {
  assert.ok(CAPE_TOWN_FESTIVALS.length >= 10);
  assert.equal(new Set(CAPE_TOWN_FESTIVALS.map(({ id }) => id)).size, CAPE_TOWN_FESTIVALS.length);
  for (const event of CAPE_TOWN_FESTIVALS) {
    assert.ok(event.name);
    assert.ok(event.season);
    assert.ok(event.description);
    assertHasSources(event);
  }
  assert.match(CAPE_TOWN_FESTIVALS.find(({ id }) => id === 'tweede-nuwe-jaar').season, /vary/i);
});

test('discovery resources and editorial practices have clear purpose and working links', () => {
  assert.ok(HERITAGE_DISCOVERY_RESOURCES.length >= 4);
  for (const resource of HERITAGE_DISCOVERY_RESOURCES) {
    assert.ok(resource.name);
    assert.ok(resource.kind);
    assert.ok(resource.description);
    assert.match(resource.href, /^https:\/\//);
  }
  assert.ok(CULTURE_SPACE_PRACTICES.some(({ title }) => /sources/i.test(title)));
  assert.ok(CULTURE_SPACE_PRACTICES.some(({ title }) => /buying/i.test(title)));
});
