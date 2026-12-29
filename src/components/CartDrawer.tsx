import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BOUTIQUE_CONTACT } from '../data/catalog';
import type {
  CartItem,
  InquiryFormData,
  InquiryValidationErrors,
  OrderConfirmation,
} from '../types/boutique';
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartSummary,
  formatCurrencyGHS,
  generateOrderReference,
  validateInquiryForm,
} from '../utils/boutique';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onBrowseCatalog: () => void;
}

const INITIAL_FORM: InquiryFormData = {
  fullName: '',
  whatsappNumber: '',
  deliveryLocation: '',
  notes: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseCatalog,
}: CartDrawerProps) {
  const [form, setForm] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [copied, setCopied] = useState(false);

  const { itemCount, subtotal } = calculateCartSummary(items);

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

  const handleFieldChange = (field: keyof InquiryFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateInquiryForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderRef = generateOrderReference();
    const message = buildOrderWhatsAppMessage(items, form, orderRef);
    const whatsappUrl = buildWhatsAppUrl(message);

    setConfirmation({
      orderRef,
      customerName: form.fullName.trim(),
      deliveryLocation: form.deliveryLocation.trim(),
      itemCount,
      estimatedTotal: subtotal,
      message,
      whatsappUrl,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setErrors({});
    setCopied(false);
    onClearCart();
  };

  const handleCopyMessage = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleResetFlow = () => {
    setConfirmation(null);
    setForm(INITIAL_FORM);
    setErrors({});
    setCopied(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#120612]/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#120612]/10 bg-[#120612] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FF4DA6]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="font-serif text-xl font-semibold">
              Shopping Bag{' '}
              {!confirmation && (
                <span className="font-sans text-sm font-normal text-white/70 tabular-nums">
                  ({itemCount})
                </span>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmation ? (
            <div data-testid="order-confirmation" className="space-y-5">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-emerald-800">
                      Order Inquiry Ready · {confirmation.orderRef}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-[#120612]">
                      Thank you, {confirmation.customerName}
                    </h3>
                    <p className="mt-1 text-sm text-[#120612]/75">
                      Your {confirmation.itemCount}{' '}
                      {confirmation.itemCount === 1 ? 'piece' : 'pieces'} (est.{' '}
                      <span className="font-semibold tabular-nums">
                        {formatCurrencyGHS(confirmation.estimatedTotal)}
                      </span>
                      ) for delivery to {confirmation.deliveryLocation} have been formatted
                      for {BOUTIQUE_CONTACT.curatorName}.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#120612]/60">
                    WhatsApp Message Preview
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E0115F] hover:underline"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copied ? 'Copied' : 'Copy Text'}
                  </button>
                </div>
                <pre className="mt-2 max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#120612]/10 bg-[#FFF0F5]/60 p-4 font-sans text-xs leading-relaxed text-[#120612]">
                  {confirmation.message}
                </pre>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E0115F] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF1493]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send Order to {BOUTIQUE_CONTACT.curatorName} on WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleResetFlow}
                  className="rounded-full border border-[#120612]/20 px-6 py-2.5 text-sm font-semibold text-[#120612] transition-colors hover:bg-[#FFF0F5]"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F5] text-[#E0115F]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#120612]">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#120612]/65">
                Explore our luxury heels, structured handbags, and unisex tailoring to build
                your WhatsApp boutique order.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalog();
                }}
                className="mt-6 rounded-full bg-[#120612] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E0115F]"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <ul className="divide-y divide-[#120612]/10" aria-label="Selected items">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#FCE4EC]/40">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className={`h-full w-full object-cover ${item.imagePosition ?? 'object-center'}`}
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-base font-semibold leading-snug text-[#120612]">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#120612]/60">
                            {item.size} · {item.color}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name} from bag`}
                          className="rounded p-1 text-[#120612]/45 transition-colors hover:text-[#E0115F]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#120612]/15">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center text-[#120612] hover:bg-[#FFF0F5]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums text-[#120612]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center text-[#120612] hover:bg-[#FFF0F5]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-bold tabular-nums text-[#120612]">
                          {formatCurrencyGHS(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Estimated Subtotal */}
              <div className="rounded-xl bg-[#FFF0F5] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#120612]/75">Estimated Subtotal</span>
                  <span
                    data-testid="cart-subtotal"
                    className="text-base font-bold tabular-nums text-[#120612]"
                  >
                    {formatCurrencyGHS(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#120612]/60">
                  Final price and courier fee confirmed directly with {BOUTIQUE_CONTACT.curatorName} on
                  WhatsApp.
                </p>
              </div>

              {/* Customer WhatsApp Inquiry Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 border-t border-[#120612]/10 pt-5"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#120612]">
                    WhatsApp Order &amp; Delivery Details
                  </h3>
                  <p className="mt-0.5 text-xs text-[#120612]/60">
                    Complete your details to generate a pre-filled WhatsApp order for{' '}
                    {BOUTIQUE_CONTACT.curatorName}.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[#120612]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(event) =>
                      handleFieldChange('fullName', event.target.value)
                    }
                    placeholder="e.g. Akosua Mensah"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#120612]/20 px-3 text-sm text-[#120612] placeholder:text-[#120612]/40 focus:border-[#E0115F] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#E0115F]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-whatsapp"
                    className="block text-xs font-semibold text-[#120612]"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="inquiry-whatsapp"
                    type="tel"
                    required
                    value={form.whatsappNumber}
                    onChange={(event) =>
                      handleFieldChange('whatsappNumber', event.target.value)
                    }
                    placeholder="+233 24 000 0000"
                    aria-invalid={Boolean(errors.whatsappNumber)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#120612]/20 px-3 text-sm text-[#120612] placeholder:text-[#120612]/40 focus:border-[#E0115F] focus:outline-none"
                  />
                  {errors.whatsappNumber && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#E0115F]">
                      {errors.whatsappNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-location"
                    className="block text-xs font-semibold text-[#120612]"
                  >
                    Delivery Location *
                  </label>
                  <input
                    id="inquiry-location"
                    type="text"
                    required
                    value={form.deliveryLocation}
                    onChange={(event) =>
                      handleFieldChange('deliveryLocation', event.target.value)
                    }
                    placeholder="e.g. East Legon, Accra or Kumasi"
                    aria-invalid={Boolean(errors.deliveryLocation)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#120612]/20 px-3 text-sm text-[#120612] placeholder:text-[#120612]/40 focus:border-[#E0115F] focus:outline-none"
                  />
                  {errors.deliveryLocation && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#E0115F]">
                      {errors.deliveryLocation}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-xs font-semibold text-[#120612]"
                  >
                    Custom Size / Color / Styling Notes (Optional)
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={2}
                    value={form.notes}
                    onChange={(event) => handleFieldChange('notes', event.target.value)}
                    placeholder="Preferred delivery window, alternate shade, or gift packaging..."
                    className="mt-1.5 w-full rounded-lg border border-[#120612]/20 px-3 py-2 text-sm text-[#120612] placeholder:text-[#120612]/40 focus:border-[#E0115F] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E0115F] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#E0115F]/20 transition-colors hover:bg-[#FF1493]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Place Order &amp; Chat on WhatsApp
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
