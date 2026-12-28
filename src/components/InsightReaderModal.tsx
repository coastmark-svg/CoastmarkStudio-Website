/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  X,
} from 'lucide-react';
import { INSIGHT_SECTION_META, type DatedInsightArticle } from '../utils/insights';

interface InsightReaderModalProps {
  article: DatedInsightArticle;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex: number;
  totalCount: number;
  completedKeys: Set<string>;
  onToggleChecklistItem: (key: string) => void;
}

export function InsightReaderModal({
  article,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
  completedKeys,
  onToggleChecklistItem,
}: InsightReaderModalProps) {
  const sectionMeta = INSIGHT_SECTION_META[article.section];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  const checklistTotal = article.interactiveChecklist ? (article.numberedPoints?.length ?? 0) : 0;
  const checklistDone = article.interactiveChecklist
    ? (article.numberedPoints ?? []).filter((pt) =>
        completedKeys.has(`${article.id}:${pt.number}`)
      ).length
    : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-reader-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#052954]/80 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-[#D4DCE4] shadow-2xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Navy Modal Header */}
        <div className="bg-[#052954] px-5 sm:px-7 py-4 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7D45E]">
              <span>{sectionMeta.eyebrow}</span>
              {article.badge && (
                <>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-white/90">
                    <Lightbulb className="w-3 h-3 text-[#F7D45E]" aria-hidden="true" />
                    {article.badge}
                  </span>
                </>
              )}
            </div>
            <h2
              id="insight-reader-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug text-balance"
            >
              {article.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#F7D45E]" aria-hidden="true" />
                {article.editionLabel} · {article.dateLabel}
              </span>
              {article.readTime && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#F7D45E]" aria-hidden="true" />
                  {article.readTime}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article reader"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Reading Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 space-y-5">
          {/* Stat Highlight Banner */}
          {article.statCallout && (
            <div className="rounded-xl bg-[#F0F7FA] border border-[#0F6F82]/25 px-4 py-3.5 flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="font-display text-2xl sm:text-[28px] font-bold text-[#052954] tabular-nums">
                  {article.statCallout.value}
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#2A496B]">
                  {article.statCallout.label}
                </span>
              </div>
              {article.statCallout.secondary && (
                <span className="text-xs font-semibold text-[#0F6F82] tabular-nums">
                  {article.statCallout.secondary}
                </span>
              )}
            </div>
          )}

          {/* Body Paragraphs */}
          {article.paragraphs && article.paragraphs.length > 0 && (
            <div className="space-y-3 text-[15px] leading-[1.7] text-[#2A496B]">
              {article.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}

          {/* Schedule Table */}
          {article.schedule && article.schedule.length > 0 && (
            <div className="rounded-xl bg-[#F7FAFC] border border-[#D4DCE4] overflow-hidden">
              <dl className="divide-y divide-[#E6EEF5]">
                {article.schedule.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm sm:text-[15px]"
                  >
                    <dt className="font-medium text-[#2A496B]">{row.label}</dt>
                    <dd className="font-bold text-[#052954] tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Bullet Groups */}
          {article.bulletGroups &&
            article.bulletGroups.map((group) => (
              <div key={group.heading} className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#052954]">
                  {group.heading}:
                </p>
                <ul className="space-y-2 text-[15px] leading-[1.65] text-[#2A496B]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="text-[#0F6F82] font-bold select-none mt-[1px]"
                      >
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          {/* Numbered Steps / Interactive Checklist */}
          {article.numberedPoints && article.numberedPoints.length > 0 && (
            <div className="space-y-3">
              {article.interactiveChecklist && checklistTotal > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#052954]">
                    <span>Your progress (saved in this browser)</span>
                    <span className="tabular-nums text-[#0F6F82]">
                      {checklistDone} of {checklistTotal} completed
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E6EEF5] overflow-hidden">
                    <div
                      className="h-full bg-[#0F6F82] transition-all duration-300"
                      style={{ width: `${(checklistDone / checklistTotal) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <ol className="space-y-2.5">
                {article.numberedPoints.map((point) => {
                  const key = `${article.id}:${point.number}`;
                  const isDone = article.interactiveChecklist && completedKeys.has(key);

                  if (article.interactiveChecklist) {
                    return (
                      <li key={point.number}>
                        <button
                          type="button"
                          onClick={() => onToggleChecklistItem(key)}
                          aria-pressed={isDone}
                          className={`w-full text-left flex items-start gap-3 rounded-xl border p-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6F82] ${
                            isDone
                              ? 'bg-[#F0F7FA] border-[#0F6F82]/40'
                              : 'bg-[#F7FAFC] border-[#D4DCE4] hover:border-[#0F6F82]/50'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isDone
                                ? 'bg-[#0F6F82] text-white'
                                : 'bg-white border-2 border-[#B9C8D8] text-transparent'
                            }`}
                          >
                            <Check className="w-4 h-4 stroke-[2.5]" />
                          </span>
                          <div className="space-y-0.5 min-w-0">
                            <p
                              className={`text-sm sm:text-[15px] font-bold transition-colors ${
                                isDone
                                  ? 'text-[#4B6680] line-through'
                                  : 'text-[#052954]'
                              }`}
                            >
                              {point.number}. {point.title}
                            </p>
                            <p className="text-sm leading-relaxed text-[#2A496B]">
                              {point.body}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={point.number}
                      className="flex items-start gap-3 rounded-xl bg-[#F7FAFC] border border-[#E6EEF5] p-3.5"
                    >
                      <span
                        aria-hidden="true"
                        className="w-6 h-6 rounded-md bg-[#052954] text-[#F7D45E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                      >
                        {point.number}
                      </span>
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-sm sm:text-[15px] font-bold text-[#052954]">
                          {point.title}
                        </p>
                        <p className="text-sm leading-relaxed text-[#2A496B]">
                          {point.body}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {/* Closing Note */}
          {article.closingNote && article.closingNote.length > 0 && (
            <div className="space-y-2 text-[15px] leading-relaxed text-[#2A496B] italic">
              {article.closingNote.map((note, index) => (
                <p key={index}>{note}</p>
              ))}
            </div>
          )}

          {/* Callout Box */}
          {article.callout && (
            <div className="rounded-xl bg-[#F0F7FA] border-l-4 border-[#0F6F82] px-4 py-3 text-sm sm:text-[15px] leading-relaxed">
              <strong className="font-bold text-[#0F6F82]">{article.callout.label}: </strong>
              <span className="text-[#052954]">{article.callout.text}</span>
            </div>
          )}

          {/* Signature */}
          {article.signature && (
            <div className="pt-3 border-t border-[#E6EEF5]">
              <p className="font-display text-base font-bold text-[#052954]">
                {article.signature.brand}
              </p>
              <p className="text-sm font-medium text-[#0F6F82] italic">
                {article.signature.tagline}
              </p>
            </div>
          )}

          {/* Source */}
          {article.source && (
            <p className="pt-3 border-t border-[#E6EEF5] text-xs sm:text-[13px] text-[#4B6680]">
              <span className="font-semibold text-[#3B5572]">Source:</span> {article.source}
            </p>
          )}
        </div>

        {/* Footer Story Navigation */}
        <div className="bg-[#F7FAFC] border-t border-[#D4DCE4] px-5 sm:px-7 py-3.5 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={!onPrev}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium text-[#052954] border border-[#CFD8E1] bg-white hover:bg-[#E8EEF3] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <span className="text-xs font-semibold text-[#4B6680] tabular-nums">
            {currentIndex + 1} / {totalCount}
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={!onNext}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium text-[#052954] border border-[#CFD8E1] bg-white hover:bg-[#E8EEF3] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
