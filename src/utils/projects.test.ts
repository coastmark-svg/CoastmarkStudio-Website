/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRANDING_OPTIONS,
  PROJECTS_CONTACT_EMAIL,
  SOCIAL_MEDIA_AUDITS,
} from './projects';
import {
  PACKAGES_CONTACT_EMAIL,
  RETAINER_GUIDELINES,
  SUPPORT_PACKAGES,
} from './packages';
import { getPageFromHash } from './navigation';
import { getPublicYouTubeLinks, HOW_COASTMARK_HELPS_VIDEO } from './youtube';
import {
  clampIndex,
  FLIPBOOK_COVER,
  FLIPBOOK_PAGES,
  getDesktopSpreads,
  getMobileSlides,
} from './flipbook';

test('SOCIAL_MEDIA_AUDITS defines the two audit tiers with accurate pricing and contact email', () => {
  assert.equal(SOCIAL_MEDIA_AUDITS.length, 2);
  assert.deepEqual(
    SOCIAL_MEDIA_AUDITS.map((tier) => ({ title: tier.title, price: tier.price })),
    [
      { title: 'Social Media Overview', price: '$99' },
      { title: 'Social Media Health Check', price: '$300' },
    ]
  );
  assert.equal(
    SOCIAL_MEDIA_AUDITS.some((tier) => tier.id === 'comprehensive-social-media-audit'),
    false
  );
  assert.equal(
    SOCIAL_MEDIA_AUDITS[0].features.includes(
      'Verbal report on findings and recommendations; 30-minute consultation.'
    ),
    true
  );
  assert.equal(
    SOCIAL_MEDIA_AUDITS[1].features.includes(
      'Written findings and recommendations; 30-minute consultation.'
    ),
    true
  );
  assert.equal(PROJECTS_CONTACT_EMAIL, 'projects@coastmarkbusinessstudio.com');
});

test('BRANDING_OPTIONS defines Brand Audit and Brand Essentials with pricing and all eight items each', () => {
  assert.equal(BRANDING_OPTIONS.length, 2);
  assert.deepEqual(
    BRANDING_OPTIONS.map((option) => ({
      id: option.id,
      title: option.title,
      price: option.price,
    })),
    [
      { id: 'brand-audit', title: 'Brand Audit', price: '$195' },
      { id: 'brand-essentials', title: 'Brand Essentials', price: '$795' },
    ]
  );
  assert.deepEqual(
    BRANDING_OPTIONS[0].items.map((item) => item.label),
    [
      'Logo and identity',
      'Colours',
      'Typography',
      'Marketing materials',
      'Website',
      'Social media',
      'Brand messaging',
      'Overall impression',
    ]
  );
  assert.deepEqual(
    BRANDING_OPTIONS[1].items.map((item) => item.label),
    [
      'Brand discovery',
      'Logo development',
      'Logo variations',
      'Colour palette',
      'Typography',
      'Brand style guide',
      'Social media branding',
      'Final assets',
    ]
  );
});

test('SUPPORT_PACKAGES defines all three packages with exact pricing, hours, services, and PDF handouts', () => {
  assert.equal(SUPPORT_PACKAGES.length, 3);
  assert.deepEqual(
    SUPPORT_PACKAGES.map((pkg) => ({
      title: pkg.title,
      price: pkg.price,
      hoursLabel: pkg.hoursLabel,
      serviceCount: pkg.services.length,
      detailsPdfUrl: pkg.detailsPdfUrl,
    })),
    [
      {
        title: 'Administrative Support Package',
        price: '$300',
        hoursLabel: '6 Hours Per Month',
        serviceCount: 12,
        detailsPdfUrl:
          '/assets/aistudio/Coastmark_2027___Administrative_Support_Package_Handout_126cf68b.pdf',
      },
      {
        title: 'Social Media Support Package',
        price: '$450',
        hoursLabel: '9 Hours Per Month',
        serviceCount: 6,
        detailsPdfUrl:
          '/assets/aistudio/Coastmark_2027___Social_Media_Support_Package_Handout_410310dc.pdf',
      },
      {
        title: 'Growth Support Package',
        price: '$600',
        hoursLabel: '12 Hours Per Month',
        serviceCount: 7,
        detailsPdfUrl:
          '/assets/aistudio/Coastmark_2027___Growth_Support_Package_Handout_4beaeb43.pdf',
      },
    ]
  );
  assert.equal(
    SUPPORT_PACKAGES.some((pkg) => pkg.id === 'business-complete'),
    false
  );
  assert.equal(PACKAGES_CONTACT_EMAIL, 'packages@coastmarkbusinessstudio.com');
  assert.equal(RETAINER_GUIDELINES.length, 6);
});

test('getPageFromHash and clean path helpers route all pages accurately', async () => {
  const { getCanonicalUrl, getPageFromLocation, getPageFromPathname } = await import('./navigation');

  assert.equal(getPageFromHash('#projects'), 'projects');
  assert.equal(getPageFromHash('#PROJECTS'), 'projects');
  assert.equal(getPageFromHash('#resources'), 'home');
  assert.equal(getPageFromHash('#packages'), 'packages');
  assert.equal(getPageFromHash('#how-coastmark-can-help'), 'how-coastmark-can-help');

  assert.equal(getPageFromPathname('/'), 'home');
  assert.equal(getPageFromPathname('/welcome/'), 'about');
  assert.equal(getPageFromPathname('/services'), 'services');
  assert.equal(getPageFromPathname('/packages/'), 'packages');
  assert.equal(getPageFromPathname('/projects/'), 'projects');
  assert.equal(getPageFromPathname('/insights/'), 'insights');
  assert.equal(getPageFromPathname('/contact/'), 'contact');
  assert.equal(getPageFromPathname('/how-coastmark-can-help/'), 'how-coastmark-can-help');

  // Legacy hash URLs take precedence on /
  assert.equal(getPageFromLocation('/', '#services'), 'services');
  assert.equal(getPageFromLocation('/packages/', ''), 'packages');
  assert.equal(getCanonicalUrl('projects'), 'https://coastmarkbusinessstudio.com/projects/');
});

test('getPublicYouTubeLinks converts YouTube share and studio URLs into public watch and embed URLs', () => {
  assert.equal(HOW_COASTMARK_HELPS_VIDEO.videoId, 'yuqBTu-Fj0I');
  assert.equal(
    HOW_COASTMARK_HELPS_VIDEO.watchUrl,
    'https://www.youtube.com/watch?v=yuqBTu-Fj0I'
  );
  assert.equal(
    HOW_COASTMARK_HELPS_VIDEO.embedUrl,
    'https://www.youtube.com/embed/yuqBTu-Fj0I?autoplay=1&rel=0'
  );
  assert.equal(
    getPublicYouTubeLinks('https://studio.youtube.com/video/9AkeR0osSdg/edit').watchUrl,
    'https://www.youtube.com/watch?v=9AkeR0osSdg'
  );
});

test('flipbook organizes cover, 8 case study pages, 6 desktop spreads, and 10 mobile slides', () => {
  assert.equal(
    FLIPBOOK_COVER.imageSrc,
    '/assets/aistudio/file_00000000d26881f5bec5a6b922a687d7_c693cae6.png'
  );
  assert.equal(FLIPBOOK_PAGES.length, 8);

  const spreads = getDesktopSpreads(FLIPBOOK_PAGES);
  assert.equal(spreads.length, 6);
  assert.equal(spreads[0].label, 'Front Cover');
  assert.equal(spreads[1].label, 'Pages 1–2 of 8');
  assert.equal(spreads[4].label, 'Pages 7–8 of 8');
  assert.equal(spreads[5].label, 'Back Cover');

  const mobile = getMobileSlides(FLIPBOOK_PAGES);
  assert.equal(mobile.length, 10);
  assert.equal(mobile[0].label, 'Front Cover');
  assert.equal(mobile[1].label, 'Page 1 of 8');
  assert.equal(mobile[9].label, 'Back Cover');

  assert.equal(clampIndex(-2, 5), 0);
  assert.equal(clampIndex(9, 5), 5);
  assert.equal(clampIndex(3, 5), 3);
});

test('flipbook drag helpers compute live progress, swipe commit thresholds, and 3D angles accurately', async () => {
  const {
    computeDragProgress,
    getLeafAngleDeg,
    getSettleDurationMs,
    shouldCommitPageDrag,
  } = await import('./flipbook');

  // Dragging left turns next; dragging opposite way stays at 0
  assert.equal(computeDragProgress(-140, 400, 'next'), 0.5);
  assert.equal(computeDragProgress(50, 400, 'next'), 0);
  assert.equal(computeDragProgress(280, 400, 'prev'), 1);
  assert.equal(computeDragProgress(-20, 400, 'prev'), 0);

  // Slow drag past 28% commits; shallow drag without flick springs back
  assert.equal(shouldCommitPageDrag(0.32, -0.05, 'next'), true);
  assert.equal(shouldCommitPageDrag(0.18, -0.05, 'next'), false);
  // Quick finger flick commits even on short travel
  assert.equal(shouldCommitPageDrag(0.1, -0.45, 'next'), true);
  assert.equal(shouldCommitPageDrag(0.1, 0.45, 'prev'), true);
  // Tiny jitter never commits even with high instantaneous velocity
  assert.equal(shouldCommitPageDrag(0.02, -0.8, 'next'), false);

  // Desktop 3D leaf sweeps 0 -> -180 for next and -180 -> 0 for prev
  assert.equal(getLeafAngleDeg(0, 'next', 'desktop'), 0);
  assert.equal(getLeafAngleDeg(0.5, 'next', 'desktop'), -90);
  assert.equal(getLeafAngleDeg(1, 'next', 'desktop'), -180);
  assert.equal(getLeafAngleDeg(0, 'prev', 'desktop'), -180);
  assert.equal(getLeafAngleDeg(1, 'prev', 'desktop'), 0);

  // Mobile single-page leaf sweeps 0 -> -112 for next and -112 -> 0 for prev
  assert.equal(getLeafAngleDeg(0.5, 'next', 'mobile'), -56);
  assert.equal(getLeafAngleDeg(1, 'next', 'mobile'), -112);
  assert.equal(getLeafAngleDeg(0, 'prev', 'mobile'), -112);

  // Settlement duration scales smoothly and keeps a readable floor
  assert.equal(getSettleDurationMs(0.5, 1, 440), 220);
  assert.equal(getSettleDurationMs(0.95, 1, 440), 180);
});

test('notepad helpers validate blank notes and build mailto links for info@coastmarkbusinessstudio.com', async () => {
  const {
    buildNotepadMailtoHref,
    NOTEPAD_RECIPIENT_EMAIL,
    validateNotepadMessage,
  } = await import('./notepad');

  assert.equal(NOTEPAD_RECIPIENT_EMAIL, 'info@coastmarkbusinessstudio.com');
  assert.equal(validateNotepadMessage('   '), 'Please write a message before sending.');
  assert.equal(validateNotepadMessage('Hello Coastmark!'), null);

  const href = buildNotepadMailtoHref('  Hi Elizabeth and Paul!  ');
  assert.ok(href.startsWith('mailto:info@coastmarkbusinessstudio.com?'));
  assert.ok(href.includes(encodeURIComponent('Hi Elizabeth and Paul!')));
});


