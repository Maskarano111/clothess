import { Eye, Heart, MessageCircle, Search, ShoppingBag, Star } from 'lucide-react';
import type { CatalogFilter, Product, SortOption } from '../types/boutique';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatCurrencyGHS,
} from '../utils/boutique';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: CatalogFilter;
  searchQuery: string;
  sortBy: SortOption;
  wishlistIds: string[];
  onCategoryChange: (category: CatalogFilter) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const FILTER_TABS: Array<{ id: CatalogFilter; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'heels', label: 'Luxury Heels' },
  { id: 'bags', label: 'Stylish Bags' },
  { id: 'clothing', label: 'Unisex Clothing' },
  { id: 'new', label: 'New Arrivals' },
];

export function CatalogSection({
  products,
  activeCategory,
  searchQuery,
  sortBy,
  wishlistIds,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onClearFilters,
  onQuickView,
  onQuickAdd,
  onToggleWishlist,
}: CatalogSectionProps) {
  return (
    <section id="catalog" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#120612]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E0115F]">
              Boutique Catalog
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#120612] sm:text-4xl [text-wrap:balance]">
              Curated Pieces Ready to Order
            </h2>
          </div>
          <p className="text-sm text-[#120612]/65 tabular-nums">
            Showing {products.length} {products.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        {/* Filter Tabs + Search & Sort Controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#FFF0F5] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#E0115F] sm:text-sm ${
                    isActive
                      ? 'bg-[#120612] text-white shadow-sm'
                      : 'text-[#120612]/75 hover:bg-white/70 hover:text-[#120612]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#120612]/45"
                aria-hidden="true"
              />
              <label htmlFor="catalog-search-input" className="sr-only">
                Search products
              </label>
              <input
                id="catalog-search-input"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search heels, bags, sets..."
                className="h-10 w-full rounded-lg border border-[#120612]/15 bg-white pl-10 pr-3 text-sm text-[#120612] placeholder:text-[#120612]/45 focus:border-[#E0115F] focus:outline-none"
              />
            </div>

            <div className="sm:w-48">
              <label htmlFor="catalog-sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="catalog-sort-select"
                value={sortBy}
                onChange={(event) => onSortChange(event.target.value as SortOption)}
                className="h-10 w-full rounded-lg border border-[#120612]/15 bg-white px-3 text-sm text-[#120612] focus:border-[#E0115F] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {products.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-[#120612]/10 bg-[#FFF0F5]/60 px-6 py-16 text-center">
            <p className="font-serif text-2xl font-semibold text-[#120612]">
              No matching pieces found
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#120612]/70">
              Try a different keyword or browse all collections to see our latest heels,
              bags, and contemporary unisex tailoring.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-6 rounded-full bg-[#120612] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E0115F]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {products.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const inquiryUrl = buildWhatsAppUrl(
                buildProductWhatsAppMessage(product, {
                  size: product.sizes[0],
                  color: product.colors[0]?.name,
                }),
              );

              return (
                <article
                  key={product.id}
                  data-testid="product-card"
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#120612]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E0115F]/35 hover:shadow-lg hover:shadow-[#120612]/5"
                >
                  {/* 4:3 Product Photography */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FCE4EC]/40">
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      fallbackTitle={product.name}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                        product.imagePosition ?? 'object-center'
                      }`}
                    />

                    {/* Wishlist Toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-pressed={isWishlisted}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
                        isWishlisted
                          ? 'border-[#E0115F] bg-[#E0115F] text-white'
                          : 'border-white/50 bg-[#120612]/65 text-white hover:bg-[#E0115F]'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Quick View Hover Overlay Button */}
                    <div className="absolute inset-x-3 bottom-3 flex justify-center opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`Quick view ${product.name}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#120612] shadow-md backdrop-blur-sm transition-colors hover:bg-[#120612] hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Quick View
                      </button>
                    </div>
                  </div>

                  {/* Clean Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    {/* Unboxed Metadata Line */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#120612]/60">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-medium text-[#E0115F]">
                          {product.categoryLabel}
                        </span>
                        {product.editionLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{product.editionLabel}</span>
                          </>
                        )}
                      </div>
                      <span
                        className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[#120612] tabular-nums"
                        aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
                      >
                        <Star
                          className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]"
                          aria-hidden="true"
                        />
                        {product.rating.toFixed(1)}
                        <span className="text-[#120612]/45">({product.reviewCount})</span>
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#120612]">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="text-left transition-colors hover:text-[#E0115F] focus-visible:outline-2 focus-visible:outline-[#E0115F]"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#120612]/70">
                      {product.shortDescription}
                    </p>

                    {/* Color Swatch Preview + Pricing */}
                    <div className="mt-4 flex items-center justify-between border-t border-[#120612]/8 pt-4">
                      <div>
                        <p className="text-base font-bold text-[#120612] tabular-nums">
                          {formatCurrencyGHS(product.price)}
                        </p>
                        <p className="text-xs font-medium text-[#8C6D24]">
                          {product.priceNote}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5" aria-label="Available colors">
                        {product.colors.map((swatch) => (
                          <span
                            key={swatch.name}
                            title={swatch.name}
                            className="h-4 w-4 rounded-full border border-[#120612]/20"
                            style={{ backgroundColor: swatch.hex }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Dual Actions: Add to Cart + Inquire via WhatsApp */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        aria-label={`Add ${product.name} to cart`}
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#120612] px-3 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#E0115F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0115F]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        Add to Cart
                      </button>

                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Inquire about ${product.name} via WhatsApp`}
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#120612]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#120612] transition-colors duration-150 hover:border-[#E0115F] hover:bg-[#FFF0F5] hover:text-[#E0115F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0115F]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
