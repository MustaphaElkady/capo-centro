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
  eslint: { ignoreDuringBuilds: false },
  typescript: { ignoreBuildErrors: false },
};

export default withNextIntl(nextConfig);
