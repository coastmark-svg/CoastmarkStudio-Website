/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  POPULAR_SEARCH_ITEMS,
  groupSearchResults,
  searchSite,
  type SearchResultItem,
} from '../utils/siteSearch';

interface SiteSearchModalProps {
  onClose: () => void;
  onSelectResult: (item: SearchResultItem) => void;
}

export function SiteSearchModal({ onClose, onSelectResult }: SiteSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasQuery = query.trim().length > 0;
  const flatResults = useMemo(
    () => (hasQuery ? searchSite(query) : [...POPULAR_SEARCH_ITEMS]),
    [hasQuery, query]
  );
  const groupedResults = useMemo(
    () => (hasQuery ? groupSearchResults(flatResults) : []),
    [flatResults, hasQuery]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (flatResults.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatResults.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length);
    } else if (event.key === 'Enter') {
      const selected = flatResults[activeIndex];
      if (selected) {
        event.preventDefault();
        onSelectResult(selected);
      }
    }
  };

  let runningIndex = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Coastmark Business Studio"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#041E3D]/60 backdrop-blur-xs px-4 pt-14 sm:pt-20 pb-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-[#D4DCE4] shadow-[0_24px_60px_rgba(4,30,61,0.32)] overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#E2E8F0]">
          <Search className="w-5 h-5 text-[#3B5572] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search services, packages, projects, FAQs, or insights..."
            aria-label="Search website"
            autoComplete="off"
            className="w-full bg-transparent text-[15px] sm:text-base text-[#052954] placeholder:text-[#7B8FA4] focus:outline-none"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="px-2 py-1 rounded-md text-xs font-medium text-[#3B5572] hover:text-[#052954] hover:bg-[#E8EEF3] transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#3B5572] hover:text-[#052954] hover:bg-[#E8EEF3] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto px-3 sm:px-4 py-3 sm:py-4 space-y-5">
          {!hasQuery ? (
            <div className="space-y-2">
              <p className="px-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#5A718B]">
                Quick Links
              </p>
              <div className="space-y-1">
                {flatResults.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => onSelectResult(item)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isActive ? 'bg-[#E8EEF3]' : 'hover:bg-[#F4F7FA]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#052954] truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#4B6680] truncate">{item.snippet}</p>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isActive ? 'text-[#052954] translate-x-0.5' : 'text-[#8A9BAE]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : flatResults.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-2">
              <p className="font-semibold text-[#052954]">No results for &ldquo;{query.trim()}&rdquo;</p>
              <p className="text-sm text-[#4B6680]">
                Try searching for &ldquo;pricing&rdquo;, &ldquo;social media&rdquo;, &ldquo;branding&rdquo;, &ldquo;rollover&rdquo;, or &ldquo;minimum wage&rdquo;.
              </p>
            </div>
          ) : (
            groupedResults.map(({ group, items }) => (
              <div key={group} className="space-y-1.5">
                <p className="px-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#5A718B]">
                  {group}
                </p>
                <div className="space-y-1">
                  {items.map((item) => {
                    runningIndex += 1;
                    const currentIdx = runningIndex;
                    const isActive = currentIdx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(currentIdx)}
                        onClick={() => onSelectResult(item)}
                        className={`w-full flex items-start justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                          isActive ? 'bg-[#E8EEF3]' : 'hover:bg-[#F4F7FA]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <p className="text-sm font-semibold text-[#052954]">
                              {item.title}
                            </p>
                            {item.meta && (
                              <span className="text-xs font-medium text-[#3B5572]">
                                {item.meta}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-[#4B6680] line-clamp-2">
                            {item.snippet}
                          </p>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 mt-0.5 shrink-0 transition-transform ${
                            isActive ? 'text-[#052954] translate-x-0.5' : 'text-[#8A9BAE]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Keyboard Hint Footer */}
        <div className="hidden sm:flex items-center justify-between gap-4 px-5 py-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC] text-xs text-[#5A718B]">
          <span>Use ↑ ↓ arrows to move · Enter to open · Esc to close</span>
          <span>Ctrl+K / ⌘K anytime</span>
        </div>
      </div>
    </div>
  );
}
