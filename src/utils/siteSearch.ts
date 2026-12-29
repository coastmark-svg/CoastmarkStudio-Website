/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DAILY_NEWS_CATEGORY_META, DAILY_NEWS_DATA, formatNewsShortDate } from './dailyNews';
import { FAQ_ITEMS } from './faqs';
import { INSIGHTS_EDITIONS, INSIGHT_SECTION_META } from './insights';
import { PAGE_PATHS, PAGE_SEO_METADATA, type PageId } from './navigation';
import { PACKAGES_CONTACT_EMAIL, RETAINER_GUIDELINES, SUPPORT_PACKAGES } from './packages';
import {
  BRANDING_OPTIONS,
  PROJECTS_CONTACT_EMAIL,
  SOCIAL_MEDIA_AUDITS,
} from './projects';

export type SearchResultGroup =
  | 'Pages'
  | 'Services'
  | 'Packages'
  | 'Projects'
  | 'FAQs'
  | 'Insights';

export interface SearchResultItem {
  id: string;
  group: SearchResultGroup;
  title: string;
  snippet: string;
  page: PageId;
  href: string;
  faqId?: string;
  meta?: string;
  keywords: string;
}

const GROUP_ORDER: readonly SearchResultGroup[] = [
  'Pages',
  'Services',
  'Packages',
  'Projects',
  'FAQs',
  'Insights',
];

function buildSearchIndex(): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  // Core pages
  const pageEntries: Array<{
    page: PageId;
    title: string;
    snippet: string;
    keywords: string;
  }> = [
    {
      page: 'home',
      title: 'Home',
      snippet: 'Your business. Better supported. Virtual business support for Maine and beyond.',
      keywords: 'coastmark business studio home start virtual support maine',
    },
    {
      page: 'about',
      title: 'Welcome — Meet Paul & Elizabeth',
      snippet:
        'Learn how Coastmark brings administrative assistance, social media management, and creative services under one roof.',
      keywords:
        'welcome about team paul elizabeth background hospitality design photography management',
    },
    {
      page: 'services',
      title: 'Services',
      snippet: 'Administrative support, social media management, and creative services in one place.',
      keywords: 'services overview help offerings support',
    },
    {
      page: 'packages',
      title: 'Packages & Pricing',
      snippet: `Monthly support retainers with clear pricing. Email ${PACKAGES_CONTACT_EMAIL} to tailor a plan.`,
      keywords: `packages pricing retainer hours ${PACKAGES_CONTACT_EMAIL}`,
    },
    {
      page: 'projects',
      title: 'Projects & Branding',
      snippet: `Fixed-scope Social Media Audits and Branding options with no retainer required. Email ${PROJECTS_CONTACT_EMAIL}.`,
      keywords: `projects audits branding logo one-off ${PROJECTS_CONTACT_EMAIL}`,
    },
    {
      page: 'insights',
      title: 'Coastmark Insights',
      snippet:
        "Daily auto-updated Today's News headlines plus magazine editions with briefings, checklists, and tips.",
      keywords:
        'insights today news daily rss headlines small business maine social media magazine briefing outlook checklist tips markus comic updates',
    },
    {
      page: 'how-coastmark-can-help',
      title: 'How Coastmark Can Help',
      snippet:
        'Interactive office featuring our intro video, case studies book, Too Many Hats activity, and Markus game.',
      keywords: 'how coastmark can help video youtube case studies flipbook too many hats markus game notepad',
    },
    {
      page: 'faqs',
      title: 'FAQs — Frequently Asked Questions',
      snippet: 'Quick answers about getting started, monthly packages, billing, projects, and working together.',
      keywords: 'faq faqs questions answers help rollover billing retainer pricing',
    },
    {
      page: 'contact',
      title: 'Contact Coastmark',
      snippet: 'Get in touch via our contact form or email info@coastmarkbusinessstudio.com.',
      keywords: 'contact email message form reach out info@coastmarkbusinessstudio.com',
    },
  ];

  for (const entry of pageEntries) {
    items.push({
      id: `page-${entry.page}`,
      group: 'Pages',
      title: entry.title,
      snippet: entry.snippet,
      page: entry.page,
      href: PAGE_PATHS[entry.page],
      keywords: `${entry.keywords} ${PAGE_SEO_METADATA[entry.page].description}`,
    });
  }

  // Services
  const serviceEntries = [
    {
      id: 'service-admin',
      title: 'Administrative Support',
      snippet:
        'Email organization, appointments, data entry, document preparation, customer follow-ups, and everyday business organization.',
      keywords: 'admin email inbox calendar scheduling spreadsheets data entry files research forms',
    },
    {
      id: 'service-social',
      title: 'Social Media Management',
      snippet:
        'Content planning, post creation and scheduling, branded graphics, basic reel editing, monitoring, and newsletters.',
      keywords: 'social media facebook instagram posts graphics reels video engagement newsletter',
    },
    {
      id: 'service-creative',
      title: 'Creative Services',
      snippet:
        'Graphics, promotional materials, website design and content updates, Google Business Profile updates, and branded content.',
      keywords: 'creative design graphics logo flyers brochures website seo google business profile',
    },
  ];
  for (const s of serviceEntries) {
    items.push({
      id: s.id,
      group: 'Services',
      title: s.title,
      snippet: s.snippet,
      page: 'services',
      href: PAGE_PATHS.services,
      keywords: s.keywords,
    });
  }

  // Packages
  for (const pkg of SUPPORT_PACKAGES) {
    items.push({
      id: `pkg-${pkg.id}`,
      group: 'Packages',
      title: pkg.title,
      meta: `${pkg.price} / ${pkg.hoursLabel}`,
      snippet: pkg.overview[0],
      page: 'packages',
      href: PAGE_PATHS.packages,
      keywords: `${pkg.price} ${pkg.hoursLabel} ${pkg.overview.join(' ')} ${pkg.services.join(' ')}`,
    });
  }
  items.push({
    id: 'pkg-guidelines',
    group: 'Packages',
    title: 'Retainer Guidelines & Partnership Terms',
    snippet: 'Dedicated time, flexible support, additional hours, rollover policy, separate costs, and monthly reporting.',
    page: 'packages',
    href: PAGE_PATHS.packages,
    keywords: RETAINER_GUIDELINES.map((g) => `${g.label} ${g.description}`).join(' '),
  });

  // Projects (Social Media Audits & Branding)
  for (const tier of SOCIAL_MEDIA_AUDITS) {
    items.push({
      id: `audit-${tier.id}`,
      group: 'Projects',
      title: tier.title,
      meta: tier.price,
      snippet: tier.features[0],
      page: 'projects',
      href: PAGE_PATHS.projects,
      keywords: `social media audit ${tier.price} ${tier.features.join(' ')}`,
    });
  }
  for (const option of BRANDING_OPTIONS) {
    items.push({
      id: `brand-${option.id}`,
      group: 'Projects',
      title: option.title,
      meta: option.price,
      snippet: option.purpose,
      page: 'projects',
      href: PAGE_PATHS.projects,
      keywords: `branding ${option.price} ${option.purpose} ${option.items
        .map((i) => `${i.label} ${i.description}`)
        .join(' ')}`,
    });
  }

  // FAQs
  for (const faq of FAQ_ITEMS) {
    const aliasText = faq.answer.includes('roll over') ? 'rollover roll over unused hours' : '';
    items.push({
      id: `faq-${faq.id}`,
      group: 'FAQs',
      title: faq.question,
      snippet: faq.answer,
      page: 'faqs',
      href: PAGE_PATHS.faqs,
      faqId: faq.id,
      keywords: `${faq.question} ${faq.answer} ${faq.category} ${faq.id.replaceAll('-', ' ')} ${aliasText}`,
    });
  }

  // Insights
  for (const edition of INSIGHTS_EDITIONS) {
    for (const article of edition.articles) {
      const sectionLabel = INSIGHT_SECTION_META[article.section].eyebrow;
      const bodyParts = [
        article.summary ?? '',
        ...(article.paragraphs ?? []),
        ...(article.closingNote ?? []),
        article.callout ? `${article.callout.label} ${article.callout.text}` : '',
        ...(article.bulletGroups ?? []).flatMap((g) => [g.heading, ...g.items]),
        ...(article.numberedPoints ?? []).map((p) => `${p.title} ${p.body}`),
        ...(article.schedule ?? []).map((r) => `${r.label} ${r.value}`),
        article.source ?? '',
      ];
      items.push({
        id: `insight-${article.id}`,
        group: 'Insights',
        title: article.title,
        meta: `${sectionLabel} · ${edition.shortDate}`,
        snippet: article.summary ?? article.paragraphs?.[0] ?? '',
        page: 'insights',
        href: PAGE_PATHS.insights,
        keywords: `${edition.editionLabel} ${edition.dateLabel} ${sectionLabel} ${article.badge ?? ''} ${bodyParts.join(' ')}`,
      });
    }
    items.push({
      id: `insight-thought-${edition.id}`,
      group: 'Insights',
      title: `A Final Thought — ${edition.editionLabel}`,
      meta: edition.shortDate,
      snippet: edition.finalThought.paragraphs[0],
      page: 'insights',
      href: PAGE_PATHS.insights,
      keywords: `final thought ${edition.finalThought.paragraphs.join(' ')} ${edition.finalThought.signOff} ${edition.comicStrip?.title ?? ''} ${edition.comicStrip?.alt ?? ''}`,
    });
  }

  // Daily News headlines
  for (const newsItem of DAILY_NEWS_DATA.items) {
    const categoryLabel = DAILY_NEWS_CATEGORY_META[newsItem.category].label;
    const dateLabel = formatNewsShortDate(newsItem.publishedAt);
    items.push({
      id: `daily-news-${newsItem.id}`,
      group: 'Insights',
      title: newsItem.title,
      meta: `Today's News · ${categoryLabel} · ${newsItem.source}${dateLabel ? ` (${dateLabel})` : ''}`,
      snippet: newsItem.summary ?? `Headline from ${newsItem.source}.`,
      page: 'insights',
      href: PAGE_PATHS.insights,
      keywords: `today news daily headlines ${categoryLabel} ${newsItem.source} ${newsItem.title} ${newsItem.summary ?? ''}`,
    });
  }

  return items;
}

export const SITE_SEARCH_INDEX: readonly SearchResultItem[] = buildSearchIndex();

export const POPULAR_SEARCH_ITEMS: readonly SearchResultItem[] = [
  SITE_SEARCH_INDEX.find((i) => i.id === 'page-packages')!,
  SITE_SEARCH_INDEX.find((i) => i.id === 'page-services')!,
  SITE_SEARCH_INDEX.find((i) => i.id === 'page-projects')!,
  SITE_SEARCH_INDEX.find((i) => i.id === 'page-faqs')!,
  SITE_SEARCH_INDEX.find((i) => i.id === 'page-insights')!,
  SITE_SEARCH_INDEX.find((i) => i.id === 'page-contact')!,
].filter(Boolean);

function scoreItem(item: SearchResultItem, terms: string[], fullQuery: string): number {
  const titleLower = item.title.toLowerCase();
  const snippetLower = item.snippet.toLowerCase();
  const metaLower = (item.meta ?? '').toLowerCase();
  const keywordsLower = item.keywords.toLowerCase();
  const haystack = `${titleLower} ${metaLower} ${snippetLower} ${keywordsLower}`;

  if (!terms.every((term) => haystack.includes(term))) {
    return 0;
  }

  let score = 1;
  if (titleLower === fullQuery) score += 100;
  else if (titleLower.includes(fullQuery)) score += 40;
  for (const term of terms) {
    if (titleLower.includes(term)) score += 12;
    else if (metaLower.includes(term)) score += 8;
    else if (snippetLower.includes(term)) score += 4;
    else score += 1;
  }
  return score;
}

export interface GroupedSearchResults {
  group: SearchResultGroup;
  items: SearchResultItem[];
}

export function searchSite(query: string): SearchResultItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const terms = normalized.split(/\s+/).filter(Boolean);
  const scored: Array<{ item: SearchResultItem; score: number }> = [];

  for (const item of SITE_SEARCH_INDEX) {
    const score = scoreItem(item, terms, normalized);
    if (score > 0) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return GROUP_ORDER.indexOf(a.item.group) - GROUP_ORDER.indexOf(b.item.group);
  });

  return scored.map((entry) => entry.item);
}

export function groupSearchResults(results: readonly SearchResultItem[]): GroupedSearchResults[] {
  const buckets = new Map<SearchResultGroup, SearchResultItem[]>();
  for (const item of results) {
    const list = buckets.get(item.group);
    if (list) list.push(item);
    else buckets.set(item.group, [item]);
  }
  return GROUP_ORDER.filter((group) => buckets.has(group)).map((group) => ({
    group,
    items: buckets.get(group)!,
  }));
}
