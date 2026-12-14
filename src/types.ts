export type Locale = 'en' | 'my';

export interface LocalizedText {
  en: string;
  my: string;
}

export type CategoryKey =
  | 'shirts'
  | 't-shirts'
  | 'dresses'
  | 'blouses'
  | 'pants'
  | 'skirts'
  | 'handbags'
  | 'shoes'
  | 'accessories';

export type BrandId =
  | 'sheila-atelier'
  | 'sheila-essentials'
  | 'sheila-studio'
  | 'the-edit-by-sheila';

export interface ProductColorVariant {
  id: string;
  name: LocalizedText;
  hex: string;
  secondaryHex?: string;
  stockBySize: Record<string, number>;
  /** 3 distinct studio view angles for this color */
  viewAngles: ('front' | 'detail' | 'styled')[];
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brandId: BrandId;
  brandName: string;
  category: CategoryKey;
  subcategory: string;
  subcategoryLabel: LocalizedText;
  shortDescription: LocalizedText;
  longDescription: LocalizedText;
  materials: LocalizedText;
  careInstructions: LocalizedText;
  sizeGuideNote: LocalizedText;
  deliveryInformation: LocalizedText;
  returnInformation: LocalizedText;
  price: number;
  originalPrice?: number;
  currency: 'MMK';
  sizes: string[]; // ['One Size'] or ['XS', 'S', 'M', 'L', 'XL'] or ['36', '37', '38', '39', '40']
  colors: ProductColorVariant[];
  isNew: boolean;
  isBestSeller: boolean;
  isOnSale: boolean;
  featuredRank: number;
  salesRank: number;
  arrivalDate: string;
  garmentStyle:
    | 'linen-shirt'
    | 'classic-shirt'
    | 'oversized-shirt'
    | 'cotton-tee'
    | 'printed-tee'
    | 'wrap-dress'
    | 'slip-dress'
    | 'shirt-dress'
    | 'draped-blouse'
    | 'silk-blouse'
    | 'straight-pants'
    | 'wide-pants'
    | 'pleated-skirt'
    | 'a-line-skirt'
    | 'tote-bag'
    | 'shoulder-bag'
    | 'crossbody-bag'
    | 'leather-flats'
    | 'kitten-heels'
    | 'weekend-sneakers'
    | 'strappy-sandals'
    | 'silk-scarf'
    | 'gold-earrings'
    | 'leather-belt';
}

export interface CartItem {
  productId: string;
  colorId: string;
  size: string;
  quantity: number;
}

export interface Address {
  id: string;
  recipientName: string;
  detailedAddress: string;
  phonePrimary: string;
  phoneSecondary: string;
  isDefault: boolean;
}

export interface DemoUser {
  id: string;
  fullName: string;
  email: string;
  avatarColor: string;
  avatarInitials: string;
  avatarImage?: string;
}

export type PendingProtectedAction =
  | { type: 'wishlist'; productId: string }
  | { type: 'checkout' }
  | { type: 'navigate'; path: string };

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface DemoOrderSummary {
  referenceNumber: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    brandName: string;
    colorName: LocalizedText;
    colorHex: string;
    size: string;
    unitPrice: number;
    quantity: number;
    garmentStyle: Product['garmentStyle'];
    category: CategoryKey;
  }>;
  address: Address;
  subtotal: number;
  estimatedTotal: number;
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'best-selling';

export interface ShopFilterState {
  q: string;
  sale: boolean;
  isNew: boolean;
  categories: CategoryKey[];
  brands: BrandId[];
  minPrice: number | null;
  maxPrice: number | null;
  sort: SortOption;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  isLocalizedKey?: boolean;
  localizedContent?: LocalizedText;
  timestamp: string;
}
