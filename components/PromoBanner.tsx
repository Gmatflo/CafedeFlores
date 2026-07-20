import { getWhatsAppUrl } from '@/lib/whatsapp';

export default function PromoBanner() {
  return (
    <section className="brand-gradient-bg px-5 py-12 lg:px-8" aria-label="Promoción especial">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-lg font-semibold text-neutral-0 sm:text-xl">
            ☕ Primer pedido con 15% de descuento
          </p>
          <p className="mt-1 text-sm text-brass-100">
            Menciona &quot;FLORES15&quot; al hacer tu pedido por WhatsApp.
          </p>
        </div>
        <a
          href={getWhatsAppUrl('Hola, quiero usar mi código FLORES15 para mi primer pedido ☕')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-full bg-neutral-0 px-7 py-3 text-sm font-semibold text-walnut-700 transition-colors hover:bg-bone-100"
          id="promo-cta"
        >
          Pedir ahora
        </a>
      </div>
    </section>
  );
}
