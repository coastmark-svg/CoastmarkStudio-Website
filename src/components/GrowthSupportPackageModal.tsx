/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Download, X } from 'lucide-react';

interface GrowthSupportPackageModalProps {
  pdfUrl: string;
  onClose: () => void;
}

interface GrowthServiceCategory {
  category: string;
  activities: string;
  estTime: string;
}

interface ExampleAllocationRow {
  activity: string;
  time: string;
  isReserve?: boolean;
}

const POTENTIAL_SERVICES: readonly GrowthServiceCategory[] = [
  {
    category: 'Social Media Planning & Management',
    activities:
      'Planning monthly content topics and themes; organizing content into a monthly calendar; monitoring Facebook and Instagram activity; scheduling approved content.',
    estTime: '1–2 hours',
  },
  {
    category: 'Content Creation & Scheduling',
    activities:
      'Writing social media captions; preparing content for publication; scheduling approved posts; organizing promotional and informational content.',
    estTime: '1–2 hours',
  },
  {
    category: 'Graphics & Promotional Materials',
    activities:
      'Creating branded graphics; designing promotional posts and announcements; preparing graphics for special events, offers, and business updates.',
    estTime: '1–2 hours',
  },
  {
    category: 'Customer Engagement & Follow-Ups',
    activities:
      'Monitoring routine comments and messages; responding to customer questions using owner-approved information; following up with customers and leads; coordinating routine customer communications.',
    estTime: '1–2 hours',
  },
  {
    category: 'Email Newsletters',
    activities:
      'Writing newsletter content; creating simple branded email layouts; preparing promotional email campaigns; scheduling approved newsletters.',
    estTime: '1–2 hours',
  },
  {
    category: 'Basic Website Updates',
    activities:
      'Updating business information, hours, and contact details; uploading images and content; updating service descriptions and basic website information; making minor content changes.',
    estTime: '30–90 min',
  },
  {
    category: 'Monthly Planning & Coordination',
    activities:
      'Reviewing upcoming business priorities; coordinating social media and promotional activities; organizing monthly tasks and deadlines; discussing upcoming campaigns and business needs.',
    estTime: '1–1.5 hours',
  },
];

const EXAMPLE_ALLOCATION_ROWS: readonly ExampleAllocationRow[] = [
  { activity: 'Social media planning', time: '1.5 hours' },
  { activity: 'Content creation', time: '2 hours' },
  { activity: 'Graphics', time: '2 hours' },
  { activity: 'Customer follow-ups', time: '1 hour' },
  { activity: 'Email newsletter', time: '2 hours' },
  { activity: 'Website updates', time: '1 hour' },
  { activity: 'Monthly coordination', time: '1.5 hours' },
  { activity: 'Remaining flexibility reserve', time: '1 hour', isReserve: true },
];

const MONTHLY_TIME_ALLOWANCE_ITEMS = [
  'The package includes 12 hours of work per month. Clients may select the services they need each month, with priorities and service selections able to change from month to month with advance notice.',
  'Estimated service times are planning guidelines. Actual time may vary depending on the complexity, volume of work, revisions, and materials supplied by the client.',
  'All time spent on planning, communication, coordination, revisions, and completing requested services counts toward the monthly allowance.',
] as const;

const PACKAGE_BOUNDARIES = [
  {
    text: 'Coastmark confirms estimated time requirements before beginning work.',
  },
  {
    text: 'Clients select services based on their monthly business priorities; all services must fit within the monthly 12-hour allowance.',
  },
  {
    text: 'Additional hours require prior client approval at $50 per hour. Unused monthly hours do not roll over.',
  },
  {
    text: "Changes to the upcoming month's service requests must be submitted at least 10 business days before the new monthly work period begins.",
  },
  {
    text: 'Larger projects or services outside the package may be quoted separately.',
  },
  {
    text: 'Client approval is required before publishing content or sending promotional campaigns.',
  },
  {
    label: 'Primary Responsibilities',
    text: "Shared between Beth and husband, depending on the client's needs.",
  },
] as const;

export function GrowthSupportPackageModal({
  pdfUrl,
  onClose,
}: GrowthSupportPackageModalProps) {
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
      aria-labelledby="growth-package-modal-title"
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
              id="growth-package-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white leading-tight"
            >
              Growth Support Package
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#F7D45E] tabular-nums">
              $600 / Month • 12 Hours Per Month
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Growth Support Package details"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 space-y-7 bg-white">
          {/* Package Overview */}
          <p className="text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
            A combination of administrative support and digital marketing for businesses that need an extra set of hands in several areas.
          </p>

          {/* Potential Services and Estimated Time */}
          <section
            aria-labelledby="growth-package-services-heading"
            className="space-y-4"
          >
            <div>
              <h3
                id="growth-package-services-heading"
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
              >
                Potential Services and Estimated Time
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#3B5572]">
                The estimates below are for individual service activities, not a promise that every activity is completed every month.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {POTENTIAL_SERVICES.map((item, index) => (
                <section
                  key={item.category}
                  className={`rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col gap-2.5 ${
                    index === POTENTIAL_SERVICES.length - 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954]">
                      {item.category}
                    </h4>
                    <span className="shrink-0 rounded-md bg-white border border-[#D4DCE4] px-2.5 py-0.5 text-xs font-semibold text-[#052954] tabular-nums">
                      {item.estTime}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#2A496B]">
                    {item.activities}
                  </p>
                </section>
              ))}
            </div>
          </section>

          {/* Example 12-Hour Monthly Allocation + Monthly Time Allowance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            <section
              aria-labelledby="growth-package-allocation-heading"
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <h3
                  id="growth-package-allocation-heading"
                  className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954]"
                >
                  Example 12-Hour Monthly Allocation
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#3B5572]">
                  For example, a client could select the following mix—totaling 11 hours and leaving 1 hour of flexibility within the 12-hour monthly allowance:
                </p>

                <ul className="mt-3 divide-y divide-[#E2E8F0] text-sm text-[#2A496B]">
                  {EXAMPLE_ALLOCATION_ROWS.map((row) => (
                    <li
                      key={row.activity}
                      className="py-2 flex items-center justify-between gap-4"
                    >
                      <span className={row.isReserve ? 'italic text-[#3B5572]' : ''}>
                        {row.activity}
                      </span>
                      <span className="font-semibold text-[#052954] tabular-nums shrink-0">
                        {row.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-[#052954] px-4 py-2.5 flex items-center justify-between gap-4 text-sm font-semibold text-white">
                <span>Total Monthly Allowance</span>
                <span className="text-[#F7D45E] tabular-nums shrink-0">12 hours</span>
              </div>
            </section>

            <section
              aria-labelledby="growth-package-allowance-heading"
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col"
            >
              <h3
                id="growth-package-allowance-heading"
                className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954]"
              >
                Monthly Time Allowance
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2A496B]">
                {MONTHLY_TIME_ALLOWANCE_ITEMS.map((item) => (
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
            aria-labelledby="growth-package-boundaries-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-4"
          >
            <h3
              id="growth-package-boundaries-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              Package Boundaries and Expectations
            </h3>

            <ul className="space-y-2 text-sm leading-relaxed text-[#2A496B]">
              {PACKAGE_BOUNDARIES.map((item) => (
                <li key={item.text} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="text-[#052954] font-semibold select-none"
                  >
                    •
                  </span>
                  <span>
                    {'label' in item && item.label ? (
                      <>
                        <span className="font-semibold text-[#052954]">
                          {item.label}:
                        </span>{' '}
                        {item.text}
                      </>
                    ) : (
                      item.text
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#E2E8F0] text-sm leading-relaxed text-[#2A496B]">
              <p>
                <span className="font-semibold text-[#052954]">Our Goal:</span>{' '}
                To provide businesses with flexible administrative and digital marketing support, helping them stay organized, maintain their online presence, and manage important business activities while giving owners more time to focus on growing their business.
              </p>
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <footer className="bg-[#F8FAFC] border-t border-[#D4DCE4] px-6 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <a
            href={pdfUrl}
            download="Coastmark_2027_Growth_Support_Package.pdf"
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
