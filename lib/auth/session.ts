import { parseCookie, stringifyCookie } from 'cookie';
import { randomBytes } from 'crypto';

const SESSION_TOKEN_NAME = 'session_token';
const SESSION_MAX_AGE = 30 * 24 * 60 * 60; // 30 days

export function generateSessionToken(): string {
  return randomBytes(32).toString('hex');
}

export function createSessionCookie(token: string): string {
  return stringifyCookie({ [SESSION_TOKEN_NAME]: token }, {
    maxAge: SESSION_MAX_AGE,
    path: '/',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });
}

export function clearSessionCookie(): string {
  return stringifyCookie({ [SESSION_TOKEN_NAME]: '' }, {
    path: '/',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: new Date(0),
  });
}

export function getSessionTokenFromHeader(authHeader: string | null): string | null {
  if (!authHeader) return null;
  const match = authHeader.match(/^Bearer (.+)$/);
  return match ? match[1] : null;
}

export function getSessionTokenFromCookies(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const cookies = parseCookie(cookieHeader || '');
  return cookies[SESSION_TOKEN_NAME] || null;
}