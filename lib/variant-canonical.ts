import MAP from '@/data/variant-canonical.json';

// German variants without a keyword of their own (owner decision 2026-12-10, option A): the page stays live and buyable, its canonical points to the family page and it is left out of the German sitemap.
const VARIANTS = MAP as Record<string, string>;

/** Family slug for a variant slug, or undefined when the product has its own canonical. */
export function variantFamily(slug: string): string | undefined {
  return VARIANTS[slug];
}

/** Variant slug from a language-stripped path like /shop/<slug>, else undefined. */
export function variantSlugOfPath(strippedPath: string): string | undefined {
  const m = strippedPath.match(/^\/shop\/([^/]+)\/?$/);
  return m && VARIANTS[m[1]] ? m[1] : undefined;
}
