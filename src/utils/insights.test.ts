/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { getPageFromHash } from './navigation';
import { INSIGHTS_EDITIONS, filterInsights } from './insights';

test('getPageFromHash routes #insights cleanly', () => {
  assert.equal(getPageFromHash('#insights'), 'insights');
  assert.equal(getPageFromHash('#INSIGHTS'), 'insights');
});

test('INSIGHTS_EDITIONS contains Edition 01 dated Wednesday, December 23, 2026 across all 3 sections', () => {
  assert.equal(INSIGHTS_EDITIONS.length, 1);
  const ed1 = INSIGHTS_EDITIONS[0];
  assert.equal(ed1.editionLabel, 'Edition 01');
  assert.equal(ed1.dateLabel, 'Wednesday, December 23, 2026');

  const unfiltered = filterInsights(INSIGHTS_EDITIONS, '');
  assert.equal(unfiltered.bySection['business-briefing'].length, 3);
  assert.equal(unfiltered.bySection['small-business-outlook'].length, 1);
  assert.equal(unfiltered.bySection['coastmark-corner'].length, 2);
  assert.equal(unfiltered.finalThoughts.length, 1);
  assert.equal(unfiltered.totalArticleMatches, 6);
});

test('filterInsights searches across titles, bullets, callouts, numbered steps, tips, and Final Thought', () => {
  const wage = filterInsights(INSIGHTS_EDITIONS, '15.70');
  assert.equal(wage.bySection['business-briefing'].length, 1);
  assert.equal(
    wage.bySection['business-briefing'][0].title,
    'Maine minimum wage rises on January 1'
  );

  const sba = filterInsights(INSIGHTS_EDITIONS, 'SBIR 50%');
  assert.equal(sba.bySection['business-briefing'].length, 1);
  assert.equal(sba.totalArticleMatches, 1);

  const outlook = filterInsights(INSIGHTS_EDITIONS, 'invoices');
  assert.equal(outlook.bySection['small-business-outlook'].length, 1);

  const tip = filterInsights(INSIGHTS_EDITIONS, 'shop window');
  assert.equal(tip.bySection['coastmark-corner'].length, 1);
  assert.equal(tip.bySection['coastmark-corner'][0].badge, 'One-Minute Business Tip');

  const thought = filterInsights(INSIGHTS_EDITIONS, 'clearer priorities');
  assert.equal(thought.finalThoughts.length, 1);
  assert.equal(thought.totalArticleMatches, 0);

  const none = filterInsights(INSIGHTS_EDITIONS, 'zzzznotfound');
  assert.equal(none.totalMatches, 0);
});

test('filterInsights supports scoping by edition id', () => {
  const ed1Only = filterInsights(INSIGHTS_EDITIONS, '', 'edition-01-2026-12-23');
  assert.equal(ed1Only.totalArticleMatches, 6);

  const unknownEdition = filterInsights(INSIGHTS_EDITIONS, '', 'edition-99');
  assert.equal(unknownEdition.totalMatches, 0);
});
