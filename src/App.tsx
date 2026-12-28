/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import {
  POLICY_DOCUMENTS,
  PolicyDocumentModal,
  type PolicyDocumentSlug,
} from './components/PolicyDocumentModal';
import { PrototypePage } from './components/PrototypePages';
import { SiteSearchModal } from './components/SiteSearchModal';
import { type SearchResultItem } from './utils/siteSearch';
import {
  HERO_IMAGES,
  HERO_IMAGE_FALLBACKS,
  getHeroTimeOfDay,
  type HeroTimeOfDay,
} from './utils/heroTheme';
import {
  PAGE_PATHS,
  PAGE_SEO_METADATA,
  getCanonicalUrl,
  getPageFromHash,
  getPageFromLocation,
  type PageId,
} from './utils/navigation';

const NAV_LINKS: readonly { id: PageId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: PAGE_PATHS.home },
  { id: 'about', label: 'Welcome', href: PAGE_PATHS.about },
  { id: 'services', label: 'Services', href: PAGE_PATHS.services },
  { id: 'packages', label: 'Packages', href: PAGE_PATHS.packages },
  { id: 'projects', label: 'Projects', href: PAGE_PATHS.projects },
  { id: 'insights', label: 'Insights', href: PAGE_PATHS.insights },
  { id: 'contact', label: 'Contact', href: PAGE_PATHS.contact },
];

const SOCIAL_LINKS = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1CodxLXtJf/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/coastmarkbusiness?cnvx=MTYzbXJ2eTFmaDRmOA==',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/coastmark-business-studioba4b5944b',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://youtube.com/@coastmarkbusinessstudio?si=WlkByYOhr7iflZ5O',
  },
] as const;

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]['id'] }) {
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-5 h-5">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-5 h-5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-5 h-5">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined'
      ? getPageFromLocation(window.location.pathname, window.location.hash)
      : 'home'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [activePolicy, setActivePolicy] = useState<PolicyDocumentSlug | null>(null);
  const [pendingFaqId, setPendingFaqId] = useState<string | null>(null);
  const [heroTimeOfDay, setHeroTimeOfDay] = useState<HeroTimeOfDay>(() => getHeroTimeOfDay());

  useEffect(() => {
    const syncHeroTime = () => {
      setHeroTimeOfDay(getHeroTimeOfDay());
    };
    const intervalId = window.setInterval(syncHeroTime, 60_000);
    document.addEventListener('visibilitychange', syncHeroTime);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', syncHeroTime);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    // Gracefully canonicalize legacy #hash URLs (e.g. /#services -> /services/) on first load
    if (window.location.hash) {
      const hashPage = getPageFromHash(window.location.hash);
      if (hashPage !== 'home' || window.location.hash.toLowerCase() === '#home') {
        const targetPath = PAGE_PATHS[hashPage];
        if (window.location.pathname !== targetPath || window.location.hash) {
          window.history.replaceState(null, '', targetPath);
        }
      }
    }

    const onLocationChange = () => {
      setActivePage(getPageFromLocation(window.location.pathname, window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  useEffect(() => {
    // SEO & AEO: Keep document title, social share tags, and canonical URL synced to the active view.
    const meta = PAGE_SEO_METADATA[activePage];
    document.title = meta.title;

    const canonicalUrl = getCanonicalUrl(activePage);

    const setMetaContent = (selector: string, value: string) => {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute('content', value);
      }
    };

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    let ogUrlMeta = document.querySelector('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [activePage]);

  const navigateProgrammatic = (page: PageId, href: string, faqId?: string | null) => {
    setActivePage(page);
    setPendingFaqId(faqId ?? null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    if (window.location.pathname !== href || window.location.hash) {
      window.history.pushState(null, '', href);
    }
    if (!faqId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateTo = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    page: PageId,
    href: string
  ) => {
    e.preventDefault();
    navigateProgrammatic(page, href);
  };

  const handleSelectSearchResult = (item: SearchResultItem) => {
    navigateProgrammatic(item.page, item.href, item.faqId ?? null);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#E8EEF3] text-[#052954]">
      {/* Navigation Bar inside White Rounded Rectangle */}
      <header className="sticky top-0 z-30 w-full bg-[#E8EEF3]/90 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-4 sm:pt-5 pb-0">
          <div className="bg-white rounded-2xl border border-[#D4DCE4] px-4 sm:px-6 lg:px-10 py-1 sm:py-1.5">
            <div className="flex items-center justify-between gap-3 md:gap-5 lg:gap-8 min-h-[56px] sm:min-h-[68px] lg:min-h-[84px]">
              {/* Zone 1: Brand Logo */}
              <a
                href={PAGE_PATHS.home}
                onClick={(e) => navigateTo(e, 'home', PAGE_PATHS.home)}
                aria-label="Coastmark Business Studio"
                className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#052954] rounded-sm"
              >
                <img
                  src="/assets/aistudio/Coastmark-logo_horizontal_transparent_25460f42.png"
                  alt="Coastmark Business Studio — Your business. Better supported."
                  referrerPolicy="no-referrer"
                  className="h-14 sm:h-[68px] md:h-[64px] lg:h-[84px] w-auto object-contain"
                />
              </a>

              {/* Zone 2: Desktop & Tablet Navigation Links + Compact Search Icon */}
              <div className="hidden md:flex items-center gap-3 lg:gap-5">
                <nav aria-label="Primary navigation" className="flex items-center gap-3 lg:gap-6">
                  {NAV_LINKS.map((link) => {
                    const isActive = activePage === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={(e) => navigateTo(e, link.id, link.href)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#052954] rounded-sm ${
                          isActive
                            ? 'text-[#052954] underline'
                            : 'text-[#3B5572] hover:text-[#052954]'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>

                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search website"
                  title="Search (Ctrl+K)"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#3B5572] hover:text-[#052954] hover:bg-[#E8EEF3] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Zone 3: Mobile Search & Navigation Toggle */}
              <div className="md:hidden flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search website"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#052954] hover:bg-neutral-100 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                >
                  <Search className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation"
                  aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#052954] hover:bg-neutral-100 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Responsive Mobile Navigation Drawer */}
            {mobileMenuOpen && (
              <nav
                id="mobile-navigation"
                aria-label="Mobile navigation"
                className="md:hidden mt-3 pt-3 border-t border-neutral-200 flex flex-col gap-1"
              >
                {NAV_LINKS.map((link) => {
                  const isActive = activePage === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => navigateTo(e, link.id, link.href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-h-[44px] px-3 rounded-lg flex items-center text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                        isActive
                          ? 'bg-[#E8EEF3] text-[#052954] font-semibold'
                          : 'text-[#3B5572] hover:bg-neutral-100 hover:text-[#052954]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <a
                  href={PAGE_PATHS.faqs}
                  onClick={(e) => navigateTo(e, 'faqs', PAGE_PATHS.faqs)}
                  aria-current={activePage === 'faqs' ? 'page' : undefined}
                  className={`min-h-[44px] px-3 rounded-lg flex items-center text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                    activePage === 'faqs'
                      ? 'bg-[#E8EEF3] text-[#052954] font-semibold'
                      : 'text-[#3B5572] hover:bg-neutral-100 hover:text-[#052954]'
                  }`}
                >
                  FAQs
                </a>
              </nav>
            )}
          </div>
        </div>
      </header>

      {/* Main Content — Semantic <main> landmark for SEO crawlers and AEO entity extraction */}
      <main>
        {activePage === 'home' ? (
          <section
            id="hero"
            className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-5 sm:pb-8"
          >
            <div className="relative overflow-hidden bg-[#062447] rounded-2xl border border-[#D4DCE4] min-h-[380px] sm:min-h-[430px] lg:min-h-[480px] flex items-center p-6 sm:p-10 md:p-12 lg:p-16">
              {/* Background Photo */}
              <picture className="absolute inset-0 w-full h-full block">
                <source srcSet={HERO_IMAGES[heroTimeOfDay]} type="image/webp" />
                <img
                  src={HERO_IMAGE_FALLBACKS[heroTimeOfDay]}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[78%_center] md:object-center"
                />
              </picture>

              {/* Subtle Reduced Directional Scrim for Contrast While Showing the Full Background */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#041E3D]/70 via-[#041E3D]/40 to-transparent lg:bg-gradient-to-r lg:from-[#041E3D]/75 lg:via-[#041E3D]/40 lg:via-55% lg:to-transparent"
              />

              {/* Foreground Content: Home Screen Introduction */}
              <div className="relative z-10 w-full max-w-xl flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#F7D45E] mb-3 sm:mb-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                  Virtual Business Support <span aria-hidden="true">·</span> Maine &amp; Beyond
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4.75vw,3.75rem)] font-bold tracking-tight leading-[1.06] text-white text-balance drop-shadow-[0_2px_8px_rgba(4,30,61,0.35)]">
                  <span className="block">Your business.</span>
                  <span className="block italic text-[#F7D45E]">Better supported.</span>
                </h1>

                <p className="mt-4 sm:mt-5 max-w-lg text-base sm:text-[17px] font-semibold leading-snug text-white drop-shadow-[0_1px_4px_rgba(4,30,61,0.5)]">
                  More time to run your business. Less time managing everything around it.
                </p>

                <p className="mt-2.5 max-w-lg text-sm sm:text-[15.5px] font-normal leading-relaxed text-white/92 drop-shadow-[0_1px_4px_rgba(4,30,61,0.45)]">
                  Running a business takes organization, creativity, consistent marketing, and time. Coastmark Business Studio brings practical business support, creative services, and digital solutions together — so you can stay organized, build your presence, and move forward with confidence.
                </p>

                {/* Primary Hero Glass CTA */}
                <div className="mt-7 sm:mt-8 flex items-center justify-start">
                  <a
                    href={PAGE_PATHS['how-coastmark-can-help']}
                    onClick={(e) =>
                      navigateTo(e, 'how-coastmark-can-help', PAGE_PATHS['how-coastmark-can-help'])
                    }
                    className="inline-flex items-center justify-center px-6 py-2.5 min-h-[44px] text-sm font-semibold text-white rounded-md bg-[#052954]/50 hover:bg-[#0B3D78]/72 backdrop-blur-sm border border-[#6FD3E6]/60 hover:border-[#F7D45E]/85 shadow-[0_6px_18px_rgba(4,30,61,0.28)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D45E]"
                  >
                    How Coastmark Can Help
                  </a>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <PrototypePage
            page={activePage}
            initialFaqId={pendingFaqId}
            onNavigate={navigateProgrammatic}
          />
        )}
      </main>

      {/* Simple Footer */}
      <footer id="footer" className="w-full border-t border-[#CFD8E1] bg-[#E2E9F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 py-4 sm:py-6 flex flex-wrap items-center justify-between gap-4 sm:gap-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="text-xs sm:text-sm font-medium text-[#3B5572] tabular-nums">
              &copy; {new Date().getFullYear()} Coastmark Business Studio
            </p>
            <a
              href={PAGE_PATHS.faqs}
              onClick={(e) => navigateTo(e, 'faqs', PAGE_PATHS.faqs)}
              aria-current={activePage === 'faqs' ? 'page' : undefined}
              className="text-xs sm:text-sm font-medium text-[#3B5572] hover:text-[#052954] underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
            >
              FAQs
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                setActivePolicy('privacy-policy');
              }}
              className="text-xs font-medium text-[#5A718B] hover:text-[#052954] underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              onClick={(e) => {
                e.preventDefault();
                setActivePolicy('terms-of-service');
              }}
              className="text-xs font-medium text-[#5A718B] hover:text-[#052954] underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
            >
              Terms of Service
            </a>
            <a
              href="/data-deletion"
              onClick={(e) => {
                e.preventDefault();
                setActivePolicy('data-deletion');
              }}
              className="text-xs font-medium text-[#5A718B] hover:text-[#052954] underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] rounded-sm"
            >
              Data Deletion
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#3B5572] hover:text-[#052954] hover:bg-white/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
              >
                <SocialIcon id={item.id} />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {searchOpen && (
        <SiteSearchModal
          onClose={() => setSearchOpen(false)}
          onSelectResult={handleSelectSearchResult}
        />
      )}

      {activePolicy && (
        <PolicyDocumentModal
          doc={POLICY_DOCUMENTS[activePolicy]}
          onClose={() => setActivePolicy(null)}
        />
      )}
    </div>
  );
}
