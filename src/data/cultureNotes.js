const CULTURE_LABELS_IN_CATALOGUE = [
  'Culture Space', 'Zulu', 'Xhosa', 'Ndebele', 'Basotho', 'Tsonga', 'Venda', 'Sepedi', 'Swati', 'Tswana', 'Khoisan', 'Landmarks',
];

const PERIOD_LABELS_IN_CATALOGUE = [
  'Traditional / Heritage', '1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s-Now',
];

/** Neutral browse notes only: a catalogue tag is not evidence of provenance or authorship. */
export const CULTURE_NOTES = Object.fromEntries(
  CULTURE_LABELS_IN_CATALOGUE.map((label) => [
    label,
    'This is an editorial catalogue label for browsing. It does not verify the maker, place of manufacture, cultural provenance or authenticity of an individual product.',
  ]),
);

/** A product-era tag is a filter, not an item manufacture date. */
export const ERA_NOTES = Object.fromEntries(
  PERIOD_LABELS_IN_CATALOGUE.map((label) => [
    label,
    'This is an editorial browsing period, not a verified manufacture date or proof that an individual item comes from this era.',
  ]),
);
