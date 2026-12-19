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

interface ImageBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface ExpandedStageState {
  index: number;
  box: ImageBox;
  isExpanded: boolean;
  isClosing: boolean;
}

function getTargetImageBox(naturalWidth: number, naturalHeight: number): ImageBox {
  const padding = window.innerWidth < 640 ? 16 : 32;
  const topReserve = window.innerWidth < 640 ? 64 : 72;
  const availableWidth = Math.max(120, window.innerWidth - padding * 2);
  const availableHeight = Math.max(120, window.innerHeight - padding - topReserve);
  const aspect = naturalWidth > 0 && naturalHeight > 0 ? naturalWidth / naturalHeight : 16 / 9;

  let width = availableWidth;
  let height = width / aspect;
  if (height > availableHeight) {
    height = availableHeight;
    width = height * aspect;
  }

  const left = (window.innerWidth - width) / 2;
  const top = topReserve + (availableHeight - height) / 2;
  return { top, left, width, height };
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
  const [expandedStage, setExpandedStage] = useState<ExpandedStageState | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const stageButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const closeTimeoutRef = useRef<number | null>(null);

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

  const openExpandedStage = (index: number) => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    const buttonEl = stageButtonRefs.current[index];
    const imgEl = stageImgRefs.current[index];
    if (!buttonEl) return;

    const rect = buttonEl.getBoundingClientRect();
    const originBox: ImageBox = {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    };

    setExpandedStage({
      index,
      box: originBox,
      isExpanded: false,
      isClosing: false,
    });

    const targetBox = getTargetImageBox(
      imgEl?.naturalWidth ?? rect.width,
      imgEl?.naturalHeight ?? rect.height
    );

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setExpandedStage((current) =>
          current && current.index === index && !current.isClosing
            ? { ...current, box: targetBox, isExpanded: true }
            : current
        );
      });
    });
  };

  const closeExpandedStage = () => {
    if (!expandedStage || expandedStage.isClosing) return;

    const closingIndex = expandedStage.index;
    const buttonEl = stageButtonRefs.current[closingIndex];
    const rect = buttonEl?.getBoundingClientRect();
    const originBox: ImageBox = rect
      ? {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        }
      : expandedStage.box;

    setExpandedStage({
      index: closingIndex,
      box: originBox,
      isExpanded: false,
      isClosing: true,
    });

    closeTimeoutRef.current = window.setTimeout(() => {
      setExpandedStage(null);
      closeTimeoutRef.current = null;
      buttonEl?.focus();
    }, 320);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!expandedStage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        closeExpandedStage();
      }
    };

    const handleResize = () => {
      setExpandedStage((current) => {
        if (!current || current.isClosing) return current;
        const imgEl = stageImgRefs.current[current.index];
        return {
          ...current,
          box: getTargetImageBox(
            imgEl?.naturalWidth ?? 16,
            imgEl?.naturalHeight ?? 9
          ),
        };
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [expandedStage]);

  const openSecretBypass = () => {
    setPasscodeError('');
    setPasscodeInput('');
    setPasscodePromptOpen(true);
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
            onClick={openSecretBypass}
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

        {/* Scrollable Hero Body: Left Headline + Blueprint & Right Vertical Build 1-2-3 Stack */}
        <div className="flex-1 min-h-0 overflow-y-auto bg-[#0B2F5B]">
          <div className="w-full bg-[#0B2F5B] px-4 sm:px-6 py-4 sm:py-5">
            <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-3 sm:gap-3.5 items-start">
              {/* Left Column: Top-Aligned Headline Above Main Construction Blueprint */}
              <div className="w-full flex flex-col gap-3 sm:gap-3.5">
                <h1
                  id="opening-soon-headline"
                  className="font-display text-[clamp(1.2rem,2.35vw,1.72rem)] font-bold tracking-tight leading-[1.15] text-white text-left text-balance"
                >
                  We&apos;re building a better way to support your business
                </h1>
                <img
                  src={BLUEPRINT_HERO_SRC}
                  alt="Coastmark Business Studio brand logo construction blueprint"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto rounded-lg border border-[#6FD3E6]/30 shadow-[0_8px_24px_rgba(3,18,40,0.35)] block"
                />
              </div>

              {/* Right Column: Build 1, 2, 3 Arranged Vertically in Numerical Order */}
              <div className="grid grid-cols-3 md:grid-cols-1 gap-2 sm:gap-2.5">
                {BUILD_STAGE_IMAGES.map((stage, index) => {
                  const isActiveOrigin = expandedStage?.index === index;

                  return (
                    <button
                      key={stage.step}
                      ref={(el) => {
                        stageButtonRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={() => openExpandedStage(index)}
                      aria-label={`View larger image: ${stage.alt}`}
                      className={`group relative rounded-md overflow-hidden border border-[#6FD3E6]/35 hover:border-[#6FD3E6] bg-[#082447] shadow-[0_4px_14px_rgba(3,18,40,0.3)] cursor-zoom-in transition-[border-color,opacity] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FD3E6] ${
                        isActiveOrigin ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <img
                        ref={(el) => {
                          stageImgRefs.current[index] = el;
                        }}
                        src={stage.src}
                        alt={stage.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Clean White Modal Footer */}
        <footer className="bg-white border-t border-[#D4DCE4] px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0 text-xs sm:text-[13px] text-[#3B5572]">
          <span
            onClick={openSecretBypass}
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

        {/* Hidden Team Passcode Prompt (Revealed on Single-Click) */}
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
        {/* Fullscreen Zoom Lightbox for Build Stage Images */}
        {expandedStage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={BUILD_STAGE_IMAGES[expandedStage.index].alt}
            onClick={closeExpandedStage}
            className={`fixed inset-0 z-[60] transition-opacity duration-300 ease-out ${
              expandedStage.isExpanded
                ? 'bg-[#041E3D]/92 opacity-100'
                : 'bg-[#041E3D]/0 opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                closeExpandedStage();
              }}
              aria-label="Close enlarged image"
              className={`fixed top-4 right-4 sm:top-5 sm:right-6 z-[70] inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-white text-[#052954] font-semibold text-sm shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:bg-[#E8EEF3] cursor-pointer transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                expandedStage.isExpanded ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Close</span>
            </button>

            <img
              src={BUILD_STAGE_IMAGES[expandedStage.index].src}
              alt={BUILD_STAGE_IMAGES[expandedStage.index].alt}
              referrerPolicy="no-referrer"
              onClick={(event) => event.stopPropagation()}
              style={{
                top: `${expandedStage.box.top}px`,
                left: `${expandedStage.box.left}px`,
                width: `${expandedStage.box.width}px`,
                height: `${expandedStage.box.height}px`,
              }}
              className="fixed z-[65] object-contain rounded-lg border border-[#6FD3E6]/45 shadow-[0_24px_64px_rgba(0,0,0,0.55)] transition-[top,left,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
