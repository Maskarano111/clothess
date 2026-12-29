import { useState, type FormEvent } from 'react';
import { Heart, Menu, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import type { CatalogFilter } from '../types/boutique';
import { BOUTIQUE_CONTACT } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/boutique';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  activeCategory: CatalogFilter;
  onSearchChange: (value: string) => void;
  onCategorySelect: (category: CatalogFilter, scrollToCatalog?: boolean) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

const NAV_LINKS: Array<{ label: string; href: string; filter?: CatalogFilter }> = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#catalog', filter: 'all' },
  { label: 'Categories', href: '#categories' },
  { label: 'New Arrivals', href: '#catalog', filter: 'new' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header({
  cartCount,
  wishlistCount,
  searchQuery,
  activeCategory,
  onSearchChange,
  onCategorySelect,
  onOpenCart,
  onOpenWishlist,
}: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BOUTIQUE_CONTACT.curatorName}! I'm browsing Frem's Exclusives and would love styling assistance and current prices.`,
  );

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    setIsSearchOpen(false);
    const catalogEl = document.getElementById('catalog');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#120612] text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF1493]"
          aria-label="Frem's Exclusives Home"
        >
          <BrandMark light />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                if (link.filter) {
                  onCategorySelect(link.filter, false);
                }
              }}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-white/85 transition-colors duration-150 hover:text-[#FF4DA6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF1493]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Interactive Shopping Controls + Primary CTA */}
        <div className="flex items-center gap-0.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            aria-expanded={isSearchOpen}
            aria-label="Toggle catalog search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FF1493] sm:h-10 sm:w-10"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FF1493] sm:h-10 sm:w-10"
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span
                data-testid="wishlist-count"
                className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold tabular-nums text-[#120612]"
              >
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FF1493] sm:h-10 sm:w-10"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                data-testid="cart-count"
                className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E0115F] px-1 text-[10px] font-bold tabular-nums text-white"
              >
                {cartCount}
              </span>
            )}
          </button>

          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#E0115F] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-all duration-150 hover:bg-[#FF1493] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1493]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp Shop
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Header Search Bar with Category Filter Dropdown */}
      {isSearchOpen && (
        <div className="border-t border-white/10 bg-[#1B091B] px-4 py-3 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-4xl flex-col gap-2.5 sm:flex-row sm:items-center"
          >
            <label htmlFor="header-category-filter" className="sr-only">
              Filter by category
            </label>
            <select
              id="header-category-filter"
              value={activeCategory}
              onChange={(event) =>
                onCategorySelect(event.target.value as CatalogFilter, false)
              }
              className="h-10 rounded-lg border border-white/15 bg-[#120612] px-3 text-sm text-white focus:border-[#E0115F] focus:outline-none sm:w-48"
            >
              <option value="all">All Collections</option>
              <option value="heels">Luxury Heels</option>
              <option value="bags">Stylish Bags</option>
              <option value="clothing">Unisex Clothing</option>
              <option value="new">New Arrivals</option>
            </select>

            <div className="relative flex-1">
              <label htmlFor="header-search-input" className="sr-only">
                Search Frem&apos;s Exclusives catalog
              </label>
              <input
                id="header-search-input"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search stilettos, quilted bags, unisex blazers..."
                autoFocus
                className="h-10 w-full rounded-lg border border-white/15 bg-[#120612] px-3.5 text-sm text-white placeholder:text-white/45 focus:border-[#E0115F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="h-10 whitespace-nowrap shrink-0 rounded-lg bg-[#E0115F] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#FF1493]"
            >
              Search Catalog
            </button>
          </form>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#120612] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  if (link.filter) {
                    onCategorySelect(link.filter, false);
                  }
                  setIsMobileMenuOpen(false);
                }}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-[#FF4DA6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#E0115F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF1493]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Inquire / WhatsApp Shop
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
