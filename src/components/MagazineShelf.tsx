/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, CheckCircle2, Download, ExternalLink, FileText } from 'lucide-react';
import {
  getCurrentMagazineIssue,
  getPastMagazineIssues,
  MAGAZINE_ISSUES,
  type MagazineIssue,
} from '../utils/magazineIssues';

interface MagazineShelfProps {
  issues?: readonly MagazineIssue[];
}

export function MagazineShelf({ issues = MAGAZINE_ISSUES }: MagazineShelfProps) {
  const currentIssue = getCurrentMagazineIssue(issues);
  const pastIssues = getPastMagazineIssues(issues);

  return (
    <aside
      id="insights-magazine"
      aria-labelledby="insights-magazine-heading"
      className="space-y-5 lg:sticky lg:top-24"
    >
      {/* Section Heading */}
      <div className="border-b border-[#D4DCE4] pb-3 flex items-center justify-between gap-2">
        <div>
          <h2
            id="insights-magazine-heading"
            className="text-xs font-bold uppercase tracking-[0.15em] text-[#052954] inline-flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4 text-[#0F6F82] shrink-0" aria-hidden="true" />
            <span>Insights Magazine</span>
          </h2>
          <p className="mt-0.5 text-xs text-[#647B94]">
            Monthly PDF Edition · Free Access
          </p>
        </div>
      </div>

      {/* Current Issue Showcase */}
      {currentIssue && (
        <article className="rounded-2xl bg-[#F7FAFC] border border-[#D4DCE4] p-4 space-y-4 shadow-[0_6px_20px_rgba(5,41,84,0.06)]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] bg-[#052954] text-[#F7D45E] px-2.5 py-1 rounded">
              Current Edition
            </span>
            <span className="text-[11px] font-medium text-[#4B6680] tabular-nums inline-flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-[#0F6F82]" aria-hidden="true" />
              {currentIssue.pageCount}-page PDF
            </span>
          </div>

          {/* Clickable 1:1 Cover Thumbnail */}
          <a
            href={currentIssue.pdfSrc}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${currentIssue.monthLabel} Insights Magazine PDF (opens in a new tab)`}
            className="group relative block aspect-square w-full rounded-xl overflow-hidden bg-white border border-[#D4DCE4] shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
          >
            <img
              src={currentIssue.thumbnailSrc}
              alt={currentIssue.thumbnailAlt}
              width={1024}
              height={1024}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </a>

          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F6F82]">
              {currentIssue.monthLabel} · {currentIssue.issueLabel}
            </p>
            <h3 className="font-display text-lg font-bold tracking-tight text-[#052954] leading-snug text-balance">
              {currentIssue.title}
            </h3>
            <p className="text-xs leading-relaxed text-[#4B6680]">
              {currentIssue.subtitle}
            </p>
          </div>

          {/* Inside This Issue Highlights */}
          {currentIssue.highlights.length > 0 && (
            <ul className="space-y-1.5 pt-2 border-t border-[#E6EEF5]">
              {currentIssue.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-snug text-[#2A496B]"
                >
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#0F6F82] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Primary Read + Download Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5 pt-1">
            <a
              href={currentIssue.pdfSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#052954] text-white text-sm font-semibold hover:bg-[#0B3D78] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <span>Read PDF</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={currentIssue.pdfSrc}
              download={currentIssue.downloadFilename}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white border border-[#CFD8E1] text-[#052954] text-sm font-semibold hover:border-[#052954] hover:bg-[#EEF3F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Download</span>
            </a>
          </div>
        </article>
      )}

      {/* Past Editions 1:1 Grid */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B5572]">
            Past Editions
          </h3>
          {pastIssues.length > 0 && (
            <span className="text-[11px] text-[#647B94] tabular-nums">
              {pastIssues.length} archived
            </span>
          )}
        </div>

        {pastIssues.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {pastIssues.map((issue) => (
              <a
                key={issue.id}
                href={issue.pdfSrc}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${issue.monthLabel} Insights Magazine PDF (opens in a new tab)`}
                className="group rounded-xl bg-white border border-[#D4DCE4] p-2 hover:border-[#052954]/40 hover:shadow-[0_6px_16px_rgba(5,41,84,0.08)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
              >
                <div className="aspect-square w-full rounded-lg overflow-hidden bg-[#F7FAFC] border border-[#E6EEF5]">
                  <img
                    src={issue.thumbnailSrc}
                    alt={issue.thumbnailAlt}
                    width={512}
                    height={512}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2 text-xs font-bold text-[#052954] group-hover:text-[#0F6F82] leading-tight transition-colors">
                  {issue.monthLabel}
                </p>
                <p className="text-[11px] text-[#647B94] leading-tight mt-0.5">
                  {issue.issueLabel} · PDF
                </p>
              </a>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-4 text-center">
            <p className="text-xs leading-relaxed text-[#4B6680]">
              New monthly editions are published here as PDFs. Past covers will appear in this grid.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
