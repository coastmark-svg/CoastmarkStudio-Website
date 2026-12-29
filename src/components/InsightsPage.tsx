/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Lightbulb,
  Maximize2,
  Newspaper,
  X,
} from 'lucide-react';
import { DAILY_NEWS_DATA } from '../utils/dailyNews';
import {
  INSIGHTS_CHECKLIST_STORAGE_KEY,
  INSIGHTS_EDITIONS,
  INSIGHT_SECTION_META,
  toDatedArticles,
  type DatedInsightArticle,
  type InsightSectionId,
} from '../utils/insights';
import { InsightReaderModal } from './InsightReaderModal';
import { TodayNewsSection } from './TodayNewsSection';

type InsightsViewMode = 'news' | 'magazine';
type CategoryTabId = 'all' | InsightSectionId;

const CATEGORY_TABS: readonly { id: CategoryTabId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'business-briefing', label: 'Business Briefing' },
  { id: 'small-business-outlook', label: 'Outlook' },
  { id: 'coastmark-corner', label: 'Coastmark Corner' },
];

function loadCompletedChecklist(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(INSIGHTS_CHECKLIST_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
    return new Set();
  } catch {
    return new Set();
  }
}

export function InsightsPage() {
  const [viewMode, setViewMode] = useState<InsightsViewMode>(() =>
    DAILY_NEWS_DATA.items.length > 0 ? 'news' : 'magazine'
  );
  const [activeEditionId, setActiveEditionId] = useState<string>(INSIGHTS_EDITIONS[0].id);
  const [activeTab, setActiveTab] = useState<CategoryTabId>('all');
  const [readerArticleId, setReaderArticleId] = useState<string | null>(null);
  const [isComicExpanded, setIsComicExpanded] = useState(false);
  const [completedKeys, setCompletedKeys] = useState<Set<string>>(() =>
    loadCompletedChecklist()
  );

  const activeEdition = useMemo(
    () => INSIGHTS_EDITIONS.find((ed) => ed.id === activeEditionId) ?? INSIGHTS_EDITIONS[0],
    [activeEditionId]
  );
  const isLatestEdition = activeEdition.id === INSIGHTS_EDITIONS[0].id;

  const editionArticles = useMemo(() => toDatedArticles(activeEdition), [activeEdition]);

  const leadArticle = useMemo(
    () => editionArticles.find((article) => article.isLead) ?? editionArticles[0],
    [editionArticles]
  );

  const railArticles = useMemo(
    () => editionArticles.filter((article) => article.id !== leadArticle?.id),
    [editionArticles, leadArticle]
  );

  const briefingSecondary = useMemo(
    () =>
      editionArticles.filter(
        (article) =>
          article.section === 'business-briefing' && article.id !== leadArticle?.id
      ),
    [editionArticles, leadArticle]
  );

  const checklistArticle = useMemo(
    () =>
      editionArticles.find(
        (article) =>
          article.section === 'small-business-outlook' && article.interactiveChecklist
      ),
    [editionArticles]
  );

  const outlookOtherArticles = useMemo(
    () =>
      editionArticles.filter(
        (article) =>
          article.section === 'small-business-outlook' &&
          article.id !== checklistArticle?.id
      ),
    [editionArticles, checklistArticle]
  );

  const coastmarkArticles = useMemo(
    () => editionArticles.filter((article) => article.section === 'coastmark-corner'),
    [editionArticles]
  );

  const filteredTabArticles = useMemo(
    () =>
      activeTab === 'all'
        ? editionArticles
        : editionArticles.filter((article) => article.section === activeTab),
    [activeTab, editionArticles]
  );

  const tabCounts = useMemo<Record<CategoryTabId, number>>(
    () => ({
      all: editionArticles.length,
      'business-briefing': editionArticles.filter((a) => a.section === 'business-briefing')
        .length,
      'small-business-outlook': editionArticles.filter(
        (a) => a.section === 'small-business-outlook'
      ).length,
      'coastmark-corner': editionArticles.filter((a) => a.section === 'coastmark-corner')
        .length,
    }),
    [editionArticles]
  );

  const readerIndex = useMemo(
    () => editionArticles.findIndex((article) => article.id === readerArticleId),
    [editionArticles, readerArticleId]
  );
  const readerArticle = readerIndex >= 0 ? editionArticles[readerIndex] : null;

  const toggleChecklistItem = (key: string) => {
    setCompletedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      try {
        window.localStorage.setItem(
          INSIGHTS_CHECKLIST_STORAGE_KEY,
          JSON.stringify(Array.from(next))
        );
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      return next;
    });
  };

  useEffect(() => {
    if (!isComicExpanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsComicExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isComicExpanded]);

  const getArticleSnippet = (article: DatedInsightArticle): string =>
    article.summary ?? article.paragraphs?.[0] ?? '';

  const renderChecklistCard = (article: DatedInsightArticle) => {
    const points = article.numberedPoints ?? [];
    const doneCount = points.filter((pt) =>
      completedKeys.has(`${article.id}:${pt.number}`)
    ).length;
    const progressPct = points.length > 0 ? (doneCount / points.length) * 100 : 0;

    return (
      <article
        key={article.id}
        className="rounded-2xl bg-white border border-[#D4DCE4] p-5 sm:p-6 shadow-[0_2px_14px_rgba(5,41,84,0.05)] flex flex-col justify-between gap-4"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F6F82]">
              {INSIGHT_SECTION_META[article.section].eyebrow} · Checklist
            </span>
            <span className="text-xs font-semibold text-[#052954] tabular-nums">
              {doneCount} of {points.length} done
            </span>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#052954] leading-snug text-balance">
              {article.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4B6680]">
              {getArticleSnippet(article)}
            </p>
          </div>

          {/* Sleek Progress Track */}
          <div className="h-1.5 w-full rounded-full bg-[#E6EEF5] overflow-hidden">
            <div
              className="h-full bg-[#0F6F82] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Interactive Check-Off List */}
          <ol className="space-y-2">
            {points.map((point) => {
              const key = `${article.id}:${point.number}`;
              const isDone = completedKeys.has(key);

              return (
                <li key={point.number}>
                  <button
                    type="button"
                    onClick={() => toggleChecklistItem(key)}
                    aria-pressed={isDone}
                    className={`w-full text-left flex items-start gap-3 rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6F82] ${
                      isDone
                        ? 'bg-[#F0F7FA] border-[#0F6F82]/35'
                        : 'bg-[#F7FAFC] border-[#E6EEF5] hover:border-[#0F6F82]/45'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isDone
                          ? 'bg-[#0F6F82] text-white'
                          : 'bg-white border-2 border-[#B9C8D8] text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-semibold leading-snug transition-colors ${
                          isDone ? 'text-[#4B6680] line-through' : 'text-[#052954]'
                        }`}
                      >
                        {point.title}
                      </p>
                      <p className="text-xs leading-relaxed text-[#4B6680] mt-0.5">
                        {point.body}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="pt-3 border-t border-[#E6EEF5] flex items-center justify-between gap-3">
          <span className="text-xs text-[#647B94]">Progress saves in your browser</span>
          <button
            type="button"
            onClick={() => setReaderArticleId(article.id)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#052954] hover:text-[#0F6F82] cursor-pointer transition-colors"
          >
            <span>Open full view</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </article>
    );
  };

  const renderPreviewCard = (article: DatedInsightArticle, compact = false) => {
    const isTip = Boolean(article.badge && !article.interactiveChecklist);

    return (
      <article
        key={article.id}
        className={`group rounded-2xl border transition-all duration-150 flex flex-col justify-between cursor-pointer focus-within:ring-2 focus-within:ring-[#0F6F82]/30 ${
          isTip
            ? 'bg-[#F0F7FA] border-[#0F6F82]/30 border-l-4 border-l-[#0F6F82] hover:border-[#0F6F82]/60'
            : 'bg-white border-[#D4DCE4] hover:border-[#052954]/35 hover:shadow-[0_6px_20px_rgba(5,41,84,0.08)]'
        } ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}`}
        onClick={() => setReaderArticleId(article.id)}
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span
              className={`font-bold uppercase tracking-[0.12em] inline-flex items-center gap-1 ${
                isTip ? 'text-[#0F6F82]' : 'text-[#3B5572]'
              }`}
            >
              {isTip && <Lightbulb className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              {article.badge ?? INSIGHT_SECTION_META[article.section].eyebrow}
            </span>
            {article.readTime && (
              <span className="inline-flex items-center gap-1 text-[#647B94] font-medium">
                <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                {article.readTime}
              </span>
            )}
          </div>

          <h3
            className={`font-display font-bold tracking-tight text-[#052954] group-hover:text-[#0F6F82] transition-colors leading-snug text-balance ${
              compact ? 'text-lg' : 'text-lg sm:text-xl'
            }`}
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setReaderArticleId(article.id);
              }}
              className="text-left cursor-pointer focus-visible:outline-none"
            >
              {article.title}
            </button>
          </h3>

          {article.statCallout && (
            <div className="rounded-lg bg-[#F7FAFC] border border-[#E6EEF5] px-3 py-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span className="font-display text-lg font-bold text-[#052954] tabular-nums">
                {article.statCallout.value}
              </span>
              <span className="text-xs font-medium text-[#4B6680]">
                {article.statCallout.label}
              </span>
            </div>
          )}

          <p className="text-sm leading-relaxed text-[#2A496B] line-clamp-3">
            {getArticleSnippet(article)}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#E6EEF5]/90 flex items-center justify-between gap-2 text-xs">
          <span className="text-[#647B94] font-medium tabular-nums">
            {article.shortDate}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#052954] group-hover:text-[#0F6F82] transition-colors">
            <span>{isTip ? 'Read tip' : 'Read story'}</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </article>
    );
  };

  return (
    <div className="mt-6 sm:mt-7 space-y-6 sm:space-y-8">
      {/* Top-Level Mode Switcher: Today's News vs. Insights Magazine */}
      <div
        role="tablist"
        aria-label="Coastmark Insights sections"
        className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-xl bg-[#EEF3F7] border border-[#D4DCE4]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'news'}
          onClick={() => setViewMode('news')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
            viewMode === 'news'
              ? 'bg-[#052954] text-white shadow-xs'
              : 'text-[#3B5572] hover:text-[#052954] hover:bg-white/70'
          }`}
        >
          <Newspaper className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Today&apos;s News</span>
          {DAILY_NEWS_DATA.items.length > 0 && (
            <span
              className={`text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded ${
                viewMode === 'news'
                  ? 'bg-[#F7D45E] text-[#052954]'
                  : 'bg-[#DCE5EE] text-[#052954]'
              }`}
            >
              {DAILY_NEWS_DATA.items.length}
            </span>
          )}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'magazine'}
          onClick={() => setViewMode('magazine')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
            viewMode === 'magazine'
              ? 'bg-[#052954] text-white shadow-xs'
              : 'text-[#3B5572] hover:text-[#052954] hover:bg-white/70'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Insights Magazine</span>
          <span
            className={`text-[11px] font-medium tabular-nums ${
              viewMode === 'magazine' ? 'text-[#F7D45E]' : 'text-[#647B94]'
            }`}
          >
            {INSIGHTS_EDITIONS[0].editionLabel}
          </span>
        </button>
      </div>

      {/* TODAY'S NEWS: Automatically Updated Daily RSS Briefing */}
      {viewMode === 'news' && (
        <TodayNewsSection
          latestEditionLabel={INSIGHTS_EDITIONS[0].editionLabel}
          latestEditionDate={INSIGHTS_EDITIONS[0].dateLabel}
          onOpenMagazine={() => {
            setViewMode('magazine');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* INSIGHTS MAGAZINE: Weekly Curated Editions */}
      {viewMode === 'magazine' && (
        <div className="space-y-6 sm:space-y-8">
      {/* Edition Masthead & Category Tabs */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[13px] text-[#4B6680]">
          <div className="inline-flex flex-wrap items-center gap-2 font-medium">
            <Calendar className="w-4 h-4 text-[#0F6F82] shrink-0" aria-hidden="true" />
            <span className="font-bold text-[#052954]">{activeEdition.editionLabel}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={activeEdition.isoDate}>{activeEdition.dateLabel}</time>
            {isLatestEdition ? (
              <span className="ml-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F6F82] border border-[#0F6F82]/30 bg-[#F0F7FA] px-2 py-0.5 rounded">
                Latest Issue
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setActiveEditionId(INSIGHTS_EDITIONS[0].id)}
                className="ml-1 text-xs font-semibold text-[#0F6F82] hover:text-[#052954] underline underline-offset-2 cursor-pointer"
              >
                Back to latest
              </button>
            )}
          </div>

          <span className="text-xs text-[#647B94] tabular-nums">
            {editionArticles.length} stories in this edition
          </span>
        </div>

        {/* Clean Horizontal Category Tabs */}
        <div
          role="tablist"
          aria-label="Insights categories"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto border-b border-[#D4DCE4] -mb-px"
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3 sm:px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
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
                  {tabCounts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ALL TAB: Modern News-App Layout */}
      {activeTab === 'all' && leadArticle && (
        <div className="space-y-6 sm:space-y-7">
          {/* Top Issue Hero: Lead Story + In This Edition Rail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Lead Briefing Card */}
            <article
              onClick={() => setReaderArticleId(leadArticle.id)}
              className="group lg:col-span-7 rounded-2xl bg-[#052954] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_10px_28px_rgba(5,41,84,0.18)] cursor-pointer hover:bg-[#073163] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold uppercase tracking-[0.16em] text-[#F7D45E]">
                    Lead Story · {INSIGHT_SECTION_META[leadArticle.section].eyebrow}
                  </span>
                  {leadArticle.readTime && (
                    <span className="inline-flex items-center gap-1 text-white/75 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#F7D45E]" aria-hidden="true" />
                      {leadArticle.readTime}
                    </span>
                  )}
                </div>

                <h2 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-bold tracking-tight leading-[1.12] text-white text-balance">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setReaderArticleId(leadArticle.id);
                    }}
                    className="text-left cursor-pointer focus-visible:outline-none"
                  >
                    {leadArticle.title}
                  </button>
                </h2>

                {leadArticle.statCallout && (
                  <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-display text-2xl sm:text-3xl font-bold text-[#F7D45E] tabular-nums">
                        {leadArticle.statCallout.value}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-white/90">
                        {leadArticle.statCallout.label}
                      </span>
                    </div>
                    {leadArticle.statCallout.secondary && (
                      <span className="text-xs font-medium text-[#6FD3E6] tabular-nums">
                        {leadArticle.statCallout.secondary}
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm sm:text-[15.5px] leading-relaxed text-white/90 max-w-xl">
                  {getArticleSnippet(leadArticle)}
                </p>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-white/75 tabular-nums">
                  {leadArticle.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F7D45E] text-[#052954] text-xs sm:text-sm font-bold group-hover:bg-white transition-colors">
                  <span>Read full briefing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </article>

            {/* In This Edition Quick-Scan Rail */}
            <aside
              aria-label="In this edition"
              className="lg:col-span-5 rounded-2xl bg-[#F7FAFC] border border-[#D4DCE4] overflow-hidden flex flex-col"
            >
              <div className="px-5 py-3.5 border-b border-[#D4DCE4] bg-white flex items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#052954]">
                  In This Edition
                </h2>
                <span className="text-[11px] font-medium text-[#647B94] tabular-nums">
                  {activeEdition.shortDate}
                </span>
              </div>

              <ul className="divide-y divide-[#E6EEF5] flex-1">
                {railArticles.map((article) => (
                  <li key={article.id}>
                    <button
                      type="button"
                      onClick={() => setReaderArticleId(article.id)}
                      className="w-full text-left px-5 py-3.5 hover:bg-white transition-colors flex items-center justify-between gap-3 cursor-pointer group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F6F82]"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em]">
                          <span className="text-[#0F6F82]">
                            {article.badge ?? INSIGHT_SECTION_META[article.section].eyebrow}
                          </span>
                          {article.readTime && (
                            <span className="text-[#647B94] font-medium normal-case tracking-normal">
                              · {article.readTime}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-[#052954] group-hover:text-[#0F6F82] leading-snug line-clamp-2 transition-colors">
                          {article.title}
                        </p>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-[#8DA2B8] group-hover:text-[#0F6F82] shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          {/* Briefing Stories Row */}
          {briefingSecondary.length > 0 && (
            <section aria-labelledby="insights-briefings-heading" className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="insights-briefings-heading"
                  className="text-xs font-bold uppercase tracking-[0.15em] text-[#052954]"
                >
                  More Business Briefings
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('business-briefing')}
                  className="text-xs font-semibold text-[#0F6F82] hover:text-[#052954] cursor-pointer"
                >
                  View all briefings →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {briefingSecondary.map((article) => renderPreviewCard(article))}
              </div>
            </section>
          )}

          {/* Outlook Checklist + Coastmark Corner Spotlights */}
          {(checklistArticle || coastmarkArticles.length > 0) && (
            <section aria-label="Outlook and Coastmark Corner" className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
              {checklistArticle && (
                <div className="lg:col-span-7">{renderChecklistCard(checklistArticle)}</div>
              )}

              <div
                className={`${
                  checklistArticle ? 'lg:col-span-5' : 'lg:col-span-12'
                } space-y-4 sm:space-y-5`}
              >
                {outlookOtherArticles.map((article) => renderPreviewCard(article, true))}
                {coastmarkArticles.map((article) => renderPreviewCard(article, true))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* FILTERED CATEGORY TAB VIEW */}
      {activeTab !== 'all' && (
        <div className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#052954]">
              {INSIGHT_SECTION_META[activeTab].title}
            </h2>
            <p className="mt-1 text-sm text-[#4B6680]">
              {INSIGHT_SECTION_META[activeTab].subtitle}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-5 sm:gap-6 ${
              filteredTabArticles.length > 1 ? 'md:grid-cols-2' : ''
            }`}
          >
            {filteredTabArticles.map((article) =>
              article.interactiveChecklist
                ? renderChecklistCard(article)
                : renderPreviewCard(article)
            )}
          </div>
        </div>
      )}

      {/* Final Thought & Click-to-Enlarge Comic Spotlight */}
      <section
        aria-labelledby="insights-final-thought-heading"
        className={
          activeEdition.comicStrip
            ? 'grid grid-cols-1 lg:grid-cols-[1fr_minmax(300px,380px)] gap-5 sm:gap-6 items-start'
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
              {activeEdition.editionLabel} · {activeEdition.dateLabel}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {activeEdition.finalThought.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm sm:text-[15.5px] font-normal leading-relaxed text-white/95"
              >
                {paragraph}
              </p>
            ))}
            <p className="pt-1 text-xs sm:text-sm italic text-[#F7D45E]">
              {activeEdition.finalThought.signOff}
            </p>
          </div>
        </div>

        {activeEdition.comicStrip && (
          <figure className="rounded-2xl bg-white border border-[#D4DCE4] p-2.5 shadow-[0_6px_20px_rgba(5,41,84,0.08)] overflow-hidden">
            <div className="flex items-center justify-between gap-2 px-1 pb-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#052954]">
                {activeEdition.comicStrip.title ?? "This Week's Comic"}
              </span>
              <button
                type="button"
                onClick={() => setIsComicExpanded(true)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F6F82] hover:text-[#052954] cursor-pointer"
              >
                <Maximize2 className="w-3 h-3" aria-hidden="true" />
                <span>Enlarge</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setIsComicExpanded(true)}
              aria-label={`Enlarge comic: ${activeEdition.comicStrip.title ?? 'Markus comic strip'}`}
              className="block w-full rounded-xl overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6F82]"
            >
              <picture className="block w-full">
                <source srcSet={activeEdition.comicStrip.src} type="image/webp" />
                <img
                  src={activeEdition.comicStrip.fallbackSrc ?? activeEdition.comicStrip.src}
                  alt={activeEdition.comicStrip.alt}
                  width={1000}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block hover:scale-[1.01] transition-transform duration-200"
                />
              </picture>
            </button>
          </figure>
        )}
      </section>

      {/* Past Editions Archive Strip */}
      <section aria-labelledby="insights-editions-heading" className="pt-2 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="insights-editions-heading"
            className="text-xs font-bold uppercase tracking-[0.15em] text-[#3B5572]"
          >
            Editions Archive
          </h2>
          <span className="text-xs text-[#647B94]">
            New editions appear here weekly
          </span>
        </div>

        <div className="flex items-stretch gap-3 overflow-x-auto pb-1">
          {INSIGHTS_EDITIONS.map((edition) => {
            const isCurrent = edition.id === activeEdition.id;
            return (
              <button
                key={edition.id}
                type="button"
                onClick={() => {
                  setActiveEditionId(edition.id);
                  setActiveTab('all');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={isCurrent ? 'true' : undefined}
                className={`min-w-[210px] text-left rounded-xl border px-4 py-3 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                  isCurrent
                    ? 'bg-[#052954] border-[#052954] text-white'
                    : 'bg-[#F7FAFC] border-[#D4DCE4] text-[#052954] hover:border-[#0F6F82]'
                }`}
              >
                <p
                  className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                    isCurrent ? 'text-[#F7D45E]' : 'text-[#0F6F82]'
                  }`}
                >
                  {edition.editionLabel}
                  {edition.id === INSIGHTS_EDITIONS[0].id ? ' · Latest' : ''}
                </p>
                <p
                  className={`mt-1 text-sm font-semibold tabular-nums ${
                    isCurrent ? 'text-white' : 'text-[#052954]'
                  }`}
                >
                  {edition.shortDate}
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    isCurrent ? 'text-white/75' : 'text-[#647B94]'
                  }`}
                >
                  {edition.articles.length} stories
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Editorial Note */}
      <aside
        aria-label="Editorial note"
        className="rounded-xl bg-[#F7FAFC] border border-[#D4DCE4] px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-[#4B6680]"
      >
        <strong className="font-semibold text-[#052954]">Editorial Note: </strong>
        {activeEdition.editorialNote}
      </aside>
        </div>
      )}

      {/* Article Reader Modal */}
      {readerArticle && (
        <InsightReaderModal
          article={readerArticle}
          currentIndex={readerIndex}
          totalCount={editionArticles.length}
          onClose={() => setReaderArticleId(null)}
          onPrev={
            readerIndex > 0
              ? () => setReaderArticleId(editionArticles[readerIndex - 1].id)
              : undefined
          }
          onNext={
            readerIndex < editionArticles.length - 1
              ? () => setReaderArticleId(editionArticles[readerIndex + 1].id)
              : undefined
          }
          completedKeys={completedKeys}
          onToggleChecklistItem={toggleChecklistItem}
        />
      )}

      {/* Fullscreen Comic Lightbox */}
      {isComicExpanded && activeEdition.comicStrip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEdition.comicStrip.title ?? 'Comic strip viewer'}
          onClick={() => setIsComicExpanded(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#041E3D]/92 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setIsComicExpanded(false);
            }}
            aria-label="Close enlarged comic"
            className="fixed top-4 right-4 sm:top-5 sm:right-6 z-60 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-white text-[#052954] font-semibold text-sm shadow-xl hover:bg-[#E8EEF3] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Close</span>
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="max-w-[min(92vw,760px)] max-h-[88vh] rounded-2xl bg-white p-2 shadow-2xl overflow-hidden"
          >
            <picture className="block">
              <source srcSet={activeEdition.comicStrip.src} type="image/webp" />
              <img
                src={activeEdition.comicStrip.fallbackSrc ?? activeEdition.comicStrip.src}
                alt={activeEdition.comicStrip.alt}
                className="w-full h-auto max-h-[calc(88vh-16px)] object-contain rounded-xl block"
              />
            </picture>
          </div>
        </div>
      )}
    </div>
  );
}
