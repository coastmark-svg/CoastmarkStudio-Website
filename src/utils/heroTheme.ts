/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type HeroTimeOfDay = 'day' | 'evening' | 'night';

export const HERO_IMAGES: Record<HeroTimeOfDay, string> = {
  day: './assets/aistudio/Hero_Day_520e11a9.png',
  evening: './assets/aistudio/Hero_Evening_6c8f52a4.png',
  night: './assets/aistudio/Hero_Night_7f5c79d5.png',
};

export function getHeroTimeOfDay(date: Date = new Date()): HeroTimeOfDay {
  const hour = date.getHours();
  if (hour >= 6 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}
