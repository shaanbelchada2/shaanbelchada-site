import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, adminToken } from '@/lib/adminAuth';

const THIRTY_DAYS = 60 * 60 * 24 * 30;

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const username = String(form.get('username') ?? '').trim();
  const password = String(form.get('password') ?? '');

  const url = req.nextUrl.clone();
  url.search = '';

  const okUser = process.env.ADMIN_USERNAME && username === process.env.ADMIN_USERNAME;
  const okPass = process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD;

  if (!okUser || !okPass) {
    url.pathname = '/admin/login';
    url.search = '?error=1';
    return NextResponse.redirect(url, 303);
  }

  url.pathname = '/admin';
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(ADMIN_COOKIE, (await adminToken())!, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: THIRTY_DAYS,
  });
  return res;
}
