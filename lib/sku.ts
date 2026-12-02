import { createHash } from 'crypto';

/** Google Merchant Center ids and schema.org sku values are limited to 50 characters.
 *  Short slugs stay as they are; longer ones are cut and get an 8 character hash so every id stays unique and stable. */
export function productSku(slug: string): string {
  if (slug.length <= 50) return slug;
  const h = createHash('sha1').update(slug).digest('hex').slice(0, 8);
  return `${slug.slice(0, 41).replace(/-+$/, '')}-${h}`.slice(0, 50);
}
