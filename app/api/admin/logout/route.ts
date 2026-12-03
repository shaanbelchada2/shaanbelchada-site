import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, buildPublicUrl, isHttpsRequest } from '@/lib/adminAuth';

export async function POST(req: NextRequest) {
  const res = NextResponse.redirect(buildPublicUrl(req, '/'), 303);
  res.cookies.set(ADMIN_COOKIE, '', {
    httpOnly: true,
    secure: isHttpsRequest(req),
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return res;
}
