// Keeps a copy of every order and contact message in the Upstash store, so nothing is lost if e-mail fails.
// Entries expire after 180 days. It never blocks the request: a failure is only logged.
export async function backup(key: string, data: unknown): Promise<void> {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return;
  try {
    const r = await fetch(url.replace(/\/$/, ''), { method: 'POST', headers: { Authorization: `Bearer ${token}` }, cache: 'no-store', signal: AbortSignal.timeout(4000), body: JSON.stringify(['SET', `ebikedirect:${key}`, JSON.stringify(data), 'EX', 60 * 60 * 24 * 180]) });
    if (!r.ok) console.error('backup failed', key, r.status);
  } catch (e) {
    console.error('backup failed', key, e instanceof Error ? e.message : e);
  }
}
