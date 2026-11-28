'use client';

import { useEffect } from 'react';

// First-party sales attribution: remembers where a visitor came from (campaign tags, ad click id, search engine, referring site) in the visitor's own browser
// and hands it to the checkout, which adds it to the order e-mail the shop receives. Nothing is sent to a third party and nothing is sent at all until an order is placed.
export const SOURCE_KEY = 'ebd_source';

function describe(): { s: string; c: string; l: string; t: number } | null {
  const q = new URLSearchParams(window.location.search);
  const utmSource = q.get('utm_source'), utmMedium = q.get('utm_medium'), camp = q.get('utm_campaign') || '';
  let s = '';
  if (utmSource) s = `${utmSource}${utmMedium ? ' / ' + utmMedium : ''}`;
  else if (q.get('gclid')) s = 'google / cpc (ad click)';
  else if (q.get('msclkid')) s = 'bing / cpc (ad click)';
  else if (q.get('fbclid')) s = 'facebook / social';
  else {
    let host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch { host = ''; }
    if (host && host !== window.location.hostname.replace(/^www\./, '')) {
      if (/(^|\.)google\./.test(host)) s = 'google / organic';
      else if (/bing\.com$/.test(host)) s = 'bing / organic';
      else if (/(duckduckgo|ecosia|yahoo|qwant|startpage)\./.test(host)) s = `${host} / organic`;
      else if (/(idealo|billiger|preisvergleich|geizhals)\./.test(host)) s = `${host} / price comparison`;
      else s = `referral / ${host}`;
    }
  }
  if (!s) return null;
  return { s: s.slice(0, 80), c: camp.slice(0, 80), l: window.location.pathname.slice(0, 120), t: Date.now() };
}

export function SourceTracker() {
  useEffect(() => {
    try {
      const found = describe();
      if (!found) return;
      const old = JSON.parse(window.localStorage.getItem(SOURCE_KEY) || 'null');
      const stale = !old || Date.now() - Number(old.t || 0) > 30 * 24 * 3600 * 1000;
      const strongNew = /cpc|campaign|social|price comparison/.test(found.s) || Boolean(found.c);
      if (stale || strongNew) window.localStorage.setItem(SOURCE_KEY, JSON.stringify(found));
    } catch { /* storage blocked: the order simply carries no source */ }
  }, []);
  return null;
}

export function readSource(): string {
  try {
    const o = JSON.parse(window.localStorage.getItem(SOURCE_KEY) || 'null');
    if (!o) return 'direct';
    return `${o.s}${o.c ? ` | campaign: ${o.c}` : ''} | landing: ${o.l}`.slice(0, 280);
  } catch { return 'direct'; }
}
