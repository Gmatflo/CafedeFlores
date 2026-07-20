import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[85vh] flex-col items-center justify-center px-5 pb-20 pt-28 text-center lg:px-8"
      aria-labelledby="hero-heading"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-ink-950/80" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.4em] text-neutral-300">
          Café de Flores
        </p>

        {/* Badge */}
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brass-300/30 bg-brass-100/10 px-4 py-1.5 text-xs font-medium tracking-wide text-brass-200 uppercase backdrop-blur-sm">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-brass-500" aria-hidden="true" />
          Café de Especialidad
        </span>

        {/* Heading */}
        <h1
          id="hero-heading"
          className="font-heading text-4xl font-semibold leading-tight text-neutral-0 sm:text-5xl lg:text-6xl"
        >
          Donde cada taza cuenta una historia
        </h1>

        {/* Brand gradient line */}
        <div className="brand-gradient-line mx-auto mt-6 w-32 rounded-full" aria-hidden="true" />

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-200 sm:text-lg">
          Granos de origen, tueste propio y un ambiente pensado para que disfrutes
          cada momento. Descubre el café que mereces.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-walnut-700 px-7 py-3 text-sm font-semibold text-neutral-0 transition-colors hover:bg-walnut-500"
            id="hero-whatsapp-cta"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Pedir por WhatsApp
          </a>
          <Link
            href="#menu"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-neutral-700 px-7 py-3 text-sm font-semibold text-neutral-0 transition-colors hover:border-neutral-500 hover:bg-neutral-0/5"
            id="hero-menu-cta"
          >
            Ver menú
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bone-50 to-transparent" />
    </section>
  );
}
