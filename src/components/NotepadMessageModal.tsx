/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Send, Smile, X } from 'lucide-react';
import {
  buildNotepadMailtoHref,
  NOTEPAD_RECIPIENT_EMAIL,
  validateNotepadMessage,
} from '../utils/notepad';

interface NotepadMessageModalProps {
  onClose: () => void;
}

const SPIRAL_RING_COUNT = 13;

export function NotepadMessageModal({ onClose }: NotepadMessageModalProps) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    textareaRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validateNotepadMessage(message);
    if (validationError) {
      setError(validationError);
      textareaRef.current?.focus();
      return;
    }

    setError(null);
    const mailtoHref = buildNotepadMailtoHref(message);
    const link = document.createElement('a');
    link.href = mailtoHref;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSubmitted(true);
  };

  const mailtoHref = buildNotepadMailtoHref(message);
  const hasMessage = message.trim().length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notepad-message-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#052954]/75 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg pt-4"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Metallic Spiral Binding Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-7 sm:inset-x-9 z-20 flex items-start justify-between"
        >
          {Array.from({ length: SPIRAL_RING_COUNT }).map((_, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="w-[10px] h-[26px] rounded-full border-[2.5px] border-[#7E8C9B] bg-gradient-to-r from-[#E6ECF2] via-[#9BA8B7] to-[#5F6C7A] shadow-[0_2px_4px_rgba(5,41,84,0.35)]" />
              <span className="-mt-1.5 w-2.5 h-2.5 rounded-full bg-[#3A4A5C] ring-2 ring-[#E8E1D3]" />
            </div>
          ))}
        </div>

        {/* Spiral-Bound Lined Paper Sheet */}
        <div className="relative rounded-b-2xl rounded-t-xl bg-[#FFFDF7] border border-[#D9D1C3] shadow-[0_26px_52px_-12px_rgba(5,41,84,0.48),0_5px_0_0_#F2EBDD,0_9px_0_0_#E4DCCB] overflow-hidden">
          {/* Paper Top Header Band (under punched holes) */}
          <div className="relative pt-8 pb-3.5 px-5 sm:px-7 border-b-2 border-[#E3B4B4]/75 bg-[#FCF9F0] flex items-center justify-between gap-3">
            <h2
              id="notepad-message-title"
              className="text-sm sm:text-[15px] font-semibold text-[#052954] flex items-center gap-1.5 flex-wrap"
            >
              <span>You can send us a message if you like</span>
              <Smile
                className="w-4 h-4 text-[#8C98A6] shrink-0"
                aria-hidden="true"
              />
            </h2>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close notepad"
              className="w-8 h-8 -mr-1.5 inline-flex items-center justify-center rounded-lg text-[#6B7B8C] hover:text-[#052954] hover:bg-[#052954]/8 transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {submitted ? (
            <div
              role="status"
              className="relative px-6 sm:px-8 py-8 bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_31px,#DCE7F2_31px,#DCE7F2_32px)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-9 sm:left-11 w-px bg-[#E5B4B4]/65"
              />
              <div className="relative pl-6 sm:pl-7">
                <div className="w-10 h-10 rounded-full bg-[#E8EEF3] text-[#052954] flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-display text-lg font-bold text-[#052954]">
                  Message ready to send
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2A496B]">
                  Your note to{' '}
                  <span className="font-semibold text-[#052954]">
                    {NOTEPAD_RECIPIENT_EMAIL}
                  </span>{' '}
                  has been opened in your email app.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg bg-[#052954] text-white hover:bg-[#0B3D78] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                  >
                    Open Email Draft
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg bg-white text-[#052954] border border-[#CFD8E1] hover:bg-[#E8EEF3] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Ruled Notepad Writing Area */}
              <div className="relative bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_31px,#DCE7F2_31px,#DCE7F2_32px)] bg-[position:0_8px]">
                {/* Subtle left vertical margin rule */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-9 sm:left-11 w-px bg-[#E5B4B4]/70"
                />

                <label htmlFor="studio-notepad-message" className="sr-only">
                  Your message to Coastmark Business Studio
                </label>
                <textarea
                  ref={textareaRef}
                  id="studio-notepad-message"
                  name="message"
                  rows={7}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Write your note here..."
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'studio-notepad-error' : undefined}
                  className="relative z-10 w-full min-h-[232px] bg-transparent pl-12 sm:pl-14 pr-5 sm:pr-7 pt-[9px] pb-3 text-[15px] leading-[32px] text-[#052954] placeholder:text-[#8E9EAD] resize-none focus:outline-none"
                />
              </div>

              {error && (
                <p
                  id="studio-notepad-error"
                  className="px-5 sm:px-7 py-2 text-xs font-medium text-red-700 bg-[#FFF5F5] border-t border-red-200/70"
                >
                  {error}
                </p>
              )}

              {/* Bottom Action Bar */}
              <div className="px-5 sm:px-7 py-3.5 bg-[#FAF6EC] border-t border-[#E4DCCB] flex items-center justify-between gap-3">
                <span className="text-[11px] sm:text-xs text-[#647B94] truncate">
                  To: {NOTEPAD_RECIPIENT_EMAIL}
                </span>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg bg-white text-[#052954] border border-[#CFD8E1] hover:bg-[#E8EEF3] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!hasMessage}
                    className={`px-4 py-2 min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                      hasMessage
                        ? 'bg-[#052954] text-white hover:bg-[#0B3D78] cursor-pointer'
                        : 'bg-[#D1D9E0] text-[#7A8896] cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
