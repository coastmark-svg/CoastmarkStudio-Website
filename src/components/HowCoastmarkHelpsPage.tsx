/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { HOW_COASTMARK_HELPS_VIDEO } from '../utils/youtube';
import { CaseStudiesFlipBookModal } from './CaseStudiesFlipBookModal';
import { MarkusGameModal } from './MarkusGameModal';
import { NotepadMessageModal } from './NotepadMessageModal';
import { TooManyHatsModal } from './TooManyHatsModal';

const OFFICE_SCENE_IMG = '/assets/aistudio/file_00000000863c91f585904959a5dd615d_00fe98af.png';

export function HowCoastmarkHelpsPage() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isNotepadOpen, setIsNotepadOpen] = useState(false);
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [isMarkusOpen, setIsMarkusOpen] = useState(false);

  useEffect(() => {
    if (!isVideoOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoOpen]);

  return (
    <div className="mt-8 sm:mt-10 space-y-6 sm:space-y-8">
      {/* What Makes Coastmark Different (Left) & Interactive Studio Showcase (Right) */}
      <section
        aria-labelledby="what-makes-coastmark-different-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
      >
        <div className="lg:col-span-5 rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] overflow-hidden flex flex-col">
          <div className="bg-[#052954] px-6 py-4">
            <h2
              id="what-makes-coastmark-different-heading"
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-white leading-snug text-balance"
            >
              What Makes Coastmark Different
            </h2>
            <p className="mt-1 text-xs sm:text-sm font-medium text-[#F7D45E]">
              The business behind your business.
            </p>
          </div>

          <div className="p-6 space-y-3.5 text-sm leading-relaxed text-[#2A496B]">
            <p>
              Running a business means wearing many hats. It&apos;s often the everyday administrative tasks, marketing demands and creative work that take up valuable time and distract you from what matters most — running and growing your business.
            </p>
            <p>
              Outsourcing can help, but managing multiple providers, different working styles and separate points of contact can create challenges of their own.
            </p>
            <p>
              Coastmark brings these services together, giving you one dependable partner for the everyday support your business needs.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 relative overflow-hidden rounded-xl border border-[#D4DCE4] bg-[#F8FAFC]">
          <img
            src={OFFICE_SCENE_IMG}
            alt="Coastmark Business Studio workspace with a computer monitor displaying Introducing Coastmark Business Studio, a Case Studies book, a spiral notepad, and the Markus bobblehead figure on the desk"
            referrerPolicy="no-referrer"
            className="w-full h-auto block select-none"
          />

          {/* Invisible Monitor Screen Hotspot */}
          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            aria-label="Play video: Introducing Coastmark Business Studio"
            className="absolute left-[6.5%] top-[18%] w-[39.5%] h-[46.5%] rounded-[8px] bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
          />

          {/* Invisible Case Studies Book Hotspot */}
          <button
            type="button"
            onClick={() => setIsBookOpen(true)}
            aria-label="Open Case Studies flip book"
            className="absolute left-[60%] top-[45.5%] w-[18.2%] h-[33.5%] rounded-[6px] bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
          />

          {/* Invisible Spiral Notebook Click Hotspot */}
          <button
            type="button"
            onClick={() => setIsNotepadOpen(true)}
            aria-label="Open quick message notepad"
            className="absolute left-[43.5%] top-[81%] w-[24.5%] h-[16.5%] rounded-[4px] bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
          />

          {/* Invisible Markus Bobblehead Game Hotspot */}
          <button
            type="button"
            onClick={() => setIsMarkusOpen(true)}
            aria-label="Play the Markus game"
            className="absolute left-[81.8%] top-[52%] w-[10.5%] h-[29.5%] rounded-[8px] bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
          />

          {/* Invisible Back Wall Logo Easter Egg Hotspot */}
          <button
            type="button"
            onClick={() => setIsGameOpen(true)}
            aria-label="Want to play a game? Open Too Many Hats"
            className="absolute left-[50%] top-[12%] w-[41%] h-[20%] rounded-[6px] bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
          />
        </div>
      </section>

      {/* Three Key Pillars */}
      <section aria-label="How Coastmark supports your business" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
          <h3 className="font-display text-lg font-bold tracking-tight text-[#052954]">
            One Point of Contact
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#2A496B]">
            Administrative support, social media management and creative services brought together under one roof. Spend less time coordinating different providers and more time focusing on your business.
          </p>
        </article>

        <article className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
          <h3 className="font-display text-lg font-bold tracking-tight text-[#052954]">
            A Consistent Brand and Message
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#2A496B]">
            From your business documents and communications to your social media and marketing materials, everything works together to maintain a recognizable, professional and consistent brand.
          </p>
        </article>

        <article className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
          <h3 className="font-display text-lg font-bold tracking-tight text-[#052954]">
            Support That Works Around You
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#2A496B]">
            Your business priorities change, and your support should be able to change with them. Our flexible service packages allow you to focus on the areas where you need the most help as your business develops and grows.
          </p>
        </article>
      </section>

      {/* Closing Statement Strip */}
      <div className="rounded-xl bg-[#052954] px-6 sm:px-8 py-5 text-center shadow-[0_6px_20px_rgba(5,41,84,0.12)]">
        <p className="text-sm sm:text-[15.5px] font-medium leading-relaxed text-white/95">
          More time to run your business.{' '}
          <span className="text-[#F7D45E] font-semibold">More consistency in how it operates.</span>{' '}
          Better support when you need it.
        </p>
      </div>

      {/* Video Player Modal */}
      {isVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="coastmark-video-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#052954]/75 backdrop-blur-[2px]"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl bg-white border border-[#D4DCE4] shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-[#052954] px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h2
                  id="coastmark-video-dialog-title"
                  className="font-display text-base sm:text-lg font-bold tracking-tight text-white truncate"
                >
                  Introducing Coastmark Business Studio
                </h2>
                <p className="text-xs text-[#F7D45E]">Coastmark Business Studio</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={HOW_COASTMARK_HELPS_VIDEO.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Watch on YouTube</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(false)}
                  aria-label="Close video player"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={HOW_COASTMARK_HELPS_VIDEO.embedUrl}
                title="Introducing Coastmark Business Studio"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full border-0 bg-black"
              />
            </div>
          </div>
        </div>
      )}

      {/* Case Studies Perfect-Bound Flip Book Modal */}
      {isBookOpen && <CaseStudiesFlipBookModal onClose={() => setIsBookOpen(false)} />}

      {/* Spiral-Bound Notepad Quick Message Modal */}
      {isNotepadOpen && <NotepadMessageModal onClose={() => setIsNotepadOpen(false)} />}

      {/* Too Many Hats Easter Egg Game Modal */}
      {isGameOpen && <TooManyHatsModal onClose={() => setIsGameOpen(false)} />}

      {/* Markus Game Modal */}
      {isMarkusOpen && <MarkusGameModal onClose={() => setIsMarkusOpen(false)} />}
    </div>
  );
}
