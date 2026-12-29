export type ProductCategory = 'heels' | 'bags' | 'clothing';

export type CatalogFilter = 'all' | ProductCategory | 'new';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  priceNote: string;
  rating: number;
  reviewCount: number;
  isNewArrival: boolean;
  editionLabel?: string;
  image: string;
  imagePosition?: string;
  shortDescription: string;
  description: string;
  materials: string;
  sizes: string[];
  colors: ProductColor[];
  tags: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  categoryLabel: string;
  price: number;
  image: string;
  imagePosition?: string;
  size: string;
  color: string;
  quantity: number;
}

export interface InquiryFormData {
  fullName: string;
  whatsappNumber: string;
  deliveryLocation: string;
  notes: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  whatsappNumber?: string;
  deliveryLocation?: string;
}

export interface OrderConfirmation {
  orderRef: string;
  customerName: string;
  deliveryLocation: string;
  itemCount: number;
  estimatedTotal: number;
  message: string;
  whatsappUrl: string;
  createdAt: string;
}

export interface CategoryShowcase {
  id: ProductCategory;
  title: string;
  subtitle: string;
  highlights: string;
  image: string;
  imagePosition?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  purchasedItem: string;
  rating: number;
  quote: string;
}

export interface SocialChannel {
  id: string;
  platform: 'Instagram' | 'Facebook' | 'TikTok';
  handle: string;
  url: string;
  caption: string;
  image: string;
  imagePosition?: string;
}
