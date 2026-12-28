/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_CATEGORIES, FAQ_ITEMS, getFaqsByCategory } from './faqs';
import { getPageFromHash, getPageFromPathname, getCanonicalUrl } from './navigation';
import { groupSearchResults, searchSite } from './siteSearch';

test('FAQ categories and items are populated and cleanly grouped', () => {
  assert.equal(FAQ_CATEGORIES.length, 4);
  assert.equal(FAQ_ITEMS.length, 13);
  for (const cat of FAQ_CATEGORIES) {
    assert.ok(getFaqsByCategory(cat.id).length >= 2, `Category ${cat.id} should have FAQs`);
  }
});

test('navigation routes /faqs/ and #faqs cleanly', () => {
  assert.equal(getPageFromPathname('/faqs/'), 'faqs');
  assert.equal(getPageFromPathname('/faq'), 'faqs');
  assert.equal(getPageFromHash('#faqs'), 'faqs');
  assert.equal(getCanonicalUrl('faqs'), 'https://coastmarkbusinessstudio.com/faqs/');
});

test('searchSite finds matches across packages, projects, FAQs, and Insights', () => {
  assert.deepEqual(searchSite('   '), []);

  const rollover = searchSite('rollover');
  assert.ok(rollover.some((item) => item.group === 'FAQs' && item.faqId === 'retainer-hours-rollover'));

  const brand = searchSite('brand essentials');
  assert.ok(brand.some((item) => item.group === 'Projects' && item.title === 'Brand Essentials'));

  const wage = searchSite('minimum wage');
  assert.ok(wage.some((item) => item.group === 'Insights'));

  const grouped = groupSearchResults(searchSite('social media'));
  assert.ok(grouped.length >= 2);
  assert.equal(searchSite('zzznomatchxyz').length, 0);
});
