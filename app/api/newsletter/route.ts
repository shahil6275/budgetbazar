import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email) return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    const normalized = email.toLowerCase().trim();

    const existing = await prisma.newsletterSubscription.findUnique({ where: { email: normalized } });
    if (existing) return NextResponse.json({ subscribed: true });

    const subs = await prisma.newsletterSubscription.create({ data: { email: normalized } });
    return NextResponse.json({ subscribed: true, id: subs.id }, { status: 201 });
  } catch (error) {
    console.error('Newsletter subscribe error', error);
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}
