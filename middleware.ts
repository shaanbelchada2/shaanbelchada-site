import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, isAuthed } from '@/lib/adminAuth';

/** Gate /admin behind the team username + password (env: ADMIN_USERNAME / ADMIN_PASSWORD). */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // login page + auth endpoints stay reachable
  if (pathname === '/admin/login' || pathname.startsWith('/api/admin/login') || pathname.startsWith('/api/admin/logout')) {
    return NextResponse.next();
  }

  if (!(await isAuthed(req.cookies.get(ADMIN_COOKIE)?.value))) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
    }
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    url.search = '';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*', '/api/admin/:path*'],
};
