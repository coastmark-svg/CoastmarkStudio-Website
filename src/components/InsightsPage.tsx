/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import {
  Calendar,
  Compass,
  Lightbulb,
  Newspaper,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  INSIGHTS_EDITIONS,
  INSIGHT_SECTION_META,
  filterInsights,
  type DatedInsightArticle,
  type InsightSectionId,
} from '../utils/insights';

const SECTION_ORDER: readonly InsightSectionId[] = [
  'business-briefing',
  'small-business-outlook',
  'coastmark-corner',
];

function SectionIcon({ id }: { id: InsightSectionId }) {
  if (id === 'business-briefing') {
    return <Newspaper className="w-4 h-4 text-[#F7D45E] shrink-0" aria-hidden="true" />;
  }
  if (id === 'small-business-outlook') {
    return <Compass className="w-4 h-4 text-[#F7D45E] shrink-0" aria-hidden="true" />;
  }
  return <Sparkles className="w-4 h-4 text-[#F7D45E] shrink-0" aria-hidden="true" />;
}

function InsightArticleCard({ article }: { article: DatedInsightArticle }) {
  const isTip = Boolean(article.badge);

  return (
    <article
      className={`rounded-xl bg-white border p-4 sm:p-5 shadow-[0_2px_10px_rgba(5,41,84,0.04)] space-y-3 ${
        isTip ? 'border-[#0F6F82]/35 ring-1 ring-[#0F6F82]/10' : 'border-[#D4DCE4]'
      }`}
    >
      {/* Edition & Date Stamp */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E6EEF5]">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4B6680]">
          <Calendar className="w-3.5 h-3.5 text-[#0F6F82] shrink-0" aria-hidden="true" />
          <span>{article.editionLabel}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.isoDate}>{article.shortDate}</time>
        </div>

        {article.badge && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F6F82] tracking-wide uppercase">
            <Lightbulb className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{article.badge}</span>
          </span>
        )}
      </div>

      {/* Article Title */}
      <h3 className="font-display text-lg font-bold tracking-tight leading-snug text-[#052954] text-balance">
        {article.title}
      </h3>

      {/* Body Paragraphs */}
      {article.paragraphs && article.paragraphs.length > 0 && (
        <div className="space-y-2.5 text-sm leading-relaxed text-[#2A496B]">
          {article.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      )}

      {/* Optional Schedule Table (e.g., SBA phased percentages) */}
      {article.schedule && article.schedule.length > 0 && (
        <div className="rounded-lg bg-[#F7FAFC] border border-[#D4DCE4] overflow-hidden">
          <dl className="divide-y divide-[#E6EEF5]">
            {article.schedule.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 px-3.5 py-2 text-sm"
              >
                <dt className="font-medium text-[#2A496B]">{row.label}</dt>
                <dd className="font-bold text-[#052954] tabular-nums">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Optional Bullet Groups */}
      {article.bulletGroups &&
        article.bulletGroups.map((group) => (
          <div key={group.heading} className="space-y-1.5 pt-1">
            <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#052954]">
              {group.heading}:
            </p>
            <ul className="space-y-1.5 text-sm leading-relaxed text-[#2A496B]">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#0F6F82] font-bold select-none">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

      {/* Optional Numbered Action Steps */}
      {article.numberedPoints && article.numberedPoints.length > 0 && (
        <ol className="space-y-3 pt-1">
          {article.numberedPoints.map((point) => (
            <li
              key={point.number}
              className="flex items-start gap-3 rounded-lg bg-[#F7FAFC] border border-[#E6EEF5] p-3"
            >
              <span
                aria-hidden="true"
                className="w-6 h-6 rounded-md bg-[#052954] text-[#F7D45E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
              >
                {point.number}
              </span>
              <div className="space-y-0.5 min-w-0">
                <p className="text-sm font-bold text-[#052954]">{point.title}</p>
                <p className="text-sm leading-relaxed text-[#2A496B]">{point.body}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {/* Optional Closing Note */}
      {article.closingNote && article.closingNote.length > 0 && (
        <div className="space-y-2 text-sm leading-relaxed text-[#2A496B]">
          {article.closingNote.map((note, index) => (
            <p key={index} className="italic">
              {note}
            </p>
          ))}
        </div>
      )}

      {/* Optional Highlight Callout (e.g., What to do / Our tip) */}
      {article.callout && (
        <div className="rounded-lg bg-[#F0F7FA] border-l-3 border-[#0F6F82] px-3.5 py-2.5 text-sm leading-relaxed text-[#052954]">
          <strong className="font-bold text-[#0F6F82]">{article.callout.label}: </strong>
          <span className="text-[#2A496B]">{article.callout.text}</span>
        </div>
      )}

      {/* Optional Brand Signature */}
      {article.signature && (
        <div className="pt-2 border-t border-[#E6EEF5]">
          <p className="font-display text-sm font-bold text-[#052954]">
            {article.signature.brand}
          </p>
          <p className="text-xs font-medium text-[#0F6F82] italic">
            {article.signature.tagline}
          </p>
        </div>
      )}

      {/* Optional Source Attribution */}
      {article.source && (
        <p className="pt-2 border-t border-[#E6EEF5] text-xs text-[#4B6680]">
          <span className="font-semibold text-[#3B5572]">Source:</span> {article.source}
        </p>
      )}
    </article>
  );
}

export function InsightsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEditionId, setSelectedEditionId] = useState<string>('all');

  const latestEdition = INSIGHTS_EDITIONS[0];

  const filtered = useMemo(
    () => filterInsights(INSIGHTS_EDITIONS, searchQuery, selectedEditionId),
    [searchQuery, selectedEditionId]
  );

  const hasActiveFilter = searchQuery.trim().length > 0 || selectedEditionId !== 'all';

  return (
    <div className="mt-6 sm:mt-8 space-y-6 sm:space-y-8">
      {/* Masthead Search & Edition Controls */}
      <div className="rounded-xl bg-[#F7FAFC] border border-[#D4DCE4] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          {/* Live Search Input */}
          <div className="relative flex-1">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B6680] pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              id="insights-search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search news, tips, topics, sources, or editions..."
              aria-label="Search Coastmark Insights"
              className="w-full min-h-[44px] pl-10 pr-10 py-2 text-sm rounded-lg bg-white border border-[#CFD8E1] text-[#052954] placeholder:text-[#647B94] focus:outline-none focus:border-[#0F6F82] focus:ring-2 focus:ring-[#0F6F82]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-md text-[#4B6680] hover:text-[#052954] hover:bg-[#E8EEF3] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Edition Filter Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="insights-edition-filter" className="sr-only">
              Filter by edition
            </label>
            <select
              id="insights-edition-filter"
              value={selectedEditionId}
              onChange={(event) => setSelectedEditionId(event.target.value)}
              className="min-h-[44px] px-3.5 py-2 text-sm font-medium rounded-lg bg-white border border-[#CFD8E1] text-[#052954] focus:outline-none focus:border-[#0F6F82] focus:ring-2 focus:ring-[#0F6F82]/20 cursor-pointer"
            >
              <option value="all">
                All Editions ({INSIGHTS_EDITIONS.length})
              </option>
              {INSIGHTS_EDITIONS.map((edition) => (
                <option key={edition.id} value={edition.id}>
                  {edition.editionLabel} — {edition.shortDate}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Bar: Latest Date / Active Filter Summary */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B6680]">
          <p className="inline-flex items-center gap-1.5 font-medium">
            <Calendar className="w-3.5 h-3.5 text-[#0F6F82] shrink-0" aria-hidden="true" />
            <span>
              Latest: <strong className="text-[#052954]">{latestEdition.editionLabel}</strong> ·{' '}
              {latestEdition.dateLabel}
            </span>
          </p>

          <div className="flex items-center gap-3">
            {hasActiveFilter ? (
              <>
                <span aria-live="polite" className="font-semibold text-[#052954]">
                  {filtered.totalMatches} {filtered.totalMatches === 1 ? 'result' : 'results'} found
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedEditionId('all');
                  }}
                  className="font-semibold text-[#0F6F82] hover:text-[#052954] underline underline-offset-2 cursor-pointer"
                >
                  Clear filters
                </button>
              </>
            ) : (
              <span>Scroll each section below to browse earlier items.</span>
            )}
          </div>
        </div>
      </div>

      {/* Three Independently Scrollable Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
        {SECTION_ORDER.map((sectionId) => {
          const meta = INSIGHT_SECTION_META[sectionId];
          const items = filtered.bySection[sectionId];

          return (
            <section
              key={sectionId}
              aria-labelledby={`insights-section-${sectionId}`}
              className="rounded-xl bg-[#F7FAFC] border border-[#D4DCE4] overflow-hidden flex flex-col"
            >
              {/* Section Header */}
              <div className="bg-[#052954] px-5 py-4 flex items-start justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7D45E]">
                    <SectionIcon id={sectionId} />
                    <span>{meta.eyebrow}</span>
                  </p>
                  <h2
                    id={`insights-section-${sectionId}`}
                    className="mt-1 font-display text-lg font-bold tracking-tight text-white leading-snug"
                  >
                    {meta.title}
                  </h2>
                </div>
                <span
                  aria-label={`${items.length} items`}
                  className="px-2 py-0.5 rounded-md bg-white/12 text-xs font-semibold text-white/95 tabular-nums shrink-0 mt-0.5"
                >
                  {items.length}
                </span>
              </div>

              {/* Scrollable Feed of Dated Items */}
              <div className="flex-1 max-h-[580px] overflow-y-auto overscroll-contain p-4 space-y-4">
                {items.length > 0 ? (
                  items.map((article) => (
                    <InsightArticleCard key={article.id} article={article} />
                  ))
                ) : (
                  <div className="rounded-xl bg-white border border-dashed border-[#CFD8E1] p-6 text-center space-y-1.5">
                    <p className="text-sm font-semibold text-[#052954]">No matching items</p>
                    <p className="text-xs text-[#4B6680]">
                      Try another search term or clear your filters to view all{' '}
                      {meta.eyebrow} posts.
                    </p>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Final Thought Section & Cartoon Strip Card */}
      {filtered.finalThoughts.length > 0 && (
        <section
          aria-labelledby="insights-final-thought-heading"
          className="space-y-5"
        >
          {filtered.finalThoughts.map((thought) => (
            <div
              key={thought.editionId}
              className={
                thought.comicStrip
                  ? 'grid grid-cols-1 lg:grid-cols-[1fr_minmax(320px,420px)] gap-5 sm:gap-6 items-start'
                  : ''
              }
            >
              <div className="rounded-2xl bg-[#052954] px-6 sm:px-7 py-5 sm:py-6 shadow-[0_6px_20px_rgba(5,41,84,0.12)]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <h2
                    id="insights-final-thought-heading"
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F7D45E]"
                  >
                    A Final Thought
                  </h2>
                  <span className="text-xs font-medium text-white/75 tabular-nums">
                    {thought.editionLabel} · {thought.dateLabel}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {thought.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm sm:text-[15.5px] font-normal leading-relaxed text-white/95"
                    >
                      {paragraph}
                    </p>
                  ))}
                  <p className="pt-1 text-xs sm:text-sm italic text-[#F7D45E]">
                    {thought.signOff}
                  </p>
                </div>
              </div>

              {thought.comicStrip && (
                <figure className="rounded-2xl bg-white border border-[#D4DCE4] p-2.5 shadow-[0_6px_20px_rgba(5,41,84,0.08)] overflow-hidden">
                  <picture className="block w-full">
                    <source srcSet={thought.comicStrip.src} type="image/webp" />
                    <img
                      src={thought.comicStrip.fallbackSrc ?? thought.comicStrip.src}
                      alt={thought.comicStrip.alt}
                      width={1000}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded-xl block"
                    />
                  </picture>
                  {thought.comicStrip.caption && (
                    <figcaption className="mt-2 px-1 text-center text-xs text-[#3B5572]">
                      {thought.comicStrip.caption}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Editorial Note */}
      <aside
        aria-label="Editorial note"
        className="rounded-xl bg-[#F7FAFC] border border-[#D4DCE4] px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-[#4B6680]"
      >
        <strong className="font-semibold text-[#052954]">Editorial Note: </strong>
        {latestEdition.editorialNote}
      </aside>
    </div>
  );
}
