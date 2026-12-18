/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getLaunchCountdown,
  isValidPreviewPasscode,
  LAUNCH_GATE_ENABLED,
  LAUNCH_PREVIEW_PASSCODE,
  LAUNCH_TARGET_ISO,
} from './launchGate.ts';

test('LAUNCH_GATE_ENABLED starts enabled and targets 25 January 2027', () => {
  assert.equal(LAUNCH_GATE_ENABLED, true);
  assert.ok(LAUNCH_TARGET_ISO.startsWith('2027-01-25T00:00:00'));
});

test('getLaunchCountdown returns accurate days, hours, and minutes before launch', () => {
  // Exactly 38 days, 7 hours, 15 minutes before 2027-01-25T00:00:00-05:00
  const targetMs = new Date(LAUNCH_TARGET_ISO).getTime();
  const deltaMs = ((38 * 24 + 7) * 60 + 15) * 60_000;
  const sampleNow = new Date(targetMs - deltaMs);

  const countdown = getLaunchCountdown(sampleNow);
  assert.deepEqual(countdown, {
    days: 38,
    hours: 7,
    minutes: 15,
    isLaunched: false,
  });
});

test('getLaunchCountdown clamps cleanly to zero on or after 25 January 2027', () => {
  const afterLaunch = new Date('2027-02-01T12:00:00-05:00');
  assert.deepEqual(getLaunchCountdown(afterLaunch), {
    days: 0,
    hours: 0,
    minutes: 0,
    isLaunched: true,
  });
});

test('isValidPreviewPasscode accepts configured code case-insensitively with whitespace trimmed', () => {
  assert.equal(isValidPreviewPasscode(LAUNCH_PREVIEW_PASSCODE), true);
  assert.equal(isValidPreviewPasscode(`  ${LAUNCH_PREVIEW_PASSCODE.toLowerCase()}  `), true);
  assert.equal(isValidPreviewPasscode('wrong-code'), false);
  assert.equal(isValidPreviewPasscode(''), false);
});
