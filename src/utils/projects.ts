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

export const PROJECTS_CONTACT_EMAIL = 'projects@coastmarkbusinessstudio.com';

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
export interface BrandingOptionItem {
  label: string;
  description: string;
}

export interface BrandingOption {
  id: string;
  title: string;
  price: string;
  purpose: string;
  listHeading: string;
  items: readonly BrandingOptionItem[];
}

export const BRANDING_OPTIONS: readonly BrandingOption[] = [
  {
    id: 'brand-audit',
    title: 'Brand Audit',
    price: '$195',
    purpose:
      'Help businesses understand whether their existing branding is consistent, professional and effectively communicating their identity.',
    listHeading: 'What we’ll look at',
    items: [
      {
        label: 'Logo and identity',
        description: 'Logo quality, suitability, readability and consistent use.',
      },
      {
        label: 'Colours',
        description:
          'Whether colours are consistent across different materials and platforms.',
      },
      {
        label: 'Typography',
        description: 'Font choices, readability and consistency.',
      },
      {
        label: 'Marketing materials',
        description:
          'Business cards, leaflets, brochures, advertisements and other materials.',
      },
      {
        label: 'Website',
        description:
          'Visual consistency, presentation and alignment with the business identity.',
      },
      {
        label: 'Social media',
        description:
          'Profile images, cover graphics, post designs and overall visual consistency.',
      },
      {
        label: 'Brand messaging',
        description:
          'Whether the business communicates a recognisable and consistent message.',
      },
      {
        label: 'Overall impression',
        description:
          'Whether the branding creates the right impression for prospective customers.',
      },
    ],
  },
  {
    id: 'brand-essentials',
    title: 'Brand Essentials',
    price: '$795',
    purpose:
      'Give startups and small businesses a professional, coordinated visual identity that they can use consistently across their business.',
    listHeading: 'What we provide',
    items: [
      {
        label: 'Brand discovery',
        description:
          'Consultation to understand the business, audience, personality and aspirations.',
      },
      {
        label: 'Logo development',
        description:
          'Two initial logo concepts based on the agreed creative direction.',
      },
      {
        label: 'Logo variations',
        description: 'Primary logo and complementary secondary logo variation.',
      },
      {
        label: 'Colour palette',
        description:
          'Selected brand colours with HEX, RGB and CMYK references where appropriate.',
      },
      {
        label: 'Typography',
        description:
          'Primary and secondary font recommendations and usage guidance.',
      },
      {
        label: 'Brand style guide',
        description:
          'A straightforward guide explaining how to use the visual identity consistently.',
      },
      {
        label: 'Social media branding',
        description:
          'Profile image and cover graphics for up to two platforms.',
      },
      {
        label: 'Final assets',
        description:
          'Organised logo files for common digital and print applications.',
      },
    ],
  },
];
