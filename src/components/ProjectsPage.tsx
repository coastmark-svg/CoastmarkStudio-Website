/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Info, Mail } from 'lucide-react';
import { BrandAuditModal } from './BrandAuditModal';
import { BrandEssentialsModal } from './BrandEssentialsModal';
import {
  BRANDING_OPTIONS,
  PROJECTS_CONTACT_EMAIL,
  SOCIAL_MEDIA_AUDITS,
  type BrandingOption,
} from '../utils/projects';

import { PAGE_PATHS, type PageId } from '../utils/navigation';

interface ProjectsPageProps {
  onNavigate?: (page: PageId, href: string) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [activeBrandingModal, setActiveBrandingModal] =
    useState<BrandingOption | null>(null);

  return (
    <div className="mt-8 sm:mt-10 space-y-12 sm:space-y-14">
      {/* Social Media Audits Section */}
      <section aria-labelledby="social-media-audits-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2
            id="social-media-audits-heading"
            className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#052954]"
          >
            Social Media Audits
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#2A496B]">
            Independent, professional assessments of your social media presence — complete with written findings, clear recommendations, and a dedicated consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {SOCIAL_MEDIA_AUDITS.map((tier) => (
            <article
              key={tier.id}
              className={`rounded-xl bg-[#F8FAFC] border overflow-hidden flex flex-col ${
                tier.recommended ? 'border-[#052954]/45' : 'border-[#D4DCE4]'
              }`}
            >
              <div className="bg-[#052954] px-6 py-5 lg:min-h-[128px] flex flex-col justify-between">
                <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white leading-snug text-balance">
                  {tier.title}
                </h3>
                <p className="mt-1.5 text-2xl font-bold text-[#F7D45E] tabular-nums">{tier.price}</p>
              </div>

              <div className="p-6 flex-1">
                <ul className="space-y-3 text-sm leading-relaxed text-[#2A496B]">
                  {tier.features.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#052954] select-none font-semibold">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Branding Section */}
      <section aria-labelledby="branding-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2
            id="branding-heading"
            className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#052954]"
          >
            Branding
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {BRANDING_OPTIONS.map((option) => (
            <article
              key={option.id}
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] overflow-hidden flex flex-col"
            >
              <div className="bg-[#052954] px-6 py-5 md:min-h-[152px] flex flex-col justify-start gap-2.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white leading-snug text-balance">
                    {option.title}
                  </h3>
                  <span className="text-2xl font-bold text-[#F7D45E] tabular-nums shrink-0">
                    {option.price}
                  </span>
                </div>
                <p className="text-sm font-medium text-white/90 leading-snug">
                  {option.purpose}
                </p>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold tracking-tight text-[#052954]">
                    {option.listHeading}
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#2A496B]">
                    {option.items.map((item) => (
                      <li key={item.label} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#052954] select-none font-semibold">
                          •
                        </span>
                        <span>
                          <span className="font-semibold text-[#052954]">{item.label}:</span>{' '}
                          {item.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveBrandingModal(option)}
                    aria-haspopup="dialog"
                    aria-expanded={activeBrandingModal?.id === option.id}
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
      </section>

      {/* Contact Strip */}
      <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm font-medium text-[#052954]">
          Contact us for more information about Social Media Audits and Branding
        </p>
        <a
          href={`mailto:${PROJECTS_CONTACT_EMAIL}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#052954] hover:text-[#0B3D78] underline underline-offset-4 transition-colors duration-150 break-all sm:break-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
        >
          <Mail className="w-4 h-4 shrink-0 text-[#3B5572]" aria-hidden="true" />
          <span>{PROJECTS_CONTACT_EMAIL}</span>
        </a>
      </div>

      <p className="text-sm text-[#3B5572] px-1">
        Have questions about how audits or branding projects work?{' '}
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

      {activeBrandingModal?.id === 'brand-audit' && (
        <BrandAuditModal
          price={activeBrandingModal.price}
          onClose={() => setActiveBrandingModal(null)}
        />
      )}

      {activeBrandingModal?.id === 'brand-essentials' && (
        <BrandEssentialsModal
          price={activeBrandingModal.price}
          onClose={() => setActiveBrandingModal(null)}
        />
      )}
    </div>
  );
}
