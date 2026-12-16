/**
 * Published South African competition/season rosters used only to populate the
 * Shop's season-reference hierarchy. This is deliberately separate from
 * products.js and catalog-facets.js: membership here never tags a product.
 */

const PREMIERSHIP_2026_TEAMS = [
  'AmaZulu',
  'Chippa United',
  'Durban City',
  'Golden Arrows',
  'Kaizer Chiefs',
  'Kruger United',
  'Mamelodi Sundowns',
  'Marumo Gallants',
  'Milford',
  'Orlando Pirates',
  'Polokwane City',
  'Richards Bay',
  'Sekhukhune United',
  'Siwelele',
  'Stellenbosch',
  'TS Galaxy',
];

const SOURCES = {
  pslCalendar: {
    label: 'PSL 2026/27 calendar',
    url: 'https://www.psl.co.za/news/article/5615294-psl-confirms-the-202627-season-calend',
  },
  pslPremiership: {
    label: 'PSL Betway Premiership',
    url: 'https://www.psl.co.za/tournament/betway-premiership',
  },
  mfcFixtures: {
    label: 'FARPost: 2026/27 Motsepe Foundation Championship fixtures',
    url: 'https://farpost.co.za/2026/07/29/nfd-fixtures-released-new-club-name-confirmed-and-status-deal-collapses',
  },
  mtn8: {
    label: 'PSL: 2026 MTN8 quarter-final fixtures',
    url: 'https://www.psl.co.za/news/article/5615384-mtn8-quarterfinal-tickets-now-on-sale',
  },
  carlingKnockout: {
    label: 'PSL: 2026 Carling Knockout last 16',
    url: 'https://www.psl.co.za/news/article/5616364-carling-knockout-cup-last-16-fixture',
  },
  abcStreamA: {
    label: 'Inqaku / MYSAFA: Gauteng ABC Motsepe Stream A',
    url: 'https://inqaku.com/leagues/view?season_id=17711&stream_id=27999',
  },
  abcStreamB: {
    label: 'DiskiZone: Gauteng ABC Motsepe Stream B table snapshot',
    url: 'https://diskizone.com/MatchDetails/MatchDetails?matchId=3273336',
  },
  abcStreamsContext: {
    label: 'Citizen / Sedibeng Ster: Gauteng ABC Motsepe 2026/27 streams',
    url: 'https://www.citizen.co.za/sedibeng-ster/sport/sport-sport/2026/09/02/jomo-cosmos-starts-their-abc-motsepe-campaign-at-home/',
  },
  womensFootballSchedule: {
    label: 'iDiski Times: 2026 Hollywoodbets Super League schedule',
    url: 'https://www.idiskitimes.co.za/super-league/official-2026-hlwb-schedule-announced/',
  },
  womensFootballSafa: {
    label: 'SAFA: Hollywoodbets Super League 2026 format',
    url: 'https://www.safa.net/general-news/safa-and-hollywoodbets-unveil-bold-new-era-for-womens-football-in-sa/',
  },
  womensFootballOpeningResults: {
    label: 'SAFA: 2026 Hollywoodbets Super League opening festival results',
    url: 'https://www.safa.net/general-news/safa-and-hollywoodbets-host-a-successful-inaugural-womens-football-festival/',
  },
  womensFootballStreamReport: {
    label: 'SAFA: 2026 Hollywoodbets Super League stream standings and results',
    url: 'https://www.safa.net/general-news/city-lads-ladies-register-first-win-of-the-season-in-the-hollywoodbets-super-league/',
  },
  womensFootballLateFixtures: {
    label: 'SAFA: 2026 Hollywoodbets Super League late-season stream fixtures',
    url: 'https://www.safa.net/caf/tears-of-joy-and-agony-await-in-mpumalanga-amplified-festival/',
  },
  netballTnl: {
    label: 'Netball South Africa: TNL 2026 teams',
    url: 'https://netball-sa.org.za/the-wait-is-over-tnl-2026-is-here/',
  },
  csaDivision1: {
    label: 'Cricket South Africa: Men’s Division 1 teams',
    url: 'https://cricket.co.za/domestic-division/division-1-men/',
  },
  csaDivision2: {
    label: 'Cricket South Africa: Men’s Division 2 teams',
    url: 'https://cricket.co.za/domestic-division/division-2-men/',
  },
  csaWenbroImpalas: {
    label: 'Cricket South Africa: Wenbro Impalas team profile',
    url: 'https://cricket.co.za/domestic-team/wenbro-impalas/',
  },
  csaHistoricImpalas: {
    label: 'Cricket South Africa: Limpopo Impalas First-Class status announcement',
    url: 'https://cricket.co.za/limpopo-and-mpumalanga-awarded-first-class-status/',
  },
  csaDomesticFixtures: {
    label: 'Cricket South Africa: 2026/27 domestic fixtures',
    url: 'https://www.cricket.co.za/domestic-cricket-south-africa/',
  },
  csaPro20: {
    label: 'Cricket South Africa: YesPlay Pro20 Cup pools and standings',
    url: 'https://www.cricket.co.za/super-8s-spots-up-for-grabs-in-final-round-of-yesplay-pro20-cup/',
  },
  csaWomensProSeries: {
    label: 'Cricket South Africa: 2026/27 Women’s Pro Series',
    url: 'https://www.cricket.co.za/champions-and-challengers-reset-as-hollywoodbets-pro-series-returns/',
  },
  saRugbySaCup: {
    label: 'SA Rugby: 2026 SA Cup',
    url: 'https://springboks.rugby/tournaments/sa-cup',
  },
  saRugbyCurriePremier: {
    label: 'SA Rugby: 2026 Currie Cup Premier Division',
    url: 'https://springboks.rugby/tournaments/carling-currie-cup-premier-division',
  },
  saRugbyCurrieFirst: {
    label: 'SA Rugby: 2026 Currie Cup First Division',
    url: 'https://springboks.rugby/tournaments/carling-currie-cup-first-division',
  },
  saRugbyUrc: {
    label: 'SA Rugby: Vodacom United Rugby Championship',
    url: 'https://springboks.rugby/tournaments/vodacom-united-rugby-championship',
  },
  sa20Teams: {
    label: 'Betway SA20: Season 5 teams',
    url: 'https://www.sa20.co.za/teams',
  },
  sa20Season5Fixtures: {
    label: 'Betway SA20: Season 5 2026/27 fixtures',
    url: 'https://www.sa20.co.za/news/betway-sa20-season-5-fixtures-announced',
  },
  bnlOfficial2026: {
    label: 'Basketball National League: 2026 season and finals',
    url: 'https://bnlsa.com/',
  },
  bnlMenStandings2026: {
    label: 'Afrobasket: South African BNL 2026 standings',
    url: 'https://www.afrobasket.com/south-africa/basketball-league-bnl_2026.aspx',
  },
  bnlWomenStandings2026: {
    label: 'Afrobasket: South African WBNL 2026 standings',
    url: 'https://www.afrobasket.com/South-Africa/basketball.aspx?women=1',
  },
};

const MFC_2026_TEAMS = [
  'Real Native',
  'Cape Town City',
  'Venda',
  'Lerumo Lions',
  'Hope',
  'University of Pretoria',
  'Hungry Lions',
  'Gomora United',
  'Leicesterford City',
  'Orbit College',
  'Midlands Wanderers',
  'Magesi',
  'NWU FC',
  'Upington City',
  'The Bees',
  'Highbury',
];

const ABC_GAUTENG_STREAM_A_2026 = [
  'Tembisa Hollywood Thunder',
  'Dinoko City',
  'SSU M-17',
  'University of Johannesburg',
  'Free Agents',
  'RRR Rams',
  'La Masia',
  'Ben 10',
  'JBM',
  'Tshwane South College',
  'Boipatong',
  'Lesco',
];

const ABC_GAUTENG_STREAM_B_2026 = [
  'Wits University',
  'Doornkop Students',
  'Mabopane JM',
  'Orlando Pirates Reserves',
  'Mike-1-Stars',
  'Young Pirates',
  'Tembisa Destroyers',
  'Jomo Cosmos',
  'Dube Continental',
  'TUT',
  'Spartans',
  'Leruma United',
];

const YESPLAY_PRO20_POOL_A_2026 = [
  'Momentum Multiply Titans',
  'Dafabet Boland',
  'YesPlay Cobras',
  'Mpumalanga Rhinos',
  'Kaneez Tuskers',
  'World Sports Betting Eastern Storm',
  'Flexbrands Knights',
  'CSA High Performance',
];

const YESPLAY_PRO20_POOL_B_2026 = [
  'Dafabet Warriors',
  'Hollywoodbets Dolphins',
  'DP World Lions',
  'Garden Route Badgers',
  'Eastvaal Renault Dragons',
  'Northern Cape Heat',
  'Eastern Cape Iinyathi',
  'Wenbro Impalas',
];

const BETWAY_SA20_SEASON_5_TEAMS = [
  "Durban's Super Giants",
  'Joburg Super Kings',
  'MI Cape Town',
  'Paarl Royals',
  'Pretoria Capitals',
  'Sunrisers Eastern Cape',
];

const BNL_2026_MENS_TEAMS = [
  'Soweto Panthers',
  'Western Cape Mountaineers',
  'Egoli Magic',
  'KwaZulu Marlins',
  'Limpopo Pride',
  'Tshwane Suns',
  'North West Eagles',
  'Mpumalanga Rhinos',
  'Northern Cape Zebras',
  'Free State Warriors',
];

const WBNL_2026_WOMENS_TEAMS = [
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
];

/**
 * Snapshot season memberships. calendarYears are the calendar years in which
 * the named season is active. referenceYears may expose an announced upcoming
 * roster for browse context before that season starts. Neither field changes
 * the Shop's exact product-year matching or creates product associations.
 */
export const SPORT_SEASON_COMPETITIONS = [
  {
    sport: 'Football',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'Betway Premiership',
    teams: PREMIERSHIP_2026_TEAMS,
    sources: [SOURCES.pslCalendar, SOURCES.pslPremiership],
  },
  {
    sport: 'Football',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'Motsepe Foundation Championship',
    teams: MFC_2026_TEAMS,
    sources: [SOURCES.mfcFixtures],
    note: 'PSL second tier; separate from the regional ABC Motsepe League.',
  },
  {
    sport: 'Football',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'MTN8',
    teams: ['Orlando Pirates', 'Mamelodi Sundowns', 'Kaizer Chiefs', 'AmaZulu', 'Sekhukhune United', 'Golden Arrows', 'Polokwane City', 'Durban City'],
    sources: [SOURCES.mtn8],
  },
  {
    sport: 'Football',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Carling Knockout',
    teams: PREMIERSHIP_2026_TEAMS,
    sources: [SOURCES.carlingKnockout],
  },
  {
    sport: 'Football',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'Gauteng ABC Motsepe League — Stream A',
    teams: ABC_GAUTENG_STREAM_A_2026,
    sources: [SOURCES.abcStreamA, SOURCES.abcStreamsContext],
    note: 'Gauteng regional third tier; only Stream A is represented here, not a national ABC Motsepe roster.',
  },
  {
    sport: 'Football',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'Gauteng ABC Motsepe League — Stream B',
    teams: ABC_GAUTENG_STREAM_B_2026,
    sources: [SOURCES.abcStreamB, SOURCES.abcStreamsContext],
    note: 'Gauteng regional third tier; Stream B uses a secondary-source table snapshot and should be rechecked before a future season update.',
  },
  {
    sport: 'Football',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Hollywoodbets Super League — Super Era',
    teams: [
      'Mamelodi Sundowns Ladies',
      'TS Galaxy Queens',
      'University of the Western Cape (UWC)',
      'Copperbelt Ladies FC',
      'Richmond United Ladies',
      'Stellenbosch Ladies',
      'University of Pretoria',
      'Diepkloof Ladies',
    ],
    sources: [
      SOURCES.womensFootballSafa,
      SOURCES.womensFootballOpeningResults,
      SOURCES.womensFootballStreamReport,
      SOURCES.womensFootballLateFixtures,
      SOURCES.womensFootballSchedule,
    ],
    note: 'Later SAFA reports put Copperbelt and Richmond in Super Era. The 12 May iDiski Times preview lists them in Super Rise instead.',
  },
  {
    sport: 'Football',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Hollywoodbets Super League — Super Rise',
    teams: [
      'JVW FC',
      'Tshwane University of Technology (TUT)',
      'University of Fort Hare',
      'University of Johannesburg',
      'Ezemvelo Women’s FC',
      'City Lads Ladies',
      'First Touch Ladies',
      'Ramatlaohle Ladies FC',
    ],
    sources: [
      SOURCES.womensFootballSafa,
      SOURCES.womensFootballOpeningResults,
      SOURCES.womensFootballStreamReport,
      SOURCES.womensFootballLateFixtures,
      SOURCES.womensFootballSchedule,
    ],
    note: 'Later SAFA reports put UJ and Ezemvelo in Super Rise. The 12 May iDiski Times preview lists them in Super Era instead.',
  },
  {
    sport: 'Netball',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Telkom Netball League — Division 1',
    teams: ['Aloes', 'Crinums', 'Flames', 'Golden Fireballs', 'Jaguars', 'Kingdom Stars', 'Southern Stings'],
    sources: [SOURCES.netballTnl],
  },
  {
    sport: 'Netball',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Telkom Netball League — Division 2',
    teams: ['Baobabs', 'Comets', 'Diamonds', 'Kingdom Queens', 'Lilies', 'Sonoblomo', 'Sunbirds', 'Tornados', 'Tshukudu'],
    sources: [SOURCES.netballTnl],
  },
  {
    sport: 'Netball',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Telkom Netball League — Invitational sides',
    teams: ['Malawi U23', 'Zambezi Eagles'],
    sources: [SOURCES.netballTnl],
    note: 'Invitational participants, not regular Division 1 or Division 2 league teams.',
  },
  {
    sport: 'Cricket',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'CSA 1st Class Series — Men’s Division 1',
    teams: [
      'DP World Lions',
      'Momentum Multiply Titans',
      'Hollywoodbets Dolphins',
      'YesPlay Cobras',
      'Dafabet Warriors',
      'Eastvaal Renault Dragons',
      'Boland',
      'Flexbrands Knights',
    ],
    sources: [SOURCES.csaDivision1, SOURCES.csaDomesticFixtures],
    note: 'Eastvaal Renault Dragons are the North West Dragons under the 2026/27 team naming.',
  },
  {
    sport: 'Cricket',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'CSA 3-Day Series — Men’s Division 2',
    teams: [
      'Mpumalanga Rhinos',
      'Eastern Cape Iinyathi',
      'Wenbro Impalas',
      'Garden Route Badgers',
      'World Sports Betting Eastern Storm',
      'Northern Cape Heat',
      'Tuskers',
    ],
    sources: [SOURCES.csaDivision2, SOURCES.csaDomesticFixtures, SOURCES.csaWenbroImpalas, SOURCES.csaHistoricImpalas],
    note: 'Also described as the 1st Class Shield; CSA’s current 2026/27 team profile uses Wenbro Impalas, while earlier CSA material used Limpopo Impalas.'
  },
  {
    sport: 'Cricket',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'YesPlay Pro20 Cup',
    teams: [...YESPLAY_PRO20_POOL_A_2026, ...YESPLAY_PRO20_POOL_B_2026],
    groups: {
      'Pool A': YESPLAY_PRO20_POOL_A_2026,
      'Pool B': YESPLAY_PRO20_POOL_B_2026,
    },
    sources: [SOURCES.csaPro20, SOURCES.csaWenbroImpalas],
    note: 'Sixteen men’s teams in two pools; CSA High Performance is a development side. The current CSA name is Wenbro Impalas.'
  },
  {
    sport: 'Cricket',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'Hollywoodbets Pro Series — Women',
    teams: [
      'Fidelity Titans Women',
      'DP World Lions Women',
      'YesPlay Cobras Women',
      'Garden Route Badgers Women',
      'Warriors Women',
      'Hollywoodbets Dolphins Women',
    ],
    sources: [SOURCES.csaWomensProSeries],
    note: 'The same six sides compete in the Pro50 and Pro20 formats.',
  },
  {
    sport: 'Cricket',
    season: '2026/27 — Season 5',
    calendarYears: ['2027'],
    referenceYears: ['2026'],
    competition: 'Betway SA20',
    teams: BETWAY_SA20_SEASON_5_TEAMS,
    sources: [SOURCES.sa20Teams, SOURCES.sa20Season5Fixtures],
    note: 'Upcoming franchise season starts 17 January 2027. Surfaced as a 2026 reference because Season 5 was announced then; its roster does not imply any product-year or team association.',
  },
  {
    sport: 'Basketball',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Basketball National League — Men',
    teams: BNL_2026_MENS_TEAMS,
    sources: [SOURCES.bnlOfficial2026, SOURCES.bnlMenStandings2026],
    note: 'The official BNL site confirms the 2026 season and finalists; team list follows the 2026 standings snapshot.',
  },
  {
    sport: 'Basketball',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Women’s Basketball National League',
    teams: WBNL_2026_WOMENS_TEAMS,
    sources: [SOURCES.bnlOfficial2026, SOURCES.bnlWomenStandings2026],
    note: 'The official BNL site confirms the 2026 women’s division and finalists; the ten-team list follows a secondary standings snapshot and should be rechecked for the next season.',
  },
  {
    sport: 'Rugby',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'SA Cup',
    teams: [
      'Suzuki Griquas',
      'Airlink Pumas',
      'Toyota Cheetahs',
      'Sanlam Boland Kavaliers',
      'Dotsure SWD Eagles',
      'Valke',
      'Eastern Province',
      'Griffons',
      'Leopards',
      'Border',
    ],
    sources: [SOURCES.saRugbySaCup],
  },
  {
    sport: 'Rugby',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Carling Currie Cup — Premier Division',
    teams: [
      'Suzuki Griquas',
      'Toyota Cheetahs',
      'Airlink Pumas',
      'Fidelity ADT Lions',
      'Hollywoodbets Sharks XV',
      'Sanlam Boland Kavaliers',
      'DHL Stormers XXIII',
      'Vodacom Bulls XV',
    ],
    sources: [SOURCES.saRugbyCurriePremier],
  },
  {
    sport: 'Rugby',
    season: '2026',
    calendarYears: ['2026'],
    competition: 'Carling Currie Cup — First Division',
    teams: ['Dotsure SWD Eagles', 'Eastern Province', 'Valke', 'Leopards', 'Griffons', 'Border'],
    sources: [SOURCES.saRugbyCurrieFirst],
  },
  {
    sport: 'Rugby',
    season: '2026/27',
    calendarYears: ['2026', '2027'],
    competition: 'United Rugby Championship — South African teams',
    teams: ['Vodacom Bulls', '10bet Lions', 'DHL Stormers', 'Hollywoodbets Sharks'],
    sources: [SOURCES.saRugbyUrc],
    note: 'Only the four South African franchises are listed, not the full 16-team URC field.',
  },
];

/** Return published competition snapshots matching one sport and calendar year. */
export function getSportSeasonCompetitions(sport, year) {
  const selectedSport = String(sport ?? '');
  const selectedYear = String(year ?? '');
  if (!selectedSport || selectedSport === 'All' || !selectedYear || selectedYear === 'All') return [];
  return SPORT_SEASON_COMPETITIONS.filter((entry) => (
    entry.sport === selectedSport
    && (entry.calendarYears.includes(selectedYear) || entry.referenceYears?.includes(selectedYear))
  ));
}

/** Return a single season snapshot, or null if that membership is not recorded. */
export function getSportSeasonCompetition(sport, competition, year) {
  if (!competition || competition === 'All') return null;
  return getSportSeasonCompetitions(sport, year).find((entry) => entry.competition === competition) || null;
}

/** Return season-reference team names without changing catalogue team metadata. */
export function getSportSeasonTeams(sport, competition, year) {
  return getSportSeasonCompetition(sport, competition, year)?.teams || [];
}
