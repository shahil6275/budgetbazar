import prisma from '@/lib/prisma/client';
import { asStringArray } from '@/lib/prisma/json';
import HeroShell from '@/components/hero/HeroShell';
import CategoriesSection from '@/components/home/CategoriesSection';
import EditorialSection from '@/components/home/EditorialSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import NewArrivals from '@/components/home/NewArrivals';
import WhyBudgetBazar from '@/components/home/WhyBudgetBazar';

async function getCategories() {
  const categories = await prisma.category.findMany({
    orderBy: { name: 'asc' },
  });
  return categories.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    image: c.image,
  }));
}

async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { isFeatured: true },
    include: {
      category: true,
      variants: true,
    },
  });
  return products.map((product) => {
    const images = asStringArray(product.images);
    return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    images,
    price: product.variants.length > 0 ? Math.min(...product.variants.map((v) => v.price)) / 100 : 0,
    compareAtPrice: undefined,
    discount: undefined,
    category: product.category.name,
    categoryId: product.category.slug,
    rating: product.rating ? Number(product.rating) : 0,
    reviewCount: product.reviewCount,
    stock: product.variants.reduce((sum, v) => sum + v.stock, 0),
    badges: [
      ...(product.isNew ? ['new'] : []),
      ...(product.isBestSeller ? ['exclusive'] : []),
      ...(product.isFeatured ? ['sale'] : []),
    ],
    isFeatured: product.isFeatured,
    isNew: product.isNew,
    isBestSeller: product.isBestSeller,
    variants: product.variants.map((v) => ({
      id: v.id,
      name: v.name,
      options: v.options as Record<string, string>,
      stock: v.stock,
      price: v.price / 100,
      image: v.image || images[0] || '',
    })),
    specifications: product.specifications as Record<string, string> | undefined,
  };
  });
}

async function getNewArrivals() {
  const products = await prisma.product.findMany({
    where: { isNew: true },
    include: {
      category: true,
      variants: true,
    },
  });
  return products.map((product) => {
    const images = asStringArray(product.images);
    return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    images,
    price: product.variants.length > 0 ? Math.min(...product.variants.map((v) => v.price)) / 100 : 0,
    compareAtPrice: undefined,
    discount: undefined,
    category: product.category.name,
    categoryId: product.category.slug,
    rating: product.rating ? Number(product.rating) : 0,
    reviewCount: product.reviewCount,
    stock: product.variants.reduce((sum, v) => sum + v.stock, 0),
    badges: [
      ...(product.isNew ? ['new'] : []),
      ...(product.isBestSeller ? ['exclusive'] : []),
      ...(product.isFeatured ? ['sale'] : []),
    ],
    isFeatured: product.isFeatured,
    isNew: product.isNew,
    isBestSeller: product.isBestSeller,
    variants: product.variants.map((v) => ({
      id: v.id,
      name: v.name,
      options: v.options as Record<string, string>,
      stock: v.stock,
      price: v.price / 100,
      image: v.image || images[0] || '',
    })),
    specifications: product.specifications as Record<string, string> | undefined,
  };
  });
}

export default async function HomePage() {
  const [categories, featuredProducts, newArrivals] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
    getNewArrivals(),
  ]);

  const [newArrivalsCat, bestSellersCat, trendingCat] = categories;

  return (
    <main className="overflow-hidden">
      <HeroShell />
      <section className="border-b border-border bg-surfaceMuted">
        <div className="mx-auto grid max-w-[1440px] divide-y divide-border px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          {[
            ['A focused edit', 'Six essentials, selected with purpose.'],
            ['Straightforward value', 'Premium detail without the inflated story.'],
            ['Room to discover', 'New pieces, fresh angles, and familiar favourites.']
          ].map(([title, description]) => (
            <div key={title} className="py-5 sm:px-6 sm:py-7 first:sm:pl-0 last:sm:pr-0">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.15em] text-text">{title}</p>
              <p className="mt-2 text-sm leading-6 text-textMuted">{description}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] space-y-24 px-5 py-16 sm:px-8 sm:py-20 lg:space-y-32 lg:px-10 lg:py-28">
        <CategoriesSection categories={categories} />
        <FeaturedProducts products={featuredProducts} />
      </div>
      <EditorialSection />
      <div className="mx-auto max-w-[1440px] space-y-24 px-5 py-16 sm:px-8 sm:py-20 lg:space-y-32 lg:px-10 lg:py-28">
        <NewArrivals products={newArrivals} />
        <WhyBudgetBazar />
      </div>
    </main>
  );
}