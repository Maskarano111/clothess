import { useEffect } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import type { Product } from '../types/boutique';
import { formatCurrencyGHS } from '../utils/boutique';
import { ResilientImage } from './ResilientImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  products,
  onClose,
  onRemove,
  onMoveToCart,
  onQuickView,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#120612]/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#120612]/10 bg-[#120612] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
            <h2 id="wishlist-drawer-title" className="font-serif text-xl font-semibold">
              Saved Pieces{' '}
              <span className="font-sans text-sm font-normal text-white/70 tabular-nums">
                ({products.length})
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {products.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F5] text-[#E0115F]">
                <Heart className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#120612]">
                No saved pieces yet
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#120612]/65">
                Tap the heart icon on any heel, handbag, or tailored set to keep it ready for
                your next order.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#120612]/10">
              {products.map((product) => (
                <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product);
                    }}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#FCE4EC]/40"
                    aria-label={`View details for ${product.name}`}
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      fallbackTitle={product.name}
                      className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'}`}
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold text-[#E0115F]">
                          {product.categoryLabel}
                        </p>
                        <h3 className="font-serif text-base font-semibold text-[#120612]">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 text-sm font-bold tabular-nums text-[#120612]">
                          {formatCurrencyGHS(product.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name} from saved pieces`}
                        className="rounded p-1 text-[#120612]/45 transition-colors hover:text-[#E0115F]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#120612] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E0115F]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      Move to Bag
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
