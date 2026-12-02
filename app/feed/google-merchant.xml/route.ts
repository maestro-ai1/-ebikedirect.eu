import { PRODUCTS } from '@/lib/products';
import { productSku } from '@/lib/sku';

// Google Merchant Center product feed (RSS 2.0 with the g: namespace), German market. Submit https://ebikedirect.eu/feed/google-merchant.xml as a scheduled fetch in Merchant Center.
// One item per catalogue product: price is the shop price incl. VAT (never a crossed-out list price), availability follows the catalogue, shipping and returns are set in the Merchant Center account.
// The makers publish no GTIN in the data the shop uses, so identifier_exists is "no" and Merchant Center is told brand and title only.
export const dynamic = 'force-static';

const BASE = 'https://ebikedirect.eu';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (s: string) => s.replace(/\s+/g, ' ').trim();
const TYPE: Record<string, string> = {
  'E-MTB': 'E-Mountainbike', 'E-Trekking': 'Trekking E-Bike', 'E-City': 'City E-Bike', 'Speed-Pedelec': 'S-Pedelec', 'Cargo-E-Bike': 'Cargo E-Bike', 'Falt-E-Bike': 'Falt-E-Bike', 'E-Gravel': 'E-Gravel-Bike', 'E-Kinder': 'Kinder-E-Bike', 'Zubehör': 'Zubehör'
};

export function GET() {
  const items = PRODUCTS.filter((p) => p.price > 0 && p.image).map((p) => {
    const bike = p.category !== 'Zubehör';
    const title = plain(p.name.toLowerCase().startsWith(p.brand.toLowerCase()) ? p.name : `${p.brand} ${p.name}`).slice(0, 150);
    const desc = plain(p.description || p.shortDescription || p.name).slice(0, 4900);
    const gallery = (p.gallery || []).filter((g) => g !== p.image).slice(0, 9);
    return `    <item>
      <g:id>${esc(productSku(p.slug))}</g:id>
      <g:title>${esc(title)}</g:title>
      <g:description>${esc(desc)}</g:description>
      <g:link>${BASE}/shop/${esc(p.slug)}</g:link>
      <g:image_link>${BASE}${esc(p.image)}</g:image_link>${gallery.map((g) => `\n      <g:additional_image_link>${BASE}${esc(g)}</g:additional_image_link>`).join('')}
      <g:availability>${p.inStock ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:price>${p.price.toFixed(2)} EUR</g:price>
      <g:condition>new</g:condition>
      <g:brand>${esc(p.brand)}</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>${bike ? 'Sporting Goods &gt; Outdoor Recreation &gt; Cycling &gt; Bicycles' : 'Sporting Goods &gt; Outdoor Recreation &gt; Cycling &gt; Bicycle Accessories'}</g:google_product_category>
      <g:product_type>${esc(bike ? `E-Bikes > ${TYPE[p.category] || p.category}` : `Zubehör > ${p.accessory || 'Fahrradzubehör'}`)}</g:product_type>
      <g:adult>no</g:adult>
    </item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>ebikedirect.eu</title>
    <link>${BASE}</link>
    <description>E-Bikes, Pedelecs und Zubehör vom Fachhändler mit Meister-Werkstatt</description>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600', 'X-Robots-Tag': 'noindex' } });
}
