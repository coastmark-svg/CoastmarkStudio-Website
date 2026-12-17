/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactForm } from './ContactForm';
import { HowCoastmarkHelpsPage } from './HowCoastmarkHelpsPage';
import { PackagesPage } from './PackagesPage';
import { ProjectsPage } from './ProjectsPage';
import { ServicesPage } from './ServicesPage';
import { type PageId } from '../utils/navigation';

export type { PageId };

interface PrototypePageProps {
  page: Exclude<PageId, 'home'>;
}

const PAGE_TITLES: Record<Exclude<PageId, 'home'>, string> = {
  services: 'Services',
  packages: 'Packages',
  projects: 'Projects',
  about: 'Welcome to Coastmark Business Studio',
  contact: 'Contact',
  'how-coastmark-can-help': 'How Coastmark Can Help.',
};

// SEO & AEO: Renders semantic section landmarks (<section>, <h1>-<h3>, <article>) and clear entity/FAQ copy
// aligned with the Schema.org ProfessionalService, OfferCatalog, and FAQPage JSON-LD in index.html.
export function PrototypePage({ page }: PrototypePageProps) {
  const title = PAGE_TITLES[page];

  return (
    <section
      id={page}
      aria-labelledby={`${page}-title`}
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12"
    >
      <div className="bg-white rounded-2xl border border-[#D4DCE4] min-h-[380px] sm:min-h-[430px] lg:min-h-[480px] px-6 sm:px-10 md:px-12 lg:px-16 pt-6 sm:pt-8 md:pt-9 lg:pt-10 pb-8 sm:pb-10 md:pb-12">
        {/* Page Header (Welcome, Packages, Projects, Contact & Case Studies pages) */}
        {page !== 'services' && (
          <div className="max-w-3xl">
            <h1
              id={`${page}-title`}
              className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight leading-[1.08] text-[#052954] text-balance"
            >
              {title}
            </h1>
            {page === 'about' ? (
              <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                <span className="block">You focus on building your business.</span>
                <span className="block">We’ll help take care of the details.</span>
              </p>
            ) : page === 'packages' ? (
              <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                Clear pricing, dependable support, and flexible monthly hours tailored to your business priorities.
              </p>
            ) : page === 'projects' ? (
              <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                Focused, fixed-scope support for specific business milestones — no monthly retainer required.
              </p>
            ) : page === 'contact' ? (
              <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                If you&apos;d like to know more about our services and how we can help get in touch
              </p>
            ) : (
              <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                Administrative support, social media management, and creative services — brought together under one dependable point of contact.
              </p>
            )}
          </div>
        )}

        {/* Page-Specific Content & Minimalist Grayscale Placeholder Layouts */}
        {page === 'services' && <ServicesPage />}

        {page === 'packages' && <PackagesPage />}

        {page === 'about' && (
          <div className="mt-8 sm:mt-10 space-y-10 sm:space-y-12">
            {/* Top Split: Welcome Story + Unobstructed Studio Portrait */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7 space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#2A496B]">
                <p>
                  Running a business takes time, dedication, and attention to countless details. But those details shouldn’t get in the way of what matters most — growing your business.
                </p>
                <p>
                  At Coastmark Business Studio, we provide practical, reliable, and personalized business support to help entrepreneurs, startups, and small business owners stay organized, work efficiently, and focus on their goals.
                </p>
                <p>
                  Our hybrid approach brings together administrative assistance, social media management, and creative services under one roof. Rather than working with multiple providers, you can turn to Coastmark for a combination of everyday business support, digital presence management, and creative solutions tailored to your needs.
                </p>
                <p>
                  Whether it’s keeping your business organized, maintaining your social media presence, developing engaging content, or helping bring a new idea to life, we’re here to make running your business a little easier.
                </p>
                <p>
                  We understand that every business is different. That’s why we offer flexible services tailored to your individual needs, whether you’re looking for help with a specific project or ongoing support as your business grows.
                </p>
                <p>
                  Think of us as an extra pair of hands, a fresh perspective, and a dependable partner in keeping your business moving forward.
                </p>
              </div>

              <figure className="order-first lg:order-last lg:col-span-5 w-full max-w-[440px] mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-[#D4DCE4] bg-[#F7FAFC] shadow-sm">
                <img
                  src="./assets/aistudio/PencilOffice_Sitting_a54956ee.png"
                  alt="Paul standing beside Elizabeth seated at the desk in the Coastmark Business Studio office"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
                <figcaption className="px-4 py-2.5 bg-white border-t border-[#E6EEF5] text-xs sm:text-[13px] font-medium text-[#4B6680] text-center">
                  Paul &amp; Elizabeth · Coastmark Business Studio
                </figcaption>
              </figure>
            </div>

            {/* Meet Paul & Elizabeth Bio Section */}
            <div className="pt-8 border-t border-[#E6EEF5] space-y-5">
              <div>
                <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#052954]">
                  Meet Paul &amp; Elizabeth
                </h2>
                <p className="mt-1 text-sm sm:text-[15px] text-[#4B6680]">
                  The team behind Coastmark Business Studio.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <article className="rounded-xl bg-[#F7FAFC] border border-[#D4DCE4] p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-[#052954]">
                    Elizabeth
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
                    Elizabeth holds an associate degree in travel and hospitality and in management. Her background in customer service, travel and hospitality gives her a natural instinct for organization, responsiveness and making people feel looked after. She keeps your inbox, schedule and client communications running smoothly.
                  </p>
                </article>

                <article className="rounded-xl bg-[#F7FAFC] border border-[#D4DCE4] p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-[#052954]">
                    Paul
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.7] text-[#2A496B]">
                    Paul holds an associate degree in design and photography and in management. He has run a full-service design shop and has hands-on experience with computer systems and customer service. He brings a creative eye and technical know-how to your brand, your graphics and your digital presence.
                  </p>
                </article>
              </div>

              <div className="rounded-xl bg-[#052954] px-6 py-5 shadow-[0_6px_20px_rgba(5,41,84,0.12)]">
                <p className="text-sm sm:text-[15.5px] leading-[1.68] text-white/95">
                  <strong className="font-bold text-[#F7D45E]">Together,</strong> they combine service-minded organization with design and technical skill, so you get <strong className="font-semibold text-white">one dependable team</strong> instead of juggling several providers.
                </p>
              </div>
            </div>
          </div>
        )}

        {page === 'contact' && (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <ContactForm />

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-none rounded-2xl overflow-hidden">
                <img
                  src="./assets/aistudio/file_00000000c90081f5a4f7495b6781d3cc_b86ceeac.png"
                  alt="Coastmark Business Studio Contact Us desk illustration"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block rounded-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_24px_14px_#ffffff] bg-[radial-gradient(ellipse_at_center,transparent_62%,rgba(255,255,255,0.45)_85%,#ffffff_100%)]"
                />
              </div>
            </div>
          </div>
        )}
        {page === 'how-coastmark-can-help' && <HowCoastmarkHelpsPage />}

        {page === 'projects' && <ProjectsPage />}
      </div>
    </section>
  );
}
