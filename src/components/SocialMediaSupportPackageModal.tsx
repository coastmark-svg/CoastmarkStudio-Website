/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Download, X } from 'lucide-react';

interface SocialMediaSupportPackageModalProps {
  pdfUrl: string;
  onClose: () => void;
}

interface SocialServiceCategory {
  title: string;
  items: readonly string[];
}

interface ExampleServiceRow {
  service: string;
  time: string;
}

const SOCIAL_SERVICES_AVAILABLE: readonly SocialServiceCategory[] = [
  {
    title: 'Social Media Content Planning',
    items: [
      'Planning monthly content topics and themes.',
      'Developing post ideas based on business goals and promotions.',
      'Organizing content into a monthly calendar and helping maintain consistent posting.',
    ],
  },
  {
    title: 'Post Creation and Scheduling',
    items: [
      'Writing social media captions, creating and preparing posts for publication, and scheduling approved content.',
      'Organizing posts around promotions, announcements, and business updates.',
    ],
  },
  {
    title: 'Graphics and Promotional Materials',
    items: [
      'Creating branded social media graphics, promotional posts, and announcements for special events and offers.',
      'Maintaining visual consistency across social media platforms.',
    ],
  },
  {
    title: 'Basic Video and Reel Editing',
    items: [
      'Editing client-provided video clips and photos into basic Reels and short-form promotional videos.',
      'Adding text, captions, transitions, and music where appropriate and preparing videos for publication.',
    ],
  },
  {
    title: 'Social Media Monitoring and Engagement',
    items: [
      'Monitoring comments and messages and checking routine audience interactions.',
      'Responding to routine customer questions using owner-approved information; forwarding complaints or sensitive issues requiring owner attention.',
    ],
  },
  {
    title: 'Email Newsletters and Promotional Campaigns',
    items: [
      'Creating basic email newsletters, writing promotional email content, and designing simple branded email layouts.',
      'Preparing and scheduling approved email campaigns (available as an optional service within the monthly allowance and not guaranteed every month).',
    ],
  },
];

const MONTHLY_PLANNING_EXAMPLE: readonly ExampleServiceRow[] = [
  { service: 'Monthly content planning', time: '1 hour' },
  { service: 'Caption writing', time: '1 hour' },
  { service: 'Canva graphics', time: '2 hours' },
  { service: 'Scheduling and publishing', time: '1 hour' },
  { service: 'Basic Reel editing', time: '2 hours' },
  { service: 'Comment and message monitoring', time: '1 hour' },
  { service: 'Routine customer responses', time: '1 hour' },
];

const TIME_GUIDELINES = [
  'The package includes 9 hours of work per month; all time spent on planning, communication, content creation, revisions, scheduling, monitoring, and reporting counts toward the monthly allowance.',
  'Time estimates are approximate planning guidelines, not guaranteed completion times; more complicated graphics, videos, or campaigns may require additional time.',
  "Clients may select different services each month; changes to the upcoming month's service requests must be submitted at least 5 business days before the new monthly work period begins.",
  'Coastmark will confirm estimated time requirements before beginning requested work. Additional hours require prior client approval at $50 per hour. Unused hours do not roll over.',
] as const;

const PACKAGE_BOUNDARIES = [
  'Services are limited to Facebook and Instagram; clients provide business information, photos, videos, and promotional details unless otherwise agreed.',
  'Content must be approved by the client before publication; revisions and changes must remain within the agreed scope and available monthly hours.',
  'Posting frequency and content volume depend on selected services and available hours; response times are based on agreed monitoring arrangements, not 24/7 availability.',
] as const;

const SERVICES_NOT_INCLUDED = [
  'Paid advertising management or ad spend.',
  'Professional photography, on-site video production, or advanced video/animation.',
  'Full website design or development, or advanced email marketing automation.',
  'Influencer outreach, partnership management, crisis communications, or reputation management.',
  'Customer service requiring business decisions or account-specific information not approved by the owner.',
] as const;

export function SocialMediaSupportPackageModal({
  pdfUrl,
  onClose,
}: SocialMediaSupportPackageModalProps) {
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
      aria-labelledby="social-package-modal-title"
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
              Coastmark Business Studio • 2027 Service Package
            </p>
            <h2
              id="social-package-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white leading-tight"
            >
              Social Media Support Package
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#F7D45E] tabular-nums">
              $450 / Month • 9 Hours Per Month
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Social Media Support Package details"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 space-y-7 bg-white">
          {/* Package Overview */}
          <p className="text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
            Coastmark Business Studio provides social media support to help small businesses maintain a consistent, professional, and engaging online presence. This package focuses on Facebook and Instagram and helps business owners stay active online without having to manage every detail themselves.
          </p>

          {/* Services Available */}
          <section
            aria-labelledby="social-package-services-heading"
            className="space-y-4"
          >
            <div>
              <h3
                id="social-package-services-heading"
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
              >
                Services Available
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#3B5572]">
                Clients may select the social media services that best meet their needs within their monthly nine-hour allowance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SOCIAL_SERVICES_AVAILABLE.map((category) => (
                <section
                  key={category.title}
                  className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col"
                >
                  <h4 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954]">
                    {category.title}
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#2A496B]">
                    {category.items.map((item) => (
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
                </section>
              ))}
            </div>
          </section>

          {/* Monthly Service Planning Example + Important Time Guidelines */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            <section
              aria-labelledby="social-package-example-heading"
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <h3
                  id="social-package-example-heading"
                  className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954]"
                >
                  Monthly Service Planning Example
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#3B5572]">
                  This is only an example. Each client&apos;s monthly service selection may look different depending on their business needs.
                </p>

                <ul className="mt-3 divide-y divide-[#E2E8F0] text-sm text-[#2A496B]">
                  {MONTHLY_PLANNING_EXAMPLE.map((row) => (
                    <li
                      key={row.service}
                      className="py-2 flex items-center justify-between gap-4"
                    >
                      <span>{row.service}</span>
                      <span className="font-semibold text-[#052954] tabular-nums shrink-0">
                        {row.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-[#052954] px-4 py-2.5 flex items-center justify-between gap-4 text-sm font-semibold text-white">
                <span>Total Monthly Allowance</span>
                <span className="text-[#F7D45E] tabular-nums shrink-0">9 hours</span>
              </div>
            </section>

            <section
              aria-labelledby="social-package-guidelines-heading"
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col"
            >
              <h3
                id="social-package-guidelines-heading"
                className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954]"
              >
                Important Time Guidelines &amp; Monthly Allowance
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2A496B]">
                {TIME_GUIDELINES.map((item) => (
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
            </section>
          </div>

          {/* Package Boundaries and Expectations */}
          <section
            aria-labelledby="social-package-boundaries-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-3.5"
          >
            <h3
              id="social-package-boundaries-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              Package Boundaries and Expectations
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[#2A496B]">
              {PACKAGE_BOUNDARIES.map((item) => (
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

          {/* Services Not Included & Additional Work */}
          <section
            aria-labelledby="social-package-exclusions-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-4"
          >
            <h3
              id="social-package-exclusions-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              Services Not Included
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm leading-relaxed text-[#2A496B]">
              {SERVICES_NOT_INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="text-[#5A718B] font-semibold select-none"
                  >
                    ×
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#E2E8F0] text-sm leading-relaxed text-[#2A496B]">
              <p>
                <span className="font-semibold text-[#052954]">
                  Additional Work &amp; Our Goal:
                </span>{' '}
                Services outside the package may be quoted separately with prior approval. Our goal is to provide flexible, professional social media support that helps small businesses stay visible and consistent while owners focus on running their business.
              </p>
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <footer className="bg-[#F8FAFC] border-t border-[#D4DCE4] px-6 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <a
            href={pdfUrl}
            download="Coastmark_2027_Social_Media_Support_Package.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-semibold rounded-lg border border-[#052954] bg-white text-[#052954] hover:bg-[#E8EEF3]/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Download PDF</span>
          </a>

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
