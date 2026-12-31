import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ProductCard } from '@/components/shop/product-card';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { productsForPath } from '@/lib/mapped-pages';
import enProducts from '@/data/keywords/en-products.json';
import esProducts from '@/data/keywords/es-products.json';
import frProducts from '@/data/keywords/fr-products.json';
import itProducts from '@/data/keywords/it-products.json';
import nlProducts from '@/data/keywords/nl-products.json';
import ptProducts from '@/data/keywords/pt-products.json';
import { l10nByUrl, l10nPages } from '@/lib/l10n-pages';
import { L10N, buildCtx, cap, type PageKind } from '@/lib/l10n-strings';
import type { Locale } from '@/lib/i18n';
import { localName } from '@/lib/l10n-names';
import { buildTopics, type Aspect, type TopicLang } from '@/lib/topics';

// Up to 48 models per translated listing (was 12 with no way to reach the rest), highest search volume of that language first.
const SHOWN = 48;
const KEEP_ORDER = new Set(['/e-bikes/guenstig', '/e-bikes/radgroesse']);

const LOCALE_VOLUME: Record<string, Map<string, number>> = Object.fromEntries(
  Object.entries({ en: enProducts, es: esProducts, fr: frProducts, it: itProducts, nl: nlProducts, pt: ptProducts }).map(([l, d]) => [
    l,
    new Map(Object.entries((d as { products: Record<string, { primary?: { volume?: number } }> }).products).map(([slug, e]) => [slug, e.primary?.volume ?? 0]))
  ])
);

/** Stable sort by the language's own primary-keyword volume; equal volumes keep the German volume order from productsForPath. */
function byLocaleVolume<T extends { slug: string }>(locale: string, list: T[]): T[] {
  const v = LOCALE_VOLUME[locale];
  if (!v) return list;
  return list.map((p, i) => ({ p, i })).sort((a, b) => (v.get(b.p.slug) ?? 0) - (v.get(a.p.slug) ?? 0) || a.i - b.i).map((x) => x.p);
}

// Translated category, brand or accessory page: same product list as its German original, copy built from catalogue data (see lib/l10n-strings.ts).
export function L10nCategoryPage({ locale, url }: { locale: Locale; url: string }) {
  const page = l10nByUrl(locale, url);
  const S = L10N[locale];
  if (!page || !S) notFound();
  const kind = (page.type === 'hub' ? 'brand' : page.type) as PageKind;
  // Pages whose list order is part of what they promise (cheapest first, smallest wheel first) keep the order of the German list; all others sort by the language's keyword volume.
  const all = KEEP_ORDER.has(page.dePath) ? productsForPath(page.dePath) : byLocaleVolume(locale, productsForPath(page.dePath));
  const items = all.slice(0, SHOWN);
  const fmt = (n: number) => new Intl.NumberFormat(S.intl, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
  const ctx = all.length ? buildCtx(all, fmt) : null;
  if (ctx) { ctx.cheapest = { ...ctx.cheapest, name: localName(locale, ctx.cheapest.name) }; ctx.priciest = { ...ctx.priciest, name: localName(locale, ctx.priciest.name) }; }
  if (ctx && locale === 'en') ctx.whText = ctx.whText.replace(' à ', ' to ');
  if (ctx && locale === 'nl') ctx.whText = ctx.whText.replace(' à ', ' tot ');
  if (ctx && locale === 'es') ctx.whText = ctx.whText.replace(' à ', ' a ');
  if (ctx && locale === 'it') ctx.whText = ctx.whText.replace(' à ', ' a ');
  const h1 = page.display;
  const note = S.notes[page.dePath];
  const prefix = `/${locale}`;
  const siblings = l10nPages(locale).filter((p) => p.type === kind && p.url !== page.url);
  const hubPage = kind === 'brand' ? l10nPages(locale).find((p) => p.type === 'hub') : undefined;
  const facts = ctx ? S.facts(kind, ctx, page.name) : [];
  const faqs = ctx ? S.faq(kind, ctx, page.name).map((f, i) => (page.faq[i] ? { q: `${cap(page.faq[i].keyword)} : ${f.q}`, a: f.a } : f)) : [];
  const keys: Aspect['key'][] = kind === 'accessory' ? ['range', 'price', 'brands', 'cheapest', 'delivery'] : ['range', 'price', 'battery', 'motor', 'delivery'];
  const topics = buildTopics(page.secondary.slice(0, 5).map((s) => s.keyword), facts.map((text, i) => ({ key: keys[i], label: S.topicLabels[keys[i]] || '', text })), locale as TopicLang, [...new Set(all.map((p) => p.brand)), ...(kind === 'brand' ? [page.name] : [])]);
  const altSeen = new Set<string>();
  const altFor = (p: { slug: string; name: string }, i: number) => {
    const nm = localName(locale, p.name);
    let a = i === 0 ? `${page.primary.keyword} - ${nm}` : `${nm} - ${page.name}`;
    if (altSeen.has(a)) a = `${a} (${i + 1})`;
    altSeen.add(a);
    return a;
  };
  const crumbs = [{ label: page.name, href: `${prefix}${page.url.replace(/\/$/, '')}` }];

  return (
    <div className="pb-16">
      <Breadcrumbs items={crumbs} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 space-y-10">
        <header className="bg-white rounded-2xl border border-gray-200 p-8 sm:p-10 space-y-3">
          <p className="text-xs font-black uppercase tracking-wider text-[#FF5722]">{S.eyebrow[kind]}</p>
          <h1 className="text-2xl sm:text-4xl font-black text-[#131A22] tracking-tight">{h1}</h1>
          <p className="text-sm text-gray-700 max-w-3xl leading-relaxed">{S.intro(kind, h1, all.length, page.name)}</p>
          {note && <p className="text-sm text-gray-600 max-w-3xl leading-relaxed">{note}</p>}
        </header>

        <section aria-labelledby="models" className="space-y-4">
          <h2 id="models" className="text-xl font-black text-[#131A22]">{S.models[kind]}</h2>
          {items.length === 0 ? (
            <p className="text-sm text-gray-600">{S.noModels}</p>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((p, i) => (
                <li key={p.id}>
                  {p.category === 'Zubehör' ? (
                    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col h-full">
                      <Link href={`${prefix}/shop/${p.slug}`} className="block relative aspect-square bg-white border-b border-gray-100">
                        <Image src={p.image} alt={altFor(p, i)} fill sizes="(max-width: 1024px) 100vw, 400px" className="object-contain p-4" />
                      </Link>
                      <div className="p-5 flex flex-col gap-2 flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{p.brand}</span>
                        <h3 className="text-base font-bold text-[#131A22] leading-snug">
                          <Link href={`${prefix}/shop/${p.slug}`} className="hover:text-[#FF5722]">{localName(locale, p.name)}</Link>
                        </h3>
                        <div className="text-lg font-black text-[#131A22] mt-auto">{fmt(p.price)}</div>
                      </div>
                    </div>
                  ) : (
                    <ProductCard product={p} alt={altFor(p, i)} tag={S.categoryTag[p.category] || p.category} />
                  )}
                </li>
              ))}
            </ul>
          )}
          <p className="text-sm"><Link href={`${prefix}/shop`} className="text-[#FF5722] font-semibold hover:underline">{S.seeAll}</Link></p>
        </section>

        {topics.length > 0 && (
          <section aria-labelledby="topics" className="bg-white rounded-2xl border border-gray-200 p-8 space-y-5">
            <h2 id="topics" className="text-xl font-black text-[#131A22]">{S.topicsH2(page.name)}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {topics.map((t) => (
                <div key={t.h3}>
                  <h3 className="text-base font-bold text-[#131A22]">{t.h3}</h3>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section aria-labelledby="faq" className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-4">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }} />
            <h2 id="faq" className="text-xl font-black text-[#131A22]">{S.faqH2(page.name)}</h2>
            <FaqAccordion items={faqs} />
          </section>
        )}

        {siblings.length > 0 && (
          <section aria-labelledby="more" className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 id="more" className="text-base font-black text-[#131A22] mb-3">{S.moreCategories[kind]}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 text-sm">
              {siblings.map((s) => (
                <li key={s.url}><Link href={`${prefix}${s.url.replace(/\/$/, '')}`} className="text-[#FF5722] font-semibold hover:underline">{s.name}</Link></li>
              ))}
            </ul>
            {hubPage && <p className="mt-3 text-sm"><Link href={`${prefix}${hubPage.url.replace(/\/$/, '')}`} className="text-[#FF5722] font-semibold hover:underline">{hubPage.display}</Link></p>}
          </section>
        )}
      </div>
    </div>
  );
}

// Brands overview in a language (/marques): every brand page of that language with its model count.
export function L10nHubPage({ locale, url }: { locale: Locale; url: string }) {
  const page = l10nByUrl(locale, url);
  const S = L10N[locale];
  if (!page || !S) notFound();
  const prefix = `/${locale}`;
  const brands = l10nPages(locale).filter((p) => p.type === 'brand').map((p) => ({ p, n: productsForPath(p.dePath).length })).filter((b) => b.n > 0);
  // motor-maker pages list the same bikes again, so they count neither in the total nor as the biggest brand
  const makers = brands.filter((b) => !/\/(bosch|shimano|yamaha-motor)\/?$/.test(b.p.dePath));
  const total = makers.reduce((t, b) => t + b.n, 0);
  const top = makers.slice().sort((a, b) => b.n - a.n)[0];
  const fmt = (n: number) => new Intl.NumberFormat(S.intl, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
  const all = productsForPath('/e-bikes');
  const prices = all.map((x) => x.price);
  const hc = { brands: brands.map((b) => b.p.name), total, top: top ? { name: top.p.name, n: top.n } : undefined, min: Math.min(...prices), max: Math.max(...prices), fmt };
  const facts = S.hub.facts(hc);
  const hubKeys: Aspect['key'][] = ['range', 'brands', 'price', 'motor', 'delivery'];
  const topics = buildTopics(page.secondary.slice(0, 5).map((s) => s.keyword), facts.map((text, i) => ({ key: hubKeys[i], label: S.hubLabels[i], text })), locale as TopicLang, brands.map((b) => b.p.name));
  const faqs = S.hub.faq(hc).map((f, i) => (page.faq[i] ? { q: `${cap(page.faq[i].keyword)} : ${f.q}`, a: f.a } : f)).filter((f) => f.a);
  return (
    <div className="pb-16">
      <Breadcrumbs items={[{ label: page.name, href: `${prefix}${page.url.replace(/\/$/, '')}` }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 space-y-10">
        <header className="bg-white rounded-2xl border border-gray-200 p-8 sm:p-10 space-y-3">
          <p className="text-xs font-black uppercase tracking-wider text-[#FF5722]">{S.eyebrow.brand}</p>
          <h1 className="text-2xl sm:text-4xl font-black text-[#131A22] tracking-tight">{page.display}</h1>
          <p className="text-sm text-gray-700 max-w-3xl leading-relaxed">{S.hub.intro(page.display, brands.length)}</p>
        </header>
        <section aria-labelledby="brands" className="space-y-4">
          <h2 id="brands" className="text-xl font-black text-[#131A22]">{S.hub.allH2}</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {brands.map((b) => (
              <li key={b.p.url}>
                <Link href={`${prefix}${b.p.url.replace(/\/$/, '')}`} className="block bg-white rounded-xl border border-gray-200 hover:border-[#FF5722] p-4">
                  <span className="block text-sm font-bold text-[#131A22]">{b.p.name}</span>
                  <span className="block text-xs text-gray-500">{S.hub.models(b.n)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        {topics.length > 0 && (
          <section aria-labelledby="topics" className="bg-white rounded-2xl border border-gray-200 p-8 space-y-5">
            <h2 id="topics" className="text-xl font-black text-[#131A22]">{S.topicsH2(page.name)}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {topics.map((t) => (
                <div key={t.h3}>
                  <h3 className="text-base font-bold text-[#131A22]">{t.h3}</h3>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        {faqs.length > 0 && (
          <section aria-labelledby="faq" className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-4">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }} />
            <h2 id="faq" className="text-xl font-black text-[#131A22]">{S.faqH2(page.name)}</h2>
            <FaqAccordion items={faqs} />
          </section>
        )}
      </div>
    </div>
  );
}
