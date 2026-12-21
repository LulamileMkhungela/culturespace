import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CULTURE_SPACE_FIELD_NOTE_CATEGORY,
  CULTURE_SPACE_FIELD_NOTES,
} from './culture-space-field-notes.js';

test('Culture Space field notes are a source-linked category with dated, place-specific programme records', () => {
  assert.equal(CULTURE_SPACE_FIELD_NOTE_CATEGORY.id, 'culture-space-field-notes');
  assert.equal(CULTURE_SPACE_FIELD_NOTE_CATEGORY.name, 'Culture Space field notes');
  assert.match(CULTURE_SPACE_FIELD_NOTE_CATEGORY.description, /not a live event calendar/i);
  assert.equal(new Set(CULTURE_SPACE_FIELD_NOTES.map(({ id }) => id)).size, CULTURE_SPACE_FIELD_NOTES.length);
  assert.ok(CULTURE_SPACE_FIELD_NOTES.length >= 5);

  for (const entry of CULTURE_SPACE_FIELD_NOTES) {
    assert.ok(entry.category);
    assert.ok(entry.title);
    assert.ok(entry.dateLabel);
    assert.ok(entry.location);
    assert.ok(entry.cardSummary);
    assert.ok(entry.cardSummary.length <= 85, `${entry.title} has a short front-of-card summary`);
    assert.ok(entry.summary, `${entry.title} keeps its fuller source-linked context`);
    assert.ok(entry.image);
    assert.match(entry.imageAlt, /illustrative/i);
    assert.ok(entry.icon);
    assert.ok(entry.sources?.length, `${entry.title} has a source`);
    for (const source of entry.sources) {
      assert.ok(source.label);
      assert.match(source.href, /^https:\/\//);
    }
  }
});

test('Johannesburg and heritage programme entries preserve their dates and non-exhaustive scope', () => {
  const walks = CULTURE_SPACE_FIELD_NOTES.find(({ id }) => id === 'jozimyjozi-walks-2025');
  const mainStreet = CULTURE_SPACE_FIELD_NOTES.find(({ id }) => id === 'main-street-sundays-2026');
  const games = CULTURE_SPACE_FIELD_NOTES.find(({ id }) => id === 'indigenous-games-heritage-2023');
  const seshego = CULTURE_SPACE_FIELD_NOTES.find(({ id }) => id === 'indigenous-games-festival-seshego-2016');
  const heritageDay = CULTURE_SPACE_FIELD_NOTES.find(({ id }) => id === 'heritage-day-living-heritage');

  assert.match(walks.dateLabel, /27–28 September 2025/);
  assert.match(walks.summary, /15 routes/);
  assert.match(walks.summary, /past-edition details, not current bookings/i);
  assert.match(mainStreet.dateLabel, /29 November 2026/);
  assert.match(mainStreet.summary, /completed edition/i);
  assert.match(games.dateLabel, /24–28 September 2023/);
  assert.match(games.summary, /programme-specific list, not a national inventory/i);
  assert.match(seshego.dateLabel, /24–28 September 2016/);
  assert.match(seshego.summary, /games, music, fashion, arts and crafts, food/i);
  assert.match(heritageDay.summary, /oral history, performance, ritual, popular memory, skills/i);
});
