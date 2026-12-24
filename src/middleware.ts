import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from '@/i18n/routing';

const intlMiddleware = createMiddleware(routing);

const LOCALE_PREFIX = new RegExp(`^/(${routing.locales.join('|')})`);

/**
 * Fast edge guard for the admin area. It only checks that a Supabase auth cookie
 * is present; the authoritative check (a real `auth.getUser()` round-trip) runs in
 * `src/app/[locale]/admin/layout.tsx` and in every admin server action.
 */
export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const pathWithoutLocale = pathname.replace(LOCALE_PREFIX, '') || '/';
  const isAdminArea =
    pathWithoutLocale.startsWith('/admin') && !pathWithoutLocale.startsWith('/admin/login');

  if (isAdminArea) {
    const hasSession = request.cookies
      .getAll()
      .some((cookie) => cookie.name.startsWith('sb-') && cookie.name.includes('-auth-token'));

    if (!hasSession) {
      const locale = pathname.match(LOCALE_PREFIX)?.[1] ?? routing.defaultLocale;
      const loginUrl = new URL(`/${locale}/admin/login`, request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
