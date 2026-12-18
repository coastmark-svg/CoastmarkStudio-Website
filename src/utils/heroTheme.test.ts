/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'node:assert/strict';
import test from 'node:test';
import { HERO_IMAGES, getHeroTimeOfDay } from './heroTheme.ts';

test('getHeroTimeOfDay maps daytime hours (06:00 - 16:59) to day', () => {
  assert.equal(getHeroTimeOfDay(new Date(2026, 5, 1, 6, 0, 0)), 'day');
  assert.equal(getHeroTimeOfDay(new Date(2026, 5, 1, 12, 30, 0)), 'day');
  assert.equal(getHeroTimeOfDay(new Date(2026, 5, 1, 16, 59, 0)), 'day');
});

test('getHeroTimeOfDay maps evening hours (17:00 - 19:59) to evening', () => {
  assert.equal(getHeroTimeOfDay(new Date(2026, 5, 1, 17, 0, 0)), 'evening');
  assert.equal(getHeroTimeOfDay(new Date(2026, 5, 1, 19, 45, 0)), 'evening');
});

test('getHeroTimeOfDay maps night hours (20:00 - 05:59) to night', () => {
  assert.equal(getHeroTimeOfDay(new Date(2026, 5, 1, 20, 0, 0)), 'night');
  assert.equal(getHeroTimeOfDay(new Date(2026, 5, 1, 0, 15, 0)), 'night');
  assert.equal(getHeroTimeOfDay(new Date(2026, 5, 1, 5, 59, 0)), 'night');
});

test('HERO_IMAGES uses relative ./assets/aistudio paths for GitHub Pages portability', () => {
  for (const src of Object.values(HERO_IMAGES)) {
    assert.ok(src.startsWith('./assets/aistudio/'), `Expected relative path, got: ${src}`);
  }
});
