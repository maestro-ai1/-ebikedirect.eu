import React from 'react';
import Link from 'next/link';
import { HOME_SEO } from '@/lib/home-seo';
import { PRODUCTS } from '@/lib/products';
import { localHref } from '@/lib/category-pages';
import type { Locale } from '@/lib/i18n';

const list = (a: string[], and: string) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} ${and} ${a[a.length - 1]}`);
const AND: Partial<Record<Locale, string>> = { de: 'und', en: 'and', fr: 'et', nl: 'en', es: 'y', it: 'e', pt: 'e' };

export function HomeSeoBlock({ locale }: { locale: Locale }) {
  const copy = HOME_SEO[locale];
  if (!copy) return null;
  const bikes = PRODUCTS.filter((p) => p.category !== 'Zubehör');
  const count = new Map<string, number>();
  bikes.forEach((p) => count.set(p.brand, (count.get(p.brand) || 0) + 1));
  const brands = [...count.entries()].sort((a, b) => b[1] - a[1]).map(([b]) => b);
  const top = list(brands.slice(0, 4), AND[locale] || 'and');
  return (
    <section className="py-14 sm:py-20 bg-white border-t border-gray-100" aria-labelledby="home-seo-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="home-seo-heading" className="font-display text-3xl sm:text-4xl font-bold text-[#131A22] tracking-tight max-w-3xl">{copy.h2}</h2>
        <p className="mt-3 max-w-3xl text-gray-600">{copy.intro(bikes.length, brands.length)}</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {copy.items(top).map((it) => (
            <div key={it.h3} className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-[#131A22]">{it.h3}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{it.p}</p>
              {it.link && <Link href={localHref(locale, it.link.path)} className="mt-3 inline-block text-sm font-bold text-[#131A22] border-b-2 border-[#FF5722] pb-0.5 hover:text-[#FF5722]">{it.link.label}</Link>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
