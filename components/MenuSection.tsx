'use client';

import { useState, useMemo } from 'react';
import { products, categoryTabs } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import type { ProductCategory } from '@/types';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'todos'>('todos');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'todos') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="menu"
      className="scroll-mt-20 px-5 py-20 lg:px-8 relative overflow-hidden"
      aria-labelledby="menu-heading"
      style={{
        backgroundImage:
          "linear-gradient(rgba(13,14,19,0.75), rgba(13,14,19,0.55)), url('https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-ink-950/20 pointer-events-none" aria-hidden="true" />
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section heading */}
        <div className="text-center">
          <h2
            id="menu-heading"
            className="font-heading text-3xl font-semibold text-neutral-0 sm:text-4xl"
          >
            Nuestro Menú
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-neutral-200">
            Cada producto está hecho con ingredientes seleccionados y mucho cariño.
          </p>
        </div>

        {/* Category tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filtrar por categoría">
          {categoryTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              role="tab"
              aria-selected={activeCategory === tab.id}
              className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                activeCategory === tab.id
                  ? 'bg-walnut-700 text-neutral-0'
                  : 'bg-bone-100 text-neutral-700 hover:bg-bone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 && (
          <p className="mt-16 text-center text-neutral-500">
            No hay productos en esta categoría por el momento.
          </p>
        )}
      </div>
    </section>
  );
}
