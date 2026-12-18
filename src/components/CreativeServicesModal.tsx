/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X } from 'lucide-react';

interface CreativeServicesModalProps {
  onClose: () => void;
}

const CREATIVE_INTRO_PARAGRAPHS = [
  'Making your business stand out takes more than a good product or service. It takes a clear identity, consistent branding, and professional visuals that capture attention and leave a positive impression.',
  'Coastmark Business Studio helps small businesses bring their ideas to life through creative design, branding, and digital content. From eye-catching graphics and promotional materials to website design and branded content, we create practical, professional designs that help your business communicate effectively and connect with its audience.',
  "Whether you're starting a new business and need to establish your brand identity, refreshing existing marketing materials, or looking for creative ways to promote your products and services, we can help turn your ideas into something that works for your business.",
] as const;

const CREATIVE_HELP_ITEMS = [
  {
    label: 'Brand Identity & Consistency',
    description:
      'Develop or refresh your visual identity, helping your business maintain a recognisable and consistent appearance across websites, social media, and printed materials.',
  },
  {
    label: 'Marketing & Promotional Materials',
    description:
      'Create flyers, brochures, business cards, advertisements, promotional graphics, and other materials that showcase your business and its services.',
  },
  {
    label: 'Social Media Graphics',
    description:
      'Design attractive, branded visuals that help your social media content stand out, capture attention, and maintain a professional appearance.',
  },
  {
    label: 'Website Design & Visual Content',
    description:
      'Help establish or improve your online presence through attractive website layouts, engaging imagery, clear presentation, and consistent branding.',
  },
  {
    label: 'Custom Graphic Design',
    description:
      'Bring your ideas to life with tailored graphics, illustrations, digital artwork, and creative designs suited to your business needs.',
  },
  {
    label: 'Business & Event Materials',
    description:
      'Create professional presentations, signage, invitations, menus, and other customised materials for everyday business use or special occasions.',
  },
] as const;

const MAKING_AN_IMPRESSION_PARAGRAPHS = [
  "You don't need an in-house design team or expensive creative resources to present your business professionally. We help take the pressure off by providing accessible creative support, fresh ideas, and practical design solutions that fit your business.",
  'Our aim is to help you build a stronger visual presence, communicate your message clearly, and create a consistent brand that customers recognise and remember.',
] as const;

export function CreativeServicesModal({
  onClose,
}: CreativeServicesModalProps) {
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
      aria-labelledby="creative-services-modal-title"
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
              Coastmark Business Studio
            </p>
            <h2
              id="creative-services-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white leading-tight"
            >
              Creative Services Support
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#F7D45E]">
              Bringing your ideas to life with professional, creative solutions.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Creative Services Support details"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 space-y-7 bg-white">
          <div className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
            {CREATIVE_INTRO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* How We Can Help */}
          <section
            aria-labelledby="creative-help-heading"
            className="space-y-4"
          >
            <h3
              id="creative-help-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              How We Can Help
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm leading-relaxed text-[#2A496B]">
              {CREATIVE_HELP_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] px-5 py-4"
                >
                  <p className="font-semibold text-[#052954]">{item.label}</p>
                  <p className="mt-1">{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Helping Your Business Make an Impression */}
          <section
            aria-labelledby="creative-impression-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-3"
          >
            <h3
              id="creative-impression-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              Helping Your Business Make an Impression
            </h3>

            <div className="space-y-2.5 text-sm sm:text-[15px] leading-[1.68] text-[#2A496B]">
              {MAKING_AN_IMPRESSION_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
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
