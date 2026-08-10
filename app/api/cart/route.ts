import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { asStringArray } from '@/lib/prisma/json';
import { getCurrentUser } from '@/lib/auth/helpers';
import { nanoid } from 'nanoid';

export const runtime = 'nodejs';

function getAnonymousId(request: Request): string | null {
  const cookieHeader = request.headers.get('cookie');
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(';').reduce((acc, c) => {
    const [k, v] = c.trim().split('=');
    acc[k] = v;
    return acc;
  }, {} as Record<string, string>);
  return cookies['anonymous_id'] || null;
}

function setAnonymousIdCookie(anonymousId: string): string {
  const cookie = `anonymous_id=${anonymousId}; Path=/; Max-Age=${60 * 60 * 24 * 365}; HttpOnly=false; SameSite=Lax`;
  return cookie;
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    const cookieHeader = request.headers.get('cookie');
    const user = await getCurrentUser(authHeader, cookieHeader);

    let cartItems;
    if (user) {
      cartItems = await prisma.cartItem.findMany({
        where: { userId: user.id },
        include: {
          variant: {
            include: { product: { include: { category: true } } },
          },
        },
      });
    } else {
      const anonymousId = getAnonymousId(request);
      if (!anonymousId) {
        return NextResponse.json({ items: [], anonymousId: null });
      }
      cartItems = await prisma.cartItem.findMany({
        where: { anonymousId },
        include: {
          variant: {
            include: { product: { include: { category: true } } },
          },
        },
      });
    }

    const items = cartItems.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      variant: {
        id: item.variant.id,
        name: item.variant.name,
        options: item.variant.options as Record<string, string>,
        stock: item.variant.stock,
        price: item.variant.price / 100,
        image: item.variant.image || '',
        product: {
          id: item.variant.product.id,
          name: item.variant.product.name,
          slug: item.variant.product.slug,
          images: asStringArray(item.variant.product.images),
          category: item.variant.product.category.name,
          categoryId: item.variant.product.category.slug,
        },
      },
    }));

    const anonymousId = getAnonymousId(request);
    return NextResponse.json({ items, anonymousId: anonymousId || null });
  } catch (error) {
    console.error('Cart fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    const cookieHeader = request.headers.get('cookie');
    const user = await getCurrentUser(authHeader, cookieHeader);
    const body = await request.json();
    const { variantId, quantity = 1, anonymousId: bodyAnonymousId } = body;

    if (!variantId) {
      return NextResponse.json({ error: 'Variant ID is required' }, { status: 400 });
    }

    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
      include: { product: true },
    });

    if (!variant) {
      return NextResponse.json({ error: 'Variant not found' }, { status: 404 });
    }

    // Validate stock
    if (variant.stock < quantity) {
      return NextResponse.json({ error: 'Insufficient stock for this variant', available: variant.stock }, { status: 400 });
    }

    const targetUserId = user?.id || null;
    const targetAnonymousId = user ? null : (bodyAnonymousId || nanoid());

    const existing = await prisma.cartItem.findFirst({
      where: {
        ...(targetUserId ? { userId: targetUserId } : { anonymousId: targetAnonymousId }),
        variantId,
      },
    });

    let cartItem;
    if (existing) {
      cartItem = await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
        include: {
          variant: {
            include: { product: { include: { category: true } } },
          },
        },
      });
    } else {
      cartItem = await prisma.cartItem.create({
        data: {
          ...(targetUserId ? { userId: targetUserId } : { anonymousId: targetAnonymousId }),
          variantId,
          quantity,
        },
        include: {
          variant: {
            include: { product: { include: { category: true } } },
          },
        },
      });
    }

    const response = NextResponse.json({
      item: {
        id: cartItem.id,
        quantity: cartItem.quantity,
        variant: {
          id: cartItem.variant.id,
          name: cartItem.variant.name,
          options: cartItem.variant.options as Record<string, string>,
          stock: cartItem.variant.stock,
          price: cartItem.variant.price / 100,
          image: cartItem.variant.image,
          product: {
            id: cartItem.variant.product.id,
            name: cartItem.variant.product.name,
            slug: cartItem.variant.product.slug,
            images: asStringArray(cartItem.variant.product.images),
            category: cartItem.variant.product.category.name,
            categoryId: cartItem.variant.product.category.slug,
          },
        },
      },
      anonymousId: targetAnonymousId,
    });

    if (!user && targetAnonymousId && !bodyAnonymousId) {
      response.headers.set('Set-Cookie', setAnonymousIdCookie(targetAnonymousId));
    }

    return response;
  } catch (error) {
    console.error('Cart add error:', error);
    return NextResponse.json({ error: 'Failed to add to cart' }, { status: 500 });
  }
}