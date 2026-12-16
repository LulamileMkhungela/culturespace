import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from './products.js';
import { getProductLeagues, getProductTeams, matchesProductFilters } from './catalog-facets.js';
import {
  SPORT_SEASON_COMPETITIONS,
  getSportSeasonCompetition,
  getSportSeasonCompetitions,
  getSportSeasonTeams,
} from './sport-seasons.js';

const competition = (sport, name, year = '2026') => getSportSeasonCompetition(sport, name, year);

test('season rosters are available only for the mapped sport and calendar year', () => {
  assert.equal(getSportSeasonCompetitions('All', '2026').length, 0);
  assert.equal(getSportSeasonCompetitions('Football', 'All').length, 0);
  assert.equal(getSportSeasonCompetitions('Football', '2025').length, 0);
  assert.ok(getSportSeasonCompetitions('Football', '2026').length > 0);
  assert.ok(getSportSeasonCompetitions('Football', '2027').some((entry) => entry.competition === 'Betway Premiership'));
  assert.equal(competition('Football', 'Not a published competition'), null);
});

test('football snapshots keep the PSL championship, cup and regional ABC competitions distinct', () => {
  assert.equal(competition('Football', 'Betway Premiership').teams.length, 16);
  assert.equal(competition('Football', 'Motsepe Foundation Championship').teams.length, 16);
  assert.equal(competition('Football', 'MTN8').teams.length, 8);
  assert.equal(competition('Football', 'Carling Knockout').teams.length, 16);
  assert.equal(competition('Football', 'Gauteng ABC Motsepe League — Stream A').teams.length, 12);
  assert.equal(competition('Football', 'Gauteng ABC Motsepe League — Stream B').teams.length, 12);
  assert.ok(competition('Football', 'Gauteng ABC Motsepe League — Stream B').note.includes('secondary-source'));
  assert.ok(competition('Football', 'Motsepe Foundation Championship').note.includes('separate'));
});

test('the 2026 women’s football streams follow later SAFA reporting where an early preview conflicts', () => {
  const superEra = competition('Football', 'Hollywoodbets Super League — Super Era');
  const superRise = competition('Football', 'Hollywoodbets Super League — Super Rise');
  assert.equal(superEra.teams.length, 8);
  assert.equal(superRise.teams.length, 8);
  assert.ok(superEra.teams.includes('Mamelodi Sundowns Ladies'));
  assert.ok(superEra.teams.includes('Copperbelt Ladies FC'));
  assert.ok(superEra.teams.includes('Richmond United Ladies'));
  assert.ok(!superEra.teams.includes('University of Johannesburg'));
  assert.ok(!superEra.teams.includes('Ezemvelo Women’s FC'));
  assert.ok(superRise.teams.includes('University of Fort Hare'));
  assert.ok(superRise.teams.includes('University of Johannesburg'));
  assert.ok(superRise.teams.includes('Ezemvelo Women’s FC'));
  assert.ok(!superRise.teams.includes('Copperbelt Ladies FC'));
  assert.ok(!superRise.teams.includes('Richmond United Ladies'));
  assert.ok(superEra.note.includes('iDiski Times preview'));
  assert.ok(superRise.sources.some((source) => source.url.includes('city-lads-ladies-register-first-win')));
});

test('Netball rosters distinguish regular TNL divisions from invitational sides', () => {
  assert.equal(competition('Netball', 'Telkom Netball League — Division 1').teams.length, 7);
  assert.equal(competition('Netball', 'Telkom Netball League — Division 2').teams.length, 9);
  const invitational = competition('Netball', 'Telkom Netball League — Invitational sides');
  assert.deepEqual(invitational.teams, ['Malawi U23', 'Zambezi Eagles']);
  assert.ok(invitational.note.includes('not regular'));
});

test('CSA Division 1 and Division 2 rosters are separate and the Pro20 pools are complete', () => {
  assert.equal(competition('Cricket', 'CSA 1st Class Series — Men’s Division 1').teams.length, 8);
  const division2 = competition('Cricket', 'CSA 3-Day Series — Men’s Division 2');
  assert.equal(division2.teams.length, 7);
  assert.ok(division2.teams.includes('Eastern Cape Iinyathi'));
  assert.ok(division2.teams.includes('Tuskers'));
  assert.ok(division2.teams.includes('Wenbro Impalas'));
  assert.ok(!division2.teams.includes('Wenbro Limpopo Impalas'));
  assert.ok(division2.note.includes('earlier CSA material used Limpopo Impalas'));
  assert.ok(division2.sources.some((source) => source.url === 'https://cricket.co.za/domestic-team/wenbro-impalas/'));

  const pro20 = competition('Cricket', 'YesPlay Pro20 Cup');
  assert.equal(pro20.groups['Pool A'].length, 8);
  assert.equal(pro20.groups['Pool B'].length, 8);
  assert.equal(pro20.teams.length, 16);
  assert.equal(new Set(pro20.teams).size, 16);
  assert.deepEqual([...pro20.groups['Pool A'], ...pro20.groups['Pool B']], pro20.teams);
  assert.equal(competition('Cricket', 'Hollywoodbets Pro Series — Women').teams.length, 6);
});

test('the announced 2026/27 Betway SA20 roster is browseable from 2026 without changing its active season year', () => {
  const sa20 = competition('Cricket', 'Betway SA20', '2026');
  assert.equal(sa20.season, '2026/27 — Season 5');
  assert.deepEqual(sa20.calendarYears, ['2027']);
  assert.deepEqual(sa20.referenceYears, ['2026']);
  assert.equal(sa20.teams.length, 6);
  assert.ok(sa20.teams.includes("Durban's Super Giants"));
  assert.ok(sa20.teams.includes('Joburg Super Kings'));
  assert.ok(sa20.note.includes('starts 17 January 2027'));
  assert.equal(competition('Cricket', 'Betway SA20', '2027'), sa20);
});

test('2026 men’s and women’s professional basketball teams are available as nested season references', () => {
  const competitions = getSportSeasonCompetitions('Basketball', '2026');
  assert.equal(competitions.length, 2);
  const men = competition('Basketball', 'Basketball National League — Men');
  const women = competition('Basketball', 'Women’s Basketball National League');
  assert.equal(men.teams.length, 10);
  assert.equal(women.teams.length, 10);
  assert.ok(men.teams.includes('Soweto Panthers'));
  assert.deepEqual(women.teams, [
    'Egoli Magic',
    'Tshwane Suns',
    'Western Cape Mountaineers',
    'Mpumalanga Rhinos',
    'Free State Warriors',
    'North West Eagles',
    'KwaZulu Marlins',
    'Northern Cape Zebras',
    'Soweto Panthers',
    'Limpopo Pride',
  ]);
  assert.ok(men.sources.some((source) => source.url === 'https://bnlsa.com/'));
  assert.ok(women.note.includes('secondary standings snapshot'));
});

test('rugby snapshots keep SA Cup, both Currie Cup divisions and SA URC franchises distinct', () => {
  assert.equal(competition('Rugby', 'SA Cup').teams.length, 10);
  assert.equal(competition('Rugby', 'Carling Currie Cup — Premier Division').teams.length, 8);
  assert.equal(competition('Rugby', 'Carling Currie Cup — First Division').teams.length, 6);
  const urc = competition('Rugby', 'United Rugby Championship — South African teams');
  assert.equal(urc.teams.length, 4);
  assert.ok(urc.note.includes('Only the four South African franchises'));
});

test('every season snapshot carries traceable HTTPS source references', () => {
  assert.ok(SPORT_SEASON_COMPETITIONS.length > 0);
  for (const entry of SPORT_SEASON_COMPETITIONS) {
    assert.ok(entry.calendarYears.length > 0, `${entry.competition} has calendar-year coverage`);
    assert.ok(entry.teams.length > 0, `${entry.competition} has at least one team`);
    assert.ok(entry.sources.length > 0, `${entry.competition} has provenance`);
    for (const source of entry.sources) {
      assert.match(source.url, /^https:\/\//);
      assert.ok(source.label);
    }
  }
});

test('season membership never becomes catalogue team or competition metadata', () => {
  const seasonEntry = competition('Football', 'Betway Premiership');
  const team = 'AmaZulu';
  const genericFootballProduct = {
    id: 'unlinked-season-reference-item',
    name: `${team} 2026 supporter shirt`,
    category: 'Clothing',
    culture: 'Culture Space',
    year: 2026,
    audience: 'Men',
    sportType: 'Football',
    tags: ['football'],
    price: 500,
  };

  assert.ok(seasonEntry.teams.includes(team));
  assert.deepEqual(getProductTeams(genericFootballProduct), []);
  assert.deepEqual(getProductLeagues(genericFootballProduct), []);
  assert.equal(matchesProductFilters(genericFootballProduct, {
    view: 'sport',
    sportType: 'Football',
    league: seasonEntry.competition,
    team,
    year: '2026',
  }), false);

  const explicitlyLinkedProduct = {
    ...genericFootballProduct,
    teams: [team],
    competition: seasonEntry.competition,
  };
  assert.equal(matchesProductFilters(explicitlyLinkedProduct, {
    view: 'sport',
    sportType: 'Football',
    league: seasonEntry.competition,
    team,
    year: '2026',
  }), true);

  assert.deepEqual(getSportSeasonTeams('Football', seasonEntry.competition, 2026), seasonEntry.teams);
  assert.deepEqual(getProductLeagues(PRODUCTS.find((item) => item.id === 'bafana-2010-kids-jersey-tee')), []);
});
