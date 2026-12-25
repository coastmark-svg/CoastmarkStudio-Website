/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Set to false when Coastmark Business Studio officially opens to remove the pre-launch gate.
 */
export const LAUNCH_GATE_ENABLED = false;

export const LAUNCH_TARGET_ISO = '2027-01-25T00:00:00-05:00';
export const LAUNCH_PREVIEW_STORAGE_KEY = 'coastmark_preview_unlocked_v1';
export const LAUNCH_PREVIEW_PASSCODE = 'Coastmark2027';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  isLaunched: boolean;
}

/**
 * Calculates remaining Days, Hours, and Minutes until 25 January 2027 (EST).
 * Never returns negative values once the launch timestamp is reached.
 */
export function getLaunchCountdown(
  now: Date = new Date(),
  targetIso: string = LAUNCH_TARGET_ISO
): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const diffMs = Math.max(0, targetMs - now.getTime());

  if (diffMs === 0) {
    return { days: 0, hours: 0, minutes: 0, isLaunched: true };
  }

  const totalMinutes = Math.floor(diffMs / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return {
    days,
    hours,
    minutes,
    isLaunched: false,
  };
}

/**
 * Case-insensitive passcode verification for the hidden preview bypass.
 */
export function isValidPreviewPasscode(input: string): boolean {
  return input.trim().toLowerCase() === LAUNCH_PREVIEW_PASSCODE.toLowerCase();
}
