# Keyword mapping strategy (ebikedirect.eu)

Goal: sell and rank. Read this before any keyword work.

## Rules
- Semrush database of the page's market (de, uk, fr). Always refresh ("Update metrics") before selecting.
- KD 28 or below, highest volume first. Transactional first, then commercial. Product pages: volume 10+.
- One primary per URL, never repeated. Product secondaries may be shared inside a model family.
- 5 secondaries per page (T or C). A keyword is used only if the shop sells what it names.
- A bare trim word ("cube slx", "specialized comp") is not a product keyword.
- Never overwrite existing secondaries. Use the add-only fill scripts.
- Never lower a check minimum. Fix the page.

## Order of work per language
German, then English, then French. Finish (publish) one before changing the data of the next.

## Steps
1. Candidate terms: `.image-work/<lang>-cands-products.json` (`{"chunks":[[100 terms]]}`).
2. Helper servers: `node scripts/_serve-chunks.cjs` (port 8791) and `node scripts/_recv-refresh.cjs .image-work/de-refresh` (port 8790, `?dir=en-refresh` or `fr-refresh`).
3. Semrush in Chrome, one language per server, two servers in parallel (`https://1.semrush.com.in/analytics/keywordoverview/?db=uk`, `https://2.semrush.com.in/...?db=fr`):
   paste a chunk, Search, select all, Update metrics > Selected keywords, wait about 2 minutes, POST the rows marked "Now" as CSV `keyword,intent,volume,kd,updated`.
4. Apply to the bank: `scripts/_de-apply-refresh.cjs`, `_uk-apply-refresh.cjs`, `_fr-apply-refresh.cjs`.
5. Primaries: German `scripts/_de-product-primaries.cjs` / `_map-familyG.cjs`; same matching idea for en and fr.
6. Secondaries (add-only): `scripts/_secondaries-fill-de.cjs`, `scripts/_secondaries-fill-l10n.cjs en|fr` (`--dry` first).
7. Check: `bash .image-work/_final-run.sh` (about 30 minutes), then `node .image-work/_gate-cmp.cjs`. No new fails.
8. Read the wording of changed pages, commit explicit files, push, verify live, `node scripts/indexnow.mjs --sitemap-group de-products,en-products,fr-products,de-pages,en-pages,fr-pages`, Search Console requests (about 10 a day).
9. Report old vs new for every changed page (primary, 5 secondaries, intent, KD, volume) as HTML in the browser pane.

## Later
Variants with no searches of their own are grouped under their family page (needs owner approval and a Search Console check).
