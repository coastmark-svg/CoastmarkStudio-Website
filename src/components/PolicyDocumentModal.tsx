/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ExternalLink, Loader2, X } from 'lucide-react';

export type PolicyDocumentSlug = 'privacy-policy' | 'terms-of-service' | 'data-deletion';

export interface PolicyDocumentMeta {
  slug: PolicyDocumentSlug;
  title: string;
  href: string;
  iframeSrc: string;
}

export const POLICY_DOCUMENTS: Record<PolicyDocumentSlug, PolicyDocumentMeta> = {
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    href: '/privacy-policy',
    iframeSrc: '/privacy-policy.html',
  },
  'terms-of-service': {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    href: '/terms-of-service',
    iframeSrc: '/terms-of-service.html',
  },
  'data-deletion': {
    slug: 'data-deletion',
    title: 'User Data Deletion Instructions',
    href: '/data-deletion',
    iframeSrc: '/data-deletion.html',
  },
};

interface PolicyDocumentModalProps {
  doc: PolicyDocumentMeta;
  onClose: () => void;
}

export function PolicyDocumentModal({ doc, onClose }: PolicyDocumentModalProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
  }, [doc.slug]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-document-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#041E3D]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[88vh] max-h-[860px] rounded-2xl bg-[#E8EEF3] border border-[#D4DCE4] shadow-2xl overflow-hidden flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="bg-white border-b border-[#D4DCE4] px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shrink-0">
          <h2
            id="policy-document-modal-title"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#052954] truncate"
          >
            {doc.title}
          </h2>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium text-[#3B5572] hover:text-[#052954] bg-[#F4F7FA] hover:bg-[#E8EEF3] border border-[#D4DCE4] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Open page</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${doc.title}`}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#3B5572] hover:text-[#052954] hover:bg-[#E8EEF3] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 min-h-0 bg-[#E8EEF3]">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#E8EEF3]">
              <Loader2 className="w-6 h-6 text-[#052954] animate-spin" aria-label="Loading document" />
            </div>
          )}
          <iframe
            src={doc.iframeSrc}
            title={doc.title}
            onLoad={() => setLoading(false)}
            className="w-full h-full border-0 bg-[#E8EEF3]"
          />
        </div>
      </div>
    </div>
  );
}
