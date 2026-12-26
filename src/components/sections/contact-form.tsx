'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { isOwner } from '@/components/analytics/owner';
import { Button } from '@/components/ui';

const FALLBACK_ERROR = 'Something went wrong. Try emailing me directly.';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', maxLength: 100, missing: 'Enter your name.' },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email', maxLength: 200, missing: 'Enter your email address.' },
  { name: 'message', label: 'Your message', type: 'textarea', autoComplete: 'off', maxLength: 5000, missing: 'Write a message.' },
] as const;

type FieldName = (typeof fields)[number]['name'];
type FieldErrors = Partial<Record<FieldName, string>>;

function validate(values: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of fields) {
    if (!values[field.name]) errors[field.name] = field.missing;
  }
  if (values.email && !EMAIL_PATTERN.test(values.email)) errors.email = 'Enter an email address like name@example.com.';
  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState(FALLBACK_ERROR);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus();
  }, [status]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(fields.map((f) => [f.name, String(formData.get(f.name) ?? '').trim()])) as Record<FieldName, string>;
    const errors = validate(values);
    setFieldErrors(errors);
    const firstInvalid = fields.find((f) => errors[f.name]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${firstInvalid.name}`)?.focus();
      setStatus('idle');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, company: formData.get('company') }),
      });
      if (res.ok) {
        if (!isOwner()) track('Contact form sent');
        setStatus('sent');
        return;
      }
      const data = await res.json().catch(() => null);
      setError(data?.error || FALLBACK_ERROR);
      setStatus('error');
    } catch {
      setError(FALLBACK_ERROR);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="sent stack" role="status">
        <p ref={sentRef} tabIndex={-1} className="d3">
          Message sent
        </p>
        <p className="soft">I’ll reply to the email address you gave.</p>
        <Button variant="secondary" onClick={() => setStatus('idle')}>
          Write another
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="stack" style={{ gap: 18, position: 'relative' }}>
      {fields.map((field) => {
        const id = `contact-${field.name}`;
        const message = fieldErrors[field.name];
        const shared = {
          id,
          name: field.name,
          autoComplete: field.autoComplete,
          maxLength: field.maxLength,
          required: true,
          'aria-invalid': message ? true : undefined,
          'aria-describedby': message ? `${id}-error` : undefined,
          className: 'in',
        };
        return (
          <div key={field.name} className="field">
            <label htmlFor={id}>{field.label}</label>
            {field.type === 'textarea' ? (
              <textarea {...shared} rows={5} />
            ) : (
              <input {...shared} type={field.type} />
            )}
            {message && (
              <p id={`${id}-error`} className="err">
                {message}
              </p>
            )}
          </div>
        );
      })}
      <div className="trap" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={status === 'sending'} className="send">
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </Button>
      <div role="alert" className="err">
        {status === 'error' ? error : Object.keys(fieldErrors).length > 0 ? 'Check the highlighted fields.' : ''}
      </div>
    </form>
  );
}
