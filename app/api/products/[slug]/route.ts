import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { asStringArray } from '@/lib/prisma/json';

export const runtime = 'nodejs';

export async function GET(_request: Request, { params }: { params: { slug: string } }) {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: params.slug },
      include: {
        category: true,
        variants: true,
      },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const images = asStringArray(product.images);
    const formatted = {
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

    return NextResponse.json({ product: formatted });
  } catch (error) {
    console.error('Product fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}
