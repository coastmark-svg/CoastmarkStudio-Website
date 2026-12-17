/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail } from 'lucide-react';
import { SOCIAL_MEDIA_AUDITS, SOCIAL_MEDIA_AUDITS_EMAIL } from '../utils/projects';

export function ProjectsPage() {
  return (
    <div className="mt-8 sm:mt-10">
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

        <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm font-medium text-[#052954]">
            Contact us for more information about Social Media Audits
          </p>
          <a
            href={`mailto:${SOCIAL_MEDIA_AUDITS_EMAIL}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#052954] hover:text-[#0B3D78] underline underline-offset-4 transition-colors duration-150 break-all sm:break-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
          >
            <Mail className="w-4 h-4 shrink-0 text-[#3B5572]" aria-hidden="true" />
            <span>{SOCIAL_MEDIA_AUDITS_EMAIL}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
