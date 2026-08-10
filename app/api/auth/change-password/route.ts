import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { getCurrentUser } from '@/lib/auth/helpers';
import { verifyPassword, hashPassword } from '@/lib/auth/argon2';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request.headers.get('authorization'), request.headers.get('cookie'));
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { currentPassword, newPassword } = await request.json();
    if (!currentPassword || !newPassword) return NextResponse.json({ error: 'Current and new passwords are required' }, { status: 400 });

    const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
    if (!dbUser || !dbUser.hashedPassword) return NextResponse.json({ error: 'Password not set for this account' }, { status: 400 });

    const valid = await verifyPassword(dbUser.hashedPassword, currentPassword);
    if (!valid) return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 });

    const newHash = await hashPassword(newPassword);
    await prisma.user.update({ where: { id: user.id }, data: { hashedPassword: newHash } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Change password error:', error);
    return NextResponse.json({ error: 'Failed to change password' }, { status: 500 });
  }
}
