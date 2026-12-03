import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, adminToken, buildPublicUrl, isHttpsRequest } from '@/lib/adminAuth';

const THIRTY_DAYS = 60 * 60 * 24 * 30;

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const username = String(form.get('username') ?? '').trim();
  const password = String(form.get('password') ?? '');

  const okUser = process.env.ADMIN_USERNAME && username === process.env.ADMIN_USERNAME;
  const okPass = process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD;

  if (!okUser || !okPass) {
    return NextResponse.redirect(buildPublicUrl(req, '/admin/login', '?error=1'), 303);
  }

  const res = NextResponse.redirect(buildPublicUrl(req, '/admin'), 303);
  res.cookies.set(ADMIN_COOKIE, (await adminToken())!, {
    httpOnly: true,
    secure: isHttpsRequest(req),
    sameSite: 'lax',
    path: '/',
    maxAge: THIRTY_DAYS,
  });
  return res;
}
