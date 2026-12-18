/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Download, X } from 'lucide-react';

interface AdministrativeSupportPackageModalProps {
  pdfUrl: string;
  onClose: () => void;
}

interface ServiceAllowanceRow {
  service: string;
  allowance: string;
}

interface ExampleAllocationRow {
  task: string;
  time: string;
}

interface PolicyItem {
  number: number;
  label: string;
  description: string;
}

const PACKAGE_OVERVIEW_PARAGRAPHS = [
  'Coastmark Business Studio provides flexible administrative support to small-business owners who need help managing everyday business tasks.',
  "Clients can select the administrative services they need each month from our service menu. Work is completed according to the client's priorities and within the six-hour monthly allowance.",
] as const;

const ADMINISTRATIVE_SERVICES_MENU: readonly ServiceAllowanceRow[] = [
  { service: 'Monthly content planning', allowance: '1–1.5 hours' },
  { service: 'Content calendar creation', allowance: '30–60 minutes' },
  { service: 'Caption writing', allowance: '30–60 minutes' },
  { service: 'Canva graphics and branded posts', allowance: '30–60 minutes' },
  { service: 'Promotional graphics and materials', allowance: '30–60 minutes' },
  { service: 'Post scheduling and publishing', allowance: '30–60 minutes' },
  { service: 'Basic Reel and video editing', allowance: '1–2 hours' },
  { service: 'Comment and message monitoring', allowance: '30–60 minutes' },
  { service: 'Routine customer responses', allowance: '30–60 minutes' },
  { service: 'Basic hashtag research', allowance: '30 minutes' },
  { service: 'Email newsletter creation', allowance: '1–2 hours' },
];

const HOW_PACKAGE_WORKS_ITEMS = [
  'Clients select the administrative tasks they need completed.',
  "Tasks are prioritized based on the client's needs and available hours.",
  'Coastmark estimates the time required for each requested task.',
  'Time spent working on approved tasks is tracked against the monthly allowance.',
  'Clients receive updates regarding completed work and remaining hours.',
] as const;

const EXAMPLE_ALLOCATION_ROWS: readonly ExampleAllocationRow[] = [
  { task: 'Email organization', time: '1 hour' },
  { task: 'Customer follow-ups', time: '1 hour' },
  { task: 'Spreadsheet updates', time: '2 hours' },
  { task: 'Appointment scheduling', time: '1 hour' },
  { task: 'Document formatting', time: '1 hour' },
];

const PACKAGE_POLICIES: readonly PolicyItem[] = [
  {
    number: 1,
    label: 'Monthly Time Limit',
    description:
      'The package includes up to six hours of administrative support per month.',
  },
  {
    number: 2,
    label: 'Client Task Selection',
    description:
      'Clients may choose from the available administrative service menu, subject to the included time allowance.',
  },
  {
    number: 3,
    label: 'Task Prioritization',
    description:
      'Requested work will be prioritized according to client needs and the available monthly hours.',
  },
  {
    number: 4,
    label: 'Time Tracking',
    description:
      'All time spent completing approved client tasks will be tracked against the monthly allowance.',
  },
  {
    number: 5,
    label: 'Unused Hours',
    description: 'Unused monthly hours do not roll over into the following month.',
  },
  {
    number: 6,
    label: 'Additional Hours',
    description:
      'Work exceeding the six-hour allowance requires client approval before proceeding. Additional hours are billed at $50 per hour.',
  },
  {
    number: 7,
    label: 'Scope of Work',
    description:
      'Requests outside the listed administrative services may require a separate project quote.',
  },
  {
    number: 8,
    label: 'Communication',
    description:
      'Client communication and task coordination are included within the monthly time allowance.',
  },
  {
    number: 9,
    label: 'Turnaround Times',
    description:
      'Completion times depend on the complexity of the task, workload, and information provided by the client.',
  },
  {
    number: 10,
    label: 'Client Approval',
    description:
      'Any additional work or significant changes to agreed-upon tasks must be approved by the client before proceeding.',
  },
];

const SERVICES_NOT_INCLUDED = [
  'Bookkeeping or accounting.',
  'Payroll processing.',
  'Tax preparation.',
  'Advanced financial reporting.',
  'Cold calling or sales prospecting.',
  'Personal errands.',
  'Legal or professional advice.',
  '24/7 email monitoring or immediate-response availability.',
] as const;

export function AdministrativeSupportPackageModal({
  pdfUrl,
  onClose,
}: AdministrativeSupportPackageModalProps) {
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
      aria-labelledby="admin-package-modal-title"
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
              id="admin-package-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white leading-tight"
            >
              Administrative Support Package
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#F7D45E] tabular-nums">
              $300 / Month • 6 Hours Per Month
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Administrative Support Package details"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 space-y-7 bg-white">
          {/* Package Overview */}
          <div className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
            {PACKAGE_OVERVIEW_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Administrative Services Menu */}
          <section
            aria-labelledby="admin-package-menu-heading"
            className="space-y-3"
          >
            <div>
              <h3
                id="admin-package-menu-heading"
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
              >
                Administrative Services Menu
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#3B5572]">
                Clients may select from the following services: Time allowances are estimates for planning purposes. Actual time may vary depending on the complexity and amount of work requested.
              </p>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] overflow-hidden">
              <div className="bg-[#052954] px-5 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm font-semibold text-white">
                <span>Administrative Service</span>
                <span className="text-right shrink-0">Estimated Time Allowance</span>
              </div>
              <ul className="divide-y divide-[#E2E8F0] text-sm text-[#2A496B]">
                {ADMINISTRATIVE_SERVICES_MENU.map((row) => (
                  <li
                    key={row.service}
                    className="px-5 py-2.5 flex items-center justify-between gap-4"
                  >
                    <span>{row.service}</span>
                    <span className="font-semibold text-[#052954] tabular-nums shrink-0 text-right">
                      {row.allowance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* How the Package Works + Example Monthly Task Allocation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            <section
              aria-labelledby="admin-package-how-heading"
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col"
            >
              <h3
                id="admin-package-how-heading"
                className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954]"
              >
                How the Package Works
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#2A496B]">
                {HOW_PACKAGE_WORKS_ITEMS.map((item) => (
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

            <section
              aria-labelledby="admin-package-allocation-heading"
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <h3
                  id="admin-package-allocation-heading"
                  className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954]"
                >
                  Example Monthly Task Allocation
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#3B5572]">
                  A client may choose to use their six monthly hours as follows. This is an example only; each client&apos;s task allocation will depend on their individual needs.
                </p>

                <ul className="mt-3 divide-y divide-[#E2E8F0] text-sm text-[#2A496B]">
                  {EXAMPLE_ALLOCATION_ROWS.map((row) => (
                    <li
                      key={row.task}
                      className="py-2 flex items-center justify-between gap-4"
                    >
                      <span>{row.task}</span>
                      <span className="font-semibold text-[#052954] tabular-nums shrink-0">
                        {row.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-[#052954] px-4 py-2.5 flex items-center justify-between gap-4 text-sm font-semibold text-white">
                <span>Total Monthly Allowance</span>
                <span className="text-[#F7D45E] tabular-nums shrink-0">6 hours</span>
              </div>
            </section>
          </div>

          {/* Package Boundaries & Business Policies */}
          <section
            aria-labelledby="admin-package-policies-heading"
            className="space-y-4"
          >
            <div>
              <h3
                id="admin-package-policies-heading"
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
              >
                Package Boundaries &amp; Business Policies
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#3B5572]">
                To ensure that Coastmark can provide reliable support while maintaining manageable workloads, the following boundaries apply:
              </p>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm leading-relaxed text-[#2A496B]">
              {PACKAGE_POLICIES.map((policy) => (
                <li
                  key={policy.number}
                  className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] px-5 py-4"
                >
                  <p className="font-semibold text-[#052954] tabular-nums">
                    {policy.number}. {policy.label}
                  </p>
                  <p className="mt-1">{policy.description}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Services Not Included */}
          <section
            aria-labelledby="admin-package-exclusions-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-3.5"
          >
            <h3
              id="admin-package-exclusions-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              Services Not Included
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm leading-relaxed text-[#2A496B]">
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
          </section>
        </div>

        {/* Footer Actions */}
        <footer className="bg-[#F8FAFC] border-t border-[#D4DCE4] px-6 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <a
            href={pdfUrl}
            download="Coastmark_2027_Administrative_Support_Package.pdf"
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
