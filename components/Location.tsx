import { businessInfo } from '@/data/site-content';

export default function Location() {
  const mapUrl =
    process.env.NEXT_PUBLIC_MAPS_EMBED_URL ?? businessInfo.mapEmbedUrl;

  return (
    <section
      id="ubicacion"
      className="scroll-mt-20 relative overflow-hidden px-5 py-20 lg:px-8"
      aria-labelledby="location-heading"
      style={{
        backgroundImage:
          "linear-gradient(rgba(16,17,23,0.75), rgba(16,17,23,0.5)), url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-ink-950/40" aria-hidden="true" />
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section heading */}
        <div className="text-center">
          <span className="mb-4 inline-flex items-center justify-center rounded-full border border-neutral-100/15 bg-neutral-0/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-neutral-200 backdrop-blur-sm">
            Un lugar para encontrarte con el mejor café
          </span>
          <h2
            id="location-heading"
            className="font-heading text-3xl font-semibold text-neutral-0 sm:text-4xl"
          >
            Encuéntranos
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Ven a Café de Flores y descubre un espacio con luz natural, buen café y una atmósfera perfecta para tus momentos favoritos.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Map */}
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/10 shadow-2xl backdrop-blur-sm">
            <iframe
              src={mapUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Café de Flores en Google Maps"
              className="h-[300px] w-full sm:h-[400px]"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center gap-6 rounded-[28px] border border-white/10 bg-white/95 p-8 shadow-2xl backdrop-blur-sm">
            <div className="rounded-3xl bg-walnut-700/95 p-6 text-neutral-0 shadow-xl">
              <p className="text-sm uppercase tracking-[0.24em] text-walnut-100/80">
                Visítanos hoy
              </p>
              <p className="mt-3 text-2xl font-semibold">{businessInfo.schedule[0].hours}</p>
              <p className="mt-2 text-sm text-walnut-100/80">Ambiente confortable y café de calidad todos los días.</p>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Dirección
              </h3>
              <p className="text-base text-ink-900">{businessInfo.address}</p>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Teléfono
              </h3>
              <a
                href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
                className="text-base text-ink-900 underline decoration-walnut-700 underline-offset-4 transition-colors hover:text-walnut-700"
              >
                {businessInfo.phone}
              </a>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Horarios
              </h3>
              <dl className="space-y-3 text-sm text-ink-900">
                {businessInfo.schedule.map((entry) => (
                  <div key={entry.day} className="flex items-center justify-between rounded-3xl bg-bone-100 px-4 py-3">
                    <dt className="font-medium">{entry.day}</dt>
                    <dd>{entry.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
