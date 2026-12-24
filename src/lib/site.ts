function normalizeSiteUrl(value: string): string {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withProtocol.replace(/\/+$/, '');
}

export function getSiteUrl(): string {
  const explicitSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitSiteUrl) return normalizeSiteUrl(explicitSiteUrl);

  if (typeof window === 'undefined') {
    const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
    if (vercelProductionUrl) return normalizeSiteUrl(vercelProductionUrl);
  }

  if (typeof window !== 'undefined' && window.location.origin) {
    return normalizeSiteUrl(window.location.origin);
  }

  return 'http://localhost:3000';
}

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
