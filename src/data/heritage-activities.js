export const HERITAGE_ACTIVITY_SCOPE_NOTE = 'A selected, source-linked starting point—not a complete record of South African traditions, all African heritage or all activities. Each example belongs to its own community, place and context.';

export const HERITAGE_ACTIVITY_SOURCES = {
  sahraLivingHeritage: {
    label: 'SAHRA · South Africa’s Living Heritage',
    href: 'https://www.sahra.org.za/Wordpress/wp-content/uploads/2020/01/South-Africas-Living-Celebrating-SAs-TreasuresHeritage.pdf',
  },
  indigenousGames: {
    label: 'South African Government · Indigenous Games Festival (2015)',
    href: 'https://www.gov.za/news/media-advisories/sport-and-recreation-south-africa-hosts-annual-indigenous-games-festival-20',
  },
  xhosaOralForms: {
    label: 'South African History Online · Xhosa',
    href: 'https://sahistory.org.za/article/xhosa',
  },
  workerPoetry: {
    label: 'South African History Online · Alfred Temba Qabula (work dated 1989)',
    href: 'https://sahistory.org.za/archive/working-life-cruel-beyond-belief-alfred-temba-qabula',
  },
  westernCapeOralHistory: {
    label: 'Vuk’uzenzele · Capturing heritage through storytelling',
    href: 'https://www.vukuzenzele.gov.za/capturing-heritage-through-storytelling-0',
  },
  pediMusic: {
    label: 'South African History Online · Pedi',
    href: 'https://sahistory.org.za/article/pedi',
  },
  isicathamiya: {
    label: 'South African History Online · Joseph “Headman” Shabalala',
    href: 'https://sahistory.org.za/people/joseph-headman-shabalala',
  },
  isicathamiyaCompetition: {
    label: 'SABC News · Durban competition report (2018)',
    href: 'https://www.youtube.com/watch?v=qFOf_rI1Dzw',
  },
  riel: {
    label: 'South African History Online · Leliefontein, Namaqualand',
    href: 'https://sahistory.org.za/place/leliefontein',
  },
  umkhosiWomhlanga: {
    label: 'KwaZulu-Natal Department of Sport, Arts and Culture · 2026 account',
    href: 'https://www.kzndsac.gov.za/?p=4875',
  },
  lakeFundudzi: {
    label: 'SAHRA · Lake Fundudzi, Limpopo',
    href: 'https://sahris.sahra.org.za/node/368046',
  },
  macufe: {
    label: 'Free State Department · MACUFE 2026 programme and dates',
    href: 'https://macufe.fssacr.gov.za/media/2026/media_release_2026.pdf',
  },
  nationalArtsFestival: {
    label: 'National Arts Festival · About the festival',
    href: 'https://nationalartsfestival.co.za/about/about-us/',
  },
  capeMinstrels: {
    label: 'South African History Online · Cape Minstrels and Tweede Nuwe Jaar',
    href: 'https://sahistory.org.za/article/cape-minstrels-origins-and-evolution-tweede-nuwe-jaar-second-new-year-cape',
  },
  izikoAfricanArt: {
    label: 'Iziko Museums · African Art collection',
    href: 'https://www.iziko.org.za/collection/african-art/',
  },
  izikoSocialHistory: {
    label: 'Iziko Museums · Social History Centre collections',
    href: 'https://www.iziko.org.za/museums/social-history-centre/',
  },
  izikoCeramics: {
    label: 'Iziko Museums · Ceramics collection',
    href: 'https://www.iziko.org.za/collection/ceramics/',
  },
  amadibaFoodways: {
    label: 'The Conversation · Traditional food systems of the Amadiba',
    href: 'https://theconversation.com/traditional-food-systems-nourish-communities-and-protect-the-environment-lessons-from-south-africas-amadiba-263362',
  },
  tingYaMabele: {
    label: 'The Conversation · Ting ya mabele and sorghum foodways (2022)',
    href: 'https://theconversation.com/amazing-ting-south-africa-must-reinvigorate-sorghum-as-a-key-food-before-its-lost-185552',
  },
  khomaniLandscape: {
    label: 'UNESCO World Heritage Centre · ǂKhomani Cultural Landscape',
    href: 'https://whc.unesco.org/en/list/1545/',
  },
  sanbiMedicinalPlants: {
    label: 'SANBI · Traditional healers and sustainable medicinal-plant use (2020)',
    href: 'https://www.sanbi.org/news/traditional-healers-to-discuss-sustainable-management-and-use-of-medicinal-plants/',
  },
};

export const SOUTH_AFRICAN_INDIGENOUS_GAMES = [
  { id: 'iintonga', name: 'Iintonga' },
  { id: 'diketo', name: 'Diketo' },
  { id: 'dibeke', name: 'Dibeke' },
  { id: 'morabaraba', name: 'Morabaraba' },
  { id: 'jukskei', name: 'Jukskei' },
  { id: 'ncuva', name: 'Ncuva' },
  { id: 'kgati', name: 'Kgati' },
  { id: 'kho-kho', name: 'Kho Kho' },
  { id: 'drie-stokkies', name: 'Drie Stokkies' },
];

/** A source-linked selection of living-heritage activity domains, not a national inventory. */
export const SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS = [
  {
    id: 'oral-traditions',
    title: 'Oral traditions, storytelling and praise',
    kicker: 'Voice · language · memory',
    icon: 'source',
    summary: 'SAHRA includes oral history and performance among living-heritage forms. These sources point to different practices and projects; they do not make one national narrative.',
    examples: [
      {
        title: 'Intsomi and isibongo',
        context: 'isiXhosa oral forms',
        description: 'South African History Online names folktales, proverbs and praise poems among Xhosa verbal-expression forms. Language and practice vary across communities and storytellers.',
        sources: [HERITAGE_ACTIVITY_SOURCES.xhosaOralForms],
      },
      {
        title: 'Worker-poet izibongo',
        context: 'Durban · factory workers and union meetings',
        description: 'South African History Online records Alfred Temba Qabula performing Izibongo zika Fosatu at union meetings from 1984, adapting praise-poetry performance to workers’ struggles. The archive dates the work to 1989.',
        sources: [HERITAGE_ACTIVITY_SOURCES.workerPoetry],
      },
      {
        title: 'Western Cape Oral History Initiative',
        context: 'Residents · six district municipalities',
        description: 'A Vuk’uzenzele report describes recorded resident testimony across 14 municipalities and an initiative launched in 2015. Interviews preserve local accounts; they are not a substitute for the people who shared them.',
        sources: [HERITAGE_ACTIVITY_SOURCES.westernCapeOralHistory],
      },
    ],
    sources: [HERITAGE_ACTIVITY_SOURCES.sahraLivingHeritage],
  },
  {
    id: 'performing-arts',
    title: 'Music, song, dance and performance',
    kicker: 'Sound · movement · many stages',
    icon: 'performance',
    summary: 'South African performance includes many distinct forms, languages and settings. Identify the performers and community context instead of treating one style as a national shorthand.',
    examples: [
      {
        title: 'Pedi kiba and dinaka',
        context: 'BaPedi musical practice · Limpopo',
        description: 'South African History Online’s Pedi overview describes men’s kiba pipe ensembles and women’s songs, and notes that musical forms and instruments change. Seek current performers’ accounts for local context.',
        sources: [HERITAGE_ACTIVITY_SOURCES.pediMusic],
      },
      {
        title: 'Isicathamiya',
        context: 'A cappella groups · KwaZulu-Natal histories',
        description: 'South African History Online documents Joseph Shabalala’s work with isicathamiya groups. A separate SABC News report covers a national competition in Durban in 2018; neither source represents every group or history.',
        sources: [HERITAGE_ACTIVITY_SOURCES.isicathamiya, HERITAGE_ACTIVITY_SOURCES.isicathamiyaCompetition],
      },
      {
        title: 'Riel / Ikhapara',
        context: 'Leliefontein · Namaqualand, Northern Cape',
        description: 'South African History Online’s Leliefontein entry describes a Namaqualand-specific account, including the Nama term Ikhapara and the dance’s local influences. Follow current community-led accounts for fuller context.',
        sources: [HERITAGE_ACTIVITY_SOURCES.riel],
      },
    ],
    sources: [HERITAGE_ACTIVITY_SOURCES.sahraLivingHeritage],
  },
  {
    id: 'rituals-and-ceremony',
    title: 'Ritual, ceremony and social practice',
    kicker: 'Community · protocol · continuity',
    icon: 'living',
    summary: 'Ceremonies and social practices have their own custodians, meanings and protocols. Some knowledge is private or culturally restricted; do not assume every practice is for public viewing or recording.',
    examples: [
      {
        title: 'uMkhosi woMhlanga',
        context: 'Zulu royal cultural ceremony · KwaZulu-Natal',
        description: 'The provincial department’s 2026 account locates the ceremony at eMashobeni Royal Palace. Organisers and custodians determine what is public, how to participate and whether recording is appropriate.',
        sources: [HERITAGE_ACTIVITY_SOURCES.umkhosiWomhlanga],
      },
      {
        title: 'Lake Fundudzi',
        context: 'Vha Venda · Limpopo',
        description: 'SAHRA records the sacred Venda site’s association with living heritage, folklore and ceremonial practice. Respect local custodians and access protocols; this guide does not reproduce restricted knowledge.',
        sources: [HERITAGE_ACTIVITY_SOURCES.lakeFundudzi],
      },
    ],
    sources: [HERITAGE_ACTIVITY_SOURCES.sahraLivingHeritage],
  },
  {
    id: 'festivals-and-gatherings',
    title: 'Festivals, markets and public gatherings',
    kicker: 'Many arts · shared spaces',
    icon: 'festival',
    summary: 'Festivals bring artists, audiences, makers, food and public performance together. Each programme is one edition’s snapshot, not a complete account of its communities or practices.',
    examples: [
      {
        title: 'MACUFE',
        context: 'Mangaung / Bloemfontein · Free State',
        description: 'A Free State department release dated 19 June 2026 scheduled that year’s MACUFE for 3–13 September and listed drama, dance, theatre, film, literature, poetry and music. These are past programme details, not a current listing.',
        sources: [HERITAGE_ACTIVITY_SOURCES.macufe],
      },
      {
        title: 'National Arts Festival',
        context: 'Makhanda · Eastern Cape',
        description: 'The festival’s own overview describes work across theatre, dance, music, poetry, visual art, comedy and other forms. Its curated and open-access programmes change by edition.',
        sources: [HERITAGE_ACTIVITY_SOURCES.nationalArtsFestival],
      },
      {
        title: 'Tweede Nuwe Jaar / Kaapse Klopse',
        context: 'Cape Town · community performance and memory',
        description: 'Cape Town’s living minstrel tradition is rooted in specific local histories. See the Cape Town guide for community, music and historical sources.',
        sources: [HERITAGE_ACTIVITY_SOURCES.capeMinstrels],
      },
    ],
    sources: [HERITAGE_ACTIVITY_SOURCES.sahraLivingHeritage],
  },
  {
    id: 'craftsmanship',
    title: 'Craft, adornment and skilled making',
    kicker: 'Materials · technique · makers',
    icon: 'design',
    summary: 'Making includes learned skills and contemporary work. A museum collection documents particular objects and provenance; one object should not stand for an entire community.',
    examples: [
      {
        title: 'Eastern Cape beadwork and KwaNdebele regalia',
        context: 'Distinct makers, periods and collections',
        description: 'Iziko’s African Art collection records Eastern Cape beadwork and KwaNdebele regalia as separate collection contexts, rather than a single, interchangeable style.',
        sources: [HERITAGE_ACTIVITY_SOURCES.izikoAfricanArt],
      },
      {
        title: 'Basketry and indigenous ceramics',
        context: 'Southern African material culture',
        description: 'Iziko’s Social History Centre describes collections of basketry, indigenous ceramics, clothing and other material culture from across southern Africa.',
        sources: [HERITAGE_ACTIVITY_SOURCES.izikoSocialHistory],
      },
      {
        title: 'Pottery and ceramics',
        context: 'Khoekhoe pottery, rural potters and contemporary artists',
        description: 'Iziko’s ceramics collection spans early Khoekhoe pottery and work by rural, studio and contemporary makers.',
        sources: [HERITAGE_ACTIVITY_SOURCES.izikoCeramics],
      },
    ],
    sources: [],
  },
  {
    id: 'foodways',
    title: 'Foodways, farming and shared work',
    kicker: 'Growing · gathering · preparing',
    icon: 'living',
    summary: 'Food heritage can include farming and gathering, seasonal knowledge, preparation, preservation and sharing. Recipes and meanings vary between households and communities.',
    examples: [
      {
        title: 'Amadiba food systems and ilima',
        context: 'Mpondoland · Eastern Cape Wild Coast',
        description: 'Research with Amadiba community partners records growing and gathering, seasonal foods, storage and ilima—neighbours working together on tasks such as ploughing or weeding.',
        sources: [HERITAGE_ACTIVITY_SOURCES.amadibaFoodways],
      },
      {
        title: 'Ting ya mabele',
        context: 'Fermented sorghum porridge · Tswana foodways',
        description: 'Research on sorghum foodways describes ting ya mabele as a fermented sorghum porridge made by Tswana people. This is a specific example, not a national recipe.',
        sources: [HERITAGE_ACTIVITY_SOURCES.tingYaMabele],
      },
      {
        title: 'Sorghum and umqombothi',
        context: 'Home brewing and special occasions · practices vary',
        description: 'Research documents sorghum’s role in traditional beer and foodways. Ingredients, preparation and meanings differ; this is cultural context, not brewing or health advice.',
        sources: [HERITAGE_ACTIVITY_SOURCES.tingYaMabele],
      },
    ],
    sources: [],
  },
  {
    id: 'land-and-knowledge',
    title: 'Knowledge of land, plants and seasons',
    kicker: 'Ecology · language · stewardship',
    icon: 'landscape',
    summary: 'Knowledge of nature is specific to place, language and knowledge holders. These examples describe named relationships; they are not a generic template for Indigenous knowledge.',
    examples: [
      {
        title: 'ǂKhomani cultural landscape',
        context: 'Kalahari · Northern Cape',
        description: 'UNESCO describes ǂKhomani and related San knowledge of plants and the veld, cultural practices and a worldview connecting people, wildlife and land. The listing also notes active reclamation of knowledge and practice today.',
        sources: [HERITAGE_ACTIVITY_SOURCES.khomaniLandscape],
      },
      {
        title: 'Medicinal-plant stewardship',
        context: 'Traditional healers and muthi gatherers · Mpumalanga',
        description: 'A 2020 SANBI account describes a conservation collaboration with traditional healers and muthi gatherers on sustainable management of medicinal plants. It is not medical advice.',
        sources: [HERITAGE_ACTIVITY_SOURCES.sanbiMedicinalPlants],
      },
    ],
    sources: [],
  },
  {
    id: 'games-and-play',
    title: 'Games, play and physical skill',
    kicker: 'Indigenous Games · nine named festival codes',
    icon: 'sport',
    summary: 'A 2015 South African Government account of the Indigenous Games Festival names nine codes. It is a programme-specific list, not an inventory of games played across South Africa; names and local forms can vary.',
    games: SOUTH_AFRICAN_INDIGENOUS_GAMES,
    examples: [],
    sources: [HERITAGE_ACTIVITY_SOURCES.indigenousGames],
  },
];
