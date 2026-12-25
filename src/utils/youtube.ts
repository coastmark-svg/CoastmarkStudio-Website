/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface YouTubeVideoLinks {
  videoId: string;
  watchUrl: string;
  embedUrl: string;
}

const YOUTUBE_ID_PATTERNS: readonly RegExp[] = [
  /studio\.youtube\.com\/video\/([A-Za-z0-9_-]{11})(?:[/?#]|$)/i,
  /youtube\.com\/watch\?(?:[^#]*&)?v=([A-Za-z0-9_-]{11})(?:[&#]|$)/i,
  /youtu\.be\/([A-Za-z0-9_-]{11})(?:[/?#]|$)/i,
  /youtube\.com\/embed\/([A-Za-z0-9_-]{11})(?:[/?#]|$)/i,
];

export function extractYouTubeVideoId(url: string): string | null {
  for (const pattern of YOUTUBE_ID_PATTERNS) {
    const match = url.match(pattern);
    if (match?.[1]) {
      return match[1];
    }
  }
  return null;
}

export function getPublicYouTubeLinks(inputUrl: string): YouTubeVideoLinks {
  const videoId = extractYouTubeVideoId(inputUrl);
  if (!videoId) {
    throw new Error(`Unsupported YouTube URL: ${inputUrl}`);
  }

  return {
    videoId,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`,
  };
}

export const HOW_COASTMARK_HELPS_VIDEO = getPublicYouTubeLinks(
  'https://youtu.be/yuqBTu-Fj0I?is=nG0Djeqy5eY7LBh4'
);
