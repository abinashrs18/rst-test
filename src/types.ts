export type PageRoute =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'brands'
  | 'drivers'
  | 'about'
  | 'contact'
  | 'ewaste';

export type CategoryGroup = 'All' | 'Printers' | 'Scanners' | 'POS & Mobility' | 'Software';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  bannerUrl: string;
  brandSlug?: string;
  categorySlug?: string;
  ctaLabel: string;
  secondaryLabel: string;
}

export interface BrandItem {
  slug: string;
  name: string;
  logoUrl: string;
  summary: string;
  origin: string;
  categories: string[];
  driverSupported: boolean;
  bannerUrl?: string;
}

export interface CategoryItem {
  slug: string;
  name: string;
  group: Exclude<CategoryGroup, 'All'>;
  imageUrl: string;
  description: string;
  brands: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  model: string;
  brandSlug: string;
  brandName: string;
  categorySlug: string;
  categoryName: string;
  group: Exclude<CategoryGroup, 'All'>;
  imageUrl: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  driverUrl?: string;
  featured?: boolean;
}

export interface DriverItem {
  id: string;
  brandSlug: string;
  brandName: string;
  model: string;
  category: string;
  fileType: 'ZIP Driver' | 'Official Portal' | 'Utility Tool' | 'OPOS Driver';
  osSupport: string;
  url: string;
  directDownload?: boolean;
}

export interface OfficeLocation {
  id: string;
  type: 'Head Office' | 'Factory' | 'Branch Office';
  city: string;
  state: string;
  address: string;
  phone?: string;
  phoneHref?: string;
  email: string;
  hours: string;
  mapEmbedUrl?: string;
  directionsUrl?: string;
}

export interface EwasteCenter {
  slNo: number;
  state: string;
  location: string;
  address: string;
  representative: string;
  contact: string;
  tollFree: string;
}
