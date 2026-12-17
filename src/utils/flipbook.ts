/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FlipBookPage {
  id: string;
  pageNumber: number;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  trimNavbarHeader?: boolean;
}

export const FLIPBOOK_COVER = {
  title: 'Coastmark Business Studio — Case Studies',
  imageSrc: './assets/aistudio/file_00000000d26881f5bec5a6b922a687d7_c693cae6.png',
  imageAlt: 'Coastmark Business Studio leather-bound Case Studies book cover',
} as const;

export const FLIPBOOK_PAGES: readonly FlipBookPage[] = [
  {
    id: 'daily-crumb-bakery',
    pageNumber: 1,
    title: 'The Daily Crumb Bakery',
    subtitle: 'Damariscotta, Maine · Artisan Bakery',
    imageSrc: './assets/aistudio/Screenshot_20261214-112004_2_3acb1906.jpg',
    imageAlt: 'Case study page 1: The Daily Crumb Bakery',
  },
  {
    id: 'turner-home-improvements',
    pageNumber: 2,
    title: 'Turner Home Improvements',
    subtitle: 'Brunswick, Maine · Residential Contracting',
    imageSrc: './assets/aistudio/Screenshot_20261214-112100_2_e5846e00.jpg',
    imageAlt: 'Case study page 2: Turner Home Improvements',
  },
  {
    id: 'foster-business-solutions',
    pageNumber: 3,
    title: 'Foster Business Solutions',
    subtitle: 'Augusta, Maine · Business Support & Operations',
    imageSrc: './assets/aistudio/Screenshot_20261214-112020_2_0e4b969b.jpg',
    imageAlt: 'Case study page 3: Foster Business Solutions',
  },
  {
    id: 'northstar-bookkeeping',
    pageNumber: 4,
    title: 'Northstar Bookkeeping',
    subtitle: 'Augusta, Maine · Bookkeeping & Administrative Support',
    imageSrc: './assets/aistudio/Screenshot_20261214-112112_2_816458b0.jpg',
    imageAlt: 'Case study page 4: Northstar Bookkeeping',
  },
  {
    id: 'harbor-street-cafe',
    pageNumber: 5,
    title: 'Harbor Street Café',
    subtitle: 'Rockland, Maine · Café & Bakery',
    imageSrc: './assets/aistudio/Screenshot_20261214-112033_2_47ca827e.jpg',
    imageAlt: 'Case study page 5: Harbor Street Café',
  },
  {
    id: 'willow-and-bloom-florist',
    pageNumber: 6,
    title: 'Willow & Bloom Florist',
    subtitle: 'Bath, Maine · Floral Design & Events',
    imageSrc: './assets/aistudio/Screenshot_20261214-112128_2_0491e41e.jpg',
    imageAlt: 'Case study page 6: Willow & Bloom Florist',
    trimNavbarHeader: true,
  },
  {
    id: 'pine-and-harbor-guesthouse',
    pageNumber: 7,
    title: 'Pine & Harbor Guesthouse',
    subtitle: 'Camden, Maine · Coastal Hospitality',
    imageSrc: './assets/aistudio/Screenshot_20261214-112047_2_9d2f5cef.jpg',
    imageAlt: 'Case study page 7: Pine & Harbor Guesthouse',
  },
  {
    id: 'saltwater-clay-studio',
    pageNumber: 8,
    title: 'Saltwater Clay Studio',
    subtitle: 'Belfast, Maine · Artisan Retail',
    imageSrc: './assets/aistudio/Screenshot_20261214-112148_2_6e8acf0c.jpg',
    imageAlt: 'Case study page 8: Saltwater Clay Studio',
    trimNavbarHeader: true,
  },
];

export type FlipBookSlot =
  | { kind: 'cover' }
  | { kind: 'back-cover' }
  | { kind: 'inside-front-cover' }
  | { kind: 'page'; page: FlipBookPage }
  | { kind: 'empty' };

export interface DesktopSpread {
  index: number;
  label: string;
  shortLabel: string;
  isClosedCover: boolean;
  isBackCover: boolean;
  left: FlipBookSlot;
  right: FlipBookSlot;
}

export function getDesktopSpreads(pages: readonly FlipBookPage[] = FLIPBOOK_PAGES): DesktopSpread[] {
  const totalPages = pages.length;
  const spreads: DesktopSpread[] = [
    {
      index: 0,
      label: 'Front Cover',
      shortLabel: 'Cover',
      isClosedCover: true,
      isBackCover: false,
      left: { kind: 'empty' },
      right: { kind: 'cover' },
    },
  ];

  for (let i = 0; i < totalPages; i += 2) {
    const leftPage = pages[i];
    const rightPage = pages[i + 1];
    const spreadIndex = spreads.length;
    spreads.push({
      index: spreadIndex,
      label: rightPage
        ? `Pages ${leftPage.pageNumber}–${rightPage.pageNumber} of ${totalPages}`
        : `Page ${leftPage.pageNumber} of ${totalPages}`,
      shortLabel: rightPage
        ? `${leftPage.pageNumber}–${rightPage.pageNumber}`
        : `${leftPage.pageNumber}`,
      isClosedCover: false,
      isBackCover: false,
      left: { kind: 'page', page: leftPage },
      right: rightPage ? { kind: 'page', page: rightPage } : { kind: 'empty' },
    });
  }

  spreads.push({
    index: spreads.length,
    label: 'Back Cover',
    shortLabel: 'Back',
    isClosedCover: false,
    isBackCover: true,
    left: { kind: 'back-cover' },
    right: { kind: 'empty' },
  });

  return spreads;
}

export function getMobileSlides(pages: readonly FlipBookPage[] = FLIPBOOK_PAGES): {
  index: number;
  label: string;
  slot: FlipBookSlot;
}[] {
  const totalPages = pages.length;
  return [
    { index: 0, label: 'Front Cover', slot: { kind: 'cover' } },
    ...pages.map((page, idx) => ({
      index: idx + 1,
      label: `Page ${page.pageNumber} of ${totalPages}`,
      slot: { kind: 'page' as const, page },
    })),
    {
      index: totalPages + 1,
      label: 'Back Cover',
      slot: { kind: 'back-cover' },
    },
  ];
}

export function clampIndex(index: number, maxIndex: number): number {
  return Math.max(0, Math.min(maxIndex, index));
}

export type FlipDirection = 'next' | 'prev';

/**
 * Maps horizontal pointer travel (deltaX) into a normalized [0, 1] turn progress.
 * Dragging left (negative deltaX) advances 'next'; dragging right (positive deltaX) advances 'prev'.
 */
export function computeDragProgress(
  deltaX: number,
  containerWidth: number,
  direction: FlipDirection
): number {
  const effectiveDistance = Math.max(120, containerWidth * 0.7);
  const directionalTravel = direction === 'next' ? -deltaX : deltaX;
  if (directionalTravel <= 0) return 0;
  return Math.min(1, directionalTravel / effectiveDistance);
}

/**
 * Decides whether releasing a dragged page should complete the turn or spring back.
 * Supports both deliberate slow drags (>= 28% across) and quick finger swipes.
 */
export function shouldCommitPageDrag(
  progress: number,
  velocityPxPerMs: number,
  direction: FlipDirection
): boolean {
  if (progress >= 0.28) return true;
  if (progress < 0.05) return false;
  return direction === 'next' ? velocityPxPerMs <= -0.32 : velocityPxPerMs >= 0.32;
}

/**
 * Returns the CSS rotateY angle (in degrees) for the 3D turning leaf.
 * Desktop two-page spreads sweep between 0deg (right side) and -180deg (left side).
 * Mobile single-page views sweep between 0deg (flat) and -112deg (open away to the left).
 */
export function getLeafAngleDeg(
  progress: number,
  direction: FlipDirection,
  mode: 'desktop' | 'mobile'
): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const maxAngle = mode === 'desktop' ? 180 : 112;
  const angle = direction === 'next' ? -clamped * maxAngle : -(1 - clamped) * maxAngle;
  return angle === 0 ? 0 : angle;
}

/**
 * Computes a proportional settlement animation duration so finishing a drag feels continuous.
 */
export function getSettleDurationMs(
  currentProgress: number,
  targetProgress: 0 | 1,
  baseDurationMs: number
): number {
  const remaining = Math.abs(targetProgress - Math.max(0, Math.min(1, currentProgress)));
  return Math.max(180, Math.round(remaining * baseDurationMs));
}

