# New language runbook (learned on Dutch, 2026-12-11)

One language at a time. Do not start the next language until this one is pushed, live-checked and indexed.

## 1. Research (Semrush in Chrome only)
1. Candidates: copy `.image-work/_cands-es.cjs` (set bank path, regex) -> `.image-work/<lg>-cands-products.json`.
2. Servers: `node scripts/_serve-chunks.cjs` and `node scripts/_recv-refresh.cjs .image-work/<lg>-refresh` (add `<lg>` to the regex in `_recv-refresh.cjs`). Stop them afterwards by port.
3. Driver: load `.image-work/kwdriver.json` with `(0,eval)(text)` on `https://1.semrush.com.in/analytics/keywordoverview/?db=<lg>`, then `window.__go('<lg>-cands-products','<lg>-refresh','chunk-<lg>-v1-',N)`. About 4 minutes per chunk. Navigate back to the start page before each chunk. Session expired = ask the owner to reopen; never log in.
4. Apply: copy `scripts/_nl-apply-refresh.cjs` (sed nl -> lg).
5. Extra pass: brand and accessory terms the first list missed (`.image-work/_nl-extra.cjs`).

## 2. Map
- Add `scripts/_lang-plan-<lg>.cjs` and register it in `scripts/_lang-plan.cjs`.
- `bash .image-work/_nl-rebuild.sh` (copy and adapt): pages, brands, post-fix of display, products, primaries, accessories, secondaries fill, m2 fallbacks, localised name keywords.
- Add `<lg>` branches in `_secondaries-fill-l10n.cjs`, `_l10n-product-primaries.cjs`, `_m2-fallbacks.cjs`, `_lang-products.cjs`.

## 3. Code (list from the Dutch build)
lib/l10n-strings.ts (pack + description), lib/l10n-product-<lg>.ts, l10n-product-kit.ts, l10n-names.ts, l10n-opts.ts, topics.ts, ui-pages-<lg>.ts + ui-pages.ts column, ui.ts hasPages, l10n-pages.ts (LIVE, SERVICE_LANGS, PRODUCT_LANGS), i18n.ts (only that language's hasKeywordBank; check `git diff lib/i18n.ts`), middleware BUILT, product-client (translation map, locale lists), agent-ready, json-ld inLanguage, api/order route, about page, l10n-category-page, next.config redirects, scripts/onpage-gate.mjs language lists.

## 4. Check
`bash .image-work/_final-run.sh` (about 45 min), then `node .image-work/_gate-cmp.cjs` and `node .image-work/_nl-fails.cjs`. Separate real bugs from thin-keyword-data fails. Fix every bug. Read the wording.

## 5. Push and index (same day, before the next language)
Explicit `git add`, commit with noreply identity, push, verify live, `node scripts/indexnow.mjs --sitemap-group ...` (same day). Search Console requests only 24 hours after the push (owner rule 2026-12-11), about 10 a day, products first. Update memory.

## 6. Report in the Browser pane (every time) before wrap-up.
