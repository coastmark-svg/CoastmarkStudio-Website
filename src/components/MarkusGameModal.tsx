/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ExternalLink, Loader2, X } from 'lucide-react';

export const MARKUS_GAME_URL = 'https://coastmark-markus.cloud.run';

interface MarkusGameModalProps {
  onClose: () => void;
}

export function MarkusGameModal({ onClose }: MarkusGameModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="markus-game-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#052954]/80 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[88vh] max-h-[860px] flex flex-col rounded-2xl bg-white border border-[#D4DCE4] shadow-2xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="bg-[#052954] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2
              id="markus-game-dialog-title"
              className="font-display text-base sm:text-lg font-bold tracking-tight text-white truncate"
            >
              Markus
            </h2>
            <p className="text-xs text-[#F7D45E]">Coastmark Business Studio</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={MARKUS_GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Open in new tab</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Markus game"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 w-full bg-[#062447]">
          {isLoading && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/90 bg-[#062447] z-10 pointer-events-none"
              aria-live="polite"
            >
              <Loader2 className="w-7 h-7 animate-spin text-[#F7D45E]" aria-hidden="true" />
              <span className="text-sm font-medium">Loading Markus...</span>
            </div>
          )}

          <iframe
            src={MARKUS_GAME_URL}
            title="Markus Game"
            onLoad={() => setIsLoading(false)}
            allow="autoplay; fullscreen; gamepad; clipboard-write"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-pointer-lock"
            className="w-full h-full border-0 bg-[#062447]"
          />
        </div>
      </div>
    </div>
  );
}
