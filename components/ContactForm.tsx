'use client';

import { useState } from 'react';
import type { ContactFormState, ContactFormData } from '@/types';

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [state, setState] = useState<ContactFormState>({
    status: 'idle',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  function validate(): boolean {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Ingresa un email válido.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es obligatorio.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setState({ status: 'submitting', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setState({
          status: 'success',
          message: '¡Mensaje enviado! Te responderemos pronto.',
        });
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
      } else {
        setState({
          status: 'error',
          message: data.message || 'Hubo un error al enviar el mensaje.',
        });
      }
    } catch {
      setState({
        status: 'error',
        message: 'Error de conexión. Intenta de nuevo más tarde.',
      });
    }
  }

  return (
    <section
      id="contacto"
      className="scroll-mt-20 px-5 py-20 lg:px-8"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-xl">
        {/* Section heading */}
        <div className="text-center">
          <h2
            id="contact-heading"
            className="font-heading text-3xl font-semibold text-ink-900 sm:text-4xl"
          >
            Contáctanos
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-neutral-500 sm:text-lg">
            Escríbenos, reserva tu mesa o pide por WhatsApp al +51 936 028 001. Te respondemos en menos de una hora.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-bone-200 bg-bone-100 p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">Teléfono</p>
            <p className="mt-3 text-lg font-semibold text-ink-900">+51 936 028 001</p>
            <p className="mt-2 text-sm text-neutral-500">WhatsApp disponible para pedidos y reservas.</p>
          </div>
          <div className="rounded-3xl border border-bone-200 bg-bone-100 p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">Email</p>
            <p className="mt-3 text-lg font-semibold text-ink-900">hola@cafedeflores.pe</p>
            <p className="mt-2 text-sm text-neutral-500">También respondemos consultas y pedidos por correo.</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-10 space-y-5" noValidate>
          {/* Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-sm font-medium text-ink-900"
            >
              Nombre
            </label>
            <input
              id="contact-name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))}
              className={`w-full rounded-md border bg-bone-100 px-4 py-3 text-sm text-ink-900 placeholder:text-neutral-300 transition-colors ${
                errors.name ? 'border-error-600' : 'border-bone-200'
              }`}
              placeholder="Tu nombre"
              autoComplete="name"
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-sm text-error-600" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-sm font-medium text-ink-900"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((f) => ({ ...f, email: e.target.value }))}
              className={`w-full rounded-md border bg-bone-100 px-4 py-3 text-sm text-ink-900 placeholder:text-neutral-300 transition-colors ${
                errors.email ? 'border-error-600' : 'border-bone-200'
              }`}
              placeholder="tu@email.com"
              autoComplete="email"
              aria-describedby={errors.email ? 'email-error' : undefined}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-sm text-error-600" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-sm font-medium text-ink-900"
            >
              Mensaje
            </label>
            <textarea
              id="contact-message"
              value={formData.message}
              onChange={(e) => setFormData((f) => ({ ...f, message: e.target.value }))}
              rows={5}
              className={`w-full resize-none rounded-md border bg-bone-100 px-4 py-3 text-sm text-ink-900 placeholder:text-neutral-300 transition-colors ${
                errors.message ? 'border-error-600' : 'border-bone-200'
              }`}
              placeholder="¿En qué podemos ayudarte?"
              aria-describedby={errors.message ? 'message-error' : undefined}
              aria-invalid={!!errors.message}
            />
            {errors.message && (
              <p id="message-error" className="mt-1 text-sm text-error-600" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={state.status === 'submitting'}
            className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-walnut-700 px-6 py-3 text-sm font-semibold text-neutral-0 transition-colors hover:bg-walnut-500 disabled:opacity-60 disabled:cursor-not-allowed"
            id="contact-submit"
          >
            {state.status === 'submitting' ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" strokeLinecap="round" />
                </svg>
                Enviando…
              </span>
            ) : (
              'Enviar mensaje'
            )}
          </button>

          {/* Status feedback */}
          {state.status === 'success' && (
            <div
              className="rounded-md bg-success-bg p-4 text-sm text-success-600"
              role="status"
              aria-live="polite"
            >
              {state.message}
            </div>
          )}
          {state.status === 'error' && (
            <div
              className="rounded-md bg-error-bg p-4 text-sm text-error-600"
              role="alert"
            >
              {state.message}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
