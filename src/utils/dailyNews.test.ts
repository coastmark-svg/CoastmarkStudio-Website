/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DAILY_NEWS_DATA,
  filterDailyNews,
  formatNewsDayHeading,
  getDailyNewsHighlights,
  groupDailyNewsByDate,
  sanitizeExternalUrl,
  type DailyNewsItem,
} from './dailyNews';
import { parseRssXml } from '../../scripts/fetch-daily-news.mjs';

const SAMPLE_ITEMS: DailyNewsItem[] = [
  {
    id: 'sb-1',
    category: 'small-business',
    title: 'Small biz story today',
    url: 'https://example.com/sb-1',
    source: 'Small Business Trends',
    publishedAt: '2026-12-29T14:00:00.000Z',
    summary: 'Concise summary.',
  },
  {
    id: 'me-1',
    category: 'maine-business',
    title: 'Maine story yesterday',
    url: 'https://example.com/me-1',
    source: 'Maine Public',
    publishedAt: '2026-12-28T16:00:00.000Z',
  },
  {
    id: 'sm-1',
    category: 'social-media',
    title: 'Social update older',
    url: 'https://example.com/sm-1',
    source: 'Social Media Today',
    publishedAt: '2026-12-25T10:00:00.000Z',
  },
  {
    id: 'sb-2',
    category: 'small-business',
    title: 'Small biz story older',
    url: 'https://example.com/sb-2',
    source: 'Entrepreneur',
    publishedAt: '2026-12-28T11:00:00.000Z',
  },
];

test('sanitizeExternalUrl only permits http and https URLs', () => {
  assert.equal(sanitizeExternalUrl('https://example.com/news'), 'https://example.com/news');
  assert.equal(sanitizeExternalUrl('http://example.com/news'), 'http://example.com/news');
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('data:text/html,hi'), null);
  assert.equal(sanitizeExternalUrl('not a url'), null);
});

test('filterDailyNews and getDailyNewsHighlights sort newest-first per category', () => {
  const all = filterDailyNews(SAMPLE_ITEMS, 'all');
  assert.deepEqual(
    all.map((i) => i.id),
    ['sb-1', 'me-1', 'sb-2', 'sm-1']
  );

  const smallBiz = filterDailyNews(SAMPLE_ITEMS, 'small-business');
  assert.deepEqual(
    smallBiz.map((i) => i.id),
    ['sb-1', 'sb-2']
  );

  const highlights = getDailyNewsHighlights(SAMPLE_ITEMS);
  assert.deepEqual(
    highlights.map((i) => i.id),
    ['sb-1', 'me-1', 'sm-1']
  );
});

test('groupDailyNewsByDate labels Today, Yesterday, and formatted dates cleanly', () => {
  const now = new Date('2026-12-29T18:00:00.000Z');
  assert.equal(formatNewsDayHeading('2026-12-29T14:00:00.000Z', now), 'Today');
  assert.equal(formatNewsDayHeading('2026-12-28T16:00:00.000Z', now), 'Yesterday');

  const grouped = groupDailyNewsByDate(SAMPLE_ITEMS, now);
  assert.equal(grouped.length, 3);
  assert.equal(grouped[0].label, 'Today');
  assert.equal(grouped[1].label, 'Yesterday');
  assert.equal(grouped[1].items.length, 2);
});

test('parseRssXml extracts clean RSS and Google News items and drops stale or unsafe links', () => {
  const nowMs = Date.parse('2026-12-29T18:00:00.000Z');
  const rssXml = `
    <rss version="2.0"><channel>
      <item>
        <title><![CDATA[Maine Shop Expands - Mainebiz]]></title>
        <link>https://news.google.com/rss/articles/abc123</link>
        <source url="https://www.mainebiz.biz">Mainebiz</source>
        <pubDate>Mon, 28 Dec 2026 14:00:00 GMT</pubDate>
        <description>&lt;a href="https://news.google.com"&gt;Maine Shop Expands&lt;/a&gt;</description>
      </item>
      <item>
        <title>Unsafe Item</title>
        <link>javascript:alert(1)</link>
        <pubDate>Mon, 28 Dec 2026 14:00:00 GMT</pubDate>
      </item>
      <item>
        <title>Very Old Item</title>
        <link>https://example.com/old</link>
        <pubDate>Mon, 01 Jan 2024 14:00:00 GMT</pubDate>
      </item>
    </channel></rss>
  `;

  const parsed = parseRssXml(
    rssXml,
    { id: 'gn', name: 'Google News', category: 'maine-business', isGoogleNews: true, maxPerFeed: 5 },
    nowMs
  );

  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].title, 'Maine Shop Expands');
  assert.equal(parsed[0].source, 'Mainebiz');
  assert.equal(parsed[0].summary, undefined);
});

test('DAILY_NEWS_DATA loads valid fetched headlines across all three topics', () => {
  assert.ok(DAILY_NEWS_DATA.items.length > 0);
  const categories = new Set(DAILY_NEWS_DATA.items.map((i) => i.category));
  assert.ok(categories.has('small-business'));
  assert.ok(categories.has('maine-business'));
  assert.ok(categories.has('social-media'));
});
