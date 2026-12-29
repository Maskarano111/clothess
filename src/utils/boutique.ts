import { BOUTIQUE_CONTACT } from '../data/catalog';
import type {
  CartItem,
  CatalogFilter,
  InquiryFormData,
  InquiryValidationErrors,
  Product,
  SortOption,
} from '../types/boutique';

export interface FilterParams {
  category: CatalogFilter;
  query: string;
  sort: SortOption;
}

export function formatCurrencyGHS(amount: number): string {
  return `GHS ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function filterAndSortProducts(
  products: Product[],
  { category, query, sort }: FilterParams,
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      category === 'all'
        ? true
        : category === 'new'
          ? product.isNewArrival
          : product.category === category;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      product.name,
      product.categoryLabel,
      product.shortDescription,
      product.description,
      ...product.tags,
      ...product.colors.map((c) => c.name),
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  }

  return sorted;
}

export function makeCartKey(productId: string, size: string, color: string): string {
  return `${productId}__${size}__${color}`;
}

export function addCartItem(
  items: CartItem[],
  product: Product,
  size: string,
  color: string,
  quantity = 1,
): CartItem[] {
  const safeQuantity = Math.max(1, Math.floor(quantity));
  const key = makeCartKey(product.id, size, color);
  const existingIndex = items.findIndex((item) => item.key === key);

  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + safeQuantity }
        : item,
    );
  }

  return [
    ...items,
    {
      key,
      productId: product.id,
      name: product.name,
      categoryLabel: product.categoryLabel,
      price: product.price,
      image: product.image,
      imagePosition: product.imagePosition,
      size,
      color,
      quantity: safeQuantity,
    },
  ];
}

export function updateCartQuantity(
  items: CartItem[],
  key: string,
  delta: number,
): CartItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item,
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function calculateCartSummary(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
} {
  return items.reduce(
    (acc, item) => ({
      itemCount: acc.itemCount + item.quantity,
      subtotal: acc.subtotal + item.price * item.quantity,
    }),
    { itemCount: 0, subtotal: 0 },
  );
}

export function validateInquiryForm(form: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digitsOnly = form.whatsappNumber.replace(/[^\d]/g, '');
  if (digitsOnly.length < 9 || digitsOnly.length > 15) {
    errors.whatsappNumber = 'Enter a valid WhatsApp phone number (e.g. +233 24 000 0000).';
  }

  if (!form.deliveryLocation.trim() || form.deliveryLocation.trim().length < 3) {
    errors.deliveryLocation = 'Please provide your city or neighborhood for delivery.';
  }

  return errors;
}

export function buildWhatsAppUrl(
  message: string,
  phoneDigits: string = BOUTIQUE_CONTACT.whatsappDigits,
): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(
  product: Product,
  options?: { size?: string; color?: string; quantity?: number },
): string {
  const lines = [
    `Hello ${BOUTIQUE_CONTACT.curatorName}! I would like to inquire about an item from ${BOUTIQUE_CONTACT.brandName}:`,
    '',
    `• Item: ${product.name} (${product.categoryLabel})`,
    `• Indicative Price: ${formatCurrencyGHS(product.price)}`,
  ];

  if (options?.size) {
    lines.push(`• Preferred Size: ${options.size}`);
  }
  if (options?.color) {
    lines.push(`• Preferred Color: ${options.color}`);
  }
  if (options?.quantity && options.quantity > 1) {
    lines.push(`• Quantity: ${options.quantity}`);
  }

  lines.push('', 'Please confirm availability and final price for delivery.');
  return lines.join('\n');
}

export function buildOrderWhatsAppMessage(
  items: CartItem[],
  form: InquiryFormData,
  orderRef: string,
): string {
  const { itemCount, subtotal } = calculateCartSummary(items);
  const itemLines = items.map(
    (item, index) =>
      `${index + 1}. ${item.name} — Size: ${item.size}, Color: ${item.color}, Qty: ${item.quantity} (${formatCurrencyGHS(item.price * item.quantity)})`,
  );

  const lines = [
    `Hello ${BOUTIQUE_CONTACT.curatorName}! New order inquiry from ${BOUTIQUE_CONTACT.brandName}`,
    `Order Ref: ${orderRef}`,
    '',
    `Selected Pieces (${itemCount}):`,
    ...itemLines,
    '',
    `Estimated Total: ${formatCurrencyGHS(subtotal)}`,
    '',
    'Customer Details:',
    `• Name: ${form.fullName.trim()}`,
    `• WhatsApp: ${form.whatsappNumber.trim()}`,
    `• Delivery Location: ${form.deliveryLocation.trim()}`,
  ];

  if (form.notes.trim()) {
    lines.push(`• Custom Notes: ${form.notes.trim()}`);
  }

  lines.push('', 'Looking forward to confirming availability and delivery!');
  return lines.join('\n');
}

export function generateOrderReference(seed = Date.now()): string {
  const suffix = String(seed % 10000).padStart(4, '0');
  return `FRM-${suffix}`;
}
