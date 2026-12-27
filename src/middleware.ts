import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from '@/i18n/routing';

const intlMiddleware = createMiddleware(routing);

const LOCALE_PREFIX = new RegExp(`^/(${routing.locales.join('|')})`);

/**
 * Content-Security-Policy with a per-request nonce.
 *
 * Next reads the nonce out of the CSP header on the *request* and stamps its own
 * inline bootstrap scripts with it, which is why the policy is set on both the
 * request and the response. `strict-dynamic` lets those scripts load the chunks
 * they need without listing every chunk hash.
 *
 * `style-src` keeps 'unsafe-inline': the layout sets inline custom properties for
 * the brand palette, and a style nonce would mean threading it through every
 * component for no real gain against the attacks this policy is aimed at.
 */
function contentSecurityPolicy(nonce: string) {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https:`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://*.supabase.co",
    "font-src 'self' data:",
    "connect-src 'self' https://*.supabase.co",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

function withCsp(response: NextResponse, csp: string) {
  response.headers.set('Content-Security-Policy', csp);
  return response;
}

/**
 * Fast edge guard for the admin area. It only checks that a Supabase auth cookie
 * is present; the authoritative check (a real `auth.getUser()` round-trip) runs in
 * `src/app/[locale]/admin/layout.tsx` and in every admin server action.
 */
export default function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = contentSecurityPolicy(nonce);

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
      return withCsp(NextResponse.redirect(loginUrl), csp);
    }
  }

  // Next reads the nonce from the request's CSP header when it renders the page.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('Content-Security-Policy', csp);
  const requestWithNonce = new NextRequest(request, { headers: requestHeaders });

  return withCsp(intlMiddleware(requestWithNonce), csp);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
