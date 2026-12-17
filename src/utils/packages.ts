/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SupportPackage {
  id: string;
  title: string;
  price: string;
  hoursLabel: string;
  overview: readonly string[];
  servicesIntro?: string;
  services: readonly string[];
  detailsPdfUrl: string;
}

export interface RetainerGuideline {
  label: string;
  description: string;
}

export const PACKAGES_CONTACT_EMAIL = 'packages@coastmarkbusinessstudio.com';

export const SUPPORT_PACKAGES: readonly SupportPackage[] = [
  {
    id: 'administrative-support',
    title: 'Administrative Support Package',
    price: '$300',
    hoursLabel: '6 Hours Per Month',
    overview: [
      'Coastmark Business Studio provides flexible administrative support to small-business owners who need help managing everyday business tasks.',
      'Clients can select the administrative services they need each month from our service menu. Work is completed according to the client’s priorities and within the six-hour monthly allowance.',
    ],
    servicesIntro: 'Clients may choose from the following services within their monthly allowance:',
    services: [
      'Email organization and sorting',
      'Drafting routine email responses',
      'Calendar organization',
      'Appointment scheduling',
      'Data entry',
      'Spreadsheet updates',
      'Document creation and formatting',
      'Digital file organization',
      'Customer follow-ups',
      'Contact database updates',
      'Basic online research',
      'Forms and checklist creation',
    ],
    detailsPdfUrl:
      './assets/aistudio/Coastmark_2027___Administrative_Support_Package_Handout_126cf68b.pdf',
  },
  {
    id: 'social-media-support',
    title: 'Social Media Support Package',
    price: '$450',
    hoursLabel: '9 Hours Per Month',
    overview: [
      'Coastmark Business Studio provides social media support to help small businesses maintain a consistent, professional, and engaging online presence. This package focuses on Facebook and Instagram and helps business owners stay active online without having to manage every detail themselves.',
    ],
    servicesIntro:
      'Clients may select the social media services that best meet their needs within their monthly nine-hour allowance:',
    services: [
      'Social Media Content Planning',
      'Post Creation and Scheduling',
      'Graphics and Promotional Materials',
      'Basic Video and Reel Editing',
      'Social Media Monitoring and Engagement',
      'Email Newsletters and Promotional Campaigns',
    ],
    detailsPdfUrl:
      './assets/aistudio/Coastmark_2027___Social_Media_Support_Package_Handout_410310dc.pdf',
  },
  {
    id: 'growth-support',
    title: 'Growth Support Package',
    price: '$600',
    hoursLabel: '12 Hours Per Month',
    overview: [
      'A combination of administrative support and digital marketing for businesses that need an extra set of hands in several areas.',
    ],
    services: [
      'Social Media Planning and Management',
      'Content Creation and Scheduling',
      'Graphics and Promotional Materials',
      'Customer Engagement and Follow-Ups',
      'Email Newsletters',
      'Basic Website Updates',
      'Monthly Planning and Coordination',
    ],
    detailsPdfUrl:
      './assets/aistudio/Coastmark_2027___Growth_Support_Package_Handout_4beaeb43.pdf',
  },
];

export const RETAINER_GUIDELINES: readonly RetainerGuideline[] = [
  {
    label: 'Dedicated time',
    description: 'Each package includes a fixed monthly hour allowance.',
  },
  {
    label: 'Flexible support',
    description:
      'Work is prioritized within the package scope and shared monthly allowance; listed services are not unlimited or separate hour allocations.',
  },
  {
    label: 'Additional hours',
    description:
      'Extra work requires prior client approval and is billed separately at an agreed rate.',
  },
  {
    label: 'Monthly allocation',
    description: 'Unused hours do not automatically roll over.',
  },
  {
    label: 'Separate costs',
    description: 'Advertising spend, premium software and third-party expenses are excluded.',
  },
  {
    label: 'Monthly reporting',
    description: 'Clients receive a summary of completed work.',
  },
];
