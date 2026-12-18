/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X } from 'lucide-react';

interface SocialMediaSupportModalProps {
  onClose: () => void;
}

const SOCIAL_INTRO_PARAGRAPHS = [
  'Building a strong social media presence takes time, creativity, planning, and consistency. For many small business owners, keeping up with regular posts, creating engaging content, responding to trends, and maintaining an active online presence can quickly become another demanding job on an already busy schedule.',
  'Coastmark Business Studio helps take that pressure away.',
  'We provide practical social media support that helps small businesses build their online presence, connect with potential customers, and keep their brand visible. From planning content and writing engaging captions to creating professional graphics and scheduling regular posts, we help make sure your business stays active and relevant online.',
] as const;

const HOW_WE_HELP_ITEMS = [
  {
    label: 'Consistent Posting',
    description:
      'Keep your social media pages active with a planned schedule of regular, relevant content.',
  },
  {
    label: 'Content Planning',
    description:
      'Develop content ideas that reflect your business, showcase your services, highlight your products, and connect with your target audience.',
  },
  {
    label: 'Professional Graphics',
    description:
      'Create attractive, branded visuals that help your business stand out and maintain a consistent professional appearance.',
  },
  {
    label: 'Caption Writing',
    description:
      'Write engaging, informative captions that communicate your message, encourage interaction, and give customers a reason to take notice.',
  },
  {
    label: 'Hashtags and Visibility',
    description:
      'Use relevant hashtags and content approaches to help your posts reach a wider, more appropriate audience.',
  },
  {
    label: 'Post Scheduling',
    description:
      'Organise and schedule content in advance, reducing the pressure of having to think of something to post every day.',
  },
  {
    label: 'Performance Monitoring',
    description:
      'Review basic engagement and performance information to understand which content is attracting attention and where improvements can be made.',
  },
] as const;

const WHY_IT_MATTERS_PARAGRAPHS = [
  'Your social media pages are often one of the first places potential customers look when researching a business. An inactive page, inconsistent messaging, or poorly presented content can leave the wrong impression.',
  'Regular, well-planned content helps build recognition, demonstrate professionalism, establish trust, and keep your business in front of the people who matter.',
  "Whether you're starting from scratch and need help establishing your online presence, or already have an audience but struggle to maintain consistency, Coastmark can provide the support you need.",
  'Our goal is simple: to help you spend less time worrying about what to post and more time running your business.',
] as const;

export function SocialMediaSupportModal({
  onClose,
}: SocialMediaSupportModalProps) {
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
      aria-labelledby="social-media-modal-title"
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
              id="social-media-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white leading-tight"
            >
              Social Media Support
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#F7D45E]">
              Building Your Presence. Connecting With Your Audience. Growing Your Business.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Social Media Support details"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 space-y-7 bg-white">
          <div className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
            {SOCIAL_INTRO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* How We Can Help Your Business */}
          <section
            aria-labelledby="social-help-heading"
            className="space-y-4"
          >
            <h3
              id="social-help-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              How We Can Help Your Business
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm leading-relaxed text-[#2A496B]">
              {HOW_WE_HELP_ITEMS.map((item, index) => (
                <li
                  key={item.label}
                  className={`rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] px-5 py-4 ${
                    index === HOW_WE_HELP_ITEMS.length - 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <p className="font-semibold text-[#052954]">{item.label}</p>
                  <p className="mt-1">{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Why Social Media Support Matters */}
          <section
            aria-labelledby="why-social-matters-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-3"
          >
            <h3
              id="why-social-matters-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              Why Social Media Support Matters
            </h3>

            <div className="space-y-2.5 text-sm sm:text-[15px] leading-[1.68] text-[#2A496B]">
              {WHY_IT_MATTERS_PARAGRAPHS.map((paragraph) => (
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
