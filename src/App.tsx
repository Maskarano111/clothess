import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { PRODUCTS } from './data/catalog';
import type {
  CartItem,
  CatalogFilter,
  Product,
  ProductCategory,
  SortOption,
} from './types/boutique';
import {
  addCartItem,
  calculateCartSummary,
  filterAndSortProducts,
  removeCartItem,
  updateCartQuantity,
} from './utils/boutique';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedCategories } from './components/FeaturedCategories';
import { CatalogSection } from './components/CatalogSection';
import { SocialAndAtelierSection } from './components/SocialAndAtelierSection';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const CART_STORAGE_KEY = 'frems_exclusives_cart_v1';
const WISHLIST_STORAGE_KEY = 'frems_exclusives_wishlist_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CatalogFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadStoredJson<CartItem[]>(CART_STORAGE_KEY, []),
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadStoredJson<string[]>(WISHLIST_STORAGE_KEY, []),
  );

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        category: activeCategory,
        query: searchQuery,
        sort: sortBy,
      }),
    [activeCategory, searchQuery, sortBy],
  );

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((product) => wishlistIds.includes(product.id)),
    [wishlistIds],
  );

  const { itemCount: cartCount } = useMemo(
    () => calculateCartSummary(cartItems),
    [cartItems],
  );

  const scrollToCatalog = () => {
    const catalogEl = document.getElementById('catalog');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategorySelect = (category: CatalogFilter, shouldScroll = true) => {
    setActiveCategory(category);
    if (shouldScroll) {
      scrollToCatalog();
    }
  };

  const handleFeaturedCategoryClick = (category: ProductCategory) => {
    setActiveCategory(category);
    setSearchQuery('');
    scrollToCatalog();
  };

  const handleAddToCart = (
    product: Product,
    size: string,
    color: string,
    quantity = 1,
  ) => {
    setCartItems((prev) => addCartItem(prev, product, size, color, quantity));
    setToastMessage(`Added ${product.name} (${size}) to your bag`);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(
      product,
      product.sizes[0] ?? 'Standard',
      product.colors[0]?.name ?? 'Signature',
      1,
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#120612]">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        activeCategory={activeCategory}
        onSearchChange={setSearchQuery}
        onCategorySelect={handleCategorySelect}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      <main>
        <HeroSection onExploreCatalog={scrollToCatalog} />

        <FeaturedCategories onSelectCategory={handleFeaturedCategoryClick} />

        <CatalogSection
          products={filteredProducts}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          wishlistIds={wishlistIds}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onClearFilters={() => {
            setActiveCategory('all');
            setSearchQuery('');
            setSortBy('featured');
          }}
          onQuickView={setQuickViewProduct}
          onQuickAdd={handleQuickAdd}
          onToggleWishlist={handleToggleWishlist}
        />

        <SocialAndAtelierSection />
      </main>

      <Footer />

      <FloatingWhatsApp />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={(key, delta) =>
          setCartItems((prev) => updateCartQuantity(prev, key, delta))
        }
        onRemoveItem={(key) => setCartItems((prev) => removeCartItem(prev, key))}
        onClearCart={() => setCartItems([])}
        onBrowseCatalog={scrollToCatalog}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        products={wishlistedProducts}
        onClose={() => setIsWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToCart={(product) => {
          handleQuickAdd(product);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
        onQuickView={setQuickViewProduct}
      />

      {/* Subtle Add-to-Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#120612] px-5 py-2.5 text-xs font-semibold text-white shadow-xl"
        >
          <Check className="h-4 w-4 text-[#FF4DA6]" aria-hidden="true" />
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-1 text-[#FF4DA6] underline underline-offset-2 hover:text-white"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
