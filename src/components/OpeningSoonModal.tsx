/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Mail, X } from 'lucide-react';
import {
  getLaunchCountdown,
  isValidPreviewPasscode,
  type CountdownParts,
} from '../utils/launchGate';

interface OpeningSoonModalProps {
  onUnlock: () => void;
}

const COASTMARK_LOGO_SRC = './assets/aistudio/Coastmark-logo_horizontal_transparent_25460f42.png';
const BLUEPRINT_HERO_SRC = './assets/aistudio/New_Blueprint_cdfe1d98.png';
const BUILD_STAGE_IMAGES = [
  {
    step: 1,
    src: './assets/aistudio/Build_1_769a087d.png',
    alt: 'Build stage 1: Coastal foundation and rebar outline for the Coastmark emblem',
  },
  {
    step: 2,
    src: './assets/aistudio/Build_2_af346c6d.png',
    alt: 'Build stage 2: Structural wave and compass framing rising at the Coastmark site',
  },
  {
    step: 3,
    src: './assets/aistudio/Build_3_c1c5e1fe.png',
    alt: 'Build stage 3: Final emblem assembly with metallic wave arcs and gold compass',
  },
] as const;

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function OpeningSoonModal({ onUnlock }: OpeningSoonModalProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(() => getLaunchCountdown());
  const [passcodePromptOpen, setPasscodePromptOpen] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastTapRef = useRef<number>(0);

  useEffect(() => {
    const tick = () => {
      setCountdown(getLaunchCountdown());
    };
    tick();
    const intervalId = window.setInterval(tick, 15_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!passcodePromptOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPasscodePromptOpen(false);
        setPasscodeInput('');
        setPasscodeError('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [passcodePromptOpen]);

  const openSecretBypass = () => {
    setPasscodeError('');
    setPasscodeInput('');
    setPasscodePromptOpen(true);
  };

  const handleTouchDoubleTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 350) {
      lastTapRef.current = 0;
      openSecretBypass();
    } else {
      lastTapRef.current = now;
    }
  };

  const handlePasscodeSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isValidPreviewPasscode(passcodeInput)) {
      setPasscodePromptOpen(false);
      setPasscodeInput('');
      setPasscodeError('');
      onUnlock();
      return;
    }
    setPasscodeError('Incorrect passcode. Please try again.');
  };

  const compactCountdownText = countdown.isLaunched
    ? 'Now Open'
    : `${countdown.days}d · ${padTwo(countdown.hours)}h · ${padTwo(countdown.minutes)}m`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-soon-headline"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#052954]/88 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-[980px] max-h-[94vh] flex flex-col rounded-2xl bg-white border border-[#D4DCE4] shadow-[0_24px_64px_rgba(4,20,44,0.6)] overflow-hidden">
        {/* White Header Containing the Coastmark Logo & Compact Countdown */}
        <header className="bg-white border-b border-[#D4DCE4] px-5 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4 shrink-0">
          <div
            onDoubleClick={openSecretBypass}
            onTouchEnd={handleTouchDoubleTap}
            className="select-none cursor-default flex items-center"
          >
            <img
              src={COASTMARK_LOGO_SRC}
              alt="Coastmark Business Studio — Your business. Better supported."
              referrerPolicy="no-referrer"
              className="h-11 sm:h-14 w-auto object-contain select-none"
            />
          </div>

          <div className="text-right shrink-0">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-[#0F6F82]">
              Opening Soon
            </p>
            <p
              aria-label={
                countdown.isLaunched
                  ? 'Now Open'
                  : `${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes until 25 January 2027`
              }
              className="mt-0.5 text-xs sm:text-sm font-semibold text-[#0B2F5B] tabular-nums whitespace-nowrap"
            >
              {compactCountdownText}
            </p>
          </div>
        </header>

        {/* Scrollable Hero Body: Left Blueprint + Right Vertical Build 1-2-3 Stack + Tagline */}
        <div className="flex-1 min-h-0 overflow-y-auto bg-[#0B2F5B]">
          <div className="w-full bg-[#0B2F5B] px-4 sm:px-6 py-4 sm:py-5">
            <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-3 sm:gap-3.5 items-center">
              {/* Left-Aligned Main Construction Blueprint */}
              <div className="w-full flex justify-start">
                <img
                  src={BLUEPRINT_HERO_SRC}
                  alt="Coastmark Business Studio brand logo construction blueprint"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto rounded-lg border border-[#6FD3E6]/30 shadow-[0_8px_24px_rgba(3,18,40,0.35)] block"
                />
              </div>

              {/* Right Column: Build 1, 2, 3 Arranged Vertically in Numerical Order */}
              <div className="grid grid-cols-3 md:grid-cols-1 gap-2 sm:gap-2.5">
                {BUILD_STAGE_IMAGES.map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-md overflow-hidden border border-[#6FD3E6]/35 bg-[#082447] shadow-[0_4px_14px_rgba(3,18,40,0.3)]"
                  >
                    <img
                      src={stage.src}
                      alt={stage.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* One-Line Launch Message */}
          <div className="px-5 sm:px-8 py-5 sm:py-6 border-t border-[#6FD3E6]/25 bg-[#082447] text-center">
            <h1
              id="opening-soon-headline"
              className="font-display text-[clamp(1.125rem,2.45vw,1.68rem)] font-bold tracking-tight leading-snug text-white md:whitespace-nowrap"
            >
              We&apos;re building a better way to support your business
            </h1>
          </div>
        </div>

        {/* Clean White Modal Footer */}
        <footer className="bg-white border-t border-[#D4DCE4] px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0 text-xs sm:text-[13px] text-[#3B5572]">
          <span
            onDoubleClick={openSecretBypass}
            onTouchEnd={handleTouchDoubleTap}
            className="select-none cursor-default font-medium tabular-nums"
          >
            &copy; 2027 Coastmark Business Studio
          </span>

          <a
            href="mailto:info@coastmarkbusinessstudio.com?subject=Coastmark%20Opening%20Soon%20Inquiry"
            className="inline-flex items-center gap-1.5 font-medium text-[#0B2F5B] hover:text-[#0F6F82] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>info@coastmarkbusinessstudio.com</span>
          </a>
        </footer>

        {/* Hidden Team Passcode Prompt (Revealed only on Double-Click) */}
        {passcodePromptOpen && (
          <div
            className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-[#052954]/75"
            onClick={() => setPasscodePromptOpen(false)}
          >
            <form
              onSubmit={handlePasscodeSubmit}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-sm rounded-2xl bg-white border border-[#D4DCE4] shadow-2xl overflow-hidden"
            >
              <div className="bg-[#0B2F5B] px-5 py-3.5 flex items-center justify-between gap-3">
                <h2 className="font-display text-base font-bold text-white">
                  Studio Preview Access
                </h2>
                <button
                  type="button"
                  onClick={() => setPasscodePromptOpen(false)}
                  aria-label="Close preview passcode prompt"
                  className="w-7 h-7 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="preview-passcode-input"
                    className="block text-xs font-semibold text-[#0B2F5B]"
                  >
                    Enter preview passcode
                  </label>
                  <input
                    ref={inputRef}
                    id="preview-passcode-input"
                    type="password"
                    value={passcodeInput}
                    onChange={(event) => {
                      setPasscodeInput(event.target.value);
                      if (passcodeError) setPasscodeError('');
                    }}
                    placeholder="Passcode"
                    autoComplete="off"
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-[#CFD8E1] text-[#052954] focus:outline-none focus:border-[#0F6F82] focus:ring-2 focus:ring-[#0F6F82]/20"
                  />
                  {passcodeError && (
                    <p role="alert" className="text-xs font-medium text-[#DC2626]">
                      {passcodeError}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPasscodePromptOpen(false)}
                    className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[#CFD8E1] text-[#3B5572] hover:text-[#052954] hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#0B2F5B] text-white hover:bg-[#0F6F82] transition-colors cursor-pointer"
                  >
                    Unlock Site
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
