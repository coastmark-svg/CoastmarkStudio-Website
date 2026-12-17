/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, RotateCcw, X } from 'lucide-react';
import {
  clampIndex,
  computeDragProgress,
  FLIPBOOK_COVER,
  FLIPBOOK_PAGES,
  getDesktopSpreads,
  getLeafAngleDeg,
  getMobileSlides,
  getSettleDurationMs,
  shouldCommitPageDrag,
  type FlipBookSlot,
  type FlipDirection,
} from '../utils/flipbook';

interface CaseStudiesFlipBookModalProps {
  onClose: () => void;
}

interface TurnState {
  phase: 'animating' | 'dragging' | 'settling';
  direction: FlipDirection;
  fromIndex: number;
  toIndex: number;
  progress: number;
  settleDurationMs: number;
  willCommit: boolean;
}

interface DragTracker {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;
  velocityX: number;
  width: number;
  active: boolean;
  cancelled: boolean;
  direction: FlipDirection | null;
  fromIndex: number;
  toIndex: number;
  progress: number;
}

const FLIP_DURATION_MS = 580;
const MOBILE_FLIP_DURATION_MS = 420;
const DRAG_ACTIVATION_PX = 8;

function BookSlotFace({
  slot,
  side,
}: {
  slot: FlipBookSlot;
  side: 'left' | 'right' | 'single';
}) {
  if (slot.kind === 'cover') {
    return (
      <div className="relative w-full h-full bg-[#062246] overflow-hidden select-none">
        <img
          src={FLIPBOOK_COVER.imageSrc}
          alt={FLIPBOOK_COVER.imageAlt}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-cover block pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent"
        />
      </div>
    );
  }

  if (slot.kind === 'back-cover') {
    return (
      <div className="relative w-full h-full bg-[#062348] text-white flex flex-col items-center justify-between p-6 sm:p-8 select-none overflow-hidden">
        {/* Subtle gold foil double border matching the front leather cover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3.5 rounded-sm border border-[#E5C158]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-5 rounded-sm border border-[#E5C158]/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-black/35 via-white/5 to-transparent"
        />

        <div className="relative z-10 pt-4 text-center">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#F7D45E]/90">
            Coastmark Business Studio
          </p>
        </div>

        <div className="relative z-10 text-center max-w-[260px] space-y-3">
          <div className="mx-auto w-12 h-12 rounded-full bg-white/8 border border-[#F7D45E]/50 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-[#F7D45E]" aria-hidden="true" />
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F7D45E] leading-snug">
            The Business Behind Your Business
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-white/80">
            Practical administrative support, social media management, and creative services — brought together under one dependable point of contact.
          </p>
        </div>

        <div className="relative z-10 pb-3 text-center space-y-1.5">
          <p className="text-[11px] text-white/65">
            We take client privacy seriously; these case studies are fictionalized.
          </p>
          <p className="text-[11px] font-medium text-[#F7D45E]/85">
            coastmarkbusinessstudio.com
          </p>
        </div>
      </div>
    );
  }

  if (slot.kind === 'page') {
    const { page } = slot;
    const isLeft = side === 'left';

    return (
      <div className="relative w-full h-full bg-[#FDFCFA] flex flex-col overflow-hidden select-none">
        {/* Subtle inner-spine shadow on the bound edge */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 w-7 z-10 ${
            isLeft
              ? 'right-0 bg-gradient-to-l from-[#052954]/14 via-[#052954]/5 to-transparent'
              : 'left-0 bg-gradient-to-r from-[#052954]/16 via-[#052954]/5 to-transparent'
          }`}
        />

        {/* Printed Page Frame */}
        <div className="flex-1 min-h-0 px-3 pt-2.5 pb-1.5 sm:px-4 sm:pt-3 sm:pb-2 flex items-center justify-center">
          <div className="w-full h-full overflow-hidden rounded-[6px] bg-white">
            <img
              src={page.imageSrc}
              alt={page.imageAlt}
              referrerPolicy="no-referrer"
              draggable={false}
              className={`w-full h-full block object-contain pointer-events-none ${
                page.trimNavbarHeader ? 'object-bottom scale-[1.105] origin-bottom' : ''
              }`}
            />
          </div>
        </div>

        {/* Quiet Running Footer with Page Number */}
        <div
          className={`px-4 sm:px-5 pb-2 pt-0.5 flex items-center justify-between text-[10px] sm:text-[11px] text-[#5A718B] tabular-nums ${
            isLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          <span className="font-semibold text-[#052954]">{page.pageNumber}</span>
          <span className="truncate max-w-[78%] text-[#647B94]">{page.title}</span>
        </div>
      </div>
    );
  }

  return <div className="w-full h-full bg-[#FDFCFA]" />;
}

export function CaseStudiesFlipBookModal({ onClose }: CaseStudiesFlipBookModalProps) {
  const desktopSpreads = useMemo(() => getDesktopSpreads(FLIPBOOK_PAGES), []);
  const mobileSlides = useMemo(() => getMobileSlides(FLIPBOOK_PAGES), []);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [desktopTurn, setDesktopTurn] = useState<TurnState | null>(null);

  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobileTurn, setMobileTurn] = useState<TurnState | null>(null);

  const timerRef = useRef<number | null>(null);
  const mobileTimerRef = useRef<number | null>(null);
  const desktopDragRef = useRef<DragTracker | null>(null);
  const mobileDragRef = useRef<DragTracker | null>(null);
  const suppressDesktopClickRef = useRef(false);
  const suppressMobileClickRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (mobileTimerRef.current !== null) window.clearTimeout(mobileTimerRef.current);
    };
  }, []);

  const maxSpread = desktopSpreads.length - 1;
  const maxMobile = mobileSlides.length - 1;

  const flipDesktopTo = useCallback(
    (target: number) => {
      const clamped = clampIndex(target, maxSpread);
      if (desktopTurn || clamped === spreadIndex) return;

      const direction: FlipDirection = clamped > spreadIndex ? 'next' : 'prev';
      setDesktopTurn({
        phase: 'animating',
        direction,
        fromIndex: spreadIndex,
        toIndex: clamped,
        progress: 0,
        settleDurationMs: FLIP_DURATION_MS,
        willCommit: true,
      });

      timerRef.current = window.setTimeout(() => {
        setSpreadIndex(clamped);
        setDesktopTurn(null);
        timerRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [desktopTurn, maxSpread, spreadIndex]
  );

  const flipMobileTo = useCallback(
    (target: number) => {
      const clamped = clampIndex(target, maxMobile);
      if (mobileTurn || clamped === mobileIndex) return;

      const direction: FlipDirection = clamped > mobileIndex ? 'next' : 'prev';
      setMobileTurn({
        phase: 'animating',
        direction,
        fromIndex: mobileIndex,
        toIndex: clamped,
        progress: 0,
        settleDurationMs: MOBILE_FLIP_DURATION_MS,
        willCommit: true,
      });

      mobileTimerRef.current = window.setTimeout(() => {
        setMobileIndex(clamped);
        setMobileTurn(null);
        mobileTimerRef.current = null;
      }, MOBILE_FLIP_DURATION_MS);
    },
    [mobileTurn, maxMobile, mobileIndex]
  );

  // Desktop real-time finger / pointer drag handlers
  const handleDesktopPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (desktopTurn) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const rect = event.currentTarget.getBoundingClientRect();
      desktopDragRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastTime: performance.now(),
        velocityX: 0,
        width: rect.width,
        active: false,
        cancelled: false,
        direction: null,
        fromIndex: spreadIndex,
        toIndex: spreadIndex,
        progress: 0,
      };
    },
    [desktopTurn, spreadIndex]
  );

  const handleDesktopPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const tracker = desktopDragRef.current;
      if (!tracker || tracker.pointerId !== event.pointerId || tracker.cancelled) return;

      const dx = event.clientX - tracker.startX;
      const dy = event.clientY - tracker.startY;
      const now = performance.now();
      const dt = Math.max(1, now - tracker.lastTime);
      const instantVelocity = (event.clientX - tracker.lastX) / dt;
      tracker.velocityX = tracker.velocityX * 0.4 + instantVelocity * 0.6;
      tracker.lastX = event.clientX;
      tracker.lastTime = now;

      if (!tracker.active) {
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx) * 1.15) {
          tracker.cancelled = true;
          return;
        }

        if (Math.abs(dx) >= DRAG_ACTIVATION_PX && Math.abs(dx) >= Math.abs(dy) * 0.8) {
          const direction: FlipDirection = dx < 0 ? 'next' : 'prev';
          const candidateTarget = clampIndex(
            tracker.fromIndex + (direction === 'next' ? 1 : -1),
            maxSpread
          );

          if (candidateTarget === tracker.fromIndex) {
            tracker.cancelled = true;
            return;
          }

          tracker.active = true;
          tracker.direction = direction;
          tracker.toIndex = candidateTarget;
          suppressDesktopClickRef.current = true;

          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            // Pointer capture may not be available in synthetic tests
          }

          const progress = computeDragProgress(dx, tracker.width, direction);
          tracker.progress = progress;
          setDesktopTurn({
            phase: 'dragging',
            direction,
            fromIndex: tracker.fromIndex,
            toIndex: candidateTarget,
            progress,
            settleDurationMs: 0,
            willCommit: false,
          });
        }
        return;
      }

      if (!tracker.direction) return;
      const progress = computeDragProgress(dx, tracker.width, tracker.direction);
      tracker.progress = progress;
      setDesktopTurn({
        phase: 'dragging',
        direction: tracker.direction,
        fromIndex: tracker.fromIndex,
        toIndex: tracker.toIndex,
        progress,
        settleDurationMs: 0,
        willCommit: false,
      });
    },
    [maxSpread]
  );

  const finishDesktopPointer = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
      const tracker = desktopDragRef.current;
      if (!tracker || tracker.pointerId !== event.pointerId) return;
      desktopDragRef.current = null;

      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore if pointer capture was already released
      }

      if (!tracker.active || !tracker.direction) return;

      const commit =
        !cancelled &&
        shouldCommitPageDrag(tracker.progress, tracker.velocityX, tracker.direction);
      const targetProgress: 0 | 1 = commit ? 1 : 0;
      const durationMs = getSettleDurationMs(tracker.progress, targetProgress, 460);

      setDesktopTurn({
        phase: 'settling',
        direction: tracker.direction,
        fromIndex: tracker.fromIndex,
        toIndex: tracker.toIndex,
        progress: targetProgress,
        settleDurationMs: durationMs,
        willCommit: commit,
      });

      timerRef.current = window.setTimeout(() => {
        if (commit) {
          setSpreadIndex(tracker.toIndex);
        }
        setDesktopTurn(null);
        timerRef.current = null;
      }, durationMs + 24);

      window.setTimeout(() => {
        suppressDesktopClickRef.current = false;
      }, 60);
    },
    []
  );

  // Mobile real-time finger / pointer drag handlers
  const handleMobilePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (mobileTurn) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const rect = event.currentTarget.getBoundingClientRect();
      mobileDragRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastTime: performance.now(),
        velocityX: 0,
        width: rect.width,
        active: false,
        cancelled: false,
        direction: null,
        fromIndex: mobileIndex,
        toIndex: mobileIndex,
        progress: 0,
      };
    },
    [mobileTurn, mobileIndex]
  );

  const handleMobilePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const tracker = mobileDragRef.current;
      if (!tracker || tracker.pointerId !== event.pointerId || tracker.cancelled) return;

      const dx = event.clientX - tracker.startX;
      const dy = event.clientY - tracker.startY;
      const now = performance.now();
      const dt = Math.max(1, now - tracker.lastTime);
      const instantVelocity = (event.clientX - tracker.lastX) / dt;
      tracker.velocityX = tracker.velocityX * 0.4 + instantVelocity * 0.6;
      tracker.lastX = event.clientX;
      tracker.lastTime = now;

      if (!tracker.active) {
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx) * 1.15) {
          tracker.cancelled = true;
          return;
        }

        if (Math.abs(dx) >= DRAG_ACTIVATION_PX && Math.abs(dx) >= Math.abs(dy) * 0.8) {
          const direction: FlipDirection = dx < 0 ? 'next' : 'prev';
          const candidateTarget = clampIndex(
            tracker.fromIndex + (direction === 'next' ? 1 : -1),
            maxMobile
          );

          if (candidateTarget === tracker.fromIndex) {
            tracker.cancelled = true;
            return;
          }

          tracker.active = true;
          tracker.direction = direction;
          tracker.toIndex = candidateTarget;
          suppressMobileClickRef.current = true;

          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            // Pointer capture may not be available in synthetic tests
          }

          const progress = computeDragProgress(dx, tracker.width, direction);
          tracker.progress = progress;
          setMobileTurn({
            phase: 'dragging',
            direction,
            fromIndex: tracker.fromIndex,
            toIndex: candidateTarget,
            progress,
            settleDurationMs: 0,
            willCommit: false,
          });
        }
        return;
      }

      if (!tracker.direction) return;
      const progress = computeDragProgress(dx, tracker.width, tracker.direction);
      tracker.progress = progress;
      setMobileTurn({
        phase: 'dragging',
        direction: tracker.direction,
        fromIndex: tracker.fromIndex,
        toIndex: tracker.toIndex,
        progress,
        settleDurationMs: 0,
        willCommit: false,
      });
    },
    [maxMobile]
  );

  const finishMobilePointer = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
      const tracker = mobileDragRef.current;
      if (!tracker || tracker.pointerId !== event.pointerId) return;
      mobileDragRef.current = null;

      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore if pointer capture was already released
      }

      if (!tracker.active || !tracker.direction) return;

      const commit =
        !cancelled &&
        shouldCommitPageDrag(tracker.progress, tracker.velocityX, tracker.direction);
      const targetProgress: 0 | 1 = commit ? 1 : 0;
      const durationMs = getSettleDurationMs(tracker.progress, targetProgress, 380);

      setMobileTurn({
        phase: 'settling',
        direction: tracker.direction,
        fromIndex: tracker.fromIndex,
        toIndex: tracker.toIndex,
        progress: targetProgress,
        settleDurationMs: durationMs,
        willCommit: commit,
      });

      mobileTimerRef.current = window.setTimeout(() => {
        if (commit) {
          setMobileIndex(tracker.toIndex);
        }
        setMobileTurn(null);
        mobileTimerRef.current = null;
      }, durationMs + 24);

      window.setTimeout(() => {
        suppressMobileClickRef.current = false;
      }, 60);
    },
    []
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        if (window.innerWidth >= 768) {
          flipDesktopTo(spreadIndex + 1);
        } else {
          flipMobileTo(mobileIndex + 1);
        }
      } else if (event.key === 'ArrowLeft') {
        if (window.innerWidth >= 768) {
          flipDesktopTo(spreadIndex - 1);
        } else {
          flipMobileTo(mobileIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [flipDesktopTo, flipMobileTo, mobileIndex, onClose, spreadIndex]);

  const currentSpread = desktopSpreads[spreadIndex];
  const displaySpread =
    desktopTurn && (desktopTurn.phase === 'animating' || desktopTurn.willCommit)
      ? desktopSpreads[desktopTurn.toIndex]
      : currentSpread;

  // Determine static underlying left/right slots and the 3D turning leaf faces
  const underlyingLeft: FlipBookSlot = desktopTurn
    ? desktopTurn.direction === 'next'
      ? desktopSpreads[desktopTurn.fromIndex].left
      : desktopSpreads[desktopTurn.toIndex].left
    : currentSpread.left;

  const underlyingRight: FlipBookSlot = desktopTurn
    ? desktopTurn.direction === 'next'
      ? desktopSpreads[desktopTurn.toIndex].right
      : desktopSpreads[desktopTurn.fromIndex].right
    : currentSpread.right;

  const leafFront: FlipBookSlot | null = desktopTurn
    ? desktopTurn.direction === 'next'
      ? desktopSpreads[desktopTurn.fromIndex].right
      : desktopSpreads[desktopTurn.toIndex].right
    : null;

  const leafBack: FlipBookSlot | null = desktopTurn
    ? desktopTurn.direction === 'next'
      ? desktopSpreads[desktopTurn.toIndex].left
      : desktopSpreads[desktopTurn.fromIndex].left
    : null;

  const isDesktopBusy = Boolean(desktopTurn);
  const showSingleClosedFront = !isDesktopBusy && currentSpread.isClosedCover;
  const showSingleClosedBack = !isDesktopBusy && currentSpread.isBackCover;

  const leftStackWidth = Math.max(0, Math.min(4, spreadIndex)) * 2;
  const rightStackWidth = Math.max(0, Math.min(4, maxSpread - spreadIndex)) * 2;

  const desktopDragAngle =
    desktopTurn && desktopTurn.phase !== 'animating'
      ? getLeafAngleDeg(desktopTurn.progress, desktopTurn.direction, 'desktop')
      : null;

  const desktopDragShadowOpacity =
    desktopTurn && desktopTurn.phase !== 'animating'
      ? Math.sin(desktopTurn.progress * Math.PI) * 0.28
      : 0;

  const activeMobileSlide = mobileSlides[mobileIndex];
  const displayMobileSlide =
    mobileTurn && (mobileTurn.phase === 'animating' || mobileTurn.willCommit)
      ? mobileSlides[mobileTurn.toIndex]
      : activeMobileSlide;

  const mobileDragAngle =
    mobileTurn && mobileTurn.phase !== 'animating'
      ? getLeafAngleDeg(mobileTurn.progress, mobileTurn.direction, 'mobile')
      : null;

  const mobileDragOpacity =
    mobileTurn && mobileTurn.phase !== 'animating'
      ? mobileTurn.direction === 'next'
        ? mobileTurn.progress > 0.72
          ? Math.max(0, 1 - (mobileTurn.progress - 0.72) / 0.28)
          : 1
        : Math.min(1, 0.15 + mobileTurn.progress * 1.15)
      : 1;

  const mobileDragShadowOpacity =
    mobileTurn && mobileTurn.phase !== 'animating'
      ? (mobileTurn.direction === 'next' ? 1 - mobileTurn.progress : mobileTurn.progress) * 0.22
      : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-studies-flipbook-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-[#052954]/80 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1040px] max-h-[94vh] rounded-2xl bg-[#EEF3F7] border border-[#D4DCE4] shadow-2xl overflow-hidden flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header Bar matching Video Pop-up */}
        <div className="bg-[#052954] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2
              id="case-studies-flipbook-title"
              className="font-display text-base sm:text-lg font-bold tracking-tight text-white truncate"
            >
              Coastmark Case Studies
            </h2>
            <p className="text-xs text-[#F7D45E]">
              <span className="hidden md:inline">
                {displaySpread.label} · Drag, click, or use arrows to turn pages
              </span>
              <span className="md:hidden">
                {displayMobileSlide.label} · Drag or tap to turn
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {(spreadIndex > 0 || mobileIndex > 0) && (
              <button
                type="button"
                onClick={() => {
                  flipDesktopTo(0);
                  flipMobileTo(0);
                }}
                aria-label="Return to Front Cover"
                className="min-h-[36px] px-2.5 sm:px-3 py-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium rounded-lg text-white/90 hover:text-white border border-white/25 hover:border-white/50 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Cover</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Case Studies book"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop Perfect-Bound Two-Page Flip Book Stage (md+) */}
        <div className="hidden md:flex flex-1 min-h-0 flex-col items-center justify-center px-6 py-5 bg-[radial-gradient(ellipse_at_center,#F6F9FC_0%,#DDE6EE_100%)] overflow-hidden">
          <div className="relative w-full max-w-[840px] flex items-center justify-center">
            {/* Left Prev Arrow */}
            <button
              type="button"
              onClick={() => flipDesktopTo(spreadIndex - 1)}
              disabled={spreadIndex === 0 || isDesktopBusy}
              aria-label="Previous spread"
              className="mr-3 w-10 h-10 shrink-0 rounded-full bg-white/95 border border-[#C8D4E0] text-[#052954] shadow-sm inline-flex items-center justify-center hover:bg-[#052954] hover:text-white hover:border-[#052954] disabled:opacity-35 disabled:pointer-events-none transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* 3D Flip Book Assembly (supports real-time finger & mouse dragging) */}
            <div
              data-testid="desktop-flipbook-stage"
              onPointerDown={handleDesktopPointerDown}
              onPointerMove={handleDesktopPointerMove}
              onPointerUp={(event) => finishDesktopPointer(event, false)}
              onPointerCancel={(event) => finishDesktopPointer(event, true)}
              className={`flipbook-stage flex-1 flex items-center justify-center touch-none select-none ${
                desktopTurn?.phase === 'dragging' ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {showSingleClosedFront ? (
                /* Closed Perfect-Bound Front Cover */
                <button
                  type="button"
                  onClick={() => {
                    if (suppressDesktopClickRef.current) return;
                    flipDesktopTo(1);
                  }}
                  aria-label="Open Case Studies book to pages 1 and 2"
                  className="group relative h-[min(68vh,560px)] aspect-[2/3] rounded-r-lg rounded-l-[3px] shadow-[0_24px_48px_-12px_rgba(5,41,84,0.45),8px_6px_0_0_#f4f1e8,10px_7px_0_0_#041e3e] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_52px_-12px_rgba(5,41,84,0.52),9px_7px_0_0_#f4f1e8,11px_8px_0_0_#041e3e] cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#052954]"
                >
                  <div className="w-full h-full rounded-r-lg rounded-l-[3px] overflow-hidden border border-[#031833]">
                    <BookSlotFace slot={{ kind: 'cover' }} side="right" />
                  </div>
                  {/* Right perfect-bound paper edges */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[5px] bottom-[5px] -right-[8px] w-[8px] flipbook-paper-edges rounded-r-[2px] border-y border-r border-[#C8C0B0]"
                  />
                  {/* Subtle hover cue */}
                  <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#052954]/90 border border-[#F7D45E]/80 text-[11px] font-semibold text-[#F7D45E] shadow-md transition-transform duration-200 group-hover:translate-x-0.5">
                    <span>Open Book</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              ) : showSingleClosedBack ? (
                /* Closed Perfect-Bound Back Cover */
                <button
                  type="button"
                  onClick={() => {
                    if (suppressDesktopClickRef.current) return;
                    flipDesktopTo(maxSpread - 1);
                  }}
                  aria-label="Turn back to pages 7 and 8"
                  className="group relative h-[min(68vh,560px)] aspect-[2/3] rounded-l-lg rounded-r-[3px] shadow-[0_24px_48px_-12px_rgba(5,41,84,0.45),-8px_6px_0_0_#f4f1e8,-10px_7px_0_0_#041e3e] transition-transform duration-300 hover:-translate-y-0.5 cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#052954]"
                >
                  <div className="w-full h-full rounded-l-lg rounded-r-[3px] overflow-hidden border border-[#031833]">
                    <BookSlotFace slot={{ kind: 'back-cover' }} side="left" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[5px] bottom-[5px] -left-[8px] w-[8px] flipbook-paper-edges rounded-l-[2px] border-y border-l border-[#C8C0B0]"
                  />
                  <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#052954]/90 border border-[#F7D45E]/80 text-[11px] font-semibold text-[#F7D45E] shadow-md transition-transform duration-200 group-hover:-translate-x-0.5">
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous Pages</span>
                  </span>
                </button>
              ) : (
                /* Open Perfect-Bound Double-Page Spread (with 3D Turning Leaf) */
                <div className="relative h-[min(68vh,560px)] aspect-[4/3] p-[6px] rounded-[10px] bg-[#041E3E] shadow-[0_26px_54px_-14px_rgba(5,41,84,0.48)]">
                  {/* Left stacked paper thickness */}
                  {leftStackWidth > 0 && (
                    <div
                      aria-hidden="true"
                      style={{ width: `${leftStackWidth}px`, left: `${6 - leftStackWidth}px` }}
                      className="pointer-events-none absolute top-[9px] bottom-[9px] flipbook-paper-edges rounded-l-[2px] border-y border-l border-[#C7BFB0] z-10"
                    />
                  )}
                  {/* Right stacked paper thickness */}
                  {rightStackWidth > 0 && (
                    <div
                      aria-hidden="true"
                      style={{ width: `${rightStackWidth}px`, right: `${6 - rightStackWidth}px` }}
                      className="pointer-events-none absolute top-[9px] bottom-[9px] flipbook-paper-edges rounded-r-[2px] border-y border-r border-[#C7BFB0] z-10"
                    />
                  )}

                  {/* Two-Page Open Book Body */}
                  <div className="relative w-full h-full grid grid-cols-2 rounded-[5px] overflow-visible bg-[#FDFCFA]">
                    {/* Left Stationary Page */}
                    <button
                      type="button"
                      onClick={() => {
                        if (suppressDesktopClickRef.current) return;
                        flipDesktopTo(spreadIndex - 1);
                      }}
                      disabled={spreadIndex === 0 || isDesktopBusy}
                      aria-label="Turn to previous pages"
                      className="group relative w-full h-full overflow-hidden rounded-l-[5px] border-r border-[#DFD8CA] text-left cursor-grab active:cursor-grabbing disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#052954]"
                    >
                      <BookSlotFace slot={underlyingLeft} side="left" />
                      {/* Subtle bottom-left page corner hover lift hint */}
                      {!isDesktopBusy && spreadIndex > 0 && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 left-0 w-7 h-7 bg-[linear-gradient(45deg,rgba(5,41,84,0.12)_0%,rgba(5,41,84,0.03)_45%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      )}
                    </button>

                    {/* Right Stationary Page */}
                    <button
                      type="button"
                      onClick={() => {
                        if (suppressDesktopClickRef.current) return;
                        flipDesktopTo(spreadIndex + 1);
                      }}
                      disabled={spreadIndex === maxSpread || isDesktopBusy}
                      aria-label="Turn to next pages"
                      className="group relative w-full h-full overflow-hidden rounded-r-[5px] text-left cursor-grab active:cursor-grabbing disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#052954]"
                    >
                      <BookSlotFace slot={underlyingRight} side="right" />
                      {/* Subtle bottom-right page corner hover lift hint */}
                      {!isDesktopBusy && spreadIndex < maxSpread && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 bg-[linear-gradient(315deg,rgba(5,41,84,0.12)_0%,rgba(5,41,84,0.03)_45%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      )}
                    </button>

                    {/* Center Perfect-Bound Spine Gutter Shadow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 flipbook-gutter-shadow z-20"
                    />

                    {/* Cast Shadow Sweep During Flip or Drag */}
                    {desktopTurn && (
                      <div
                        aria-hidden="true"
                        style={
                          desktopTurn.phase !== 'animating'
                            ? {
                                opacity: desktopDragShadowOpacity,
                                transition:
                                  desktopTurn.phase === 'settling'
                                    ? `opacity ${desktopTurn.settleDurationMs}ms ease-out`
                                    : 'none',
                              }
                            : undefined
                        }
                        className={`pointer-events-none absolute inset-0 rounded-[5px] bg-[#052954] z-20 ${
                          desktopTurn.phase === 'animating' ? 'animate-flipbook-shadow' : ''
                        }`}
                      />
                    )}

                    {/* 3D Turning Page Leaf */}
                    {desktopTurn && leafFront && leafBack && (
                      <div
                        aria-hidden="true"
                        data-testid="desktop-turning-leaf"
                        style={
                          desktopDragAngle !== null
                            ? {
                                transform: `rotateY(${desktopDragAngle}deg)`,
                                transition:
                                  desktopTurn.phase === 'settling'
                                    ? `transform ${desktopTurn.settleDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`
                                    : 'none',
                              }
                            : undefined
                        }
                        className={`pointer-events-none absolute top-0 bottom-0 left-1/2 w-1/2 z-30 flipbook-leaf ${
                          desktopTurn.phase === 'animating'
                            ? desktopTurn.direction === 'next'
                              ? 'animate-flipbook-next'
                              : 'animate-flipbook-prev'
                            : ''
                        }`}
                      >
                        <div className="absolute inset-0 flipbook-face rounded-r-[5px] overflow-hidden shadow-[0_8px_24px_rgba(5,41,84,0.28)] border-l border-[#D8D1C2]">
                          <BookSlotFace slot={leafFront} side="right" />
                        </div>
                        <div className="absolute inset-0 flipbook-face-back rounded-l-[5px] overflow-hidden shadow-[0_8px_24px_rgba(5,41,84,0.28)] border-r border-[#D8D1C2]">
                          <BookSlotFace slot={leafBack} side="left" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Next Arrow */}
            <button
              type="button"
              onClick={() => flipDesktopTo(spreadIndex + 1)}
              disabled={spreadIndex === maxSpread || isDesktopBusy}
              aria-label="Next spread"
              className="ml-3 w-10 h-10 shrink-0 rounded-full bg-white/95 border border-[#C8D4E0] text-[#052954] shadow-sm inline-flex items-center justify-center hover:bg-[#052954] hover:text-white hover:border-[#052954] disabled:opacity-35 disabled:pointer-events-none transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Bound Single-Page Flip Book Stage (< md, supports finger drag & swipe) */}
        <div className="flex md:hidden flex-1 min-h-0 flex-col items-center justify-center px-3 py-4 bg-[radial-gradient(ellipse_at_center,#F6F9FC_0%,#DDE6EE_100%)] overflow-hidden">
          <div
            data-testid="mobile-flipbook-stage"
            onPointerDown={handleMobilePointerDown}
            onPointerMove={handleMobilePointerMove}
            onPointerUp={(event) => finishMobilePointer(event, false)}
            onPointerCancel={(event) => finishMobilePointer(event, true)}
            className="flipbook-stage relative w-full max-w-[330px] aspect-[2/3] max-h-[68vh] p-[5px] rounded-r-[10px] rounded-l-[4px] bg-[#041E3E] shadow-[0_20px_40px_-10px_rgba(5,41,84,0.45)] touch-none select-none cursor-grab active:cursor-grabbing"
          >
            {/* Perfect-bound paper edge thickness on right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[8px] bottom-[8px] -right-[5px] w-[5px] flipbook-paper-edges rounded-r-[2px] border-y border-r border-[#C8C0B0]"
            />

            <div className="relative w-full h-full rounded-r-[6px] rounded-l-[2px] overflow-hidden bg-[#FDFCFA]">
              {/* Underlying target page during flip/drag or stationary active page */}
              <div className="absolute inset-0">
                <BookSlotFace
                  slot={
                    mobileTurn
                      ? mobileTurn.direction === 'next'
                        ? mobileSlides[mobileTurn.toIndex].slot
                        : mobileSlides[mobileTurn.fromIndex].slot
                      : activeMobileSlide.slot
                  }
                  side="single"
                />
              </div>

              {/* Dynamic shadow cast onto the underlying page while dragging */}
              {mobileTurn && mobileTurn.phase !== 'animating' && (
                <div
                  aria-hidden="true"
                  style={{
                    opacity: mobileDragShadowOpacity,
                    transition:
                      mobileTurn.phase === 'settling'
                        ? `opacity ${mobileTurn.settleDurationMs}ms ease-out`
                        : 'none',
                  }}
                  className="pointer-events-none absolute inset-0 z-10 bg-[#052954]"
                />
              )}

              {/* Turning page leaf on mobile */}
              {mobileTurn && (
                <div
                  aria-hidden="true"
                  data-testid="mobile-turning-leaf"
                  style={
                    mobileDragAngle !== null
                      ? {
                          transformOrigin: 'left center',
                          transform: `rotateY(${mobileDragAngle}deg)`,
                          opacity: mobileDragOpacity,
                          transition:
                            mobileTurn.phase === 'settling'
                              ? `transform ${mobileTurn.settleDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${mobileTurn.settleDurationMs}ms ease-out`
                              : 'none',
                        }
                      : undefined
                  }
                  className={`pointer-events-none absolute inset-0 z-20 shadow-xl ${
                    mobileTurn.phase === 'animating'
                      ? mobileTurn.direction === 'next'
                        ? 'animate-flipbook-single-next'
                        : 'animate-flipbook-single-prev'
                      : ''
                  }`}
                >
                  <BookSlotFace
                    slot={
                      mobileTurn.direction === 'next'
                        ? mobileSlides[mobileTurn.fromIndex].slot
                        : mobileSlides[mobileTurn.toIndex].slot
                    }
                    side="single"
                  />
                </div>
              )}

              {/* Left / Right tap zones on mobile (clicks suppressed when a finger drag occurs) */}
              <div className="absolute inset-0 z-30 grid grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    if (suppressMobileClickRef.current) return;
                    flipMobileTo(mobileIndex - 1);
                  }}
                  disabled={mobileIndex === 0 || Boolean(mobileTurn)}
                  aria-label="Previous page"
                  className="h-full cursor-grab active:cursor-grabbing disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#052954]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (suppressMobileClickRef.current) return;
                    flipMobileTo(mobileIndex + 1);
                  }}
                  disabled={mobileIndex === maxMobile || Boolean(mobileTurn)}
                  aria-label="Next page"
                  className="h-full cursor-grab active:cursor-grabbing disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#052954]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="bg-white border-t border-[#D4DCE4] px-4 sm:px-6 py-3 shrink-0">
          {/* Desktop Spread Tabs */}
          <div className="hidden md:flex items-center justify-between gap-4">
            <span className="text-xs font-medium text-[#5A718B] tabular-nums">
              {displaySpread.label}
            </span>

            <div className="flex items-center gap-1.5" role="group" aria-label="Jump to spread">
              {desktopSpreads.map((spread) => {
                const isActive =
                  (desktopTurn && (desktopTurn.phase === 'animating' || desktopTurn.willCommit)
                    ? desktopTurn.toIndex
                    : spreadIndex) === spread.index;
                return (
                  <button
                    key={spread.index}
                    type="button"
                    onClick={() => flipDesktopTo(spread.index)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[32px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                      isActive
                        ? 'bg-[#052954] text-white'
                        : 'text-[#3B5572] hover:bg-[#E8EEF3] hover:text-[#052954]'
                    }`}
                  >
                    {spread.shortLabel}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#647B94]">
              Drag pages or use ← / → keys
            </span>
          </div>

          {/* Mobile Prev / Next Bar */}
          <div className="flex md:hidden items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => flipMobileTo(mobileIndex - 1)}
              disabled={mobileIndex === 0 || Boolean(mobileTurn)}
              className="min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1 text-xs font-medium rounded-lg border border-[#CFD8E1] text-[#052954] bg-white hover:bg-[#E8EEF3] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <span className="text-xs font-semibold text-[#052954] tabular-nums">
              {displayMobileSlide.label}
            </span>

            <button
              type="button"
              onClick={() => flipMobileTo(mobileIndex + 1)}
              disabled={mobileIndex === maxMobile || Boolean(mobileTurn)}
              className="min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1 text-xs font-medium rounded-lg bg-[#052954] text-white hover:bg-[#0B3D78] disabled:opacity-40 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
