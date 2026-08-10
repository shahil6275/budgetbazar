import type { Category, Product } from '@/lib/types';

export const categories: Category[] = [
  {
    id: 'c1',
    name: 'New Arrivals',
    slug: 'new-arrivals',
    description: 'Fresh drops. New energy.',
    image: 'https://images.unsplash.com/photo-1526178613284-72b6612d7cc5?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'c2',
    name: 'Best Sellers',
    slug: 'best-sellers',
    description: 'Loved by the community.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'c3',
    name: 'Trending',
    slug: 'trending',
    description: "What's defining the moment.",
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'c4',
    name: 'Men',
    slug: 'men',
    description: 'Refined essentials for him.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'c5',
    name: 'Women',
    slug: 'women',
    description: 'Modern pieces for her.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'c6',
    name: 'Accessories',
    slug: 'accessories',
    description: 'The details that complete the look.',
    image: 'https://images.unsplash.com/photo-1520940318394-78919a5c1a49?auto=format&fit=crop&w=1000&q=80'
  }
];

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'sunset-adventure-jacket',
    name: 'Sunset Adventure Jacket',
    description: 'A polished jacket designed for modern layering and everyday warmth.',
    images: ['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80'],
    price: 179,
    compareAtPrice: 249,
    discount: 28,
    category: 'Men',
    categoryId: 'men',
    rating: 4.8,
    reviewCount: 128,
    stock: 22,
    badges: ['sale', 'new'],
    isFeatured: true,
    isNew: true,
    variants: [
      {
        id: 'v1',
        name: 'Size',
        options: { size: 'S' },
        stock: 4,
        price: 179,
        image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'v1b',
        name: 'Size',
        options: { size: 'M' },
        stock: 22,
        price: 179,
        image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'v1c',
        name: 'Size',
        options: { size: 'L' },
        stock: 10,
        price: 179,
        image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    specifications: {
      Material: 'Recycled polyester blend',
      Fit: 'Relaxed fit',
      Care: 'Machine wash cold',
      Origin: 'Designed in London'
    }
  },
  {
    id: 'p2',
    slug: 'luxe-heritage-sneaker',
    name: 'Luxe Heritage Sneaker',
    description: 'A refined everyday sneaker with a premium leather finish.',
    images: ['https://images.unsplash.com/photo-1519741493432-c1cf28b5007e?auto=format&fit=crop&w=1200&q=80'],
    price: 129,
    compareAtPrice: 169,
    discount: 24,
    category: 'Trending',
    categoryId: 'trending',
    rating: 4.7,
    reviewCount: 213,
    stock: 18,
    badges: ['sale'],
    isFeatured: true,
    isBestSeller: true,
    variants: [
      {
        id: 'v2',
        name: 'Color',
        options: { color: 'White' },
        stock: 18,
        price: 129,
        image: 'https://images.unsplash.com/photo-1519741493432-c1cf28b5007e?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'v2b',
        name: 'Color',
        options: { color: 'Charcoal' },
        stock: 6,
        price: 129,
        image: 'https://images.unsplash.com/photo-1519741493432-c1cf28b5007e?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    specifications: {
      Material: 'Premium leather panel',
      Lining: 'Breathable textile',
      Closure: 'Lace-up',
      Origin: 'Handcrafted design'
    }
  },
  {
    id: 'p3',
    slug: 'moonlit-silk-dress',
    name: 'Moonlit Silk Dress',
    description: 'A smooth silhouette for evening events and special moments.',
    images: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80'],
    price: 199,
    category: 'Women',
    categoryId: 'women',
    rating: 4.9,
    reviewCount: 96,
    stock: 14,
    badges: ['new'],
    isNew: true,
    variants: [
      {
        id: 'v3',
        name: 'Size',
        options: { size: 'XS' },
        stock: 5,
        price: 199,
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'v3b',
        name: 'Size',
        options: { size: 'S' },
        stock: 14,
        price: 199,
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'v3c',
        name: 'Size',
        options: { size: 'M' },
        stock: 9,
        price: 199,
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    specifications: {
      Material: 'Silk blend',
      Care: 'Dry clean only',
      Fit: 'Slim silhouette',
      Origin: 'Made in Italy'
    }
  },
  {
    id: 'p4',
    slug: 'artisan-leather-bag',
    name: 'Artisan Leather Bag',
    description: 'A handcrafted carryall for daily essentials with a premium feel.',
    images: ['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80'],
    price: 159,
    compareAtPrice: 189,
    discount: 16,
    category: 'Accessories',
    categoryId: 'accessories',
    rating: 4.6,
    reviewCount: 48,
    stock: 9,
    badges: ['sale'],
    isBestSeller: true,
    variants: [
      {
        id: 'v4',
        name: 'Color',
        options: { color: 'Tan' },
        stock: 9,
        price: 159,
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'v4b',
        name: 'Color',
        options: { color: 'Black' },
        stock: 3,
        price: 159,
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    specifications: {
      Material: 'Full-grain leather',
      Closure: 'Magnetic flap',
      Dimensions: '30cm x 21cm x 12cm',
      Brand: 'Budgetbazar Originals'
    }
  },
  {
    id: 'p5',
    slug: 'graphite-utility-watch',
    name: 'Graphite Utility Watch',
    description: 'A contemporary watch with an understated design and comfortable profile.',
    images: ['https://images.unsplash.com/photo-1518241353330-e5669f83b720?auto=format&fit=crop&w=1200&q=80'],
    price: 249,
    category: 'Best Sellers',
    categoryId: 'best-sellers',
    rating: 4.8,
    reviewCount: 73,
    stock: 11,
    badges: ['exclusive'],
    isBestSeller: true,
    variants: [
      {
        id: 'v5',
        name: 'Strap',
        options: { strap: 'Black' },
        stock: 11,
        price: 249,
        image: 'https://images.unsplash.com/photo-1518241353330-e5669f83b720?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'v5b',
        name: 'Strap',
        options: { strap: 'Silver' },
        stock: 0,
        price: 249,
        image: 'https://images.unsplash.com/photo-1518241353330-e5669f83b720?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    specifications: {
      Case: 'Stainless steel',
      Strap: 'Silicone',
      WaterResistance: '50m',
      Warranty: '2 years'
    }
  },
  {
    id: 'p6',
    slug: 'ocean-breeze-scarf',
    name: 'Ocean Breeze Scarf',
    description: 'A lightweight finishing piece with a texture-rich weave.',
    images: ['https://images.unsplash.com/photo-1520940318394-78919a5c1a49?auto=format&fit=crop&w=1200&q=80'],
    price: 79,
    compareAtPrice: 99,
    discount: 20,
    category: 'Accessories',
    categoryId: 'accessories',
    rating: 4.4,
    reviewCount: 37,
    stock: 26,
    badges: ['sale', 'new'],
    isNew: true,
    variants: [
      {
        id: 'v6',
        name: 'Pattern',
        options: { pattern: 'Stripe' },
        stock: 26,
        price: 79,
        image: 'https://images.unsplash.com/photo-1520940318394-78919a5c1a49?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'v6b',
        name: 'Pattern',
        options: { pattern: 'Solid' },
        stock: 18,
        price: 79,
        image: 'https://images.unsplash.com/photo-1520940318394-78919a5c1a49?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    specifications: {
      Material: 'Lightweight wool blend',
      Length: '200cm',
      Care: 'Hand wash only',
      Origin: 'Ethically sourced'
    }
  }
];

export const featuredProducts = products.filter((product) => product.isFeatured);
export const newArrivals = products.filter((product) => product.isNew);
export const bestSellers = products.filter((product) => product.isBestSeller);

export const getProductBySlug = (slug: string) => products.find((product) => product.slug === slug);
