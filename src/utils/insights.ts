/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type InsightSectionId =
  | 'business-briefing'
  | 'small-business-outlook'
  | 'coastmark-corner';

export interface InsightBulletGroup {
  heading: string;
  items: string[];
}

export interface InsightNumberedPoint {
  number: number;
  title: string;
  body: string;
}

export interface InsightScheduleRow {
  label: string;
  value: string;
}

export interface InsightCallout {
  label: string;
  text: string;
}

export interface InsightStatCallout {
  value: string;
  label: string;
  secondary?: string;
}

export interface InsightArticle {
  id: string;
  section: InsightSectionId;
  badge?: string;
  isLead?: boolean;
  readTime?: string;
  summary?: string;
  statCallout?: InsightStatCallout;
  interactiveChecklist?: boolean;
  title: string;
  paragraphs?: string[];
  schedule?: InsightScheduleRow[];
  bulletGroups?: InsightBulletGroup[];
  numberedPoints?: InsightNumberedPoint[];
  callout?: InsightCallout;
  closingNote?: string[];
  signature?: {
    brand: string;
    tagline: string;
  };
  source?: string;
}

export interface InsightComicStrip {
  src: string;
  fallbackSrc?: string;
  title?: string;
  alt: string;
  caption?: string;
}

export interface InsightEdition {
  id: string;
  editionNumber: number;
  editionLabel: string;
  dateLabel: string;
  shortDate: string;
  isoDate: string;
  tagline: string;
  articles: InsightArticle[];
  finalThought: {
    paragraphs: string[];
    signOff: string;
  };
  comicStrip?: InsightComicStrip;
  editorialNote: string;
}

export interface DatedInsightArticle extends InsightArticle {
  editionId: string;
  editionNumber: number;
  editionLabel: string;
  dateLabel: string;
  shortDate: string;
  isoDate: string;
}

export interface DatedFinalThought {
  editionId: string;
  editionNumber: number;
  editionLabel: string;
  dateLabel: string;
  shortDate: string;
  paragraphs: string[];
  signOff: string;
  comicStrip?: InsightComicStrip;
}

export const INSIGHT_SECTION_META: Record<
  InsightSectionId,
  { title: string; tabLabel: string; subtitle: string; eyebrow: string }
> = {
  'business-briefing': {
    eyebrow: 'Business Briefing',
    tabLabel: 'Business Briefing',
    title: "What's Happening?",
    subtitle: 'News, regulatory updates, and local developments affecting small businesses.',
  },
  'small-business-outlook': {
    eyebrow: 'Small Business Outlook',
    tabLabel: 'Outlook',
    title: 'Planning Ahead',
    subtitle: 'Actionable checklists, practical guidance, and big-picture perspective.',
  },
  'coastmark-corner': {
    eyebrow: 'Coastmark Corner',
    tabLabel: 'Coastmark Corner',
    title: 'Updates & Tips',
    subtitle: 'What we are building plus quick one-minute tips you can use right away.',
  },
};

export const INSIGHTS_CHECKLIST_STORAGE_KEY = 'coastmark_insights_checklist_v1';

/**
 * Add future editions to the TOP of this array (newest first).
 * Each edition automatically becomes the featured issue while older editions
 * remain accessible from the Past Editions strip.
 */
export const INSIGHTS_EDITIONS: InsightEdition[] = [
  {
    id: 'edition-01-2026-12-23',
    editionNumber: 1,
    editionLabel: 'Edition 01',
    dateLabel: 'Wednesday, December 23, 2026',
    shortDate: 'Dec 23, 2026',
    isoDate: '2026-12-23',
    tagline:
      'The latest developments, practical advice and opportunities that matter to small businesses.',
    articles: [
      {
        id: 'ed01-maine-minimum-wage',
        section: 'business-briefing',
        isLead: true,
        readTime: '1 min read',
        summary:
          'Maine raises its minimum wage to $15.70/hr (and the tipped service wage to $7.85/hr) starting January 1, 2027. Check payroll, budgets, and workplace notices.',
        statCallout: {
          value: '$15.70',
          label: 'per hour · effective Jan 1, 2027',
          secondary: 'Tipped service wage: $7.85/hr',
        },
        title: 'Maine minimum wage rises on January 1',
        paragraphs: [
          'New Maine minimum wage from January 1, 2027: $15.70 per hour.',
          'The direct service wage for eligible tipped employees will also rise from $7.55 to $7.85.',
        ],
        bulletGroups: [
          {
            heading: 'Why it matters',
            items: [
              'Employers need to update payroll settings.',
              'Businesses should review staffing budgets and labour costs.',
              'Menu prices, service charges and operating margins may need reviewing.',
              'Employers should check whether local minimum wage ordinances impose higher requirements.',
            ],
          },
        ],
        callout: {
          label: 'What to do',
          text: 'Check your payroll provider, update employment budgets and make sure your workplace wage notices are current.',
        },
        source: 'Maine Department of Labor – Minimum Wage Rates.',
      },
      {
        id: 'ed01-workforce-resilience',
        section: 'business-briefing',
        readTime: '2 min read',
        summary:
          "Westbrook manufacturer American Roots illustrates how quickly staffing disruptions can ripple into sales, delivery, and cash flow.",
        statCallout: {
          value: '$600K',
          label: 'sales shortfall reported',
          secondary: '14 job losses linked',
        },
        title: 'Maine manufacturer highlights the importance of workforce resilience',
        paragraphs: [
          'A recent report on Westbrook-based clothing manufacturer American Roots illustrates how unexpected workforce disruption can affect even established businesses.',
          'The company reported a $600,000 sales shortfall associated with production disruption and said the difficulties contributed to 14 job losses.',
          'The wider lesson for small businesses is that staffing issues can quickly become customer service, production, cash-flow and delivery problems.',
        ],
        bulletGroups: [
          {
            heading: 'Food for thought',
            items: [
              'Do you have contingency plans if key staff are unavailable?',
              'Are essential business processes documented?',
              'Could another employee cover critical responsibilities?',
              'Are customer commitments realistic if operations are disrupted?',
            ],
          },
        ],
        source: 'Associated Press report – American Roots.',
      },
      {
        id: 'ed01-sba-research-funding',
        section: 'business-briefing',
        readTime: '2 min read',
        summary:
          'Revised SBA commercialisation rules gradually raise outside funding requirements for high-volume SBIR and STTR recipients through 2029.',
        statCallout: {
          value: '0% → 50%',
          label: 'outside funding by 2029',
          secondary: '2027: 0% · 2028: 33%',
        },
        title: 'SBA changes requirements for certain research-funded businesses',
        paragraphs: [
          'The Small Business Administration has announced revised commercialisation requirements for businesses receiving SBIR and STTR research funding.',
          'The changes affect businesses with more than 25 Phase II awards over the previous five federal fiscal years.',
          'The new requirements gradually increase the proportion of qualifying funding that must come from sources outside the core Phase I and Phase II programmes:',
        ],
        schedule: [
          { label: '2027', value: '0%' },
          { label: '2028', value: '33%' },
          { label: '2029 onwards', value: '50%' },
        ],
        callout: {
          label: 'Why it matters',
          text: 'Businesses operating in research, technology and innovation should review their funding strategies and understand how these requirements could affect future grant eligibility.',
        },
        closingNote: [
          'This is a specialist change, rather than a requirement affecting ordinary small businesses.',
        ],
        source: 'Official SBA announcement.',
      },
      {
        id: 'ed01-five-things-year-end',
        section: 'small-business-outlook',
        badge: 'Interactive Checklist',
        interactiveChecklist: true,
        readTime: '2 min read',
        summary:
          "December is more than a busy trading month. Tick off these five practical checks to get your business ready for 2027.",
        statCallout: {
          value: '5 Steps',
          label: 'year-end readiness checklist',
        },
        title: 'Five things worth doing before the year ends',
        paragraphs: [
          "December is more than just a busy trading month. It's a useful opportunity to get your business ready for 2027.",
        ],
        numberedPoints: [
          {
            number: 1,
            title: 'Review your finances',
            body: 'Check outstanding invoices, supplier payments, cash flow and upcoming commitments.',
          },
          {
            number: 2,
            title: 'Organise your digital workspace',
            body: 'Archive old documents, organise customer records and make sure important files are backed up.',
          },
          {
            number: 3,
            title: 'Review your marketing',
            body: 'Is your website up to date? Are your social media profiles active? Are customers clear about what you offer?',
          },
          {
            number: 4,
            title: 'Check your processes',
            body: 'Review contracts, client communications, records retention and routine administrative tasks.',
          },
          {
            number: 5,
            title: 'Set realistic goals',
            body: "Identify what worked, what didn't and which activities will genuinely help your business grow.",
          },
        ],
      },
      {
        id: 'ed01-better-way-to-support',
        section: 'coastmark-corner',
        readTime: '1 min read',
        summary:
          "Running a small business often means wearing too many hats. Here's how Coastmark brings everyday support under one roof.",
        title: 'A better way to support your business',
        paragraphs: [
          'Running a small business often means wearing too many hats.',
          "One minute you're dealing with customers, the next you're sorting emails, updating spreadsheets, creating social media posts or trying to keep your website current.",
          "That's where Coastmark comes in.",
          "We're building a business support service designed to take some of that everyday workload off business owners' shoulders.",
          'From administrative support and social media management to creative services and digital solutions, our aim is simple:',
          'Give business owners more time to concentrate on running their businesses.',
        ],
        signature: {
          brand: 'Coastmark Business Studio',
          tagline: 'Your Business. Better Supported.',
        },
      },
      {
        id: 'ed01-one-minute-tip-website',
        section: 'coastmark-corner',
        badge: 'One-Minute Business Tip',
        readTime: '1 min read',
        summary:
          'Try the 30-second homepage test to see if a brand-new visitor immediately understands what you offer and how to reach you.',
        title: 'Your website is your shop window',
        paragraphs: [
          "When was the last time you looked at your website as if you'd never visited it before?",
        ],
        bulletGroups: [
          {
            heading: 'Can a potential customer immediately understand',
            items: [
              'What your business does?',
              'Who you help?',
              'What makes you different?',
              'How to contact you?',
            ],
          },
        ],
        closingNote: [
          "If the answers aren't immediately obvious, you could be losing potential customers without even knowing it.",
        ],
        callout: {
          label: 'Our tip',
          text: 'Ask someone unfamiliar with your business to spend 30 seconds on your homepage and explain what you offer. Their answer might surprise you.',
        },
      },
    ],
    finalThought: {
      paragraphs: [
        "Small businesses don't necessarily need to work harder to achieve more. Sometimes they need better systems, clearer priorities and a little extra support.",
        "That's something worth taking into 2027.",
      ],
      signOff: 'Until next week, stay informed, stay organised and keep moving forward.',
    },
    comicStrip: {
      src: '/assets/aistudio/markus-intro.webp',
      fallbackSrc: '/assets/aistudio/markus-intro.jpg',
      title: 'The (Mis)Adventures of Markus',
      alt: 'The (Mis)Adventures of Markus: Meet Markus! A four-panel comic strip introducing Markus as the self-appointed business guru keeping an eye on news, trends, updates, and opportunities for small businesses in 2027.',
    },
    editorialNote:
      'This content is provided for general information and should not be treated as legal, tax or financial advice. Readers should check original sources and consult an appropriately qualified professional where necessary.',
  },
];

export function toDatedArticles(edition: InsightEdition): DatedInsightArticle[] {
  return edition.articles.map((article) => ({
    ...article,
    editionId: edition.id,
    editionNumber: edition.editionNumber,
    editionLabel: edition.editionLabel,
    dateLabel: edition.dateLabel,
    shortDate: edition.shortDate,
    isoDate: edition.isoDate,
  }));
}

function getArticleSearchText(article: DatedInsightArticle): string {
  const parts: string[] = [
    article.editionLabel,
    article.dateLabel,
    article.shortDate,
    article.section,
    INSIGHT_SECTION_META[article.section].eyebrow,
    INSIGHT_SECTION_META[article.section].title,
    article.badge ?? '',
    article.summary ?? '',
    article.title,
    ...(article.paragraphs ?? []),
    ...(article.closingNote ?? []),
    article.source ?? '',
    article.callout ? `${article.callout.label} ${article.callout.text}` : '',
    article.signature ? `${article.signature.brand} ${article.signature.tagline}` : '',
  ];

  for (const row of article.schedule ?? []) {
    parts.push(`${row.label} ${row.value}`);
  }
  for (const group of article.bulletGroups ?? []) {
    parts.push(group.heading, ...group.items);
  }
  for (const point of article.numberedPoints ?? []) {
    parts.push(`${point.number}. ${point.title} ${point.body}`);
  }

  return parts.join(' ').toLowerCase();
}

function getFinalThoughtSearchText(thought: DatedFinalThought): string {
  return [
    thought.editionLabel,
    thought.dateLabel,
    thought.shortDate,
    'A Final Thought',
    ...thought.paragraphs,
    thought.signOff,
    thought.comicStrip?.title ?? '',
    thought.comicStrip?.alt ?? '',
    thought.comicStrip?.caption ?? '',
  ]
    .join(' ')
    .toLowerCase();
}

export interface FilteredInsights {
  bySection: Record<InsightSectionId, DatedInsightArticle[]>;
  finalThoughts: DatedFinalThought[];
  totalArticleMatches: number;
  totalMatches: number;
}

export function filterInsights(
  editions: InsightEdition[],
  query: string,
  editionId: string = 'all'
): FilteredInsights {
  const normalizedQuery = query.trim().toLowerCase();
  const terms = normalizedQuery ? normalizedQuery.split(/\s+/).filter(Boolean) : [];

  const scopedEditions =
    editionId === 'all' ? editions : editions.filter((ed) => ed.id === editionId);

  const bySection: Record<InsightSectionId, DatedInsightArticle[]> = {
    'business-briefing': [],
    'small-business-outlook': [],
    'coastmark-corner': [],
  };
  const finalThoughts: DatedFinalThought[] = [];

  for (const edition of scopedEditions) {
    for (const article of toDatedArticles(edition)) {
      const haystack = getArticleSearchText(article);
      if (terms.length === 0 || terms.every((term) => haystack.includes(term))) {
        bySection[article.section].push(article);
      }
    }

    const datedThought: DatedFinalThought = {
      editionId: edition.id,
      editionNumber: edition.editionNumber,
      editionLabel: edition.editionLabel,
      dateLabel: edition.dateLabel,
      shortDate: edition.shortDate,
      paragraphs: edition.finalThought.paragraphs,
      signOff: edition.finalThought.signOff,
      comicStrip: edition.comicStrip,
    };
    const thoughtHaystack = getFinalThoughtSearchText(datedThought);
    if (terms.length === 0 || terms.every((term) => thoughtHaystack.includes(term))) {
      finalThoughts.push(datedThought);
    }
  }

  const totalArticleMatches =
    bySection['business-briefing'].length +
    bySection['small-business-outlook'].length +
    bySection['coastmark-corner'].length;

  return {
    bySection,
    finalThoughts,
    totalArticleMatches,
    totalMatches: totalArticleMatches + finalThoughts.length,
  };
}
