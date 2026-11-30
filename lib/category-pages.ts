import { l10nByDePath } from '@/lib/l10n-pages';
import { getLocalizedPath, type Locale } from '@/lib/i18n';

// Product category -> the German category page that carries its keyword (one page per category, never /shop?category=...).
export const CATEGORY_DE_PATH: Record<string, string> = {
  'E-MTB': '/e-bikes/e-mountainbikes',
  'E-Trekking': '/e-bikes/trekking-e-bikes',
  'E-City': '/e-bikes/city-e-bikes',
  'Speed-Pedelec': '/e-bikes/s-pedelec',
  'Cargo-E-Bike': '/e-bikes/cargo-bikes',
  'Falt-E-Bike': '/e-bikes/falt-e-bikes',
  'E-Gravel': '/e-bikes/e-rennrad-gravel',
  'E-Kinder': '/e-bikes/kinder-jugend',
  'Zubehör': '/zubehoer',
};

// Public href of the category page in the given language; falls back to /shop when the category has no page.
export function categoryHref(locale: Locale, category: string): string {
  const de = CATEGORY_DE_PATH[category];
  if (!de) return locale === 'de' ? '/shop' : `/${locale}/shop`;
  if (locale === 'de') return de;
  const hit = l10nByDePath(locale, de);
  return hit ? `/${locale}${hit.url.replace(/\/$/, '')}` : `/${locale}/shop`;
}

// Link to a page by its German path, in the visitor's language: the translated page URL when one exists (e.g. /e-bikes/city-e-bikes -> /fr/velos-electriques/velo-electrique-ville), otherwise the plain prefixed path.
export function localHref(locale: Locale, dePath: string): string {
  if (locale !== 'de') {
    const hit = l10nByDePath(locale, dePath);
    if (hit) return `/${locale}${hit.url.replace(/\/$/, '')}`;
    // no translated e-bike page yet: stay in the visitor's language on the shop list instead of redirecting to the German page
    if (/^\/e-bikes(\/|$)/.test(dePath)) return `/${locale}/shop`;
  }
  return getLocalizedPath(dePath, locale);
}
