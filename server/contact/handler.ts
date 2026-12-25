import { createHash } from 'node:crypto';

export interface Mail { to: string; from: string; replyTo: string; subject: string; text: string; idempotencyKey: string }
export interface Deps {
  send: (mail: Mail) => Promise<void>;
  allow: (ip: string) => boolean;
  config: { to: string; from: string; origins: string[] };
}
export interface Request { method: string; origin: string | undefined; ip: string; body: string }
export interface Response { status: number; body: { ok: boolean; fields?: string[] } }

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 } as const;
export const MAX_BODY = 16 * 1024;
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

export function createLimiter(max = 5, windowMs = 10 * 60 * 1000, now: () => number = Date.now) {
  const hits = new Map<string, number[]>();
  return (ip: string): boolean => {
    const since = now() - windowMs;
    for (const [key, times] of hits) if (times.every((time) => time <= since)) hits.delete(key);
    const recent = (hits.get(ip) ?? []).filter((time) => time > since);
    if (recent.length >= max) return false;
    hits.set(ip, [...recent, now()]);
    return true;
  };
}

export async function handleContact(request: Request, deps: Deps): Promise<Response> {
  const reply = (status: number, fields?: string[]): Response => ({ status, body: { ok: status === 200, ...(fields && { fields }) } });
  if (request.method !== 'POST') return reply(405);
  if (!request.origin || !deps.config.origins.includes(request.origin)) return reply(403);
  if (!deps.allow(request.ip)) return reply(429);
  if (Buffer.byteLength(request.body) > MAX_BODY) return reply(413);

  let data: Record<string, unknown>;
  try { data = JSON.parse(request.body) ?? {}; } catch { return reply(400, Object.keys(LIMITS)); }
  if (data.website) return reply(200); // campo-armadilha: finge sucesso e não envia

  const value = (key: keyof typeof LIMITS) => (typeof data[key] === 'string' ? (data[key] as string).trim() : '');
  const invalid = (Object.keys(LIMITS) as Array<keyof typeof LIMITS>).filter((key) => {
    const text = value(key);
    if (!text || text.length > LIMITS[key]) return true;
    if (key !== 'message' && /[\r\n]/.test(text)) return true;
    return key === 'email' && !EMAIL.test(text);
  });
  if (invalid.length > 0) return reply(400, invalid);

  const text = `Nome: ${value('name')}\nE-mail: ${value('email')}\n\n${value('message')}`;
  try {
    await deps.send({
      to: deps.config.to, from: deps.config.from, replyTo: value('email'), subject: `[Portfólio] ${value('subject')}`, text,
      idempotencyKey: createHash('sha256').update(`${value('subject')}\n${text}`).digest('hex'),
    });
  } catch {
    return reply(502);
  }
  return reply(200);
}
