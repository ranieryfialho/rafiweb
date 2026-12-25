import { useEffect, useState, type SyntheticEvent } from 'react';
import { emptyFields, sendContact, type Fields, type Result } from '../../lib/contact-form';
import { ui, type Lang } from '../../i18n/ui';

export default function ContactForm({ lang, email }: { lang: Lang; email: string }) {
  const t = ui[lang].contact;
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [result, setResult] = useState<Result | null>(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  // Os links de serviço (data-subject) preenchem o assunto.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('[data-subject]');
      if (link) setFields((current) => ({ ...current, subject: link.getAttribute('data-subject') ?? '' }));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  async function submit(event: SyntheticEvent) {
    event.preventDefault();
    setSending(true);
    setResult(null);
    const next = await sendContact(fields, lang);
    if (next.status === 'ok') setFields(emptyFields);
    setResult(next);
    setSending(false);
  }

  const invalid = result?.status === 'invalid' ? result.fields : [];
  const input = (key: 'name' | 'email' | 'subject' | 'message', max: number) => {
    const props = {
      id: `contact-${key}`, name: key, required: true, maxLength: max, value: fields[key],
      'aria-invalid': invalid.includes(key),
      onChange: (event: { target: { value: string } }) => setFields({ ...fields, [key]: event.target.value }),
      className: 'field',
    };
    return (
      <label className="grid gap-2" htmlFor={props.id}>
        <span>{t[key]}</span>
        {key === 'message' ? <textarea rows={6} {...props} /> : <input type={key === 'email' ? 'email' : 'text'} {...props} />}
        {invalid.includes(key) && <span className="text-sm text-lamp">{t.field}</span>}
      </label>
    );
  };

  return (
    <div className="grid gap-6">
      <form onSubmit={submit} className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">{input('name', 100)}{input('email', 254)}</div>
        {input('subject', 150)}
        {input('message', 5000)}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]"
          value={fields.website} onChange={(event) => setFields({ ...fields, website: event.target.value })} />
        <button type="submit" disabled={sending} className="button button-primary justify-self-start">{sending ? t.sending : t.send}</button>
        <p role="status" aria-live="polite">
          {result?.status === 'ok' && t.ok}
          {result?.status === 'limit' && t.limit}
          {result?.status === 'invalid' && t.invalid}
          {result?.status === 'fail' && <>{t.fail} <a className="link" href={`mailto:${email}`}>{email}</a></>}
        </p>
      </form>
      <p className="flex flex-wrap items-center gap-3">
        <a className="link" href={`mailto:${email}`}>{email}</a>
        <button type="button" className="button" onClick={() => navigator.clipboard.writeText(email).then(() => setCopied(true))}>
          {copied ? t.copied : t.copy}
        </button>
      </p>
    </div>
  );
}
