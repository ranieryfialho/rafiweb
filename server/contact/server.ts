import { createServer } from 'node:http';
import { Resend } from 'resend';
import { createLimiter, handleContact, MAX_BODY } from './handler.ts';

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Defina a variável ${name}`);
  return value;
}

const resend = new Resend(required('RESEND_API_KEY'));
const deps = {
  allow: createLimiter(),
  config: {
    to: required('CONTACT_TO'),
    from: required('CONTACT_FROM'),
    origins: (process.env.ALLOWED_ORIGINS ?? 'https://rafiweb.com.br,https://www.rafiweb.com.br').split(','),
  },
  send: async ({ idempotencyKey, ...mail }: Parameters<Parameters<typeof handleContact>[1]['send']>[0]) => {
    const { data, error } = await resend.emails.send(mail, { idempotencyKey });
    if (error) {
      console.error(`${new Date().toISOString()} falha no Resend: ${error.name}: ${error.message}`);
      throw new Error(error.message);
    }
    console.log(`${new Date().toISOString()} enviado ${data?.id}`);
  },
};

createServer((req, res) => {
  const respond = (status: number, body: object) => {
    res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    res.end(JSON.stringify(body));
  };
  if (req.url === '/api/health') return respond(200, { ok: true });
  if (req.url !== '/api/contact') return respond(404, { ok: false });

  const chunks: Buffer[] = [];
  let size = 0;
  req.on('data', (chunk: Buffer) => {
    size += chunk.length;
    if (size <= MAX_BODY) chunks.push(chunk);
  });
  req.on('end', async () => {
    if (size > MAX_BODY) return respond(413, { ok: false });
    // X-Real-IP é definido pelo Nginx; o serviço não é exposto direto.
    const ip = String(req.headers['x-real-ip'] ?? req.socket.remoteAddress);
    const result = await handleContact(
      { method: req.method ?? '', origin: req.headers.origin, ip, body: Buffer.concat(chunks).toString('utf8') },
      deps,
    );
    console.log(`${new Date().toISOString()} ${result.status}`);
    respond(result.status, result.body);
  });
}).listen(Number(process.env.PORT ?? 8787), '0.0.0.0');
