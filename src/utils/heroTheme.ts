/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type HeroTimeOfDay = 'day' | 'evening' | 'night';

export const HERO_IMAGES: Record<HeroTimeOfDay, string> = {
  day: './assets/aistudio/hero-day.webp',
  evening: './assets/aistudio/hero-evening.webp',
  night: './assets/aistudio/hero-night.webp',
};

export const HERO_IMAGE_FALLBACKS: Record<HeroTimeOfDay, string> = {
  day: './assets/aistudio/hero-day.jpg',
  evening: './assets/aistudio/hero-evening.jpg',
  night: './assets/aistudio/hero-night.jpg',
};

export function getHeroTimeOfDay(date: Date = new Date()): HeroTimeOfDay {
  const hour = date.getHours();
  if (hour >= 6 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}
