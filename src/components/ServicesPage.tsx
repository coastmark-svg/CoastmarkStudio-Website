/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CalendarCheck, Palette, Share2, type LucideIcon } from 'lucide-react';

interface ServicePanel {
  id: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  paragraphs: readonly string[];
}

const SERVICE_PANELS: readonly ServicePanel[] = [
  {
    id: 'administrative-support',
    title: 'Administrative Support',
    tagline: 'Keeping your business organized and running smoothly.',
    icon: CalendarCheck,
    paragraphs: [
      'From managing emails and appointments to data entry, document preparation, and everyday business organization, Coastmark Business Studio takes care of the essential administrative tasks that keep your business moving.',
      'Whether you need occasional assistance or ongoing support, we’re here to lighten your workload, improve efficiency, and give you more time to focus on growing your business.',
    ],
  },
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    tagline: 'Keeping your business connected, visible, and engaging.',
    icon: Share2,
    paragraphs: [
      'Building a strong social media presence takes time, creativity, and consistency. Coastmark Business Studio helps you stay connected with your audience through engaging content, professional graphics, and regular posting across your social media platforms.',
      'Whether you’re looking to establish your online presence or maintain an existing one, we’ll help keep your business visible and your message consistent, giving you more time to focus on what you do best.',
    ],
  },
  {
    id: 'creative-services',
    title: 'Creative Services',
    tagline: 'Bringing your ideas to life with professional, creative solutions.',
    icon: Palette,
    paragraphs: [
      'From eye-catching graphics and promotional materials to website design and branded content, Coastmark Business Studio helps your business make a lasting impression.',
      'Whether you’re developing a new business identity, refreshing your marketing materials, or bringing a creative idea to life, we’ll work with you to create attractive, practical designs that reflect your brand and help your business stand out.',
    ],
  },
];

export function ServicesPage() {
  return (
    <>
      <div className="flow-root">
        <div className="mb-5 sm:mb-3 sm:ml-7 md:ml-9 sm:float-right w-48 sm:w-48 md:w-[215px] mx-auto sm:mx-0">
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="./assets/aistudio/file_00000000604c81f59f6f255075a20d5f_2_3c9a9307.jpg"
              alt="Coastmark Business Studio Service Menu"
              referrerPolicy="no-referrer"
              className="w-full h-auto block rounded-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_20px_10px_#ffffff] bg-[radial-gradient(ellipse_at_center,transparent_64%,rgba(255,255,255,0.45)_86%,#ffffff_100%)]"
            />
          </div>
        </div>

        <h1
          id="services-title"
          className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight leading-[1.08] text-[#052954] text-balance"
        >
          Services
        </h1>
        <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
          Practical Support. Creative Solutions. More Time for Your Business.
        </p>

        <div className="mt-5 sm:mt-6 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#2A496B]">
          <p>
            Running a successful business takes more than a great idea. Behind every growing business are countless tasks, responsibilities, and details that demand your time and attention.
          </p>
          <p>
            We believe your time is best spent doing what you do best — building your business.
          </p>
          <p>
            That’s why we offer a flexible combination of administrative support, social media management, and creative services, bringing together the practical and creative assistance small businesses need, all in one place.
          </p>
        </div>
      </div>

      <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {SERVICE_PANELS.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.id}
              className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] overflow-hidden flex flex-col"
            >
              <div className="bg-[#052954] px-6 py-5 lg:min-h-[144px] flex flex-col justify-between">
                <div className="flex items-start gap-3">
                  <Icon
                    className="w-5 h-5 mt-1 text-[#F7D45E] shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white leading-snug text-balance">
                    {service.title}
                  </h2>
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#F7D45E] leading-snug">
                  {service.tagline}
                </p>
              </div>

              <div className="p-6 flex-1 space-y-3 text-sm leading-relaxed text-[#2A496B]">
                {service.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
