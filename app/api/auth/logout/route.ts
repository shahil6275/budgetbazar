import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { getSessionTokenFromCookies } from '@/lib/auth/session';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const cookieHeader = request.headers.get('cookie');
    const token = getSessionTokenFromCookies(cookieHeader);

    if (token) {
      await prisma.session.deleteMany({
        where: { sessionToken: token },
      });
    }

    const response = NextResponse.json({ success: true });
    response.headers.set('Set-Cookie', 'session_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; SameSite=Lax');
    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json({ error: 'Failed to log out' }, { status: 500 });
  }
}