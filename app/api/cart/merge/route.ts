import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { getCurrentUser } from '@/lib/auth/helpers';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    const cookieHeader = request.headers.get('cookie');
    const user = await getCurrentUser(authHeader, cookieHeader);

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const cookieHeader2 = request.headers.get('cookie');
    const cookies = cookieHeader2?.split(';').reduce((acc, c) => {
      const [k, v] = c.trim().split('=');
      acc[k] = v;
      return acc;
    }, {} as Record<string, string>);
    const anonymousId = cookies?.['anonymous_id'];

    if (!anonymousId) {
      return NextResponse.json({ merged: 0 });
    }

    const guestItems = await prisma.cartItem.findMany({
      where: { anonymousId },
    });

    let merged = 0;
    for (const guestItem of guestItems) {
      const existing = await prisma.cartItem.findFirst({
        where: { userId: user.id, variantId: guestItem.variantId },
      });

      if (existing) {
        await prisma.cartItem.update({
          where: { id: existing.id },
          data: { quantity: existing.quantity + guestItem.quantity },
        });
      } else {
        await prisma.cartItem.update({
          where: { id: guestItem.id },
          data: { userId: user.id, anonymousId: null },
        });
      }
      merged++;
    }

    return NextResponse.json({ merged });
  } catch (error) {
    console.error('Cart merge error:', error);
    return NextResponse.json({ error: 'Failed to merge cart' }, { status: 500 });
  }
}