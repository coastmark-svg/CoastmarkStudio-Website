/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Mail } from 'lucide-react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  getFaqsByCategory,
  type FaqCategoryId,
} from '../utils/faqs';
import { getPageFromPathname, PAGE_PATHS, type PageId } from '../utils/navigation';

interface FAQsPageProps {
  initialOpenFaqId?: string | null;
  onNavigate?: (page: PageId, href: string) => void;
}

export function FAQsPage({ initialOpenFaqId, onNavigate }: FAQsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | FaqCategoryId>('all');
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => {
    if (initialOpenFaqId && FAQ_ITEMS.some((item) => item.id === initialOpenFaqId)) {
      return new Set([initialOpenFaqId]);
    }
    return new Set([FAQ_ITEMS[0].id]);
  });

  useEffect(() => {
    if (!initialOpenFaqId) return;
    const match = FAQ_ITEMS.find((item) => item.id === initialOpenFaqId);
    if (!match) return;
    setSelectedCategory('all');
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.add(match.id);
      return next;
    });
    const frameId = window.requestAnimationFrame(() => {
      const el = document.getElementById(`faq-item-${match.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [initialOpenFaqId]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(getPageFromPathname(href), href);
  };

  const visibleCategories =
    selectedCategory === 'all'
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <div className="mt-8 sm:mt-10 space-y-8 sm:space-y-10">
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
            selectedCategory === 'all'
              ? 'bg-[#052954] text-white'
              : 'bg-[#F8FAFC] text-[#3B5572] border border-[#D4DCE4] hover:text-[#052954] hover:bg-[#E8EEF3]'
          }`}
        >
          All Questions
        </button>
        {FAQ_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                isActive
                  ? 'bg-[#052954] text-white'
                  : 'bg-[#F8FAFC] text-[#3B5572] border border-[#D4DCE4] hover:text-[#052954] hover:bg-[#E8EEF3]'
              }`}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      {/* Grouped Accordion Sections */}
      <div className="space-y-8 sm:space-y-10">
        {visibleCategories.map((category) => {
          const items = getFaqsByCategory(category.id);
          return (
            <section
              key={category.id}
              aria-labelledby={`faq-cat-${category.id}`}
              className="space-y-4"
            >
              <div>
                <h2
                  id={`faq-cat-${category.id}`}
                  className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-[#052954]"
                >
                  {category.title}
                </h2>
                <p className="mt-1 text-sm sm:text-[15px] text-[#4B6680]">
                  {category.description}
                </p>
              </div>

              <div className="rounded-xl border border-[#D4DCE4] bg-[#F8FAFC] divide-y divide-[#D4DCE4] overflow-hidden">
                {items.map((item) => {
                  const isOpen = openIds.has(item.id);
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-button-${item.id}`;

                  return (
                    <article key={item.id} id={`faq-item-${item.id}`}>
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(item.id)}
                          className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-white/80 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#052954]"
                        >
                          <span className="font-semibold text-[15px] sm:text-base text-[#052954] leading-snug">
                            {item.question}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-5 h-5 text-[#3B5572] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#052954]' : ''
                            }`}
                          />
                        </button>
                      </h3>

                      {isOpen && (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm sm:text-[15px] leading-relaxed text-[#2A496B] bg-white/70"
                        >
                          <p className="max-w-3xl">{item.answer}</p>
                          {item.ctaLabel && item.ctaHref && (
                            <div className="mt-3.5">
                              <a
                                href={item.ctaHref}
                                onClick={(e) => handleLinkClick(e, item.ctaHref!)}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052954] hover:text-[#0B3D78] underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
                              >
                                <span>{item.ctaLabel}</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                              </a>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Contact Callout */}
      <div className="rounded-xl bg-[#052954] px-6 sm:px-8 py-6 sm:py-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-[0_6px_20px_rgba(5,41,84,0.12)]">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Still have a question?
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-white/85 max-w-xl">
            Send us a quick note about your business and we will be happy to point you in the right direction.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={PAGE_PATHS.contact}
            onClick={(e) => handleLinkClick(e, PAGE_PATHS.contact)}
            className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-md bg-[#F7D45E] hover:bg-[#FCE07B] text-[#052954] text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact Us
          </a>
          <a
            href="mailto:info@coastmarkbusinessstudio.com"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md border border-white/30 hover:border-white/60 text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
          >
            <Mail className="w-4 h-4 shrink-0 text-[#F7D45E]" aria-hidden="true" />
            <span>Email Us</span>
          </a>
        </div>
      </div>
    </div>
  );
}
