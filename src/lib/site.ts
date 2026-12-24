function normalizeSiteUrl(value: string): string {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withProtocol.replace(/\/+$/, '');
}

const explicitSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

export const siteUrl =
  (explicitSiteUrl && normalizeSiteUrl(explicitSiteUrl)) ||
  (vercelProductionUrl && normalizeSiteUrl(vercelProductionUrl)) ||
  (process.env.NODE_ENV !== 'production'
    ? 'http://localhost:3000'
    : (() => {
        throw new Error(
          'NEXT_PUBLIC_SITE_URL or VERCEL_PROJECT_PRODUCTION_URL must be set in production.'
        );
      })());

export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '+201234567890';

export const contact = {
  phone: '+20 123 456 7890',
  phoneAlt: '+20 123 456 7891',
  email: 'info@egypttravel.com',
  emailAlt: 'booking@egypttravel.com',
  whatsapp: whatsappNumber,
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
};
