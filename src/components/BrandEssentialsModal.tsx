/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X } from 'lucide-react';

interface BrandEssentialsModalProps {
  price: string;
  onClose: () => void;
}

interface EssentialsStep {
  number: number;
  title: string;
  paragraphs: readonly string[];
  listIntro?: string;
  items?: readonly string[];
  closingParagraph?: string;
}

const BRAND_ESSENTIALS_INTRO_PARAGRAPHS = [
  'Your brand is often the first thing potential customers notice about your business. A professional, consistent visual identity helps you stand out, communicate your personality and create a lasting impression.',
  "Whether you're starting a new business, developing an existing one or simply need a more professional identity, Coastmark Business Studio can help you establish the essential building blocks of your brand.",
  'Brand Essentials brings together the key visual elements your business needs to present itself consistently across digital and printed materials.',
] as const;

const BRAND_ESSENTIALS_STEPS: readonly EssentialsStep[] = [
  {
    number: 1,
    title: 'Brand Discovery Consultation',
    paragraphs: [
      "We'll start by getting to know your business.",
      "We'll discuss what you do, who your customers are, what makes your business different and the image you want to communicate.",
      'This helps establish a creative direction that reflects your business rather than simply producing a logo that looks attractive.',
    ],
  },
  {
    number: 2,
    title: 'Bespoke Logo Design',
    paragraphs: [
      "We'll develop two initial logo concepts based on our agreed creative direction.",
      "Once you've selected your preferred concept, we'll work with you to refine and develop it into your finished business logo.",
    ],
    listIntro: 'Your final identity will include:',
    items: [
      'Primary logo.',
      'Secondary logo variation.',
      'Suitable light and dark versions where appropriate.',
      'Transparent-background versions.',
    ],
  },
  {
    number: 3,
    title: 'Brand Colour Palette',
    paragraphs: [
      "We'll develop a coordinated selection of colours to give your business a recognisable visual identity.",
      "You'll receive the relevant colour references to help maintain consistency across digital and printed materials.",
    ],
  },
  {
    number: 4,
    title: 'Brand Typography',
    paragraphs: [
      "We'll recommend suitable fonts for headings, supporting text and other business communications.",
      "We'll also provide guidance on how to use them effectively to maintain a consistent appearance.",
    ],
  },
  {
    number: 5,
    title: 'Basic Brand Style Guide',
    paragraphs: [
      'Your brand style guide will bring everything together in one convenient reference document.',
    ],
    listIntro: 'It will explain:',
    items: [
      'Your primary and secondary logos.',
      'Approved brand colours.',
      'Recommended typography.',
      'Basic logo usage guidance.',
      'General visual consistency recommendations.',
    ],
    closingParagraph:
      'This gives you a practical reference for future marketing materials and helps ensure your branding remains consistent as your business grows.',
  },
  {
    number: 6,
    title: 'Social Media Branding',
    paragraphs: [
      "We'll create branded profile and cover graphics for up to two selected social media platforms.",
      'These will incorporate your new visual identity, helping your business present a coordinated and professional appearance online.',
    ],
  },
  {
    number: 7,
    title: 'Final Brand Assets',
    paragraphs: [
      "You'll receive an organised collection of your finished branding files, suitable for common digital and print applications.",
      'This gives you the essential assets needed to start using your new identity across your business.',
    ],
  },
];

const WHO_IS_IT_FOR_ITEMS = [
  'New businesses establishing their identity.',
  'Startups preparing to launch.',
  'Small businesses looking to professionalise their appearance.',
  'Existing businesses whose visual identity needs a fresh start.',
  'Business owners who want consistent branding across their online presence and marketing materials.',
] as const;

export function BrandEssentialsModal({
  price,
  onClose,
}: BrandEssentialsModalProps) {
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
      aria-labelledby="brand-essentials-modal-title"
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
              id="brand-essentials-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white leading-tight"
            >
              Brand Essentials
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#F7D45E] tabular-nums">
              {price} • Build your identity. Make your impression.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Brand Essentials details"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 space-y-7 bg-white">
          {/* Intro */}
          <div className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
            {BRAND_ESSENTIALS_INTRO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* What's included? */}
          <section
            aria-labelledby="brand-essentials-includes-heading"
            className="space-y-4"
          >
            <h3
              id="brand-essentials-includes-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              What&apos;s included?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BRAND_ESSENTIALS_STEPS.map((step, index) => (
                <section
                  key={step.number}
                  className={`rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col gap-2.5 ${
                    index === BRAND_ESSENTIALS_STEPS.length - 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <h4 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954] tabular-nums">
                    {step.number}. {step.title}
                  </h4>

                  <div className="space-y-2 text-sm leading-relaxed text-[#2A496B]">
                    {step.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {step.items && (
                    <div className="pt-1 space-y-1.5 text-sm leading-relaxed text-[#2A496B]">
                      {step.listIntro && (
                        <p className="font-semibold text-[#052954]">{step.listIntro}</p>
                      )}
                      <ul className="space-y-1.5">
                        {step.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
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
                    </div>
                  )}

                  {step.closingParagraph && (
                    <p className="pt-1 text-sm leading-relaxed text-[#2A496B]">
                      {step.closingParagraph}
                    </p>
                  )}
                </section>
              ))}
            </div>
          </section>

          {/* Who is Brand Essentials for? */}
          <section
            aria-labelledby="brand-essentials-audience-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-3.5"
          >
            <div>
              <h3
                id="brand-essentials-audience-heading"
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
              >
                Who is Brand Essentials for?
              </h3>
              <p className="mt-1.5 text-sm sm:text-[15px] leading-[1.68] text-[#2A496B]">
                Brand Essentials is ideal for:
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm leading-relaxed text-[#2A496B]">
              {WHO_IS_IT_FOR_ITEMS.map((item) => (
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
          </section>

          {/* The result */}
          <section
            aria-labelledby="brand-essentials-result-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-3"
          >
            <h3
              id="brand-essentials-result-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              The result
            </h3>
            <p className="text-sm sm:text-[15px] leading-[1.68] text-[#2A496B]">
              You&apos;ll have a coordinated visual identity that gives your business a recognisable appearance and provides a foundation for future marketing and promotional activities.
            </p>
            <p className="pt-3 border-t border-[#E2E8F0] text-sm sm:text-[15px] font-semibold text-[#052954]">
              Your business deserves an identity that reflects what it does and where it&apos;s going. Let&apos;s build the foundations together.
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
