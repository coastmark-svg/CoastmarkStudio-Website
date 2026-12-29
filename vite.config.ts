import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {DAILY_NEWS_CATEGORY_META, DAILY_NEWS_DATA} from './src/utils/dailyNews';
import {FAQ_CATEGORIES, FAQ_ITEMS} from './src/utils/faqs';
import {INSIGHTS_EDITIONS} from './src/utils/insights';
import {
  PAGE_PATHS,
  PAGE_SEO_METADATA,
  getCanonicalUrl,
  type PageId,
} from './src/utils/navigation';
import {PACKAGES_CONTACT_EMAIL, SUPPORT_PACKAGES} from './src/utils/packages';
import {
  BRANDING_OPTIONS,
  PROJECTS_CONTACT_EMAIL,
  SOCIAL_MEDIA_AUDITS,
} from './src/utils/projects';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderPrerenderedMain(page: Exclude<PageId, 'home'>): string {
  switch (page) {
    case 'about':
      return `
        <section id="about" aria-labelledby="about-title" class="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12">
          <div class="bg-white rounded-2xl border border-[#D4DCE4] px-6 sm:px-10 md:px-12 lg:px-16 py-8 sm:py-10">
            <h1 id="about-title" class="font-display text-3xl sm:text-5xl font-bold text-[#052954]">Welcome to Coastmark Business Studio</h1>
            <p class="mt-3 text-lg text-[#3B5572]">You focus on building your business. We’ll help take care of the details.</p>
            <p class="mt-5 text-[#2A496B]">At Coastmark Business Studio, we provide practical, reliable, and personalized business support to help entrepreneurs, startups, and small business owners stay organized, work efficiently, and focus on their goals.</p>
            <p class="mt-3 text-[#2A496B]">Our hybrid approach brings together administrative assistance, social media management, and creative services under one roof.</p>
            <h2 class="mt-8 font-display text-2xl font-bold text-[#052954]">Meet Paul &amp; Elizabeth</h2>
            <p class="mt-2 text-[#2A496B]">Elizabeth brings organization, responsiveness, and customer care to your inbox, schedule, and client communications. Paul brings design, photography, and technical know-how to your brand, graphics, and digital presence.</p>
          </div>
        </section>`;
    case 'services':
      return `
        <section id="services" aria-labelledby="services-title" class="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12">
          <div class="bg-white rounded-2xl border border-[#D4DCE4] px-6 sm:px-10 md:px-12 lg:px-16 py-8 sm:py-10">
            <h1 id="services-title" class="font-display text-3xl sm:text-5xl font-bold text-[#052954]">Services</h1>
            <p class="mt-3 text-lg text-[#3B5572]">Practical Support. Creative Solutions. More Time for Your Business.</p>
            <div class="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
                <h2 class="font-display text-xl font-bold text-[#052954]">Administrative Support</h2>
                <p class="mt-2 text-sm text-[#2A496B]">From managing emails and appointments to data entry, document preparation, and everyday business organization, Coastmark Business Studio takes care of the essential administrative tasks that keep your business moving.</p>
              </article>
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
                <h2 class="font-display text-xl font-bold text-[#052954]">Social Media Management</h2>
                <p class="mt-2 text-sm text-[#2A496B]">Stay connected with your audience through engaging content, professional graphics, and regular posting across your social media platforms.</p>
              </article>
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
                <h2 class="font-display text-xl font-bold text-[#052954]">Creative Services</h2>
                <p class="mt-2 text-sm text-[#2A496B]">From eye-catching graphics and promotional materials to website design and branded content, Coastmark Business Studio helps your business make a lasting impression.</p>
              </article>
            </div>
          </div>
        </section>`;
    case 'packages': {
      const cards = SUPPORT_PACKAGES.map(
        (pkg) => `
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
                <h2 class="font-display text-xl font-bold text-[#052954]">${escapeHtml(pkg.title)} — ${escapeHtml(pkg.price)} / ${escapeHtml(pkg.hoursLabel)}</h2>
                <p class="mt-2 text-sm text-[#2A496B]">${escapeHtml(pkg.overview[0])}</p>
                <ul class="mt-3 list-disc pl-5 text-sm text-[#2A496B]">
                  ${pkg.services.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
                </ul>
              </article>`
      ).join('');
      return `
        <section id="packages" aria-labelledby="packages-title" class="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12">
          <div class="bg-white rounded-2xl border border-[#D4DCE4] px-6 sm:px-10 md:px-12 lg:px-16 py-8 sm:py-10">
            <h1 id="packages-title" class="font-display text-3xl sm:text-5xl font-bold text-[#052954]">Packages</h1>
            <p class="mt-3 text-lg text-[#3B5572]">Clear pricing, dependable support, and flexible monthly hours tailored to your business priorities.</p>
            <div class="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">${cards}
            </div>
            <p class="mt-6 text-sm text-[#052954]">Contact: <a href="mailto:${escapeHtml(PACKAGES_CONTACT_EMAIL)}">${escapeHtml(PACKAGES_CONTACT_EMAIL)}</a></p>
          </div>
        </section>`;
    }
    case 'projects': {
      const audits = SOCIAL_MEDIA_AUDITS.map(
        (tier) => `
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
                <h3 class="font-display text-xl font-bold text-[#052954]">${escapeHtml(tier.title)} — ${escapeHtml(tier.price)}</h3>
                <ul class="mt-3 list-disc pl-5 text-sm text-[#2A496B]">
                  ${tier.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
                </ul>
              </article>`
      ).join('');
      const branding = BRANDING_OPTIONS.map(
        (option) => `
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6">
                <h3 class="font-display text-xl font-bold text-[#052954]">${escapeHtml(option.title)} — ${escapeHtml(option.price)}</h3>
                <p class="mt-2 text-sm text-[#2A496B]">${escapeHtml(option.purpose)}</p>
              </article>`
      ).join('');
      return `
        <section id="projects" aria-labelledby="projects-title" class="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12">
          <div class="bg-white rounded-2xl border border-[#D4DCE4] px-6 sm:px-10 md:px-12 lg:px-16 py-8 sm:py-10">
            <h1 id="projects-title" class="font-display text-3xl sm:text-5xl font-bold text-[#052954]">Projects</h1>
            <p class="mt-3 text-lg text-[#3B5572]">Focused, fixed-scope support for specific business milestones — no monthly retainer required.</p>
            <h2 class="mt-8 font-display text-2xl font-bold text-[#052954]">Social Media Audits</h2>
            <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">${audits}</div>
            <h2 class="mt-8 font-display text-2xl font-bold text-[#052954]">Branding</h2>
            <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">${branding}</div>
            <p class="mt-6 text-sm text-[#052954]">Contact: <a href="mailto:${escapeHtml(PROJECTS_CONTACT_EMAIL)}">${escapeHtml(PROJECTS_CONTACT_EMAIL)}</a></p>
          </div>
        </section>`;
    }
    case 'insights': {
      const latest = INSIGHTS_EDITIONS[0];
      const dailyHeadlines = DAILY_NEWS_DATA.items
        .slice(0, 9)
        .map(
          (item) => `
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5">
                <p class="text-xs font-semibold uppercase text-[#0F6F82]">${escapeHtml(DAILY_NEWS_CATEGORY_META[item.category].label)} · ${escapeHtml(item.source)}</p>
                <h3 class="mt-1 font-display text-lg font-bold text-[#052954]"><a href="${escapeHtml(item.url)}">${escapeHtml(item.title)}</a></h3>
                ${item.summary ? `<p class="mt-2 text-sm text-[#2A496B]">${escapeHtml(item.summary)}</p>` : ''}
              </article>`
        )
        .join('');
      const articles = latest
        ? latest.articles
            .map(
              (a) => `
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5">
                <h3 class="font-display text-xl font-bold text-[#052954]">${escapeHtml(a.title)}</h3>
                ${a.summary ? `<p class="mt-2 text-sm text-[#2A496B]">${escapeHtml(a.summary)}</p>` : ''}
              </article>`
            )
            .join('')
        : '';
      return `
        <section id="insights" aria-labelledby="insights-title" class="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12">
          <div class="bg-white rounded-2xl border border-[#D4DCE4] px-6 sm:px-10 md:px-12 lg:px-16 py-8 sm:py-10">
            <h1 id="insights-title" class="font-display text-3xl sm:text-5xl font-bold text-[#052954]">Coastmark Insights</h1>
            ${dailyHeadlines ? `<h2 class="mt-6 font-display text-2xl font-bold text-[#052954]">Today's News</h2><p class="mt-1 text-sm text-[#3B5572]">Daily small business, Maine business, and social media headlines.</p><div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">${dailyHeadlines}</div>` : ''}
            ${latest ? `<h2 class="mt-8 font-display text-2xl font-bold text-[#052954]">Insights Magazine · ${escapeHtml(latest.editionLabel)}</h2><p class="mt-1 text-sm font-semibold text-[#3B5572]">${escapeHtml(latest.dateLabel)}</p><p class="mt-2 text-base text-[#3B5572]">${escapeHtml(latest.tagline)}</p><div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">${articles}</div>` : ''}
          </div>
        </section>`;
    }
    case 'faqs': {
      const sections = FAQ_CATEGORIES.map((category) => {
        const items = FAQ_ITEMS.filter((item) => item.category === category.id)
          .map(
            (item) => `
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5">
                <h3 class="font-semibold text-base text-[#052954]">${escapeHtml(item.question)}</h3>
                <p class="mt-2 text-sm text-[#2A496B]">${escapeHtml(item.answer)}</p>
              </article>`
          )
          .join('');
        return `
            <div class="mt-8">
              <h2 class="font-display text-2xl font-bold text-[#052954]">${escapeHtml(category.title)}</h2>
              <div class="mt-3 space-y-3">${items}</div>
            </div>`;
      }).join('');
      return `
        <section id="faqs" aria-labelledby="faqs-title" class="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12">
          <div class="bg-white rounded-2xl border border-[#D4DCE4] px-6 sm:px-10 md:px-12 lg:px-16 py-8 sm:py-10">
            <h1 id="faqs-title" class="font-display text-3xl sm:text-5xl font-bold text-[#052954]">Frequently Asked Questions</h1>
            <p class="mt-3 text-lg text-[#3B5572]">Clear answers about our services, monthly support packages, fixed-scope projects, and how we work together.</p>
            ${sections}
          </div>
        </section>`;
    }
    case 'contact':
      return `
        <section id="contact" aria-labelledby="contact-title" class="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12">
          <div class="bg-white rounded-2xl border border-[#D4DCE4] px-6 sm:px-10 md:px-12 lg:px-16 py-8 sm:py-10">
            <h1 id="contact-title" class="font-display text-3xl sm:text-5xl font-bold text-[#052954]">Contact</h1>
            <p class="mt-3 text-lg text-[#3B5572]">If you’d like to know more about our services and how we can help get in touch.</p>
            <p class="mt-4 text-[#2A496B]">Email: <a href="mailto:info@coastmarkbusinessstudio.com">info@coastmarkbusinessstudio.com</a></p>
          </div>
        </section>`;
    case 'how-coastmark-can-help':
      return `
        <section id="how-coastmark-can-help" aria-labelledby="how-coastmark-can-help-title" class="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12">
          <div class="bg-white rounded-2xl border border-[#D4DCE4] px-6 sm:px-10 md:px-12 lg:px-16 py-8 sm:py-10">
            <h1 id="how-coastmark-can-help-title" class="font-display text-3xl sm:text-5xl font-bold text-[#052954]">How Coastmark Can Help.</h1>
            <h2 class="mt-6 font-display text-2xl font-bold text-[#052954]">What Makes Coastmark Different</h2>
            <p class="mt-2 text-[#2A496B]">The business behind your business. Running a business means wearing many hats. Coastmark brings administrative support, social media management, and creative services together, giving you one dependable partner for the everyday support your business needs.</p>
            <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5">
                <h3 class="font-display text-lg font-bold text-[#052954]">One Point of Contact</h3>
                <p class="mt-2 text-sm text-[#2A496B]">Administrative support, social media management and creative services brought together under one roof.</p>
              </article>
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5">
                <h3 class="font-display text-lg font-bold text-[#052954]">A Consistent Brand and Message</h3>
                <p class="mt-2 text-sm text-[#2A496B]">Everything works together to maintain a recognizable, professional and consistent brand.</p>
              </article>
              <article class="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-5">
                <h3 class="font-display text-lg font-bold text-[#052954]">Support That Works Around You</h3>
                <p class="mt-2 text-sm text-[#2A496B]">Flexible service packages allow you to focus on the areas where you need the most help as your business grows.</p>
              </article>
            </div>
            <p class="mt-6 text-[#052954] font-medium">More time to run your business. More consistency in how it operates. Better support when you need it.</p>
          </div>
        </section>`;
  }
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Emits static per-route index.html files so GitHub Pages returns HTTP 200
      // with page-specific metadata, canonical URLs, and prerendered copy for crawlers.
      {
        name: 'generate-seo-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const templatePath = path.join(distDir, 'index.html');
          if (!fs.existsSync(templatePath)) {
            return;
          }

          const template = fs.readFileSync(templatePath, 'utf8');
          const nonHomePages = (Object.keys(PAGE_PATHS) as PageId[]).filter(
            (page): page is Exclude<PageId, 'home'> => page !== 'home'
          );

          for (const page of nonHomePages) {
            const meta = PAGE_SEO_METADATA[page];
            const routePath = PAGE_PATHS[page];
            const canonicalUrl = getCanonicalUrl(page);
            const escapedTitle = escapeHtml(meta.title);
            const escapedDesc = escapeHtml(meta.description);

            let html = template
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
                `<meta name="description" content="${escapedDesc}" />`
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
                `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:title" content="${escapedTitle}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:description" content="${escapedDesc}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:title" content="${escapedTitle}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:description" content="${escapedDesc}" />`
              )
              .replace(
                /<main(?:\s+class="[^"]*")?>[\s\S]*?<\/main>/,
                `<main>${renderPrerenderedMain(page)}</main>`
              )
              .replace(
                'aria-current="page" class="text-sm font-medium whitespace-nowrap shrink-0 text-[#052954] underline underline-offset-8"',
                'class="text-sm font-medium whitespace-nowrap shrink-0 text-[#3B5572]"'
              )
              .replace(
                `href="${routePath}" class="text-sm font-medium whitespace-nowrap shrink-0 text-[#3B5572]"`,
                `href="${routePath}" aria-current="page" class="text-sm font-medium whitespace-nowrap shrink-0 text-[#052954] underline underline-offset-8"`
              );

            const outDir = path.join(distDir, routePath.replace(/^\/|\/$/g, ''));
            fs.mkdirSync(outDir, {recursive: true});
            fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
          }

          // Ensure standalone verification documents work at both /<slug> and /<slug>/
          const standaloneDocs = ['privacy-policy', 'terms-of-service', 'data-deletion'];
          for (const slug of standaloneDocs) {
            const fileHtml = path.join(distDir, `${slug}.html`);
            if (fs.existsSync(fileHtml)) {
              const dir = path.join(distDir, slug);
              fs.mkdirSync(dir, {recursive: true});
              fs.copyFileSync(fileHtml, path.join(dir, 'index.html'));
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: true as const,
    },
  };
});
