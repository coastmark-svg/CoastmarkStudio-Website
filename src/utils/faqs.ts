/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type FaqCategoryId =
  | 'getting-started'
  | 'packages-billing'
  | 'services-projects'
  | 'working-together';

export interface FaqCategory {
  id: FaqCategoryId;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description: 'How Coastmark works, who we support, and how to take the first step.',
  },
  {
    id: 'packages-billing',
    title: 'Packages & Billing',
    description: 'Monthly allowances, pricing, extra hours, and separate costs.',
  },
  {
    id: 'services-projects',
    title: 'Services & Projects',
    description: 'What is included across ongoing support, social media audits, and branding.',
  },
  {
    id: 'working-together',
    title: 'Working Together',
    description: 'Communication, updates, and how our team supports your business.',
  },
];

// Starter FAQ set grounded strictly in existing Coastmark Business Studio offerings and terms.
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'what-services',
    category: 'getting-started',
    question: 'What services does Coastmark Business Studio provide?',
    answer:
      'Coastmark Business Studio provides a hybrid combination of administrative support, social media management, and creative services — including scheduling, customer communications, branded graphics, website content updates, Google Business Profile updates, and local SEO support — through one dependable point of contact.',
    ctaLabel: 'Explore Services',
    ctaHref: '/services/',
  },
  {
    id: 'who-do-you-help',
    category: 'getting-started',
    question: 'Who is Coastmark Business Studio designed for?',
    answer:
      'We work with entrepreneurs, startups, and small business owners in Maine and beyond who want practical, reliable, and personalized support with everyday details so they can stay organized and focus on growing their business.',
  },
  {
    id: 'how-do-i-get-started',
    category: 'getting-started',
    question: 'How do I get started or request a recommendation?',
    answer:
      'Send us a quick message through our Contact page or email info@coastmarkbusinessstudio.com with a little about your business and where you need a hand. We will follow up to talk through whether a monthly package or a fixed-scope project fits best.',
    ctaLabel: 'Contact Coastmark',
    ctaHref: '/contact/',
  },
  {
    id: 'monthly-packages-pricing',
    category: 'packages-billing',
    question: 'What monthly packages and pricing do you offer?',
    answer:
      'We offer three customizable monthly packages: the Administrative Support Package (6 hours per month for $300/month), the Social Media Support Package (9 hours per month for $450/month), and the Growth Support Package (12 hours per month for $600/month).',
    ctaLabel: 'Compare Packages',
    ctaHref: '/packages/',
  },
  {
    id: 'retainer-hours-rollover',
    category: 'packages-billing',
    question: 'How do monthly retainer hours, unused hours, and extra hours work?',
    answer:
      'Each package includes a fixed monthly hour allowance prioritized within the package scope. Unused hours do not automatically roll over to the next month. Any additional work beyond your allowance requires prior approval and is billed separately at an agreed rate.',
  },
  {
    id: 'separate-costs',
    category: 'packages-billing',
    question: 'Are ad spend and third-party software subscriptions included?',
    answer:
      'No. Advertising spend, premium software subscriptions, and third-party expenses are separate costs excluded from monthly package fees.',
  },
  {
    id: 'customize-package',
    category: 'packages-billing',
    question: 'Can I customize the tasks inside my monthly package?',
    answer:
      'Yes. Each month you can select the tasks that matter most within your package scope and shared hour allowance. If you are not sure which package fits best, email packages@coastmarkbusinessstudio.com to tailor a plan.',
  },
  {
    id: 'one-off-projects',
    category: 'services-projects',
    question: 'Do I need a monthly retainer to work with Coastmark?',
    answer:
      'No. Alongside monthly support packages, we offer focused, fixed-scope Projects with no monthly retainer required — including Social Media Overview ($99), Social Media Health Check ($300), Brand Audit ($195), and Brand Essentials ($795).',
    ctaLabel: 'View Projects',
    ctaHref: '/projects/',
  },
  {
    id: 'social-media-audit-difference',
    category: 'services-projects',
    question: 'What is the difference between Social Media Overview and Health Check?',
    answer:
      'The Social Media Overview ($99) reviews one platform and includes a verbal report of findings and recommendations plus a 30-minute consultation. The Social Media Health Check ($300) covers up to two platforms and includes written findings and recommendations plus a 30-minute consultation.',
  },
  {
    id: 'branding-services',
    category: 'services-projects',
    question: 'What is included in Brand Audit vs. Brand Essentials?',
    answer:
      'Brand Audit ($195) reviews your existing logo, colors, typography, marketing materials, website, social media, brand messaging, and overall impression for consistency. Brand Essentials ($795) builds a coordinated visual identity from the ground up — including brand discovery, two initial logo concepts, primary and secondary logo variations, color palette, typography, brand style guide, social media branding for up to two platforms, and final organized assets.',
  },
  {
    id: 'who-is-team',
    category: 'working-together',
    question: 'Who will I be working with at Coastmark?',
    answer:
      'You work directly with Elizabeth and Paul — the team behind Coastmark Business Studio. Elizabeth brings organization, responsiveness, and customer care to your inbox, schedule, and client communications, while Paul brings design, photography, and technical know-how to your brand, graphics, and digital presence.',
    ctaLabel: 'Meet Paul & Elizabeth',
    ctaHref: '/welcome/',
  },
  {
    id: 'monthly-reporting',
    category: 'working-together',
    question: 'How will I know what work was completed each month?',
    answer:
      'Clients on monthly support packages receive a clear monthly summary of completed work so you always have visibility into how your hours were used.',
  },
  {
    id: 'remote-location',
    category: 'working-together',
    question: 'Do you only work with businesses in Maine?',
    answer:
      'We are based in Maine and love supporting local small businesses, and because our support is virtual, we work with entrepreneurs and small businesses across the United States.',
  },
];

export function getFaqsByCategory(categoryId: FaqCategoryId): FaqItem[] {
  return FAQ_ITEMS.filter((item) => item.category === categoryId);
}
