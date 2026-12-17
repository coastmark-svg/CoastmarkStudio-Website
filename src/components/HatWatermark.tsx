/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { HatId } from '../utils/tooManyHats';

interface HatWatermarkProps {
  id: HatId;
  active?: boolean;
}

/**
 * Very light bespoke hat illustrations rendered as subtle background watermarks
 * behind each Hat bucket in the "Too Many Hats" game.
 *
 * Each role maps to a distinct small-business hat silhouette:
 * - Client Work: Craftsman Hard Hat
 * - Marketing: Classic Press Fedora
 * - Admin & Finance: Bookkeeper's Eyeshade Visor
 * - Systems & Growth: Coastal Captain's Cap
 * - Rest: Wide-Brim Coastal Sun Hat
 */
export function HatWatermark({ id, active = false }: HatWatermarkProps) {
  const strokeColor = active ? '#048B9B' : '#032D51';
  const fillColor = active ? '#5CBAC0' : '#032D51';
  const accentColor = '#D4A74C';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute -right-2 top-1 w-44 h-30 transition-all duration-200 ${
        active ? 'opacity-[0.18] scale-[1.03]' : 'opacity-[0.11]'
      }`}
    >
      <svg
        viewBox="0 0 180 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full -rotate-6"
      >
        {id === 'client-work' && (
          <g>
            {/* Hard Hat Dome */}
            <path
              d="M38 78 C38 38, 62 24, 90 24 C118 24, 142 38, 142 78 Z"
              fill={fillColor}
              fillOpacity="0.28"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Top Center Ridge */}
            <path
              d="M78 25 C84 19, 96 19, 102 25 L100 66 C94 68, 86 68, 80 66 Z"
              fill={accentColor}
              fillOpacity="0.38"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Side Vent Lines */}
            <path
              d="M54 54 C58 46, 65 40, 72 37 M126 54 C122 46, 115 40, 108 37"
              stroke={strokeColor}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Front & Side Rim / Brim */}
            <path
              d="M22 79 C24 88, 52 94, 90 94 C128 94, 158 87, 158 77 C148 73, 138 74, 130 77 L38 77 C30 76, 23 76, 22 79 Z"
              fill={fillColor}
              fillOpacity="0.42"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        )}

        {id === 'marketing' && (
          <g>
            {/* Fedora Crown */}
            <path
              d="M48 73 L58 31 C65 23, 79 27, 90 31 C101 27, 115 23, 122 31 L132 73 Z"
              fill={fillColor}
              fillOpacity="0.28"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Center Crown Crease */}
            <path
              d="M71 34 C82 41, 98 41, 109 34"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Hatband Ribbon */}
            <path
              d="M50 62 C76 68, 104 68, 130 62 L132 73 C105 79, 75 79, 48 73 Z"
              fill={accentColor}
              fillOpacity="0.45"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Swept Fedora Brim */}
            <path
              d="M16 77 C48 96, 132 95, 164 73 C149 67, 138 69, 132 73 C105 79, 75 79, 48 73 C37 70, 26 72, 16 77 Z"
              fill={fillColor}
              fillOpacity="0.42"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        )}

        {id === 'admin-finance' && (
          <g>
            {/* Back Headband Arch */}
            <path
              d="M46 53 C48 31, 70 25, 90 25 C110 25, 132 31, 134 53"
              stroke={strokeColor}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M53 52 C56 38, 72 33, 90 33 C108 33, 124 38, 127 52"
              stroke={strokeColor}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="4 4"
            />
            {/* Structured Front Brow Band */}
            <path
              d="M42 50 C68 61, 112 61, 138 50 L136 63 C112 73, 68 73, 44 63 Z"
              fill={accentColor}
              fillOpacity="0.45"
              stroke={strokeColor}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Iconic Curved Bookkeeper Visor Brim */}
            <path
              d="M26 63 C42 96, 138 96, 154 63 C130 73, 50 73, 26 63 Z"
              fill={fillColor}
              fillOpacity="0.34"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Translucent Visor Highlight Sheen */}
            <path
              d="M50 76 C74 84, 106 84, 130 76"
              stroke={strokeColor}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {id === 'systems-growth' && (
          <g>
            {/* Flared Coastal Captain's Cap Crown */}
            <path
              d="M32 45 C56 26, 124 26, 148 45 L133 69 C108 75, 72 75, 47 69 Z"
              fill={fillColor}
              fillOpacity="0.26"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Crown Top Seam */}
            <path
              d="M44 45 C68 35, 112 35, 136 45"
              stroke={strokeColor}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Compass Star Emblem */}
            <path
              d="M90 42 L93 49 L100 50 L94 54 L96 61 L90 57 L84 61 L86 54 L80 50 L87 49 Z"
              fill={accentColor}
              fillOpacity="0.65"
              stroke={strokeColor}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Braided Captain Band */}
            <path
              d="M47 64 C72 70, 108 70, 133 64 L132 74 C108 80, 72 80, 48 74 Z"
              fill={accentColor}
              fillOpacity="0.45"
              stroke={strokeColor}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Curved Visor Peak */}
            <path
              d="M48 74 C64 96, 116 96, 132 74 C108 81, 72 81, 48 74 Z"
              fill={fillColor}
              fillOpacity="0.46"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        )}

        {id === 'rest' && (
          <g>
            {/* Rounded Coastal Sun Hat Crown */}
            <path
              d="M54 68 C54 37, 68 25, 90 25 C112 25, 126 37, 126 68 Z"
              fill={fillColor}
              fillOpacity="0.26"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Woven Crown Detail */}
            <path
              d="M64 46 C78 49, 102 49, 116 46"
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="3 4"
            />
            {/* Ribbon Sash & Trailing Ties */}
            <path
              d="M54 59 C76 65, 104 65, 126 59 L127 68 C104 74, 76 74, 53 68 Z"
              fill={accentColor}
              fillOpacity="0.48"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M126 66 C137 72, 145 81, 151 90 M123 68 C130 77, 135 86, 138 94"
              stroke={strokeColor}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            {/* Wide Wavy Sun Brim */}
            <path
              d="M14 75 C38 96, 142 96, 166 75 C150 66, 136 66, 127 68 C104 74, 76 74, 53 68 C42 66, 28 66, 14 75 Z"
              fill={fillColor}
              fillOpacity="0.38"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
