/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MagazineIssue {
  id: string;
  issueLabel: string;
  monthLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  pageCount: number;
  thumbnailSrc: string;
  thumbnailAlt: string;
  pdfSrc: string;
  downloadFilename: string;
  publishedIsoDate: string;
}

/**
 * Add new monthly PDF editions to the TOP of this array (newest first).
 * The first entry automatically appears as the Current Issue, and all older
 * entries populate the 1:1 Past Editions grid underneath.
 */
export const MAGAZINE_ISSUES: readonly MagazineIssue[] = [
  {
    id: 'january-2027',
    issueLabel: 'Monthly Edition',
    monthLabel: 'January 2027',
    title: 'Resilience Looks Local Going Into 2027',
    subtitle: 'Small Business Stories & Practical Growth Ideas',
    description:
      'Complete 16-page January 2027 PDF edition featuring the 2027 wage and compliance reset, $7M+ in rural Maine grants, Governor’s Awards, regional corridor dispatches, a late-2026 social media playbook, Q1 content prompts, a small business crossword, and The (Mis)Adventures of Markus.',
    highlights: [
      'Wage & Compliance Reset (Jan 1 thresholds, LD 54 & Lewiston grants)',
      'Statewide Pulse ($7M+ rural grants, Governor’s Awards & Main St.)',
      'Regional Dispatch: Lewiston, Auburn, Brunswick, Topsham, Augusta & Portland',
      'Social Media Playbook, Q1 Prompts, Crossword & Markus Comic',
    ],
    pageCount: 16,
    thumbnailSrc: '/assets/aistudio/Insights_Thumbnail_January_2027_d9091cbd.jpg',
    thumbnailAlt:
      'Coastmark Insights Magazine January 2027 Edition cover — Small Business Stories & Practical Growth Ideas',
    pdfSrc: '/assets/aistudio/Insights-Magazine-January-2027-Complete_76c979a6.pdf',
    downloadFilename: 'Coastmark-Insights-Magazine-January-2027.pdf',
    publishedIsoDate: '2027-01-01',
  },
];

export function getCurrentMagazineIssue(
  issues: readonly MagazineIssue[] = MAGAZINE_ISSUES
): MagazineIssue | null {
  return issues[0] ?? null;
}

export function getPastMagazineIssues(
  issues: readonly MagazineIssue[] = MAGAZINE_ISSUES
): MagazineIssue[] {
  return issues.slice(1);
}
