import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { getCurrentUser } from '@/lib/auth/helpers';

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

export async function PATCH(
  request: Request,
  { params }: { params: { variantId: string } }
) {
  try {
    const authHeader = request.headers.get('authorization');
    const cookieHeader = request.headers.get('cookie');
    const user = await getCurrentUser(authHeader, cookieHeader);
    const { quantity } = await request.json();

    if (typeof quantity !== 'number' || quantity < 1) {
      return NextResponse.json({ error: 'Quantity must be at least 1' }, { status: 400 });
    }

    let cartItem;
    if (user) {
      cartItem = await prisma.cartItem.findFirst({
        where: { userId: user.id, variantId: params.variantId },
      });
    } else {
      const anonymousId = getAnonymousId(request);
      if (!anonymousId) {
        return NextResponse.json({ error: 'Guest cart not found' }, { status: 404 });
      }
      cartItem = await prisma.cartItem.findFirst({
        where: { anonymousId, variantId: params.variantId },
      });
    }

    if (!cartItem) {
      return NextResponse.json({ error: 'Cart item not found' }, { status: 404 });
    }

    const updated = await prisma.cartItem.update({
      where: { id: cartItem.id },
      data: { quantity },
      include: {
        variant: {
          include: { product: { include: { category: true } } },
        },
      },
    });

    return NextResponse.json({
      id: updated.id,
      quantity: updated.quantity,
    });
  } catch (error) {
    console.error('Cart update error:', error);
    return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { variantId: string } }
) {
  try {
    const authHeader = request.headers.get('authorization');
    const cookieHeader = request.headers.get('cookie');
    const user = await getCurrentUser(authHeader, cookieHeader);

    if (user) {
      await prisma.cartItem.deleteMany({
        where: { userId: user.id, variantId: params.variantId },
      });
    } else {
      const anonymousId = getAnonymousId(request);
      if (!anonymousId) {
        return NextResponse.json({ error: 'Guest cart not found' }, { status: 404 });
      }
      await prisma.cartItem.deleteMany({
        where: { anonymousId, variantId: params.variantId },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Cart delete error:', error);
    return NextResponse.json({ error: 'Failed to remove from cart' }, { status: 500 });
  }
}