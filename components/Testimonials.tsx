'use client';

import { useState, useCallback } from 'react';
import { testimonials } from '@/data/site-content';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  }, []);

  const testimonial = testimonials[current];

  return (
    <section
      className="bg-bone-100 px-5 py-20 lg:px-8"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-3xl">
        {/* Section heading */}
        <div className="text-center">
          <h2
            id="testimonials-heading"
            className="font-heading text-3xl font-semibold text-ink-900 sm:text-4xl"
          >
            Lo que dicen nuestros clientes
          </h2>
        </div>

        {/* Testimonial card */}
        <div className="mt-12 rounded-lg bg-bone-50 p-8 sm:p-10" role="region" aria-roledescription="carrusel" aria-label="Testimonios">
          {/* Quote icon */}
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            className="mb-4 text-brass-300"
            aria-hidden="true"
          >
            <path
              d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"
              fill="currentColor"
            />
          </svg>

          {/* Quote */}
          <blockquote>
            <p className="text-lg leading-relaxed text-ink-900 sm:text-xl">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
          </blockquote>

          {/* Author */}
          <div className="mt-6">
            <p className="font-semibold text-ink-900">{testimonial.name}</p>
            <p className="text-sm text-neutral-500">{testimonial.role}</p>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            {/* Dots */}
            <div className="flex gap-2" role="tablist" aria-label="Navegar testimonios">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  role="tab"
                  aria-selected={current === index}
                  aria-label={`Testimonio ${index + 1}`}
                  className={`min-h-[44px] min-w-[44px] flex items-center justify-center`}
                >
                  <span
                    className={`block h-2 w-2 rounded-full transition-colors ${
                      current === index ? 'bg-walnut-700' : 'bg-neutral-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-bone-200 text-ink-900 transition-colors hover:bg-bone-100"
                aria-label="Testimonio anterior"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={next}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-bone-200 text-ink-900 transition-colors hover:bg-bone-100"
                aria-label="Testimonio siguiente"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
