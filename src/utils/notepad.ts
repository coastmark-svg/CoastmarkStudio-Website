/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const NOTEPAD_RECIPIENT_EMAIL = 'info@coastmarkbusinessstudio.com';

export function validateNotepadMessage(message: string): string | null {
  if (!message.trim()) {
    return 'Please write a message before sending.';
  }
  return null;
}

export function buildNotepadMailtoHref(message: string): string {
  const subject = 'Quick Message from Coastmark Website';
  const body = message.trim();
  return `mailto:${NOTEPAD_RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
