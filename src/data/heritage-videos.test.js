import test from 'node:test';
import assert from 'node:assert/strict';
import { HERITAGE_VIDEO_RESOURCES, HERITAGE_VIDEOS } from './heritage-videos.js';

test('heritage video picks have distinct sources and clear third-party credits', () => {
  assert.ok(HERITAGE_VIDEOS.length >= 9);
  assert.equal(new Set(HERITAGE_VIDEOS.map(({ id }) => id)).size, HERITAGE_VIDEOS.length);
  const youtubeIds = HERITAGE_VIDEOS.filter(({ youtubeId }) => youtubeId).map(({ youtubeId }) => youtubeId);
  assert.equal(new Set(youtubeIds).size, youtubeIds.length);

  for (const video of HERITAGE_VIDEOS) {
    assert.ok(video.title);
    assert.ok(video.maker);
    assert.ok(video.category);
    assert.ok(video.duration);
    assert.ok(video.description);
    assert.match(video.watchUrl, /^https:\/\//);
    if (video.youtubeId) {
      assert.match(video.watchUrl, new RegExp(`^https://www\\.youtube\\.com/watch\\?v=${video.youtubeId}$`));
    }
    if (video.contextHref) {
      assert.match(video.contextHref, /^https:\/\//);
      assert.ok(video.contextLabel);
    }
  }
});

test('the BMW Gusheshe, spinning, BMX and Cape Town coverage is easy to find', () => {
  const gusheshe = HERITAGE_VIDEOS.find(({ id }) => id === 'red-bull-shayimoto-2020');
  const bmx = HERITAGE_VIDEOS.filter(({ category }) => category.includes('BMX'));
  const capeTownSpin = HERITAGE_VIDEOS.find(({ id }) => id === 'cape-town-shayi-moto-2024');
  assert.ok(gusheshe);
  assert.match(gusheshe.title, /BMW 325i.*Gusheshe/i);
  assert.equal(gusheshe.maker, 'Red Bull Motorsports');
  assert.match(gusheshe.watchUrl, /rdrkb7wYl-I/);
  assert.match(gusheshe.description, /different late-1980s\/early-1990s account/i);
  assert.match(gusheshe.description, /not a settled origin/i);
  assert.ok(bmx.length >= 2);
  assert.ok(bmx.some(({ id, watchUrl }) => id === 'park-lines-bmx-2026' && /lwmag\.co\.za/.test(watchUrl)));
  assert.ok(capeTownSpin);
  assert.match(capeTownSpin.description, /Cape Town/i);
});

test('new watchlist additions are credited, dated and balanced across activity topics', () => {
  const expected = [
    ['indigenous-games-western-cape-2025', 'Newzroom Afrika', '24 Sep 2025', 'Games & play'],
    ['isicathamiya-durban-2018', 'SABC News', '24 Sep 2018', 'Music & performance'],
    ['ndebele-blanket-conservation-2016', 'The British Museum', '18 Nov 2016', 'Craft & making'],
    ['national-arts-festival-makhanda-2026', 'SABC News', '27 Jun 2026', 'Arts & festivals'],
  ];

  for (const [id, maker, dateLabel, category] of expected) {
    const video = HERITAGE_VIDEOS.find((item) => item.id === id);
    assert.ok(video, `missing ${id}`);
    assert.equal(video.maker, maker);
    assert.equal(video.dateLabel, dateLabel);
    assert.equal(video.category, category);
    assert.match(video.watchUrl, /^https:\/\/www\.youtube\.com\/watch\?v=/);
    assert.match(video.description, /not a complete account|not a current programme|not a current listing|not the whole range/i);
  }
});

test('current spinning and BMX event references are labelled with their actual years', () => {
  const spinning2025 = HERITAGE_VIDEOS.find(({ id }) => id === 'red-bull-shayimoto-2025');
  const spinning2026 = HERITAGE_VIDEOS.find(({ id }) => id === 'red-bull-shayimoto-2026');
  const bmx2026 = HERITAGE_VIDEOS.find(({ id }) => id === 'park-lines-bmx-2026');
  assert.match(spinning2025.title, /2025/);
  assert.doesNotMatch(spinning2025.title, /2026/);
  assert.match(spinning2025.description, /not the 2026 event replay/i);
  assert.match(spinning2026.title, /2026/);
  assert.match(bmx2026.title, /2026/);
  assert.match(spinning2026.description, /historical coverage/i);
  assert.match(bmx2026.watchUrl, /lwmag\.co\.za/);
});

test('additional discovery resources link to named heritage institutions without duplicating video cards', () => {
  assert.ok(HERITAGE_VIDEO_RESOURCES.length >= 5);
  assert.equal(new Set(HERITAGE_VIDEO_RESOURCES.map(({ id }) => id)).size, HERITAGE_VIDEO_RESOURCES.length);
  const bmx2026 = HERITAGE_VIDEOS.find(({ id }) => id === 'park-lines-bmx-2026');
  assert.equal(HERITAGE_VIDEO_RESOURCES.some(({ href }) => href === bmx2026.watchUrl), false, 'BMX highlights are listed once as a video, not again as a resource');
  for (const resource of HERITAGE_VIDEO_RESOURCES) {
    assert.ok(resource.title);
    assert.ok(resource.kind);
    assert.ok(resource.description);
    assert.match(resource.href, /^https:\/\//);
  }
});
