/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X } from 'lucide-react';

interface AdministrativeSupportModalProps {
  onClose: () => void;
}

interface AdminServiceCategory {
  number: number;
  title: string;
  summary: string;
  items: readonly string[];
}

const ADMIN_INTRO_PARAGRAPHS = [
  'Running a small business involves much more than delivering products or services. Behind the scenes, there’s a constant stream of emails, appointments, paperwork, customer enquiries, records and everyday tasks that all need attention.',
  'At Coastmark Business Studio, we help small businesses stay organised, operate more efficiently and keep on top of the administrative workload.',
  'Whether you’re a sole trader juggling everything yourself or a growing business that needs an extra pair of hands, we provide practical, flexible administrative support tailored to your needs.',
] as const;

const ADMIN_CATEGORIES: readonly AdminServiceCategory[] = [
  {
    number: 1,
    title: 'Inbox and Email Management',
    summary: 'Keep your inbox under control and your communications organised.',
    items: [
      'Sorting and prioritising incoming emails.',
      'Organising folders, labels and email categories.',
      'Identifying important messages requiring attention.',
      'Preparing draft responses and routine correspondence.',
      'Helping ensure customer enquiries don’t get overlooked.',
    ],
  },
  {
    number: 2,
    title: 'Diary and Appointment Coordination',
    summary:
      'Make managing your time easier and reduce the risk of missed appointments.',
    items: [
      'Scheduling meetings and appointments.',
      'Coordinating calendars and availability.',
      'Sending appointment confirmations and reminders.',
      'Managing changes and cancellations.',
      'Helping organise your daily and weekly schedule.',
    ],
  },
  {
    number: 3,
    title: 'Data Entry and Record Keeping',
    summary: 'Keep your business information accurate, accessible and organised.',
    items: [
      'Updating spreadsheets and business records.',
      'Maintaining customer and supplier information.',
      'Updating basic CRM databases.',
      'Organising digital paperwork and documents.',
      'Creating and maintaining simple tracking systems.',
    ],
  },
  {
    number: 4,
    title: 'Document Preparation and Organisation',
    summary:
      'Give your business a more professional and organised approach to everyday paperwork.',
    items: [
      'Creating and formatting business documents.',
      'Preparing letters, forms and basic reports.',
      'Updating existing documents and templates.',
      'Organising digital files and folders.',
      'Improving document naming and storage systems.',
    ],
  },
  {
    number: 5,
    title: 'Digital File and Cloud Organisation',
    summary:
      'A cluttered digital workspace can be just as frustrating as a cluttered office.',
    items: [
      'Organising Google Drive and other cloud storage.',
      'Creating logical folder structures.',
      'Sorting and categorising existing files.',
      'Helping establish consistent file-naming conventions.',
      'Making important documents easier to locate and access.',
    ],
  },
  {
    number: 6,
    title: 'General Business Administration',
    summary: 'Take care of recurring jobs that consume valuable time.',
    items: [
      'Basic online research and information gathering.',
      'Maintaining task lists and project trackers.',
      'Preparing routine correspondence.',
      'Assisting with customer information updates.',
      'Helping coordinate everyday business activities.',
    ],
  },
];

const WHY_CHOOSE_PILLARS = [
  {
    label: 'Flexible',
    description: 'Support that fits your business requirements.',
  },
  {
    label: 'Practical',
    description: 'We focus on the tasks that make the biggest difference.',
  },
  {
    label: 'Organised',
    description: 'Helping you establish better systems and processes.',
  },
  {
    label: 'Personal',
    description: 'A straightforward, approachable working relationship.',
  },
] as const;

export function AdministrativeSupportModal({
  onClose,
}: AdministrativeSupportModalProps) {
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
      aria-labelledby="admin-support-modal-title"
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
              id="admin-support-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white leading-tight"
            >
              Administrative Support
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#F7D45E]">
              Less time on administration. More time running your business.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Administrative Support details"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable PDF Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 space-y-7 bg-white">
          <div className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
            {ADMIN_INTRO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* 6 Numbered Support Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ADMIN_CATEGORIES.map((category) => (
              <section
                key={category.number}
                className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 flex flex-col"
              >
                <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954] tabular-nums">
                  {category.number}. {category.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] font-medium leading-relaxed text-[#3B5572]">
                  {category.summary}
                </p>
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

          {/* Why Choose Coastmark Section */}
          <section
            aria-labelledby="why-choose-coastmark-heading"
            className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-6 space-y-4"
          >
            <h3
              id="why-choose-coastmark-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#052954]"
            >
              Why choose Coastmark?
            </h3>

            <div className="space-y-2.5 text-sm sm:text-[15px] leading-[1.68] text-[#2A496B]">
              <p>
                Small business owners often end up wearing too many hats. Administration can quickly take time away from customers, business development and the work that actually generates revenue.
              </p>
              <p>
                Coastmark provides an extra layer of support without the commitment and overheads associated with employing additional staff.
              </p>
            </div>

            <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm leading-relaxed text-[#2A496B]">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <li
                  key={pillar.label}
                  className="rounded-lg bg-white border border-[#E2E8F0] px-4 py-3"
                >
                  <span className="font-semibold text-[#052954]">{pillar.label}:</span>{' '}
                  <span>{pillar.description}</span>
                </li>
              ))}
            </ul>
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
