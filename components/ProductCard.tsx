import Image from 'next/image';
import type { Product } from '@/types';
import { getProductWhatsAppUrl } from '@/lib/whatsapp';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg bg-bone-100 transition-transform duration-200 hover:-translate-y-1">
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-bone-200">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          unoptimized
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
              product.badge === 'Nuevo'
                ? 'bg-ink-900 text-neutral-0'
                : product.badge === 'Más vendido'
                ? 'bg-walnut-700 text-neutral-0'
                : 'bg-error-600 text-neutral-0'
            }`}
          >
            {product.badge.startsWith('-') ? product.badge : product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        {/* Category */}
        <span className="mb-1 text-xs font-medium uppercase tracking-wider text-neutral-500">
          {product.category === 'cafes'
            ? 'Cafés'
            : product.category === 'bebidas-frias'
            ? 'Bebidas frías'
            : product.category === 'panaderia'
            ? 'Panadería'
            : 'Postres'}
        </span>

        {/* Name */}
        <h3 className="font-body text-base font-semibold text-ink-900">
          {product.name}
        </h3>

        {/* Description */}
        <p className="mt-1 flex-1 text-sm leading-relaxed text-neutral-500">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-ink-900">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-neutral-300 line-through">
                ${product.originalPrice!.toFixed(2)}
              </span>
            )}
          </div>

          <a
            href={getProductWhatsAppUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-walnut-700 px-4 py-2 text-xs font-semibold text-neutral-0 transition-colors hover:bg-walnut-500"
            aria-label={`Pedir ${product.name} por WhatsApp`}
          >
            Pedir
          </a>
        </div>
      </div>
    </article>
  );
}
