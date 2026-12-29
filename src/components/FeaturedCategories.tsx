import { ArrowUpRight } from 'lucide-react';
import { FEATURED_CATEGORIES, PRODUCTS } from '../data/catalog';
import type { ProductCategory } from '../types/boutique';
import { ResilientImage } from './ResilientImage';

interface FeaturedCategoriesProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export function FeaturedCategories({ onSelectCategory }: FeaturedCategoriesProps) {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#FFF0F5] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="halftone-blush pointer-events-none absolute right-0 top-0 h-44 w-44 opacity-80"
      />
      <div
        aria-hidden="true"
        className="halftone-blush pointer-events-none absolute bottom-0 left-0 h-44 w-44 opacity-80"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E0115F]">
              Curated Departments
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#120612] sm:text-4xl [text-wrap:balance]">
              Three Pillars of the Boutique
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#120612]/70">
            Select a department below to explore hand-inspected pieces available for
            same-day Accra dispatch and nationwide Ghana delivery.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {FEATURED_CATEGORIES.map((category) => {
            const count = PRODUCTS.filter((p) => p.category === category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group relative flex flex-col overflow-hidden rounded-t-[140px] rounded-b-2xl border border-[#120612]/10 bg-[#120612] text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0115F]"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                  <ResilientImage
                    src={category.image}
                    alt={`${category.title} — ${category.subtitle}`}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#120612] via-[#120612]/45 to-transparent"
                  />
                </div>

                <div className="relative -mt-28 flex flex-1 flex-col justify-end p-6 text-white">
                  <p className="text-xs font-medium tracking-wider text-[#D4AF37]">
                    {count} Curated Pieces
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-snug text-white/80">
                    {category.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#FF69B4] transition-colors group-hover:text-white">
                    Browse Collection
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
