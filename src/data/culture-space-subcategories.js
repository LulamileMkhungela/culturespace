/**
 * Researched cultural movements shown as subcategories beneath Culture Space.
 * Timeline entries describe the movement's documented history, not the
 * manufacture date of an individual product. A result is returned only when
 * the catalogue explicitly tags it with the corresponding movement.
 */
export const CULTURE_SPACE_SUBCATEGORIES = [
  {
    id: 'pantsula',
    label: 'Pantsula',
    aliases: ['Amapantsula'],
    tags: ['pantsula', 'amapantsula'],
    history: 'Pantsula roots are described in the 1950s–60s; it was established by the 1970s and became a dominant township youth culture in the 1980s.',
    sources: [
      {
        label: 'Impilo Mapantsula, Pantsula: A Dance, a Culture, a Way of Life',
        url: 'https://lifeinprogress.ch/assets/Uploads/PANTSULA-1-WEB-VERSION.pdf',
      },
      {
        label: 'Fowler Museum at UCLA, Pantsula 4 LYF',
        url: 'https://fowler.ucla.edu/a-look-back-pantsula-4-lyf-popular-dance-and-fashion-in-johannesburg/',
      },
      {
        label: 'The Guardian, Via Kanana: Pantsula dance in South Africa',
        url: 'https://www.theguardian.com/stage/2018/oct/08/pantsula-dance-south-africa-via-kanana',
      },
    ],
    timeline: [
      {
        value: 'period:pantsula-roots',
        label: '1950s–60s · Pantsula roots',
        note: 'Sources place early roots in the 1950s–60s; historical accounts differ on the exact emergence.',
        sources: ['Impilo Mapantsula, Pantsula: A Dance, a Culture, a Way of Life', 'The Guardian, Via Kanana: Pantsula dance in South Africa'],
      },
      {
        value: 'period:pantsula-established',
        label: '1970s · Pantsula established',
        note: 'The Fowler Museum describes Pantsula as an established township subculture from the 1970s.',
        sources: ['Fowler Museum at UCLA, Pantsula 4 LYF'],
      },
      {
        value: 'period:pantsula-dominant',
        label: '1980s · Pantsula becomes a dominant youth culture',
        note: 'The Fowler Museum describes Pantsula as dominant in township youth culture by the 1980s.',
        sources: ['Fowler Museum at UCLA, Pantsula 4 LYF'],
      },
    ],
  },
  {
    id: 'kwaito',
    label: 'Kwaito',
    aliases: ['Kwaito culture', 'AmaKwaitos'],
    tags: ['kwaito', 'amakwaitos'],
    history: 'Kwaito music and youth culture became prominent in post-apartheid South Africa; research describes a broad cultural formation rather than a single start year.',
    sources: [
      {
        label: 'Gavin Steingo, Popular Music and Society (2005)',
        url: 'https://collaborate.princeton.edu/en/publications/south-african-music-after-apartheid-kwaito-the-party-politic-and-/',
      },
      {
        label: 'Tuulikki Pietilä, Body Politic: The Emergence of a “Kwaito Nation” in South Africa',
        url: 'https://www.tandfonline.com/doi/abs/10.1080/03007766.2011.634097',
      },
    ],
    timeline: [
      {
        value: 'period:kwaito-postapartheid',
        label: '1990s · Kwaito’s post-apartheid youth-culture rise',
        note: 'Academic work links Kwaito youth culture to post-apartheid South Africa; sources do not establish one precise start year.',
        sources: [
          'Gavin Steingo, Popular Music and Society (2005)',
          'Tuulikki Pietilä, Body Politic: The Emergence of a “Kwaito Nation” in South Africa',
        ],
      },
    ],
  },
  {
    id: 'izikhothane',
    label: 'Izikhothane / Zikhothane',
    aliases: ['Skhothane', 'Ukukhothana'],
    tags: ['izikhothane', 'zikhothane', 'skhothane', 'ukukhothana'],
    history: 'There is no consensus on an exact emergence date; researchers trace ukukhothana as far back as 2005 in East Rand townships.',
    sources: [
      {
        label: 'The Conversation, Izikhothane: a deeper history',
        url: 'https://theconversation.com/izikhothane-a-deeper-history-of-a-south-african-youth-subculture-where-luxury-items-are-trashed-214164',
      },
    ],
    timeline: [
      {
        value: 'period:izikhothane-circa-2005',
        label: 'c. 2005 · Izikhothane traced in the East Rand',
        note: 'Approximate historical trace only: researchers report no consensus on an exact emergence year.',
        sources: ['The Conversation, Izikhothane: a deeper history'],
      },
    ],
  },
  {
    id: 'amabhinca',
    label: 'Amabhinca / Mabhinca',
    aliases: ['Amabhinca', 'Mabhinca'],
    tags: ['amabhinca', 'mabhinca', 'ibhinca'],
    history: 'A contemporary Zulu township subculture; the research located does not establish a precise origin year.',
    sources: [
      {
        label: 'African Identities, Amabhinca subculture study',
        url: 'https://www.tandfonline.com/doi/full/10.1080/14725843.2024.2324108',
      },
      {
        label: 'The Purpose, Amabhinca and Ukhozi FM’s Song of the Year',
        url: 'https://thepurpose.co.za/history-repeats-itself-as-amabhinca-continues-to-fly-high-flag-of-maskandi/',
      },
    ],
    timeline: [
      {
        value: 'period:amabhinca-visibility-2017',
        label: '2017 · Amabhinca public visibility (not origin)',
        note: 'A 2021 report says Amabhinca began dominating Ukhozi FM’s year-end chart in 2017; this is a media-visibility milestone, not a movement origin date.',
        sources: ['The Purpose, Amabhinca and Ukhozi FM’s Song of the Year'],
      },
    ],
  },
];

export const CULTURAL_TIMELINE_OPTIONS = CULTURE_SPACE_SUBCATEGORIES.flatMap((subcategory) => (
  subcategory.timeline.map((period) => ({
    ...period,
    subcategoryId: subcategory.id,
    subcategoryLabel: subcategory.label,
  }))
));

const normalize = (value) => String(value ?? '').trim().toLowerCase();
const subcategoryById = new Map(CULTURE_SPACE_SUBCATEGORIES.map((subcategory) => [subcategory.id, subcategory]));

export function getCultureSpaceSubcategory(value) {
  const normalized = normalize(value);
  return CULTURE_SPACE_SUBCATEGORIES.find((subcategory) => (
    normalize(subcategory.id) === normalized
    || normalize(subcategory.label) === normalized
    || subcategory.aliases.some((alias) => normalize(alias) === normalized)
    || subcategory.tags.some((tag) => normalize(tag) === normalized)
  )) || null;
}

/** Return styles only when a product has an explicit movement tag or association. */
export function getProductCultureSpaceSubcategories(product) {
  const tags = new Set((product?.tags || []).map(normalize).filter(Boolean));
  const explicit = new Set((product?.cultureSpaceSubcategories || []).map(normalize));
  return CULTURE_SPACE_SUBCATEGORIES
    .filter((subcategory) => (
      explicit.has(normalize(subcategory.id))
      || explicit.has(normalize(subcategory.label))
      || subcategory.tags.some((tag) => tags.has(normalize(tag)))
    ))
    .map((subcategory) => subcategory.id);
}

export function getCulturalTimelineOption(value) {
  return CULTURAL_TIMELINE_OPTIONS.find((option) => option.value === value) || null;
}

/** A historical-period selection matches explicitly linked movement products. */
export function cultureTimelineMatchesProduct(periodValue, product) {
  const period = getCulturalTimelineOption(periodValue);
  return Boolean(period && getProductCultureSpaceSubcategories(product).includes(period.subcategoryId));
}

export function getCultureSpaceSubcategoryById(id) {
  return subcategoryById.get(id) || null;
}
