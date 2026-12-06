import { NextRequest, NextResponse } from 'next/server';

const ADMIN_TOKEN =
  process.env.NEXT_PUBLIC_ADMIN_TOKEN || 'admin_default_token';

export function middleware(request: NextRequest) {
  const cookieHeader = request.headers.get('cookie');
  let token: string | null = null;

  if (cookieHeader) {
    const cookies = cookieHeader.split(';');
    const authCookie = cookies.find((cookie) =>
      cookie.trim().startsWith('hiring-app='),
    );

    if (authCookie) {
      token = authCookie.trim().split('=')[1];
    }
  }

  const isAuthPage = request.nextUrl.pathname.startsWith('/auth');

  if (token && isAuthPage) {
    if (token === ADMIN_TOKEN) {
      return NextResponse.redirect(
        new URL('/registrasi-penyisihan', request.url),
      );
    }
    return NextResponse.redirect(new URL('/pengumuman', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/auth/:path*'],
};
