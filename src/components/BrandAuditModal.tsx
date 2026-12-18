/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X } from 'lucide-react';

interface BrandAuditModalProps {
  price: string;
  onClose: () => void;
}

interface AuditInclusionItem {
  title: string;
  description: string;
}

const BRAND_AUDIT_INTRO_PARAGRAPHS = [
  "Your brand is one of your business's most valuable assets. But as a business develops, its branding can sometimes become inconsistent, outdated or disconnected from the image it wants to project.",
  'Different logo versions, changing colours, inconsistent fonts and mismatched marketing materials can gradually dilute your business identity.',
  "Coastmark Business Studio's Brand Audit provides an independent, professional assessment of your existing branding, helping you understand how your business is currently presented and where improvements could make a difference.",
] as const;

const BRAND_AUDIT_INCLUSIONS: readonly AuditInclusionItem[] = [
  {
    title: 'Logo and Visual Identity Review',
    description:
      "We'll examine your existing logo and visual identity, considering its appearance, readability, suitability and how consistently it is being used across your business.",
  },
  {
    title: 'Colour and Typography Assessment',
    description:
      "We'll review your use of colours and fonts across your marketing materials, website and social media to identify inconsistencies and opportunities to create a more coordinated appearance.",
  },
  {
    title: 'Marketing Materials Review',
    description:
      "From business cards and promotional leaflets to digital graphics and advertisements, we'll assess how well your existing materials work together and whether they communicate a recognisable business identity.",
  },
  {
    title: 'Website and Social Media Assessment',
    description:
      "We'll look at how your branding is represented online, including your website, social media profile images, cover graphics and regular content.",
  },
  {
    title: 'Brand Messaging and Presentation',
    description:
      "We'll consider whether your business communicates a consistent identity and whether its visual presentation reflects the professional image you want customers to recognise.",
  },
];

const REPORT_ITEMS = [
  'An overview of your existing branding.',
  'Areas where your branding is working well.',
  'Identified inconsistencies and weaknesses.',
  'Opportunities to improve visual consistency.',
  'Practical recommendations and suggested priorities.',
  'Advice on possible next steps.',
] as const;

const WHAT_HAPPENS_NEXT_PARAGRAPHS = [
  "The Brand Audit is an assessment service, not a redesign package. We won't automatically replace your logo, create new graphics or change your existing branding.",
  "Instead, you'll receive an informed picture of where your brand stands and what could be improved.",
  "If you'd like help implementing the recommendations, Coastmark can discuss individual design projects or our Brand Essentials service.",
] as const;

export function BrandAuditModal({ price, onClose }: BrandAuditModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brand-audit-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#041E3D]/70 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-[#D4DCE4] shadow-[0_24px_64px_rgba(4,20,44,0.45)] overflow-hidden"
      >
        {/* Modal Header */}
        <header className="bg-[#052954] px-6 sm:px-8 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs sm:text-[13px] font-medium text-white/80">
              Coastmark Business Studio • Branding
            </p>
            <h2
              id="brand-audit-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white leading-tight"
            >
              Brand Audit
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#F7D45E] tabular-nums">
              {price} • Understand your brand. Improve your presence.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Brand Audit details"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 space-y-7 bg-white">
          {/* Intro */}
          <div className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
            {BRAND_AUDIT_INTRO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* What Does the Brand Audit Include? */}
          <section
            aria-labelledby="brand-audit-includes-heading"
            className="space-y-4"
          >
            <h3
              id="brand-audit-includes-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              What does the Brand Audit include?
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm leading-relaxed text-[#2A496B]">
              {BRAND_AUDIT_INCLUSIONS.map((item, index) => (
                <li
                  key={item.title}
                  className={`rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] px-5 py-4 ${
                    index === BRAND_AUDIT_INCLUSIONS.length - 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <p className="font-semibold text-[#052954]">{item.title}</p>
                  <p className="mt-1">{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Your Brand Audit Report */}
          <section
            aria-labelledby="brand-audit-report-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-4"
          >
            <div>
              <h3
                id="brand-audit-report-heading"
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
              >
                Your Brand Audit Report
              </h3>
              <p className="mt-1.5 text-sm sm:text-[15px] leading-[1.68] text-[#2A496B]">
                Following our assessment, you&apos;ll receive a written report covering:
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm leading-relaxed text-[#2A496B]">
              {REPORT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="text-[#052954] font-semibold select-none"
                  >
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="pt-2 border-t border-[#E2E8F0] text-sm sm:text-[15px] leading-[1.68] text-[#2A496B]">
              We&apos;ll also arrange a consultation to talk through the findings and answer your questions.
            </p>
          </section>

          {/* What Happens Next? */}
          <section
            aria-labelledby="brand-audit-next-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-3"
          >
            <h3
              id="brand-audit-next-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              What happens next?
            </h3>

            <div className="space-y-2.5 text-sm sm:text-[15px] leading-[1.68] text-[#2A496B]">
              {WHAT_HAPPENS_NEXT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="pt-3 border-t border-[#E2E8F0] text-sm sm:text-[15px] font-semibold text-[#052954]">
              A clearer picture of your brand. A better understanding of where to take it next.
            </p>
          </section>
        </div>

        {/* Footer Actions */}
        <footer className="bg-[#F8FAFC] border-t border-[#D4DCE4] px-6 sm:px-8 py-3.5 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 min-h-[40px] text-sm font-medium rounded-lg bg-[#052954] text-white hover:bg-[#0B3D78] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
