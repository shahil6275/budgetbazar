import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { asStringArray } from '@/lib/prisma/json';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q')?.trim();
    if (!q) return NextResponse.json({ suggestions: [] });

    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: q } },
          { description: { contains: q } },
        ],
      },
      take: 6,
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, slug: true, images: true },
    });

    const suggestions = products.map((p) => ({
      ...p,
      images: asStringArray(p.images),
    }));

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error('suggestions error', error);
    return NextResponse.json({ error: 'Failed to fetch suggestions' }, { status: 500 });
  }
}
