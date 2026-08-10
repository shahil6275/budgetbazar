import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      where: { parentId: null },
      include: { children: true },
      orderBy: { name: 'asc' },
    });

    const formatted = categories.map((c: { id: string; name: string; slug: string; description: string | null; image: string | null; children?: { id: string; name: string; slug: string; image: string | null }[] }) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description,
      image: c.image,
      children: c.children?.map((ch) => ({ id: ch.id, name: ch.name, slug: ch.slug, image: ch.image })) ?? [],
    }));

    return NextResponse.json({ categories: formatted });
  } catch (error) {
    console.error('Categories fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}