/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Fetches fresh daily news headlines from free, public RSS feeds across:
 *   - Small Business News
 *   - Maine Business News
 *   - Social Media Updates affecting small businesses
 *
 * Writes normalized JSON to src/data/daily-news.json.
 * Uses only Node.js built-ins (no extra npm packages required).
 * Exits cleanly with code 0 even if some or all feeds are temporarily offline
 * so automated GitHub Pages deploys never break.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_PATH = path.resolve(__dirname, '../src/data/daily-news.json');

const MAX_ITEMS_PER_CATEGORY = 4;
const MAX_AGE_DAYS = 2;
const MAX_SUMMARY_LENGTH = 220;
const REQUEST_TIMEOUT_MS = 10000;

export const NEWS_FEEDS = [
  // Small Business News
  {
    id: 'small-biz-trends',
    name: 'Small Business Trends',
    category: 'small-business',
    url: 'https://smallbiztrends.com/feed',
    isGoogleNews: false,
    maxPerFeed: 2,
  },
  {
    id: 'entrepreneur',
    name: 'Entrepreneur',
    category: 'small-business',
    url: 'https://www.entrepreneur.com/latest.rss',
    isGoogleNews: false,
    maxPerFeed: 1,
  },
  {
    id: 'google-news-small-biz',
    name: 'Google News',
    category: 'small-business',
    url: 'https://news.google.com/rss/search?q=%22small+business%22+when:2d&hl=en-US&gl=US&ceid=US:en',
    isGoogleNews: true,
    maxPerFeed: 1,
  },

  // Maine Business News
  {
    id: 'maine-public-business',
    name: 'Maine Public',
    category: 'maine-business',
    url: 'https://www.mainepublic.org/business-and-economy.rss',
    isGoogleNews: false,
    maxPerFeed: 2,
  },
  {
    id: 'google-news-maine-biz',
    name: 'Google News',
    category: 'maine-business',
    url: 'https://news.google.com/rss/search?q=%22Maine%22+business+OR+Mainebiz+when:2d&hl=en-US&gl=US&ceid=US:en',
    isGoogleNews: true,
    maxPerFeed: 2,
  },

  // Social Media Updates
  {
    id: 'social-media-today',
    name: 'Social Media Today',
    category: 'social-media',
    url: 'https://www.socialmediatoday.com/feeds/news/',
    isGoogleNews: false,
    maxPerFeed: 2,
  },
  {
    id: 'social-media-examiner',
    name: 'Social Media Examiner',
    category: 'social-media',
    url: 'https://www.socialmediaexaminer.com/feed/',
    isGoogleNews: false,
    maxPerFeed: 2,
  },
  {
    id: 'google-news-social-media',
    name: 'Google News',
    category: 'social-media',
    url: 'https://news.google.com/rss/search?q=%22social+media%22+%22small+business%22+when:2d&hl=en-US&gl=US&ceid=US:en',
    isGoogleNews: true,
    maxPerFeed: 2,
  },
];

export function decodeEntities(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&#8217;', '’')
    .replaceAll('&#8216;', '‘')
    .replaceAll('&#8220;', '“')
    .replaceAll('&#8221;', '”')
    .replaceAll('&#8211;', '–')
    .replaceAll('&#8212;', '—')
    .replaceAll('&#8230;', '…');
}

export function stripHtml(value) {
  return decodeEntities(value)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.replace(/[,:;.\s-]+$/, '')}…`;
}

function extractTag(block, tagName) {
  const regex = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(regex);
  return match ? match[1] : '';
}

function extractAtomLink(block) {
  const alt = block.match(/<link[^>]+rel=["']alternate["'][^>]+href=["']([^"']+)["']/i);
  if (alt) return alt[1];
  const any = block.match(/<link[^>]+href=["']([^"']+)["']/i);
  return any ? any[1] : '';
}

function sanitizeUrl(rawUrl) {
  const cleaned = decodeEntities(rawUrl).trim();
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function normalizeForDedup(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .slice(0, 72);
}

function stableId(category, url, title) {
  const base = `${category}:${url || title}`;
  let hash = 2166136261;
  for (let i = 0; i < base.length; i += 1) {
    hash ^= base.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${category}-${(hash >>> 0).toString(36)}`;
}

function cleanGoogleNewsTitleAndSource(rawTitle, sourceTag) {
  const decodedTitle = stripHtml(rawTitle);
  const explicitSource = stripHtml(sourceTag);

  if (explicitSource) {
    const suffix = ` - ${explicitSource}`;
    if (decodedTitle.endsWith(suffix)) {
      return {
        title: decodedTitle.slice(0, -suffix.length).trim(),
        source: explicitSource,
      };
    }
    return { title: decodedTitle, source: explicitSource };
  }

  const lastDash = decodedTitle.lastIndexOf(' - ');
  if (lastDash > 18) {
    return {
      title: decodedTitle.slice(0, lastDash).trim(),
      source: decodedTitle.slice(lastDash + 3).trim(),
    };
  }
  return { title: decodedTitle, source: 'Google News' };
}

function isSummaryRedundant(summary, title) {
  if (!summary) return true;
  const sNorm = summary.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const tNorm = title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (!sNorm || sNorm === tNorm) return true;
  if (tNorm.length > 20 && sNorm.startsWith(tNorm.slice(0, Math.min(tNorm.length, 48)))) {
    return sNorm.length < tNorm.length + 45;
  }
  return false;
}

export function parseRssXml(xml, feed, nowMs = Date.now()) {
  const rssBlocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
  const atomBlocks = rssBlocks.length === 0 ? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [] : [];
  const blocks = rssBlocks.length > 0 ? rssBlocks : atomBlocks;

  const cutoffMs = nowMs - MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
  const parsedItems = [];

  for (const block of blocks) {
    const rawTitle = extractTag(block, 'title');
    if (!rawTitle) continue;

    const rawSource = extractTag(block, 'source');
    const rawLink =
      extractTag(block, 'link') || extractAtomLink(block) || extractTag(block, 'guid');
    const link = sanitizeUrl(rawLink);
    if (!link) continue;

    const rawDate =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated') ||
      extractTag(block, 'dc:date');
    const parsedDateMs = rawDate ? Date.parse(stripHtml(rawDate)) : NaN;
    if (!Number.isNaN(parsedDateMs) && parsedDateMs < cutoffMs) {
      continue;
    }

    const publishedAt = !Number.isNaN(parsedDateMs)
      ? new Date(parsedDateMs).toISOString()
      : new Date(nowMs).toISOString();

    let title = stripHtml(rawTitle);
    let source = feed.name;
    let summary = '';

    if (feed.isGoogleNews) {
      const cleaned = cleanGoogleNewsTitleAndSource(rawTitle, rawSource);
      title = cleaned.title;
      source = cleaned.source;
      // Google News RSS descriptions only echo the headline link + publisher name.
      summary = '';
    } else {
      const rawDesc =
        extractTag(block, 'description') ||
        extractTag(block, 'summary') ||
        extractTag(block, 'content:encoded');
      const cleanedDesc = stripHtml(rawDesc)
        .replace(/^The post .+ appeared first on .+\.?$/i, '')
        .replace(/The post .+ appeared first on .+\.?$/i, '')
        // Trim recurring conference ticket promo lead-ins from Social Media Examiner
        .replace(/^[\s\S]*?(?:Save \$\d+ on Virtual|Show me Virtual)\s*→\s*/i, '')
        .replace(/\bRead more\.?$/i, '')
        .replace(/\[\u2026\]|\[\.{3}\]/g, '…')
        .trim();

      if (!isSummaryRedundant(cleanedDesc, title)) {
        summary = truncateText(cleanedDesc, MAX_SUMMARY_LENGTH);
      }
    }

    if (!title) continue;

    parsedItems.push({
      id: stableId(feed.category, link, title),
      category: feed.category,
      title,
      url: link,
      source,
      publishedAt,
      ...(summary ? { summary } : {}),
    });

    if (parsedItems.length >= feed.maxPerFeed) {
      break;
    }
  }

  return parsedItems;
}

function loadExistingFeedData() {
  try {
    if (!fs.existsSync(OUTPUT_PATH)) return null;
    const raw = fs.readFileSync(OUTPUT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.items)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchFeed(feed) {
  const response = await fetch(feed.url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      'User-Agent':
        'Mozilla/5.0 (compatible; CoastmarkInsightsBot/1.0; +https://coastmarkbusinessstudio.com/insights/)',
      Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const xml = await response.text();
  return parseRssXml(xml, feed);
}

function deduplicateAndSelect(items, nowMs = Date.now()) {
  const byCategory = new Map();
  const seenUrls = new Set();
  const seenTitles = new Set();
  const cutoffMs = nowMs - MAX_AGE_DAYS * 24 * 60 * 60 * 1000;

  const sorted = [...items]
    .filter((item) => {
      const publishedMs = Date.parse(item.publishedAt);
      return Number.isNaN(publishedMs) || publishedMs >= cutoffMs;
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  for (const item of sorted) {
    const normTitle = normalizeForDedup(item.title);
    if (seenUrls.has(item.url) || seenTitles.has(normTitle)) {
      continue;
    }

    const bucket = byCategory.get(item.category) ?? [];
    if (bucket.length >= MAX_ITEMS_PER_CATEGORY) {
      continue;
    }

    seenUrls.add(item.url);
    seenTitles.add(normTitle);
    bucket.push(item);
    byCategory.set(item.category, bucket);
  }

  return Array.from(byCategory.values())
    .flat()
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

async function main() {
  const now = new Date();
  const existing = loadExistingFeedData();
  const collected = [];
  const workingSources = [];
  let succeededCount = 0;

  const results = await Promise.allSettled(
    NEWS_FEEDS.map(async (feed) => ({
      feed,
      items: await fetchFeed(feed),
    }))
  );

  for (let i = 0; i < results.length; i += 1) {
    const res = results[i];
    const feed = NEWS_FEEDS[i];
    if (res.status === 'fulfilled') {
      succeededCount += 1;
      collected.push(...res.value.items);
      workingSources.push({
        id: feed.id,
        name: feed.name,
        category: feed.category,
      });
      console.log(`✓ ${feed.name} (${feed.category}): ${res.value.items.length} items`);
    } else {
      console.warn(
        `⚠ Skipped ${feed.name} (${feed.category}): ${res.reason?.message ?? res.reason}`
      );
    }
  }

  if (collected.length === 0) {
    if (existing && existing.items.length > 0) {
      console.warn('No fresh RSS items fetched; keeping existing src/data/daily-news.json.');
      return;
    }
    console.warn('No RSS items fetched and no existing file found; writing empty baseline.');
  }

  // Merge fresh items with recent existing items if some feeds failed transiently
  const mergedPool =
    succeededCount < NEWS_FEEDS.length && existing?.items?.length
      ? [...collected, ...existing.items]
      : collected;

  const finalItems = deduplicateAndSelect(mergedPool);

  const payload = {
    updatedAt: now.toISOString(),
    sources: NEWS_FEEDS.map((f) => ({
      id: f.id,
      name: f.name,
      category: f.category,
    })),
    items: finalItems,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(
    `Saved ${finalItems.length} daily news items from ${succeededCount}/${NEWS_FEEDS.length} feeds to src/data/daily-news.json`
  );
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch((error) => {
    console.error('Daily news update failed gracefully:', error?.message ?? error);
  });
}
