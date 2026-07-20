'use client';

import { useState } from 'react';

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!email.trim() || !validateEmail(email)) {
      setErrorMsg('Ingresa un email válido.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
        setErrorMsg('Hubo un error. Intenta de nuevo.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Error de conexión. Intenta más tarde.');
    }
  }

  return (
    <section
      className="px-5 py-20 lg:px-8"
      aria-labelledby="newsletter-heading"
    >
      <div className="mx-auto max-w-xl text-center">
        <h2
          id="newsletter-heading"
          className="font-heading text-3xl font-semibold text-ink-900 sm:text-4xl"
        >
          No te pierdas nada
        </h2>
        <p className="mt-3 text-base text-neutral-500">
          Recibe ofertas exclusivas y novedades de Café de Flores directo en tu bandeja.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row" noValidate>
          <label htmlFor="newsletter-email" className="sr-only">
            Email para newsletter
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === 'error') setStatus('idle');
            }}
            className="flex-1 rounded-full border border-bone-200 bg-bone-100 px-5 py-3 text-sm text-ink-900 placeholder:text-neutral-300"
            placeholder="tu@email.com"
            autoComplete="email"
            aria-invalid={status === 'error'}
            aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="min-h-[44px] rounded-full bg-walnut-700 px-7 py-3 text-sm font-semibold text-neutral-0 transition-colors hover:bg-walnut-500 disabled:opacity-60 disabled:cursor-not-allowed"
            id="newsletter-submit"
          >
            {status === 'submitting' ? 'Enviando…' : 'Suscribirme'}
          </button>
        </form>

        {status === 'success' && (
          <p className="mt-3 text-sm text-success-600" role="status" aria-live="polite">
            ¡Listo! Te mantendremos informado. ☕
          </p>
        )}
        {status === 'error' && errorMsg && (
          <p id="newsletter-error" className="mt-3 text-sm text-error-600" role="alert">
            {errorMsg}
          </p>
        )}
      </div>
    </section>
  );
}
