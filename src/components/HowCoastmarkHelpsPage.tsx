/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CaseStudiesFlipBookModal } from './CaseStudiesFlipBookModal';
import { MarkusGameModal } from './MarkusGameModal';
import { NotepadMessageModal } from './NotepadMessageModal';
import { TooManyHatsModal } from './TooManyHatsModal';

const HOW_COASTMARK_VIDEO_SRC = './assets/aistudio/Website_a0b81949.mp4';
const OFFICE_SCENE_IMG = './assets/aistudio/file_000000000cb481f5a1b58d29ea3fd558_50857c5a.png';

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
    <div className="mt-8 sm:mt-10">
      {/* Studio Showcase & What Makes Coastmark Different */}
      <section
        aria-labelledby="what-makes-coastmark-different-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
      >
        <div className="lg:col-span-7 relative overflow-hidden rounded-xl border border-[#D4DCE4] bg-[#F8FAFC]">
          <img
            src={OFFICE_SCENE_IMG}
            alt="Coastmark Business Studio workspace with a computer monitor displaying The Business Behind Your Business video, a Case Studies book, a spiral notepad, and the Markus bobblehead figure on the desk"
            referrerPolicy="no-referrer"
            className="w-full h-auto block select-none"
          />

          {/* Invisible Monitor Screen Hotspot */}
          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            aria-label="Play video: The Business Behind Your Business"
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

          <div className="p-6 space-y-4 text-sm leading-relaxed text-[#2A496B]">
            <p>
              It&apos;s often the everyday details that consume valuable time and hold a business back. Outsourcing can help, but juggling multiple contractors creates challenges of its own.
            </p>

            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-[#052954] select-none font-semibold">
                  •
                </span>
                <span>
                  <span className="font-semibold text-[#052954]">One point of contact:</span>{' '}
                  Administrative tasks, social media, and creative work managed together without vendor fatigue.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-[#052954] select-none font-semibold">
                  •
                </span>
                <span>
                  <span className="font-semibold text-[#052954]">Consistent brand care:</span>{' '}
                  Every message, graphic, post, and update stays cohesive because one studio knows your business.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-[#052954] select-none font-semibold">
                  •
                </span>
                <span>
                  <span className="font-semibold text-[#052954]">Practical flexibility:</span>{' '}
                  Support adapts to your priorities each month so you can stay focused on serving customers and growing.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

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
                  The Business Behind Your Business
                </h2>
                <p className="text-xs text-[#F7D45E]">Coastmark Business Studio</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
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
              <video
                src={HOW_COASTMARK_VIDEO_SRC}
                controls
                autoPlay
                playsInline
                preload="metadata"
                aria-label="The Business Behind Your Business — Coastmark Business Studio"
                className="w-full h-full object-contain bg-black"
              >
                Your browser does not support embedded video playback.
              </video>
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
