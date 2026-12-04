import { NextResponse } from 'next/server';
import { backup } from '@/lib/backup';

// Contact endpoint: validates the message and sends it by SMTP to the shop (same mail settings as the order endpoint). It never reports success unless the mail really went out.
// Needed: EMAIL_SERVER_HOST, EMAIL_SERVER_PORT, EMAIL_SERVER_SECURE, EMAIL_SERVER_USER, EMAIL_SERVER_PASSWORD, EMAIL_FROM, ORDER_TO_EMAIL.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mailConfigured = () => Boolean(process.env.EMAIL_SERVER_HOST && process.env.EMAIL_SERVER_USER && process.env.EMAIL_SERVER_PASSWORD && process.env.EMAIL_FROM && process.env.ORDER_TO_EMAIL);

// very small per-instance rate limit: 5 messages per 10 minutes per address
const seen = new Map<string, number[]>();
const limited = (key: string) => {
  const now = Date.now();
  const list = (seen.get(key) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now); seen.set(key, list);
  return list.length > 5;
};

export async function POST(req: Request) {
  let body: any;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'bad' }, { status: 400 }); }
  if (str(body?.website, 50)) return NextResponse.json({ ok: true }); // honeypot field: bots fill it, people never see it
  const name = str(body?.name, 100), email = str(body?.email, 160), phone = str(body?.phone, 40), subject = str(body?.subject, 120), message = str(body?.message, 4000);
  const locale = str(body?.locale, 5) || 'de', source = str(body?.source, 280) || 'direkt';
  if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || message.length < 5) return NextResponse.json({ error: 'fields' }, { status: 400 });
  if (limited(email.toLowerCase())) return NextResponse.json({ error: 'rate' }, { status: 429 });
  if (!mailConfigured()) return NextResponse.json({ error: 'notReady' }, { status: 503 });
  await backup(`contact:${Date.now()}`, { name, email, phone, subject, message, locale, source });
  try {
    // @ts-ignore nodemailer ships no type declarations
    const nm: any = (await import('nodemailer')).default;
    const transport = nm.createTransport({
      host: process.env.EMAIL_SERVER_HOST,
      port: Number(process.env.EMAIL_SERVER_PORT || 587),
      secure: process.env.EMAIL_SERVER_SECURE === 'true',
      auth: { user: process.env.EMAIL_SERVER_USER, pass: process.env.EMAIL_SERVER_PASSWORD }
    });
    const text = `Neue Kontaktanfrage (Website-Sprache: ${locale})\n\nName: ${name}\nE-Mail: ${email}\nTelefon: ${phone || '-'}\nThema: ${subject || '-'}\nQuelle (erster Besuch): ${source}\n\nNachricht:\n${message}`;
    const html = `<div style="font:15px/1.5 Arial,sans-serif;color:#131A22"><h2 style="margin:0 0 12px">Neue Kontaktanfrage</h2><p><b>Name:</b> ${esc(name)}<br><b>E-Mail:</b> ${esc(email)}<br><b>Telefon:</b> ${esc(phone || '-')}<br><b>Thema:</b> ${esc(subject || '-')}<br><b>Website-Sprache:</b> ${esc(locale)}<br><b>Quelle (erster Besuch):</b> ${esc(source)}</p><p style="white-space:pre-wrap;border-left:4px solid #FF5722;padding-left:12px">${esc(message)}</p></div>`;
    await transport.sendMail({ from: process.env.EMAIL_FROM, to: process.env.ORDER_TO_EMAIL, replyTo: email, subject: `Kontaktanfrage: ${subject || 'Anfrage'} (${name})`, html, text });
  } catch (e) {
    console.error('contact: mail failed', e instanceof Error ? e.message : e);
    return NextResponse.json({ error: 'notReady' }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
