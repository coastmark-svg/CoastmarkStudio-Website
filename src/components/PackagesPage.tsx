/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Info, Mail } from 'lucide-react';
import { AdministrativeSupportPackageModal } from './AdministrativeSupportPackageModal';
import { GrowthSupportPackageModal } from './GrowthSupportPackageModal';
import { SocialMediaSupportPackageModal } from './SocialMediaSupportPackageModal';
import {
  PACKAGES_CONTACT_EMAIL,
  RETAINER_GUIDELINES,
  SUPPORT_PACKAGES,
  type SupportPackage,
} from '../utils/packages';

import { PAGE_PATHS, type PageId } from '../utils/navigation';

interface PackagesPageProps {
  onNavigate?: (page: PageId, href: string) => void;
}

export function PackagesPage({ onNavigate }: PackagesPageProps) {
  const [activePackageModal, setActivePackageModal] =
    useState<SupportPackage | null>(null);

  return (
    <div className="mt-8 sm:mt-10 space-y-10 sm:space-y-12">
      {/* Monthly Support Packages Grid */}
      <section aria-label="Monthly Support Packages" className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {SUPPORT_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] overflow-hidden flex flex-col"
            >
              <div className="bg-[#052954] px-6 py-5 lg:min-h-[140px] flex flex-col justify-between">
                <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white leading-snug text-balance">
                  {pkg.title}
                </h2>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
                  <span className="text-2xl font-bold text-[#F7D45E]">{pkg.price}</span>
                  <span className="text-sm font-medium text-white/90">
                    / {pkg.hoursLabel}
                  </span>
                </p>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight text-[#052954]">
                      Package Overview
                    </h3>
                    <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-[#2A496B]">
                      {pkg.overview.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#E2E8F0]">
                    <h3 className="text-sm font-semibold tracking-tight text-[#052954]">
                      Core Monthly Services
                    </h3>
                    {pkg.servicesIntro && (
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5A718B]">
                        {pkg.servicesIntro}
                      </p>
                    )}
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#2A496B]">
                      {pkg.services.map((service) => (
                        <li key={service} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="text-[#052954] select-none font-semibold"
                          >
                            •
                          </span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActivePackageModal(pkg)}
                    aria-haspopup="dialog"
                    aria-expanded={activePackageModal?.id === pkg.id}
                    className="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 -mr-3 rounded-lg text-sm font-semibold text-[#052954] hover:text-[#0B3D78] hover:bg-[#E8EEF3]/70 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                  >
                    <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>More information</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Contact Strip matching Projects page */}
        <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm font-medium text-[#052954]">
            Not sure which package fits your business? Contact us to tailor a plan.
          </p>
          <a
            href={`mailto:${PACKAGES_CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#052954] hover:text-[#0B3D78] underline underline-offset-4 transition-colors duration-150 break-all sm:break-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
          >
            <Mail className="w-4 h-4 shrink-0 text-[#3B5572]" aria-hidden="true" />
            <span>{PACKAGES_CONTACT_EMAIL}</span>
          </a>
        </div>
      </section>

      {/* Retainer Guidelines & Partnership Terms */}
      <section
        aria-labelledby="retainer-guidelines-heading"
        className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5 sm:p-7"
      >
        <h2
          id="retainer-guidelines-heading"
          className="text-base sm:text-lg font-semibold tracking-tight text-[#052954]"
        >
          Retainer guidelines &amp; partnership terms
        </h2>

        <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm leading-relaxed text-[#2A496B]">
          {RETAINER_GUIDELINES.map((item) => (
            <li key={item.label} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="text-[#8A9BAE] select-none">
                •
              </span>
              <span>
                <span className="font-semibold text-[#052954]">{item.label}:</span>{' '}
                {item.description}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-5 pt-4 border-t border-[#E2E8F0] text-sm text-[#3B5572]">
          Have questions about hours, rollovers, or custom plans?{' '}
          <a
            href={PAGE_PATHS.faqs}
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate('faqs', PAGE_PATHS.faqs);
            }}
            className="font-semibold text-[#052954] hover:text-[#0B3D78] underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
          >
            Read our FAQs
          </a>
        </p>
      </section>

      {activePackageModal?.id === 'administrative-support' && (
        <AdministrativeSupportPackageModal
          pdfUrl={activePackageModal.detailsPdfUrl}
          onClose={() => setActivePackageModal(null)}
        />
      )}

      {activePackageModal?.id === 'social-media-support' && (
        <SocialMediaSupportPackageModal
          pdfUrl={activePackageModal.detailsPdfUrl}
          onClose={() => setActivePackageModal(null)}
        />
      )}

      {activePackageModal?.id === 'growth-support' && (
        <GrowthSupportPackageModal
          pdfUrl={activePackageModal.detailsPdfUrl}
          onClose={() => setActivePackageModal(null)}
        />
      )}
    </div>
  );
}
