export const HISTORY_SOURCES = {
  governmentHistory: {
    label: 'South African Government · History',
    href: 'https://www.gov.za/about-sa/history',
  },
  preColonialHistory: {
    label: 'South African History Online · Pre-colonial history of Southern Africa',
    href: 'https://sahistory.org.za/article/pre-colonial-history-southern-africa',
  },
  timelinePre1500: {
    label: 'South African History Online · General timeline, pre-1500',
    href: 'https://sahistory.org.za/article/general-south-african-history-timeline-pre-1500',
  },
  liberationStruggle: {
    label: 'South African History Online · Liberation struggle',
    href: 'https://sahistory.org.za/article/liberation-struggle-south-africa',
  },
  livingHeritage: {
    label: 'SAHRA · About and living heritage',
    href: 'https://www.sahra.org.za/about/',
  },
  capeTownHistory: {
    label: 'City of Cape Town · Our history and heritage',
    href: 'https://www.capetown.gov.za/local-and-communities/heritage-and-the-community/our-history-and-heritage/what-is-our-history/',
  },
  capeMinstrels: {
    label: 'South African History Online · Cape Minstrels and Tweede Nuwe Jaar',
    href: 'https://sahistory.org.za/article/cape-minstrels-origins-and-evolution-tweede-nuwe-jaar-second-new-year-cape',
  },
  apartheidHistory: {
    label: 'South African History Online · A history of Apartheid in South Africa',
    href: 'https://sahistory.org.za/article/history-apartheid-south-africa',
  },
  districtSix: {
    label: 'District Six Museum · Reminiscence Theatre Project',
    href: 'https://www.districtsix.co.za/project/reminiscence-theatre-project/',
  },
  boKaapMuseum: {
    label: 'Iziko Museums · Bo-Kaap Museum',
    href: 'https://www.iziko.org.za/museums/bo-kaap-museum/',
  },
  signLanguageAmendment: {
    label: 'Government Gazette · Constitution Eighteenth Amendment Act 3 of 2023',
    href: 'https://www.justice.gov.za/constitution/docs/2023-003-Constitution18thAmendment-gg49041-GoN3730-27Jul2023.pdf',
  },
  signLanguageCommencement: {
    label: 'South African Government · Proclamation Notice 321 of 2026 (commencement)',
    href: 'https://www.gov.za/sites/default/files/gcis_document/202607/54901gon321.pdf',
  },
  unescoSouthAfrica: {
    label: 'UNESCO World Heritage Centre · South Africa',
    href: 'https://whc.unesco.org/en/statesparties/za/',
  },
};

export const SOUTH_AFRICAN_OFFICIAL_LANGUAGES = [
  { id: 'sepedi', name: 'Sepedi', kind: 'spoken language' },
  { id: 'sesotho', name: 'Sesotho', kind: 'spoken language' },
  { id: 'setswana', name: 'Setswana', kind: 'spoken language' },
  { id: 'siswati', name: 'siSwati', kind: 'spoken language' },
  { id: 'tshivenda', name: 'Tshivenda', kind: 'spoken language' },
  { id: 'xitsonga', name: 'Xitsonga', kind: 'spoken language' },
  { id: 'afrikaans', name: 'Afrikaans', kind: 'spoken language' },
  { id: 'sas', name: 'South African Sign Language', kind: 'sign language' },
  { id: 'english', name: 'English', kind: 'spoken language' },
  { id: 'isindebele', name: 'isiNdebele', kind: 'spoken language' },
  { id: 'isixhosa', name: 'isiXhosa', kind: 'spoken language' },
  { id: 'isizulu', name: 'isiZulu', kind: 'spoken language' },
];

export const OFFICIAL_LANGUAGE_SOURCES = [
  HISTORY_SOURCES.signLanguageAmendment,
  HISTORY_SOURCES.signLanguageCommencement,
];

/**
 * A source-linked orientation timeline, not a definitive periodisation.
 * Periods overlap and South Africa's modern borders do not map neatly onto
 * older societies, languages, routes or community histories.
 */
export const SOUTH_AFRICAN_TIMELINE = [
  {
    id: 'deep-time',
    period: 'c. 3.6 billion–100,000 years ago',
    title: 'Deep time and human origins',
    summary: 'Fossils in the region preserve evidence about early hominins and the long story of human origins in Africa. Modern humans have lived in southern Africa for over 100,000 years; these histories pre-date any modern national border.',
    tags: ['deep time', 'fossils', 'human origins', 'archaeology', 'Gauteng', 'Limpopo', 'North West'],
    sources: [HISTORY_SOURCES.governmentHistory, HISTORY_SOURCES.timelinePre1500, { label: 'UNESCO · Fossil Hominid Sites of South Africa', href: 'https://whc.unesco.org/en/list/915/' }],
  },
  {
    id: 'early-communities',
    period: 'Deep past – c. 900 CE',
    title: 'San, Khoekhoe and farming communities',
    summary: 'San hunter-gatherer histories, Khoekhoe pastoralist histories and the histories of farming and iron-working communities are distinct, deep and continuing. Rock art, oral histories, archaeology and living knowledge each preserve different parts of the record.',
    tags: ['San', 'Khoekhoe', 'rock art', 'pastoralism', 'farming', 'ironworking', 'living heritage'],
    sources: [HISTORY_SOURCES.governmentHistory, HISTORY_SOURCES.preColonialHistory, HISTORY_SOURCES.livingHeritage],
  },
  {
    id: 'mapungubwe',
    period: 'c. 900–1300 CE',
    title: 'Mapungubwe and long-distance trade',
    summary: 'At the Limpopo–Shashe confluence, Mapungubwe developed into a powerful kingdom with layered settlements, political structures and trade connections reaching through the East African coast toward Asia. It was part of a much wider southern African world.',
    tags: ['Mapungubwe', 'Limpopo', 'trade', 'archaeology', 'kingdoms', 'gold', 'ivory'],
    sources: [HISTORY_SOURCES.unescoSouthAfrica, { label: 'UNESCO · Mapungubwe Cultural Landscape', href: 'https://whc.unesco.org/en/list/1099/' }, HISTORY_SOURCES.preColonialHistory],
  },
  {
    id: 'regional-polities',
    period: 'c. 1300–1800 · overlapping regional histories',
    title: 'Many societies, routes and polities',
    summary: 'Across the region, communities built and reshaped political systems, settlements, trade routes, languages and cultural practices. Nguni-, Sotho-Tswana-, Venda-, Tsonga-speaking and other communities have their own histories; no single storyline explains them all.',
    tags: ['Nguni', 'Sotho-Tswana', 'Venda', 'Tsonga', 'kingdoms', 'migration', 'oral history'],
    sources: [HISTORY_SOURCES.preColonialHistory, HISTORY_SOURCES.timelinePre1500, HISTORY_SOURCES.governmentHistory],
  },
  {
    id: 'colonial-cape',
    period: '1500s–1838 · uneven across regions',
    title: 'Colonial expansion, slavery and resistance',
    summary: 'European maritime contact preceded the Dutch East India Company settlement at Table Bay in 1652. Colonial rule expanded unevenly; slavery at the Cape, dispossession and frontier conflict reshaped lives, while African and enslaved communities resisted, adapted and preserved knowledge. Slavery was abolished in 1834 and the apprenticeship period ended in 1838.',
    tags: ['colonialism', 'Cape Town', 'slavery', 'Cape', 'resistance', 'Khoekhoe', 'San'],
    sources: [HISTORY_SOURCES.governmentHistory, { label: 'City of Cape Town · Our history', href: 'https://www.capetown.gov.za/local-and-communities/heritage-and-the-community/our-history-and-heritage/what-is-our-history/' }, HISTORY_SOURCES.liberationStruggle],
  },
  {
    id: 'nineteenth-century',
    period: 'c. 1795–1910 · regional timelines overlap',
    title: 'State-building, resistance and the mineral revolution',
    summary: 'The nineteenth century brought African state-building, shifting colonial borders, land dispossession, resistance and labour migration. Diamond discoveries near Kimberley in 1867 and gold on the Witwatersrand in 1886 transformed work and politics. Historians debate broad labels and causes such as “Mfecane”; local histories deserve their own context.',
    tags: ['Moshoeshoe', 'Zulu', 'Xhosa', 'Basotho', 'mineral revolution', 'diamonds', 'gold', 'resistance'],
    sources: [HISTORY_SOURCES.governmentHistory, HISTORY_SOURCES.preColonialHistory, HISTORY_SOURCES.liberationStruggle],
  },
  {
    id: 'union-and-opposition',
    period: '1910–1948',
    title: 'Union, segregation and organised opposition',
    summary: 'The 1910 Union joined four colonies but entrenched political exclusion. People organised across communities through petitions, labour action, campaigns and cultural work. The South African Native National Congress (later the ANC) was founded in 1912; the 1913 Land Act deepened dispossession.',
    tags: ['Union of South Africa', '1910', '1912', '1913 Land Act', 'labour', 'resistance'],
    sources: [HISTORY_SOURCES.governmentHistory, HISTORY_SOURCES.liberationStruggle],
  },
  {
    id: 'apartheid-resistance',
    period: '1948–1990',
    title: 'Apartheid and many liberation struggles',
    summary: 'From 1948, apartheid made racial segregation and discrimination a central state programme. Resistance included community organising, workers’ and women’s movements, student action, Black Consciousness and liberation movements. The Freedom Charter (1955), Sharpeville (1960) and the Soweto uprising (1976) are among many pivotal moments.',
    tags: ['apartheid', 'Freedom Charter', 'Sharpeville', 'Soweto uprising', 'Black Consciousness', 'liberation'],
    sources: [HISTORY_SOURCES.governmentHistory, HISTORY_SOURCES.liberationStruggle, { label: 'South African History Online · History of apartheid', href: 'https://sahistory.org.za/article/history-apartheid-south-africa' }],
  },
  {
    id: 'transition',
    period: '1990–1996',
    title: 'Negotiation, elections and a new constitutional order',
    summary: 'The unbanning of political organisations and negotiations opened a difficult transition. On 27 April 1994, South Africa held its first democratic election in which adults of all races could vote. The 1996 Constitution established the current constitutional framework.',
    tags: ['1990', '1994', 'democracy', 'Constitution', 'elections', 'reconciliation'],
    sources: [HISTORY_SOURCES.governmentHistory, HISTORY_SOURCES.liberationStruggle, { label: 'South African History Online · Timeline of democracy', href: 'https://sahistory.org.za/article/timeline-20-years-democracy-1994-2014' }],
  },
  {
    id: 'living-now',
    period: '1994–today · living and changing',
    title: 'Democracy and living heritage now',
    summary: 'Heritage is not frozen in the past. Languages, performance, oral history, ritual, popular memory, craft skills and indigenous knowledge continue to change through the people and communities who practise and carry them. South African Sign Language became the country’s 12th official language on 26 June 2026, when the Constitution Eighteenth Amendment Act 3 of 2023 came into operation.',
    tags: ['living heritage', 'languages', 'South African Sign Language', 'community', 'craft', 'oral history'],
    sources: [HISTORY_SOURCES.livingHeritage, HISTORY_SOURCES.signLanguageAmendment, HISTORY_SOURCES.signLanguageCommencement],
  },
];

/** Curated entry points only; each province has much more than this card can hold. */
export const SOUTH_AFRICAN_PROVINCES = [
  {
    id: 'eastern-cape',
    name: 'Eastern Cape',
    short: 'EC',
    focus: 'Liberation heritage and deep coastal history',
    detail: 'UNESCO’s Mandela Legacy property includes Mqhekezweni and sites connected with the University of Fort Hare and ZK Mathews House. Cape Floral Region protected areas also extend into this province.',
    tags: ['Mandela Legacy Sites', 'University of Fort Hare', 'Cape Floral Region', 'Eastern Cape'],
    sources: [{ label: 'UNESCO · Nelson Mandela Legacy Sites', href: 'https://whc.unesco.org/en/list/1676/' }, { label: 'UNESCO · Cape Floral Region', href: 'https://whc.unesco.org/en/list/1007/' }],
  },
  {
    id: 'free-state',
    name: 'Free State',
    short: 'FS',
    focus: 'Open landscapes and a shared geological landmark',
    detail: 'The Vredefort Dome is a UNESCO World Heritage geological site in the wider Free State–North West region. Waaihoek is among the Mandela Legacy sites.',
    tags: ['Vredefort Dome', 'Waaihoek', 'geology', 'liberation heritage'],
    sources: [{ label: 'UNESCO · Vredefort Dome', href: 'https://whc.unesco.org/en/list/1162/' }, { label: 'UNESCO · Nelson Mandela Legacy Sites', href: 'https://whc.unesco.org/en/list/1676/' }],
  },
  {
    id: 'gauteng',
    name: 'Gauteng',
    short: 'GP',
    focus: 'Fossils, city-making and liberation memory',
    detail: 'The Cradle of Humankind fossil property and Mandela Legacy sites such as Constitution Hill, Walter Sisulu Square and the Union Buildings offer different windows into deep time and modern political history.',
    tags: ['Cradle of Humankind', 'Constitution Hill', 'Walter Sisulu Square', 'Johannesburg', 'Pretoria'],
    sources: [{ label: 'UNESCO · Fossil Hominid Sites of South Africa', href: 'https://whc.unesco.org/en/list/915/' }, { label: 'UNESCO · Nelson Mandela Legacy Sites', href: 'https://whc.unesco.org/en/list/1676/' }],
  },
  {
    id: 'kwazulu-natal',
    name: 'KwaZulu-Natal',
    short: 'KZN',
    focus: 'Coast, wetlands, mountains and living histories',
    detail: 'UNESCO-listed iSimangaliso and the uKhahlamba–Drakensberg Park connect rich ecological landscapes with cultural heritage. Sibhudu Cave is one of the Pleistocene occupation sites in the province.',
    tags: ['iSimangaliso', 'Drakensberg', 'Sibhudu Cave', 'coast', 'rock art'],
    sources: [{ label: 'UNESCO · iSimangaliso–Maputo', href: 'https://whc.unesco.org/en/list/914/' }, { label: 'UNESCO · Maloti-Drakensberg Park', href: 'https://whc.unesco.org/en/list/985/' }, { label: 'UNESCO · Pleistocene Occupation Sites', href: 'https://whc.unesco.org/en/list/1723/' }],
  },
  {
    id: 'limpopo',
    name: 'Limpopo',
    short: 'LP',
    focus: 'Mapungubwe and borderland connections',
    detail: 'The Mapungubwe Cultural Landscape sits at the Limpopo–Shashe confluence near present-day borders with Botswana and Zimbabwe. It preserves evidence of a major African kingdom and long-distance trade.',
    tags: ['Mapungubwe', 'Limpopo', 'trade', 'kingdom', 'archaeology'],
    sources: [{ label: 'UNESCO · Mapungubwe Cultural Landscape', href: 'https://whc.unesco.org/en/list/1099/' }, HISTORY_SOURCES.preColonialHistory],
  },
  {
    id: 'mpumalanga',
    name: 'Mpumalanga',
    short: 'MP',
    focus: 'Ancient geology and contemporary communities',
    detail: 'The Barberton Makhonjwa Mountains preserve some of the oldest volcanic and sedimentary rock sequences on Earth, dating to 3.6–3.25 billion years ago.',
    tags: ['Barberton Makhonjwa Mountains', 'geology', 'living heritage'],
    sources: [{ label: 'UNESCO · Barberton Makhonjwa Mountains', href: 'https://whc.unesco.org/en/list/1575/' }, HISTORY_SOURCES.unescoSouthAfrica],
  },
  {
    id: 'northern-cape',
    name: 'Northern Cape',
    short: 'NC',
    focus: 'Kalahari, Richtersveld and living San heritage',
    detail: 'The ǂKhomani Cultural Landscape and Richtersveld Cultural and Botanical Landscape recognise distinct cultural landscapes shaped by local knowledge, livelihood and relationships with place.',
    tags: ['ǂKhomani San', 'Richtersveld', 'Nama', 'Kalahari', 'cultural landscape'],
    sources: [{ label: 'UNESCO · ǂKhomani Cultural Landscape', href: 'https://whc.unesco.org/en/list/1545/' }, { label: 'UNESCO · Richtersveld Cultural and Botanical Landscape', href: 'https://whc.unesco.org/en/list/1265/' }],
  },
  {
    id: 'north-west',
    name: 'North West',
    short: 'NW',
    focus: 'Taung fossils and the Vredefort landscape',
    detail: 'The Taung Skull Fossil Site is part of the UNESCO Fossil Hominid Sites of South Africa property. Vredefort Dome is a shared geological landscape along the provincial boundary.',
    tags: ['Taung', 'fossils', 'Vredefort Dome', 'archaeology'],
    sources: [{ label: 'UNESCO · Fossil Hominid Sites of South Africa', href: 'https://whc.unesco.org/en/list/915/' }, { label: 'UNESCO · Vredefort Dome', href: 'https://whc.unesco.org/en/list/1162/' }],
  },
  {
    id: 'western-cape',
    name: 'Western Cape',
    short: 'WC',
    focus: 'Cape Town, slavery memory, music and festivals',
    detail: 'Table Mountain (Hoerikwaggo), Robben Island, District Six, the Cape Floral Region and living traditions such as Tweede Nuwe Jaar hold very different stories. Cape Town’s event calendar spans community, arts and music festivals.',
    tags: ['Table Mountain', 'Hoerikwaggo', 'Robben Island', 'District Six', 'Cape Town', 'Kaapse Klopse', 'Cape Floral Region'],
    sources: [{ label: 'SANParks · Table Mountain natural and cultural history', href: 'https://www.sanparks.org/parks/table-mountain/explore/natural-cultural-history' }, { label: 'UNESCO · Robben Island', href: 'https://whc.unesco.org/en/list/916/' }, { label: 'City of Cape Town · Our history', href: 'https://www.capetown.gov.za/local-and-communities/heritage-and-the-community/our-history-and-heritage/what-is-our-history/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
];

export const CAPE_TOWN_CULTURE = [
  {
    id: 'kaapse-klopse',
    name: 'Kaapse Klopse, Tweede Nuwe Jaar and Cape music',
    focus: 'Community performance · music · memory',
    summary: 'Cape Town’s minstrel troupes, Malay choirs and Christmas bands belong to a living, locally specific tradition. Its histories include slavery and emancipation, troupe development and complex minstrel influences; no single origin story captures it. The troupes and communities who carry it continue to shape the tradition today.',
    sources: [HISTORY_SOURCES.capeMinstrels, HISTORY_SOURCES.capeTownHistory, HISTORY_SOURCES.districtSix],
  },
  {
    id: 'bo-kaap',
    name: 'Bo-Kaap and Cape Muslim histories',
    focus: 'Neighbourhood · faith · architecture · everyday life',
    summary: 'Bo-Kaap is a lived neighbourhood with a layered history, not just a backdrop of brightly painted houses. Iziko’s museum interprets Cape Muslim family and community histories within a wider social and political context.',
    sources: [HISTORY_SOURCES.boKaapMuseum, HISTORY_SOURCES.capeTownHistory],
  },
  {
    id: 'district-six',
    name: 'District Six and memory in the city',
    focus: 'Forced removals · oral history · community memory',
    summary: 'District Six’s people, music, work and neighbourhood life were targeted by apartheid forced removals. The museum’s projects make memory and residents’ accounts part of how this city is understood now.',
    sources: [HISTORY_SOURCES.districtSix, HISTORY_SOURCES.apartheidHistory, HISTORY_SOURCES.capeTownHistory],
  },
];

export const KASI_STYLE_GUIDES = [
  {
    id: 'pantsula',
    name: 'Pantsula',
    timeframe: 'Roots described in the 1950s–60s; established as a movement by the 1970s',
    summary: 'A changing township dance and style movement connecting music, language, dress and everyday life. Crews and places develop their own looks; there is no single uniform that represents every Pantsula dancer.',
    tags: ['dance', 'fashion', 'township', 'Johannesburg', 'identity'],
    sources: [{ label: 'Fowler Museum at UCLA · Pantsula 4 LYF', href: 'https://fowler.ucla.edu/a-look-back-pantsula-4-lyf-popular-dance-and-fashion-in-johannesburg/' }, { label: 'The Guardian · Pantsula dance and politics', href: 'https://www.theguardian.com/stage/2018/oct/08/pantsula-dance-south-africa-via-kanana' }],
  },
  {
    id: 'kwaito',
    name: 'Kwaito',
    timeframe: 'Post-apartheid youth music scene · especially the 1990s onward',
    summary: 'Kwaito is a South African music movement with its own histories, sounds and local meanings. It is not a synonym for all township music or for a single clothing style.',
    tags: ['music', 'post-apartheid', 'youth culture', 'streetwear'],
    sources: [{ label: 'Gavin Steingo · South African music after apartheid: Kwaito, the “Party Politic” and the appropriation of gold as a sign of success', href: 'https://collaborate.princeton.edu/en/publications/south-african-music-after-apartheid-kwaito-the-party-politic-and-/' }, { label: 'Tuulikki Pietilä · The emergence of a “Kwaito nation”', href: 'https://www.tandfonline.com/doi/abs/10.1080/03007766.2011.634097' }],
  },
  {
    id: 'izikhothane',
    name: 'Izikhothane / ukukhothana',
    timeframe: 'Researchers trace the practice to c. 2005 in the East Rand; exact origins are unsettled',
    summary: 'A youth subculture often reduced in headlines to conspicuous consumption. Research connects its style and performance to longer histories of fashion, labour, inequality and self-expression; read community and academic accounts rather than treating it as a stereotype.',
    tags: ['fashion', 'East Rand', 'youth culture', 'identity', 'research'],
    sources: [{ label: 'The Conversation · Izikhothane: a deeper history', href: 'https://theconversation.com/izikhothane-a-deeper-history-of-a-south-african-youth-subculture-where-luxury-items-are-trashed-214164' }],
  },
  {
    id: 'amabhinca',
    name: 'Amabhinca / Mabhinca',
    timeframe: 'Contemporary Zulu subculture · no single origin date established here',
    summary: 'A contemporary style and identity formation linked in research and reporting to Zulu music, dress and public life. The term and its use are contextual; consult the people and sources documenting the movement.',
    tags: ['Zulu', 'contemporary', 'music', 'dress', 'identity'],
    sources: [{ label: 'African Identities · Amabhinca subculture study', href: 'https://www.tandfonline.com/doi/full/10.1080/14725843.2024.2324108' }, { label: 'The Purpose · Amabhinca and Maskandi', href: 'https://thepurpose.co.za/history-repeats-itself-as-amabhinca-continues-to-fly-high-flag-of-maskandi/' }],
  },
];

export const CAPE_TOWN_FESTIVALS = [
  {
    id: 'tweede-nuwe-jaar',
    name: 'Tweede Nuwe Jaar · Kaapse Klopse',
    season: 'January · current date, route and venue vary',
    description: 'A living Cape Town tradition of minstrel troupes and community celebration. Its histories include slavery, emancipation, troupe development and complex minstrel influences; no single origin story captures it. The troupes and communities who carry it are part of the story now.',
    tags: ['Cape Town', 'Kaapse Klopse', 'minstrels', 'living heritage', 'January'],
    sources: [HISTORY_SOURCES.capeMinstrels, HISTORY_SOURCES.capeTownHistory, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
  {
    id: 'cape-town-jazz',
    name: 'Cape Town International Jazz Festival',
    season: 'Usually March · confirm with the organiser',
    description: 'A major live-music gathering with local and international artists. The City’s event guide describes it as part of Cape Town’s March calendar.',
    tags: ['Cape Town', 'jazz', 'music', 'March'],
    sources: [{ label: 'Cape Town International Jazz Festival · Official site', href: 'https://www.capetownjazzfest.com/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
  {
    id: 'cape-town-carnival',
    name: 'Cape Town Carnival',
    season: 'Usually March · confirm with the organiser',
    description: 'A public street celebration built with performers and creative groups from Cape Town and the Western Cape.',
    tags: ['Cape Town', 'carnival', 'dance', 'performing arts', 'March'],
    sources: [{ label: 'Cape Town Carnival · Official site', href: 'https://capetowncarnival.com/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
  {
    id: 'suidoosterfees',
    name: 'Suidoosterfees',
    season: 'Usually April–May · confirm with the organiser',
    description: 'Cape Town performing arts, music, theatre, comedy and creative work. Check the programme for current venues and language offerings.',
    tags: ['Cape Town', 'arts', 'theatre', 'music', 'April', 'May'],
    sources: [{ label: 'Suidoosterfees · Official site', href: 'https://suidoosterfees.com/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
  {
    id: 'encounters',
    name: 'Encounters South African International Documentary Festival',
    season: 'Usually June · confirm with the organiser',
    description: 'A documentary-film festival connecting screenings, filmmakers and audiences across South Africa.',
    tags: ['Cape Town', 'documentary', 'film', 'June'],
    sources: [{ label: 'Encounters · Official site', href: 'https://www.encounters.co.za/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
  {
    id: 'funny-festival',
    name: 'Jive Cape Town Funny Festival',
    season: 'Usually June–July · confirm with the organiser',
    description: 'A winter festival of local and international comedy and variety performance at Cape Town venues.',
    tags: ['Cape Town', 'comedy', 'performance', 'June', 'July'],
    sources: [{ label: 'Cape Town Funny Festival · Official site', href: 'https://funnyfestival.co.za/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
  {
    id: 'mitchells-plain-festival',
    name: 'Mitchells Plain Festival',
    season: 'Usually November–December · confirm with the organiser',
    description: 'A community-rooted Cape Town festival with local performers and a platform for small businesses and makers.',
    tags: ['Cape Town', 'Mitchells Plain', 'community', 'music', 'markets'],
    sources: [{ label: 'Mitchells Plain Festival · Official site', href: 'https://www.mitchellsplainfestival.com/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
  {
    id: 'festive-lights',
    name: 'Cape Town Festive Lights Switch-on',
    season: 'Usually December · confirm with the City',
    description: 'A public city-centre gathering that opens Cape Town’s festive season with music and community events.',
    tags: ['Cape Town', 'Grand Parade', 'music', 'community', 'December'],
    sources: [{ label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }, { label: 'Events in Cape Town · City events directory', href: 'https://eventsincapetown.com/' }],
  },
  {
    id: 'design-indaba',
    name: 'Design Indaba',
    season: 'Usually February–March · confirm with the organiser',
    description: 'A Cape Town design gathering connecting creative work, ideas and practitioners from South Africa and further afield.',
    tags: ['Cape Town', 'design', 'creative industries', 'February', 'March'],
    sources: [{ label: 'Design Indaba · Official site', href: 'https://www.designindaba.com/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
  {
    id: 'cape-town-summer-market',
    name: 'Cape Town Summer Market',
    season: 'Usually December · confirm with the organiser',
    description: 'A summer market with local makers, crafts, food and live entertainment in the Company’s Garden.',
    tags: ['Cape Town', 'makers', 'craft', 'market', 'December'],
    sources: [{ label: 'Events in Cape Town · Cape Town Summer Market', href: 'https://eventsincapetown.com/events/my-cape-town-market/' }, { label: 'City of Cape Town · Signature events', href: 'https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/' }],
  },
];

export const HERITAGE_DISCOVERY_RESOURCES = [
  {
    id: 'sahra',
    name: 'SAHRA and SAHRIS',
    description: 'Start with South Africa’s heritage authority and the national heritage-resources information system. Confirm that you are on the current SAHRIS platform before relying on an old archive link.',
    href: 'https://www.sahra.org.za/',
    kind: 'Heritage records',
  },
  {
    id: 'saho',
    name: 'South African History Online',
    description: 'Browse curated history articles, timelines, biographies and learning resources; use the references and archives attached to each topic.',
    href: 'https://sahistory.org.za/',
    kind: 'History and learning',
  },
  {
    id: 'unesco',
    name: 'UNESCO World Heritage Centre · South Africa',
    description: 'See the country’s listed cultural, natural and mixed World Heritage properties and the descriptions maintained by UNESCO.',
    href: HISTORY_SOURCES.unescoSouthAfrica.href,
    kind: 'World Heritage',
  },
  {
    id: 'government-provinces',
    name: 'South African Government · Provinces',
    description: 'Official overview of South Africa’s nine provinces and their administrative information.',
    href: 'https://www.gov.za/provinces',
    kind: 'Regional starting point',
  },
];

export const CULTURE_SPACE_PRACTICES = [
  {
    id: 'source-first',
    title: 'Start with sources',
    description: 'Guides link to museums, archives, researchers, official event organisers and learning material—not just unsourced summaries.',
  },
  {
    id: 'many-voices',
    title: 'Keep stories distinct',
    description: 'Language, place, era and community matter. A national overview should open doors, not flatten difference into one “South African” story.',
  },
  {
    id: 'living-culture',
    title: 'Treat heritage as living',
    description: 'Heritage practices, styles and community life change through the people who carry them. We point readers to living sources and name the limits of a short guide.',
  },
  {
    id: 'trust-and-commerce',
    title: 'Make buying clearer',
    description: 'Products, sourcing and availability need transparent details. A cultural association should never be guessed from appearance alone.',
  },
];
