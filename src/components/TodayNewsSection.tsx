/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ArrowDown, ExternalLink, RefreshCw } from 'lucide-react';
import {
  DAILY_NEWS_CATEGORY_META,
  DAILY_NEWS_CATEGORY_ORDER,
  DAILY_NEWS_DATA,
  filterDailyNews,
  formatNewsShortDate,
  formatNewsUpdatedLabel,
  getDailyNewsHighlights,
  groupDailyNewsByDate,
  sanitizeExternalUrl,
  type DailyNewsCategoryId,
  type DailyNewsItem,
} from '../utils/dailyNews';

type NewsFilterId = 'all' | DailyNewsCategoryId;

const FILTER_TABS: readonly { id: NewsFilterId; label: string }[] = [
  { id: 'all', label: 'All Headlines' },
  { id: 'small-business', label: 'Small Business' },
  { id: 'maine-business', label: 'Maine Business' },
  { id: 'social-media', label: 'Social Media' },
];

export function TodayNewsSection() {
  const [activeCategory, setActiveCategory] = useState<NewsFilterId>('all');

  const allItems = DAILY_NEWS_DATA.items;
  const counts = useMemo<Record<NewsFilterId, number>>(
    () => ({
      all: allItems.length,
      'small-business': allItems.filter((item) => item.category === 'small-business').length,
      'maine-business': allItems.filter((item) => item.category === 'maine-business').length,
      'social-media': allItems.filter((item) => item.category === 'social-media').length,
    }),
    [allItems]
  );

  const highlights = useMemo(() => getDailyNewsHighlights(allItems), [allItems]);
  const highlightIds = useMemo(() => new Set(highlights.map((item) => item.id)), [highlights]);

  const filteredItems = useMemo(
    () => filterDailyNews(allItems, activeCategory),
    [allItems, activeCategory]
  );

  const feedItems = useMemo(
    () =>
      activeCategory === 'all'
        ? filteredItems.filter((item) => !highlightIds.has(item.id))
        : filteredItems,
    [activeCategory, filteredItems, highlightIds]
  );

  const dateGroups = useMemo(() => groupDailyNewsByDate(feedItems), [feedItems]);

  const uniqueSources = useMemo(
    () => Array.from(new Set(DAILY_NEWS_DATA.sources.map((s) => s.name))),
    []
  );

  const updatedLabel = DAILY_NEWS_DATA.updatedAt
    ? formatNewsUpdatedLabel(DAILY_NEWS_DATA.updatedAt)
    : 'Updated daily';

  const renderNewsCard = (item: DailyNewsItem, variant: 'lead' | 'highlight' | 'standard' = 'standard') => {
    const safeUrl = sanitizeExternalUrl(item.url);
    if (!safeUrl) return null;

    const meta = DAILY_NEWS_CATEGORY_META[item.category];
    const dateLabel = formatNewsShortDate(item.publishedAt);
    const isLead = variant === 'lead';
    const isHighlight = variant === 'highlight';

    return (
      <article
        key={item.id}
        className={`group rounded-2xl bg-white border border-[#D4DCE4] hover:border-[#052954]/35 hover:shadow-[0_6px_20px_rgba(5,41,84,0.08)] transition-all duration-150 flex flex-col justify-between ${
          isLead
            ? `md:col-span-2 border-l-4 ${meta.borderAccentClass.replace('border-t-', 'border-l-')} p-5 sm:p-6 shadow-[0_2px_12px_rgba(5,41,84,0.05)]`
            : isHighlight
              ? `border-t-4 ${meta.borderAccentClass} p-4 sm:p-5 shadow-[0_2px_12px_rgba(5,41,84,0.04)]`
              : 'p-4 sm:p-5'
        }`}
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span
              className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.12em] ${meta.accentClass}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${meta.dotClass}`} aria-hidden="true" />
              {meta.shortLabel}
            </span>
            {dateLabel && (
              <time
                dateTime={item.publishedAt}
                className="text-[#647B94] font-medium tabular-nums"
              >
                {dateLabel}
              </time>
            )}
          </div>

          <h3
            className={`font-display font-bold tracking-tight text-[#052954] group-hover:text-[#0F6F82] transition-colors leading-snug text-balance ${
              isLead ? 'text-xl sm:text-2xl' : 'text-base sm:text-[17px]'
            }`}
          >
            <a
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6F82] rounded-sm"
            >
              {item.title}
            </a>
          </h3>

          {item.summary && (
            <p className={`text-sm leading-relaxed text-[#355270] ${isLead ? 'line-clamp-3' : 'line-clamp-3'}`}>
              {item.summary}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-[#E6EEF5] flex items-center justify-between gap-3 text-xs">
          <span className="font-semibold text-[#4B6680] truncate">{item.source}</span>
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#052954] group-hover:text-[#0F6F82] shrink-0 transition-colors"
            aria-label={`Read "${item.title}" at ${item.source} (opens in a new tab)`}
          >
            <span>Read article</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  };

  if (allItems.length === 0) {
    return (
      <div className="rounded-2xl bg-[#F7FAFC] border border-[#D4DCE4] px-6 py-10 text-center space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F6F82]">
          Today&apos;s News
        </p>
        <h2 className="font-display text-2xl font-bold text-[#052954]">
          Daily headlines update automatically each morning
        </h2>
        <p className="text-sm text-[#4B6680] max-w-md mx-auto leading-relaxed">
          Fresh small business, Maine business, and social media updates are fetched automatically
          from free public RSS feeds.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Meta Row & Category Filter Tabs */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-[#052954] inline-flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-[#0F6F82] shrink-0" aria-hidden="true" />
              <span>Today&apos;s News</span>
            </h2>
            <p className="mt-0.5 text-xs text-[#647B94]">
              Updated daily · Latest refresh: {updatedLabel}
            </p>
          </div>

          <a
            href="#insights-magazine"
            className="lg:hidden inline-flex items-center gap-1 text-xs font-semibold text-[#0F6F82] hover:text-[#052954] underline underline-offset-4"
          >
            <span>Monthly PDF Magazine</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <span className="hidden sm:inline text-xs text-[#647B94] tabular-nums">
            {allItems.length} headlines across {DAILY_NEWS_CATEGORY_ORDER.length} topics
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter daily news by topic"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto border-b border-[#D4DCE4] -mb-px"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative px-3 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                  isSelected
                    ? 'border-[#052954] text-[#052954]'
                    : 'border-transparent text-[#4B6680] hover:text-[#052954] hover:border-[#CFD8E1]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`ml-1.5 text-[11px] tabular-nums ${
                    isSelected ? 'text-[#0F6F82]' : 'text-[#647B94]'
                  }`}
                >
                  {counts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Snapshot Row (All Headlines mode): 1 Lead + 2 Topic Cards */}
      {activeCategory === 'all' && highlights.length > 0 && (
        <section aria-labelledby="daily-highlights-heading" className="space-y-3">
          <h3
            id="daily-highlights-heading"
            className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B5572]"
          >
            Latest Across Every Topic
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {highlights.map((item, idx) =>
              renderNewsCard(item, idx === 0 ? 'lead' : 'highlight')
            )}
          </div>
        </section>
      )}

      {/* Selected Topic Intro (Filtered mode) */}
      {activeCategory !== 'all' && (
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#052954]">
            {DAILY_NEWS_CATEGORY_META[activeCategory].label} News
          </h3>
          <p className="mt-1 text-sm text-[#4B6680]">
            {DAILY_NEWS_CATEGORY_META[activeCategory].description}
          </p>
        </div>
      )}

      {/* Date-Grouped Headlines Feed */}
      <div className="space-y-6">
        {dateGroups.map((group) => (
          <section key={group.dayKey} className="space-y-3">
            <div className="flex items-center gap-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B5572] whitespace-nowrap">
                {group.label}
              </h3>
              <div className="h-px flex-1 bg-[#E6EEF5]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.items.map((item) => renderNewsCard(item, 'standard'))}
            </div>
          </section>
        ))}
      </div>

      {/* Source Attribution Note */}
      <aside
        aria-label="News sources note"
        className="rounded-xl bg-[#F7FAFC] border border-[#D4DCE4] px-4 sm:px-5 py-3.5 text-xs leading-relaxed text-[#4B6680]"
      >
        <strong className="font-semibold text-[#052954]">About Today&apos;s News: </strong>
        Headlines are pulled automatically each morning from free public RSS feeds ({uniqueSources.join(', ')}) and link directly to the original publishers. Content is provided for general information and does not reflect Coastmark&apos;s legal, tax, or financial advice.
      </aside>
    </div>
  );
}
