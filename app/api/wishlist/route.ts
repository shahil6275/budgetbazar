import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { asStringArray } from '@/lib/prisma/json';
import { getCurrentUser } from '@/lib/auth/helpers';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request.headers.get('authorization'), request.headers.get('cookie'));
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const wishlistItems = await prisma.wishlistItem.findMany({
      where: { userId: user.id },
      include: {
        product: {
          include: {
            category: true,
            variants: true,
          },
        },
      },
    });

    const items = wishlistItems.map((item) => {
      const images = asStringArray(item.product.images);
      return {
      id: item.id,
      product: {
        id: item.product.id,
        slug: item.product.slug,
        name: item.product.name,
        description: item.product.description,
        images,
        price: item.product.variants.length > 0 ? Math.min(...item.product.variants.map((v) => v.price)) / 100 : 0,
        compareAtPrice: undefined,
        discount: undefined,
        category: item.product.category.name,
        categoryId: item.product.category.slug,
        rating: item.product.rating ? Number(item.product.rating) : 0,
        reviewCount: item.product.reviewCount,
        stock: item.product.variants.reduce((sum, v) => sum + v.stock, 0),
        badges: [
          ...(item.product.isNew ? ['new'] : []),
          ...(item.product.isBestSeller ? ['exclusive'] : []),
          ...(item.product.isFeatured ? ['sale'] : []),
        ],
        isFeatured: item.product.isFeatured,
        isNew: item.product.isNew,
        isBestSeller: item.product.isBestSeller,
        variants: item.product.variants.map((v) => ({
          id: v.id,
          name: v.name,
          options: v.options as Record<string, string>,
          stock: v.stock,
          price: v.price / 100,
          image: v.image || images[0] || '',
        })),
        specifications: item.product.specifications as Record<string, string> | undefined,
      },
    };
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error('Wishlist fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch wishlist' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request.headers.get('authorization'), request.headers.get('cookie'));
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { productId } = await request.json();

    if (!productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const existing = await prisma.wishlistItem.findUnique({
      where: { userId_productId: { userId: user.id, productId } },
    });

    if (existing) {
      return NextResponse.json({ item: existing }, { status: 200 });
    }

    const item = await prisma.wishlistItem.create({
      data: {
        userId: user.id,
        productId,
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error('Wishlist add error:', error);
    return NextResponse.json({ error: 'Failed to add to wishlist' }, { status: 500 });
  }
}