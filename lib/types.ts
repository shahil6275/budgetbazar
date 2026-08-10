export type ProductBadge = 'sale' | 'new' | 'exclusive';

export type ProductVariantOption = {
  name: string;
  values: string[];
};

export type ProductVariant = {
  id: string;
  name: string;
  options: Record<string, string>;
  stock: number;
  price: number;
  image: string;
};

export type ProductSpecifications = Record<string, string>;

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  compareAtPrice?: number;
  discount?: number;
  category: string;
  categoryId: string;
  rating: number;
  reviewCount: number;
  stock: number;
  badges?: ProductBadge[];
  isFeatured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  variants?: ProductVariant[];
  specifications?: ProductSpecifications;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
  slug: string;
};
