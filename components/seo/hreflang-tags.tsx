'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { extractLocaleFromPath, getHreflangAlternates, getLocalizedPath, localesForPath, Locale } from '@/lib/i18n';
import { l10nAlternates, isL10nPath } from '@/lib/l10n-pages';
import { variantFamily, variantSlugOfPath } from '@/lib/variant-canonical';

// Emits the self-referencing canonical plus the hreflang set for the current page.
export function HreflangTags({ locale }: { locale: Locale }) {
  const pathname = usePathname() || '/';
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || 'https://ebikedirect.eu';
  const { strippedPath } = extractLocaleFromPath(pathname);
  const translated = locale === 'de' || localesForPath(strippedPath).some((l) => l.code === locale) || isL10nPath(locale, strippedPath);
  // German variant without its own keyword: canonical = family page, no hreflang from this page; other languages stop pointing at the variant URL.
  const variant = variantSlugOfPath(strippedPath);
  const deVariantUrl = variant ? `${baseUrl}/shop/${variant}` : '';
  const canonical = variant && locale === 'de' ? `${baseUrl}/shop/${variantFamily(variant)}` : `${baseUrl}${getLocalizedPath(strippedPath, translated ? locale : 'de')}`;
  const allAlts = l10nAlternates(strippedPath, locale, baseUrl) || getHreflangAlternates(strippedPath, baseUrl);
  const alts = variant ? (locale === 'de' ? [] : allAlts.filter((a) => a.url !== deVariantUrl)) : allAlts;

  return (
    <>
      <link rel="canonical" href={canonical} />
      {alts.map((item) => (
        <link key={item.hreflang} rel="alternate" hrefLang={item.hreflang} href={item.url} />
      ))}
    </>
  );
}
