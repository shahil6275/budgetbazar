import prisma from '@/lib/prisma/client';
import { getSessionTokenFromCookies, getSessionTokenFromHeader } from './session';

export interface SessionUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

export async function getCurrentUser(authHeader: string | null, cookieHeader: string | null): Promise<SessionUser | null> {
  const token = getSessionTokenFromHeader(authHeader) || getSessionTokenFromCookies(cookieHeader);
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { sessionToken: token },
    include: { user: true },
  });

  if (!session || session.expires < new Date()) {
    if (session) await prisma.session.delete({ where: { id: session.id } });
    return null;
  }

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role,
  };
}