import { NextRequest, NextResponse } from 'next/server';

/**
 * Gate /admin behind a password (set as ADMIN_PASSWORD in env).
 * The session cookie stores a SHA-256 digest of the password + salt,
 * so the raw password never lives in the browser.
 */

const COOKIE = 'sb_admin';
const SALT = 'sb-epk-2026';

async function expectedToken(): Promise<string | null> {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  const data = new TextEncoder().encode(`${pw}:${SALT}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // login page + auth endpoints stay reachable
  if (pathname === '/admin/login' || pathname.startsWith('/api/admin/')) {
    return NextResponse.next();
  }

  const expected = await expectedToken();
  const got = req.cookies.get(COOKIE)?.value;

  if (!expected || got !== expected) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    url.search = '';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/admin'],
};
