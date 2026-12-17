/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SocialMediaAuditTier {
  id: string;
  title: string;
  price: string;
  recommended?: boolean;
  features: readonly string[];
}

export const SOCIAL_MEDIA_AUDITS_EMAIL = 'audits@coastmarkbusinessstudio.com';

export const SOCIAL_MEDIA_AUDITS: readonly SocialMediaAuditTier[] = [
  {
    id: 'social-media-overview',
    title: 'Social Media Overview',
    price: '$99',
    features: [
      'A short assessment for businesses seeking an independent professional review.',
      'One platform; profile completeness, accuracy and brand consistency.',
      'Content quality, posting frequency and basic engagement review.',
      'Verbal report on findings and recommendations; 30-minute consultation.',
    ],
  },
  {
    id: 'social-media-health-check',
    title: 'Social Media Health Check',
    price: '$300',
    features: [
      'A focused assessment for businesses seeking an independent professional review.',
      'Up to two platforms; profile completeness, accuracy and brand consistency.',
      'Content quality, posting frequency and basic engagement review.',
      'Written findings and recommendations; 30-minute consultation.',
    ],
  },
];
