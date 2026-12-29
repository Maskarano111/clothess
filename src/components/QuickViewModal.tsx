import { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import type { Product } from '../types/boutique';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatCurrencyGHS,
} from '../utils/boutique';
import { ResilientImage } from './ResilientImage';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? 'Standard');
      setSelectedColor(product.colors[0]?.name ?? 'Signature');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(
    buildProductWhatsAppMessage(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    }),
  );

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#120612]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#120612]/10 bg-white shadow-2xl md:grid-cols-12"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#120612] shadow-sm transition-colors hover:bg-[#120612] hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left Close-Up Visual */}
        <div className="relative bg-[#FCE4EC]/35 md:col-span-6">
          <div className="aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[460px]">
            <ResilientImage
              src={product.image}
              alt={product.name}
              fallbackTitle={product.name}
              className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'}`}
            />
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#120612]/65">
              <span className="font-semibold text-[#E0115F]">
                {product.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#120612] tabular-nums">
                <Star
                  className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]"
                  aria-hidden="true"
                />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-2 font-serif text-2xl font-bold text-[#120612] sm:text-3xl"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-xl font-bold text-[#120612] tabular-nums">
                {formatCurrencyGHS(product.price)}
              </span>
              <span className="text-xs font-medium text-[#8C6D24]">
                {product.priceNote}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#120612]/75">
              {product.description}
            </p>
            <p className="mt-2 text-xs text-[#120612]/55">
              Craftsmanship: {product.materials}
            </p>

            {/* Color Swatches */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#120612]">
                Color: <span className="font-normal text-[#120612]/70">{selectedColor}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                {product.colors.map((swatch) => {
                  const isSelected = swatch.name === selectedColor;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(swatch.name)}
                      aria-label={`Select color ${swatch.name}`}
                      aria-pressed={isSelected}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform ${
                        isSelected
                          ? 'scale-105 border-[#E0115F] ring-2 ring-[#E0115F]/25'
                          : 'border-[#120612]/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {isSelected && (
                        <Check
                          className={`h-4 w-4 ${
                            swatch.hex.toLowerCase() === '#f4ece1' ||
                            swatch.hex.toLowerCase() === '#f5f0e8' ||
                            swatch.hex.toLowerCase() === '#f2eae0' ||
                            swatch.hex.toLowerCase() === '#efe4d4' ||
                            swatch.hex.toLowerCase() === '#f3c6d3'
                              ? 'text-[#120612]'
                              : 'text-white'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizing Selector */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-[#120612]">
                Select Size / Option
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#120612] bg-[#120612] text-white'
                          : 'border-[#120612]/20 bg-white text-[#120612] hover:border-[#E0115F]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Wishlist Row */}
            <div className="mt-5 flex items-center gap-3">
              <div className="inline-flex items-center rounded-lg border border-[#120612]/20">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#120612] hover:bg-[#FFF0F5]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span
                  data-testid="quick-view-qty"
                  className="w-10 text-center text-sm font-semibold tabular-nums text-[#120612]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#120612] hover:bg-[#FFF0F5]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-pressed={isWishlisted}
                className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors ${
                  isWishlisted
                    ? 'border-[#E0115F] bg-[#FFF0F5] text-[#E0115F]'
                    : 'border-[#120612]/20 text-[#120612] hover:border-[#E0115F]'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                {isWishlisted ? 'Saved' : 'Save Piece'}
              </button>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-col gap-2.5 border-t border-[#120612]/10 pt-5 sm:flex-row">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#E0115F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF1493]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Add to Cart
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#120612] bg-[#120612] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2E132E]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              Direct WhatsApp Order
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
