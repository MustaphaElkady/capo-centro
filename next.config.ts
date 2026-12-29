import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // The demo set is local vector art in public/photos, so no third-party photo host is
  // allowed any more: a page can only ever show the owner's own uploads (Supabase
  // Storage) or the illustrated placeholders that ship with the site.
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: '*.supabase.co' }],
  },
  /**
   * Baseline response headers. A nonce-based Content-Security-Policy is not set
   * here: Next injects inline bootstrap scripts, so a CSP needs nonce plumbing
   * through middleware, and a wrong one breaks the site silently. That work is
   * recorded in SECURITY.md as the next step rather than half-done.
   */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=(self)' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
        ],
      },
    ];
  },
  eslint: { ignoreDuringBuilds: false },
  typescript: { ignoreBuildErrors: false },
};

export default withNextIntl(nextConfig);
