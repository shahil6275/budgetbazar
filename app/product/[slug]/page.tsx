import type { Metadata } from 'next';
import Link from 'next/link';
import prisma from '@/lib/prisma/client';
import { asStringArray } from '@/lib/prisma/json';
import ProductDetailsClient from '@/components/product/ProductDetailsClient';
import type { Product } from '@/lib/types';

interface ProductPageProps {
  params: {
    slug: string;
  };
}

async function getProductBySlug(slug: string): Promise<(Product & { _categoryDbId: string }) | null> {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      variants: true,
    },
  });

  if (!product) return null;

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
    _categoryDbId: product.categoryId,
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
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Product not found | Budgetbazar'
    };
  }

  return {
    title: `${product.name} | Budgetbazar`,
    description: product.description
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return (
      <main className="mx-auto min-h-[65vh] max-w-[1440px] px-5 py-20 text-text sm:px-8 lg:px-10">
        <div className="max-w-2xl border border-border bg-surface p-8 sm:p-12">
          <p className="eyebrow">Collection notice</p>
          <h1 className="mt-5 font-display text-5xl leading-[0.9] tracking-[-0.05em]">Product not found.</h1>
          <p className="mt-5 text-sm leading-7 text-textMuted">The product you were looking for does not appear to be in the current edit.</p>
          <Link href="/products" className="mt-8 inline-flex border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  const relatedProductsRaw = await prisma.product.findMany({
    where: { categoryId: product._categoryDbId, id: { not: product.id } },
    include: {
      category: true,
      variants: true,
    },
    take: 3,
  });

  const relatedProducts: Product[] = relatedProductsRaw.map((p) => {
    const images = asStringArray(p.images);
    return {
      id: p.id,
      slug: p.slug,
      name: p.name,
      description: p.description,
      images,
      price: p.variants.length > 0 ? Math.min(...p.variants.map((v) => v.price)) / 100 : 0,
      compareAtPrice: undefined,
      discount: undefined,
      category: p.category.name,
      categoryId: p.category.slug,
      rating: p.rating ? Number(p.rating) : 0,
      reviewCount: p.reviewCount,
      stock: p.variants.reduce((sum, v) => sum + v.stock, 0),
      badges: [
        ...(p.isNew ? ['new'] : []),
        ...(p.isBestSeller ? ['exclusive'] : []),
        ...(p.isFeatured ? ['sale'] : []),
      ],
      isFeatured: p.isFeatured,
      isNew: p.isNew,
      isBestSeller: p.isBestSeller,
      variants: p.variants.map((v) => ({
        id: v.id,
        name: v.name,
        options: v.options as Record<string, string>,
        stock: v.stock,
        price: v.price / 100,
        image: v.image || images[0] || '',
      })),
      specifications: p.specifications as Record<string, string> | undefined,
    };
  });

  const { _categoryDbId: _, ...productForClient } = product;

  return (
    <main className="mx-auto max-w-[1440px] px-5 py-10 text-text sm:px-8 sm:py-14 lg:px-10 lg:py-16">
      <div className="space-y-10">
        <ProductDetailsClient product={productForClient} relatedProducts={relatedProducts} />
      </div>
    </main>
  );
}
