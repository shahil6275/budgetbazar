import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { getCurrentUser } from '@/lib/auth/helpers';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');
    if (!productId) return NextResponse.json({ reviews: [] });

    const reviews = await prisma.productReview.findMany({ where: { productId }, include: { user: true }, orderBy: { createdAt: 'desc' }, take: 20 });

    const formatted = reviews.map((r) => ({ id: r.id, rating: r.rating, comment: r.comment, createdAt: r.createdAt.toISOString(), user: { id: r.user.id, name: r.user.name } }));
    return NextResponse.json({ reviews: formatted });
  } catch (error) {
    console.error('Reviews fetch error', error);
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request.headers.get('authorization'), request.headers.get('cookie'));
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const productId = body?.productId;
    const rating = Number(body?.rating);
    const comment = typeof body?.comment === 'string' ? body.comment.trim() : null;

    if (!productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating must be an integer between 1 and 5' }, { status: 400 });
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const existingReview = await prisma.productReview.findUnique({ where: { userId_productId: { userId: user.id, productId } } });
    if (existingReview) {
      return NextResponse.json({ error: 'You have already reviewed this product' }, { status: 409 });
    }

    const created = await prisma.productReview.create({
      data: {
        userId: user.id,
        productId,
        rating,
        comment,
      },
    });

    const agg = await prisma.productReview.aggregate({ where: { productId }, _avg: { rating: true }, _count: { _all: true } });
    const avg = agg._avg.rating ? Number(agg._avg.rating) : 0;
    const count = agg._count._all || 0;
    await prisma.product.update({ where: { id: productId }, data: { rating: avg, reviewCount: count } });

    return NextResponse.json({
      review: {
        id: created.id,
        rating: created.rating,
        comment: created.comment,
        status: created.status,
        createdAt: created.createdAt.toISOString(),
        updatedAt: created.updatedAt.toISOString(),
      },
    }, { status: 201 });
  } catch (error) {
    console.error('Create review error', error);
    return NextResponse.json({ error: 'Failed to create review' }, { status: 500 });
  }
}
