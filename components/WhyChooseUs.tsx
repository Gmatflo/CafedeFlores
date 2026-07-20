import Image from 'next/image';
import { valueProps } from '@/data/site-content';

export default function WhyChooseUs() {
  return (
    <section
      className="relative overflow-hidden bg-[#FBF1E6] px-5 py-20 lg:px-8"
      aria-labelledby="why-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.8),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(179,113,74,0.16),_transparent_30%)]"
        aria-hidden="true"
      />
      <div className="mx-auto relative max-w-5xl">
        {/* Section heading */}
        <div className="text-center">
          <h2
            id="why-heading"
            className="font-heading text-3xl font-semibold text-ink-900 sm:text-4xl"
          >
            Por qué elegirnos
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-neutral-600">
            No es solo café — es una experiencia pensada en cada detalle.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((prop, idx) => (
            <div
              key={prop.title}
              className="flex flex-col items-center rounded-[28px] border border-bone-200/70 bg-white/90 p-8 text-center shadow-sm transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-bone-200 bg-bone-50">
                <Image
                  src={`/images/value-${idx + 1}.jpg`}
                  alt={prop.title}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink-900">
                {prop.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
