import { NextRequest, NextResponse } from 'next/server';

const COOKIE = 'sb_admin';
const SALT = 'sb-epk-2026';
const THIRTY_DAYS = 60 * 60 * 24 * 30;

async function token(pw: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${pw}:${SALT}`));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const password = String(form.get('password') ?? '');
  const expected = process.env.ADMIN_PASSWORD;

  const url = req.nextUrl.clone();
  url.search = '';

  if (!expected || password !== expected) {
    url.pathname = '/admin/login';
    url.search = '?error=1';
    return NextResponse.redirect(url, 303);
  }

  url.pathname = '/admin';
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(COOKIE, await token(password), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: THIRTY_DAYS,
  });
  return res;
}
