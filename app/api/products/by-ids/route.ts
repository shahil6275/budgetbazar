import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { asStringArray } from '@/lib/prisma/json';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const { ids } = await request.json();
    if (!Array.isArray(ids) || ids.length === 0) return NextResponse.json({ products: [] });

    const products = await prisma.product.findMany({
      where: { id: { in: ids } },
      include: { category: true, variants: true },
    });

    const formatted = products.map((product) => {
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

    return NextResponse.json({ products: formatted });
  } catch (error) {
    console.error('by-ids products error', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
