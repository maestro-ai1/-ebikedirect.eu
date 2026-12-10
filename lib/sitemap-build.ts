import { MetadataRoute } from 'next';
import LASTMOD from '@/data/lastmod.json';
import { PRODUCTS } from '@/lib/products';
import { localesForPath, getLocalizedPath, getHreflangAlternates } from '@/lib/i18n';
import { l10nAlternates, l10nPages, L10N_LOCALES, PRODUCT_LANGS, SERVICE_PATHS, SERVICE_LANGS } from '@/lib/l10n-pages';
import { getAllPosts } from '@/lib/blog-content';
import { MAPPED_PAGES, listingPageCount, listingUrl } from '@/lib/mapped-pages';
import { FAMILIES, familyMembers, familyPageCount, familyListingUrl } from '@/lib/families';
import { variantFamily } from '@/lib/variant-canonical';

type Entry = { path: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' };

// One sitemap entry per indexed language, each carrying the full hreflang set.
// Languages without a keyword bank are not listed.
// Real change dates: data/lastmod.json holds a content hash and the date that hash was first seen for every URL (written by scripts/update-lastmod.mjs from a crawl of the built site).
// A URL without an entry gets the baseline date. The build time is never used, so the date only moves when the page content moved.
const BASELINE = '2026-11-15T00:00:00.000Z';
const DEEP_PAGES = 2; // numbered listing pages per list that stay in the sitemap (page 2 and 3)
const lastmodOf = (url: string): string => ((LASTMOD as Record<string, { h: string; d: string }>)[url] || { d: BASELINE }).d;

export function groupOfUrl(url: string): string {
  const path = url.replace(/^https?:\/\/[^/]+/, '');
  const m = path.match(/^\/(fr|nl|it|es|pt|en)(\/|$)/);
  const lang = m ? m[1] : 'de';
  return `${lang}-${/^(\/[a-z]{2})?\/shop\/[^/]+$/.test(path) ? 'products' : 'pages'}`;
}

export function buildSitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://ebikedirect.eu';
  const currentDate = new Date().toISOString();

  const routes: Entry[] = [
    { path: '/', priority: 1.0, changeFrequency: 'daily' },
    { path: '/shop', priority: 0.95, changeFrequency: 'daily' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/faq', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/blog', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/marken', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/policies', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/policies/returns', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/policies/delivery', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/policies/privacy', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/policies/imprint', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/sitemap', priority: 0.6, changeFrequency: 'weekly' },
    // German variants grouped under a family page (canonical points there) are left out of the sitemap
    ...PRODUCTS.filter((p) => !variantFamily(p.slug)).map((p): Entry => ({ path: `/shop/${p.slug}`, priority: 0.9, changeFrequency: 'weekly' })),
    ...getAllPosts().map((p): Entry => ({ path: `/blog/${p.slug}`, priority: 0.8, changeFrequency: 'monthly' })),
    ...Array.from({ length: Math.min(DEEP_PAGES, Math.max(0, Math.ceil(getAllPosts().length / 12) - 1)) }, (_, i): Entry => ({ path: `/blog/page/${i + 2}`, priority: 0.5, changeFrequency: 'weekly' })),
    ...MAPPED_PAGES.map((p): Entry => ({ path: p.path, priority: p.type === 'category' ? 0.9 : 0.8, changeFrequency: 'weekly' })),
    // model-family pages and their numbered pages
    ...FAMILIES.filter((f) => familyMembers(f).length >= 2).map((f): Entry => ({ path: f.path, priority: 0.8, changeFrequency: 'weekly' })),
    ...FAMILIES.filter((f) => familyMembers(f).length >= 2).flatMap((f) =>
      Array.from({ length: Math.min(DEEP_PAGES, Math.max(0, familyPageCount(f) - 1)) }, (_, i): Entry => ({ path: familyListingUrl(f.path, i + 2), priority: 0.5, changeFrequency: 'weekly' }))
    ),
    // numbered listing pages (9 products per page): pages 2 and 3 only. Deeper pages stay crawlable by normal links (self-canonical), but listing 418 thin pages first buried the real category and product pages (GSC 2026-11-24: 1,247 discovered, not crawled).
    ...MAPPED_PAGES.flatMap((p) =>
      Array.from({ length: Math.min(DEEP_PAGES, Math.max(0, listingPageCount(p.path) - 1)) }, (_, i): Entry => ({ path: listingUrl(p.path, i + 2), priority: 0.5, changeFrequency: 'weekly' }))
    ),
  ];

  const translated = L10N_LOCALES.flatMap((l) => l10nPages(l).map((p) => ({
    url: `${baseUrl}/${l}${p.url.replace(/\/$/, '')}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: p.type === 'category' ? 0.8 : 0.7,
    alternates: { languages: Object.fromEntries((l10nAlternates(p.url, l, baseUrl) || []).map((a) => [a.hreflang, a.url])) },
  })));
  const frProducts = Array.from(PRODUCT_LANGS).flatMap((lg) => PRODUCTS.map((p) => ({ url: `${baseUrl}/${lg}/shop/${p.slug}`, lastModified: currentDate, changeFrequency: 'weekly' as const, priority: 0.8, alternates: { languages: Object.fromEntries((l10nAlternates(`/shop/${p.slug}`, lg, baseUrl) || []).filter((a) => !(variantFamily(p.slug) && a.url === `${baseUrl}/shop/${p.slug}`)).map((a) => [a.hreflang, a.url])) } })));
  const servicePages = SERVICE_LANGS.flatMap((lg) => SERVICE_PATHS.map((sp) => ({ url: `${baseUrl}/${lg}${sp}`, lastModified: currentDate, changeFrequency: 'monthly' as const, priority: 0.6, alternates: { languages: Object.fromEntries((l10nAlternates(sp, lg, baseUrl) || []).map((a) => [a.hreflang, a.url])) } })));
  const base = routes.flatMap((route) => {
    const languages = Object.fromEntries(
      (l10nAlternates(route.path, 'de', baseUrl) || getHreflangAlternates(route.path, baseUrl)).map((a) => [a.hreflang, a.url])
    );
    return localesForPath(route.path).map((l) => ({
      url: `${baseUrl}${getLocalizedPath(route.path, l.code)}`,
      lastModified: currentDate,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages },
    }));
  });
  return [...base, ...translated, ...frProducts, ...servicePages].map((e) => ({ ...e, lastModified: lastmodOf(e.url) }));
}
