/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'services'
  | 'packages'
  | 'projects'
  | 'insights'
  | 'faqs'
  | 'about'
  | 'contact'
  | 'how-coastmark-can-help';

export const SITE_ORIGIN = 'https://coastmarkbusinessstudio.com';

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  about: '/welcome/',
  services: '/services/',
  packages: '/packages/',
  projects: '/projects/',
  insights: '/insights/',
  faqs: '/faqs/',
  contact: '/contact/',
  'how-coastmark-can-help': '/how-coastmark-can-help/',
};

// SEO & AEO: Single source of truth for per-page titles and concise descriptions
// used both at build time (per-route static HTML) and during client navigation.
export const PAGE_SEO_METADATA: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Coastmark Business Studio | Virtual Business Support',
    description:
      'Coastmark Business Studio provides practical administrative support, social media management, and creative services for small businesses in Maine and beyond.',
  },
  about: {
    title: 'Welcome | Coastmark Business Studio',
    description:
      'Learn how Coastmark Business Studio brings administrative assistance, social media management, and creative services together under one dependable point of contact.',
  },
  services: {
    title: 'Services | Coastmark Business Studio',
    description:
      'Explore administrative support, social media management, and creative services designed to keep entrepreneurs and small businesses organized and visible.',
  },
  packages: {
    title: 'Packages & Pricing | Coastmark Business Studio',
    description:
      'Compare monthly support packages from Coastmark Business Studio: Administrative Support, Social Media Support, and Growth Support.',
  },
  projects: {
    title: 'Projects & Branding | Coastmark Business Studio',
    description:
      'Explore fixed-scope Social Media Audits and Branding services from Coastmark Business Studio — Social Media Overview, Health Check, Brand Audit, and Brand Essentials.',
  },
  insights: {
    title: 'Insights | Coastmark Business Studio',
    description:
      'The latest business briefings, practical small business outlook checklists, one-minute tips, and Coastmark Business Studio updates.',
  },
  faqs: {
    title: 'FAQs | Coastmark Business Studio',
    description:
      'Answers to common questions about Coastmark Business Studio services, monthly packages, pricing, retainer hours, fixed-scope projects, and working together.',
  },
  contact: {
    title: 'Contact | Coastmark Business Studio',
    description:
      'Get in touch with Coastmark Business Studio to discuss administrative support, social media management, or custom small-business support packages.',
  },
  'how-coastmark-can-help': {
    title: 'How Coastmark Can Help | Coastmark Business Studio',
    description:
      'Discover what makes Coastmark Business Studio different — combining administrative support, social media management, and creative services under one dependable point of contact.',
  },
};

export function getPageFromHash(hash: string): PageId {
  switch (hash.toLowerCase()) {
    case '#services':
      return 'services';
    case '#packages':
      return 'packages';
    case '#projects':
      return 'projects';
    case '#insights':
      return 'insights';
    case '#faqs':
    case '#faq':
      return 'faqs';
    case '#welcome':
    case '#about-us':
    case '#about':
      return 'about';
    case '#contact':
      return 'contact';
    case '#how-coastmark-can-help':
      return 'how-coastmark-can-help';
    default:
      return 'home';
  }
}

export function getPageFromPathname(pathname: string): PageId {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  switch (normalized) {
    case '/services':
      return 'services';
    case '/packages':
      return 'packages';
    case '/projects':
      return 'projects';
    case '/insights':
      return 'insights';
    case '/faqs':
    case '/faq':
      return 'faqs';
    case '/welcome':
    case '/about-us':
    case '/about':
      return 'about';
    case '/contact':
      return 'contact';
    case '/how-coastmark-can-help':
      return 'how-coastmark-can-help';
    default:
      return 'home';
  }
}

export function getPageFromLocation(pathname: string, hash: string): PageId {
  if (hash) {
    const hashPage = getPageFromHash(hash);
    if (hashPage !== 'home') {
      return hashPage;
    }
  }
  return getPageFromPathname(pathname);
}

export function getPathForPage(page: PageId): string {
  return PAGE_PATHS[page];
}

export function getCanonicalUrl(page: PageId): string {
  return `${SITE_ORIGIN}${PAGE_PATHS[page]}`;
}
