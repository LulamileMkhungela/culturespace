import { HERITAGE_VIDEO_RESOURCES, HERITAGE_VIDEOS } from './heritage-videos.js';
import { SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS } from './heritage-activities.js';
import {
  CAPE_TOWN_CULTURE,
  CAPE_TOWN_FESTIVALS,
  KASI_STYLE_GUIDES,
  SOUTH_AFRICAN_OFFICIAL_LANGUAGES,
  SOUTH_AFRICAN_PROVINCES,
  SOUTH_AFRICAN_TIMELINE,
} from './sa-culture-guide.js';
import { LANGUAGE_LESSONS } from './language-lessons.js';
import { LANGUAGE_ACTIVITY_PATHWAYS, LANGUAGE_ACTIVITY_MODES } from './language-activities.js';
import { CULTURE_SPACE_FIELD_NOTES } from './culture-space-field-notes.js';
import { PRODUCTS, CULTURE_LABELS } from './products.js';
import { STORIES } from './stories.js';

const normalize = (value) => String(value ?? '')
  .normalize('NFD')
  .replace(/\p{Diacritic}/gu, '')
  .toLocaleLowerCase()
  .replace(/[^\p{Letter}\p{Number}]+/gu, ' ')
  .trim();

const sourceLabels = (sources = []) => sources.map(({ label }) => label).join(' ');

const SEARCH_INDEX = [
  ...SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.map((item) => ({
    id: `activity-${item.id}`,
    group: 'Discover',
    type: 'Heritage activity',
    title: item.title,
    subtitle: item.kicker,
    summary: item.summary,
    href: `/discover#activity-${item.id}`,
    terms: [
      item.title,
      item.kicker,
      item.summary,
      ...(item.examples || []).flatMap((example) => [example.title, example.context, example.description]),
      ...(item.games || []).map((game) => `${game.name} Indigenous Games`),
      sourceLabels([
        ...(item.sources || []),
        ...(item.examples || []).flatMap((example) => example.sources || []),
      ]),
    ],
  })),
  ...SOUTH_AFRICAN_TIMELINE.map((item) => ({
    id: `history-${item.id}`,
    group: 'Discover',
    type: 'History',
    title: item.title,
    subtitle: item.period,
    summary: item.summary,
    href: '/discover#timeline',
    terms: [item.title, item.period, item.summary, ...(item.tags || []), sourceLabels(item.sources)],
  })),
  ...SOUTH_AFRICAN_PROVINCES.map((item) => ({
    id: `province-${item.id}`,
    group: 'Discover',
    type: 'Province',
    title: item.name,
    subtitle: item.focus,
    summary: item.detail,
    href: '/discover#provinces',
    terms: [item.name, item.focus, item.detail, ...(item.tags || []), sourceLabels(item.sources)],
  })),
  ...KASI_STYLE_GUIDES.map((item) => ({
    id: `style-${item.id}`,
    group: 'Discover',
    type: 'Kasi style & movement',
    title: item.name,
    subtitle: item.timeframe,
    summary: item.summary,
    href: '/discover#kasi-styles',
    terms: [item.name, item.timeframe, item.summary, ...(item.tags || []), sourceLabels(item.sources)],
  })),
  ...CAPE_TOWN_CULTURE.map((item) => ({
    id: `cape-culture-${item.id}`,
    group: 'Discover',
    type: 'Cape Town heritage & place',
    title: item.name,
    subtitle: item.focus,
    summary: item.summary,
    href: '/discover#cape-town',
    terms: [item.name, item.focus, item.summary, sourceLabels(item.sources)],
  })),
  ...CAPE_TOWN_FESTIVALS.map((item) => ({
    id: `event-${item.id}`,
    group: 'Discover',
    type: 'Cape Town event',
    title: item.name,
    subtitle: item.season,
    summary: item.description,
    href: '/discover#cape-town',
    terms: [item.name, item.season, item.description, ...(item.tags || []), sourceLabels(item.sources)],
  })),
  ...CULTURE_SPACE_FIELD_NOTES.map((item) => ({
    id: `culture-space-${item.id}`,
    group: 'Discover',
    type: 'Culture Space field note',
    title: item.title,
    subtitle: `${item.dateLabel} · ${item.location}`,
    summary: item.cardSummary,
    href: '/discover#culture-space-field-notes',
    terms: [item.category, item.title, item.dateLabel, item.location, item.cardSummary, item.summary, sourceLabels(item.sources)],
  })),
  ...SOUTH_AFRICAN_OFFICIAL_LANGUAGES.map((item) => ({
    id: `language-${item.id}`,
    group: 'Discover',
    type: 'Official language · Discover list',
    title: item.name,
    subtitle: item.kind,
    summary: 'Discover lists all twelve official languages. Learn currently offers five short, source-linked language starters; this list is a reference, not a course.',
    href: '/discover#languages',
    terms: [item.name, item.kind, 'South African language languages sign signed'],
  })),
  ...LANGUAGE_LESSONS.map((item) => ({
    id: `lesson-${item.id}`,
    group: 'Learn',
    type: 'Language starter',
    title: `${item.name} · greetings`,
    subtitle: `${item.phrases.length} starter phrases · ${item.courseName}`,
    summary: `${item.note} ${item.phrases.map((phrase) => `${phrase.text} ${phrase.meaning}`).join(' ')}`,
    href: '/learn',
    terms: [item.name, item.courseName, item.note, ...item.phrases.flatMap((phrase) => [phrase.text, phrase.meaning, phrase.moment])],
  })),
  ...Object.entries(LANGUAGE_ACTIVITY_PATHWAYS).flatMap(([languageId, pathway]) => {
    const lesson = LANGUAGE_LESSONS.find(({ id }) => id === languageId);
    if (!lesson) return [];
    return pathway.activities.map((activity) => ({
      id: `language-activity-${languageId}-${activity.id}`,
      group: 'Learn',
      type: `${LANGUAGE_ACTIVITY_MODES[activity.mode].label} · language activity`,
      title: `${lesson.name} · ${activity.title}`,
      subtitle: `${activity.mode} · ${lesson.courseName}`,
      summary: activity.cardPrompt,
      href: '/learn',
      terms: [lesson.name, lesson.courseName, activity.mode, activity.title, activity.cardPrompt, activity.description, activity.sourceNote, pathway.contextNote, sourceLabels(activity.sources)],
    }));
  }),
  ...HERITAGE_VIDEOS.map((item) => ({
    id: `video-${item.id}`,
    group: 'Watch',
    type: 'Video & event coverage',
    title: item.title,
    subtitle: `${item.maker} · ${item.category} · ${item.duration}${item.dateLabel ? ` · ${item.dateLabel}` : ''}`,
    summary: item.description,
    href: '/tv',
    terms: [item.title, item.maker, item.category, item.duration, item.dateLabel, item.description, item.watchLabel, item.contextLabel],
  })),
  ...HERITAGE_VIDEO_RESOURCES.map((item) => ({
    id: `watch-resource-${item.id}`,
    group: 'Watch',
    type: item.kind,
    title: item.title,
    subtitle: 'Publisher & archive resource',
    summary: item.description,
    href: '/tv',
    terms: [item.title, item.kind, item.description],
  })),
  ...STORIES.map((item) => ({
    id: `story-${item.id}`,
    group: 'Journal',
    type: item.category,
    title: item.title,
    subtitle: `${item.readTime} · ${item.sources?.length || 0} sources`,
    summary: item.excerpt,
    href: `/stories/${item.id}`,
    terms: [item.title, item.category, item.excerpt, ...(item.body || []), sourceLabels(item.sources)],
  })),
  ...PRODUCTS.map((item) => ({
    id: `product-${item.id}`,
    group: 'Shop',
    type: item.category,
    title: item.name,
    subtitle: [CULTURE_LABELS[item.culture] || item.culture, item.brand].filter(Boolean).join(' · '),
    summary: item.description,
    href: `/product/${item.id}`,
    terms: [item.name, item.category, item.brand, item.culture, item.era, item.description, item.story, ...(item.tags || []), ...(item.teams || [])],
  })),
];

const GROUP_ORDER = ['Discover', 'Learn', 'Watch', 'Journal', 'Shop'];

function scoreResult(result, tokens) {
  const title = normalize(result.title);
  const searchableText = normalize([result.subtitle, result.summary, ...result.terms].join(' '));
  return tokens.reduce((score, token) => (
    score + (title === token ? 8 : title.startsWith(token) ? 5 : title.includes(token) ? 3 : 0)
      + (searchableText.includes(token) ? 1 : 0)
  ), 0);
}

/** Search across guide entries, language lessons, videos, journal stories and the catalogue. */
export function searchCultureSpace(query, { perGroup = 6 } = {}) {
  const normalizedQuery = normalize(query);
  const tokens = [...new Set(normalizedQuery.split(/\s+/).filter((token) => token.length > 1))];
  if (!tokens.length) return { query: normalizedQuery, total: 0, groups: [] };

  const matches = SEARCH_INDEX
    .map((result) => ({ ...result, haystack: normalize([result.title, result.subtitle, result.summary, ...result.terms].join(' ')) }))
    .filter((result) => tokens.every((token) => result.haystack.includes(token)))
    .map((result) => ({ ...result, score: scoreResult(result, tokens) }));

  const groups = GROUP_ORDER
    .map((name) => ({
      name,
      results: matches
        .filter((result) => result.group === name)
        .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
        .slice(0, perGroup)
        .map(({ haystack, score, terms, ...result }) => result),
    }))
    .filter((group) => group.results.length > 0);

  return { query: normalizedQuery, total: matches.length, groups };
}
