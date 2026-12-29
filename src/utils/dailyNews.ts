/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import rawDailyNews from '../data/daily-news.json';

export type DailyNewsCategoryId = 'small-business' | 'maine-business' | 'social-media';

export interface DailyNewsItem {
  id: string;
  category: DailyNewsCategoryId;
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  summary?: string;
}

export interface DailyNewsSource {
  id: string;
  name: string;
  category: DailyNewsCategoryId;
}

export interface DailyNewsFeedData {
  updatedAt: string;
  sources: DailyNewsSource[];
  items: DailyNewsItem[];
}

export const DAILY_NEWS_CATEGORY_ORDER: readonly DailyNewsCategoryId[] = [
  'small-business',
  'maine-business',
  'social-media',
];

export const DAILY_NEWS_CATEGORY_META: Record<
  DailyNewsCategoryId,
  {
    label: string;
    shortLabel: string;
    description: string;
    accentClass: string;
    dotClass: string;
    borderAccentClass: string;
  }
> = {
  'small-business': {
    label: 'Small Business',
    shortLabel: 'Small Business',
    description: 'National trends, taxes, operations, and practical small business news.',
    accentClass: 'text-[#052954]',
    dotClass: 'bg-[#052954]',
    borderAccentClass: 'border-t-[#052954]',
  },
  'maine-business': {
    label: 'Maine Business',
    shortLabel: 'Maine Business',
    description: 'Local economy, businesses, policy, and regional developments across Maine.',
    accentClass: 'text-[#0F6F82]',
    dotClass: 'bg-[#0F6F82]',
    borderAccentClass: 'border-t-[#0F6F82]',
  },
  'social-media': {
    label: 'Social Media',
    shortLabel: 'Social Media',
    description: 'Platform changes, marketing trends, and updates affecting small businesses.',
    accentClass: 'text-[#8C6400]',
    dotClass: 'bg-[#C79311]',
    borderAccentClass: 'border-t-[#C79311]',
  },
};

export const DAILY_NEWS_DATA: DailyNewsFeedData = {
  updatedAt: typeof rawDailyNews.updatedAt === 'string' ? rawDailyNews.updatedAt : '',
  sources: Array.isArray(rawDailyNews.sources)
    ? (rawDailyNews.sources as DailyNewsSource[])
    : [],
  items: Array.isArray(rawDailyNews.items)
    ? (rawDailyNews.items as DailyNewsItem[]).filter(
        (item) =>
          Boolean(item && item.id && item.title && item.url && item.publishedAt) &&
          DAILY_NEWS_CATEGORY_ORDER.includes(item.category) &&
          Boolean(sanitizeExternalUrl(item.url))
      )
    : [],
};

export function sanitizeExternalUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function filterDailyNews(
  items: readonly DailyNewsItem[],
  category: 'all' | DailyNewsCategoryId
): DailyNewsItem[] {
  const filtered =
    category === 'all' ? items : items.filter((item) => item.category === category);
  return [...filtered].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  );
}

export function getDailyNewsHighlights(
  items: readonly DailyNewsItem[]
): DailyNewsItem[] {
  const highlights: DailyNewsItem[] = [];
  for (const category of DAILY_NEWS_CATEGORY_ORDER) {
    const latest = filterDailyNews(items, category)[0];
    if (latest) {
      highlights.push(latest);
    }
  }
  return highlights;
}

function toDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatNewsDayHeading(isoDate: string, now: Date = new Date()): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recent Headlines';

  const todayKey = toDayKey(now);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const yesterdayKey = toDayKey(yesterday);
  const itemKey = toDayKey(date);

  if (itemKey === todayKey) return 'Today';
  if (itemKey === yesterdayKey) return 'Yesterday';

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatNewsShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatNewsUpdatedLabel(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Updated daily';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export interface DailyNewsDateGroup {
  dayKey: string;
  label: string;
  items: DailyNewsItem[];
}

export function groupDailyNewsByDate(
  items: readonly DailyNewsItem[],
  now: Date = new Date()
): DailyNewsDateGroup[] {
  const sorted = [...items].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  );
  const groups = new Map<string, DailyNewsDateGroup>();

  for (const item of sorted) {
    const parsed = new Date(item.publishedAt);
    const key = Number.isNaN(parsed.getTime()) ? 'recent' : toDayKey(parsed);
    const existing = groups.get(key);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.set(key, {
        dayKey: key,
        label: formatNewsDayHeading(item.publishedAt, now),
        items: [item],
      });
    }
  }

  return Array.from(groups.values());
}
