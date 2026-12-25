export type Fields = { name: string; email: string; subject: string; message: string; website: string };
export const emptyFields: Fields = { name: '', email: '', subject: '', message: '', website: '' };
export type Result = { status: 'ok' } | { status: 'limit' } | { status: 'fail' } | { status: 'invalid'; fields: string[] };

export async function sendContact(fields: Fields, locale: string, fetcher: typeof fetch = fetch): Promise<Result> {
  try {
    const response = await fetcher('/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...fields, locale }),
      signal: AbortSignal.timeout(15_000),
    });
    if (response.status === 429) return { status: 'limit' };
    const body = await response.json();
    if (response.status === 400) return { status: 'invalid', fields: body.fields ?? [] };
    return response.ok && body.ok ? { status: 'ok' } : { status: 'fail' };
  } catch {
    return { status: 'fail' };
  }
}
