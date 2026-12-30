/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MagazineShelf } from './MagazineShelf';
import { TodayNewsSection } from './TodayNewsSection';

export function InsightsPage() {
  return (
    <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-start">
      {/* Left Column: Automatically Updated Daily News Feed */}
      <div className="lg:col-span-8 min-w-0">
        <TodayNewsSection />
      </div>

      {/* Right Column: Monthly PDF Insights Magazine (Current & Past 1:1 Editions) */}
      <div className="lg:col-span-4 min-w-0">
        <MagazineShelf />
      </div>
    </div>
  );
}
