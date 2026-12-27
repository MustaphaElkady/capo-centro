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

/**
 * Owner-confirmed contact details.
 *
 * Every value here was given by the owner. Anything the owner has NOT supplied
 * stays `null` and must never be invented or rendered as if real: no license
 * number, no emergency number, no extra phone lines. The UI offers an inquiry
 * call to action instead until the field is filled in the admin area.
 */
export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '+20 105 505 6483';

export const contact = {
  /** Owner-confirmed line for calls. WhatsApp runs on its own number below. */
  phone: '+20 112 406 1637',
  email: 'info@capocentro.com',
  /** Owner-confirmed WhatsApp line, the primary number for messages. */
  whatsapp: whatsappNumber,
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  /** Not supplied yet. Render only when non-null. */
  emergencyPhone: null as string | null,
  /** Only label the emergency line 24/7 once the owner confirms it. */
  emergencyIs24_7: false,
  /** Ministry of Tourism license number: not supplied. Never fabricate one. */
  licenseNumber: null as string | null,
};

/**
 * Company identity. The brand name is fixed; the official Arabic and English
 * company names are stored separately (brief item 1) and are editable in the
 * admin area, which overrides these defaults once a settings row exists.
 */
export const company = {
  /** Owner-confirmed official English name, used for the brand, the title and the footer. */
  brandName: 'Desert Soul',
  legalNameEn: 'Desert Soul',
  /**
   * Arabic name. Left empty on purpose: the new brand's Arabic form has not been
   * confirmed by the owner, and an unconfirmed Arabic legal name must not appear
   * on the site. The settings screen overrides this the moment he fills it in.
   */
  legalNameAr: '',
  legalNameArStatus: 'awaiting-owner-confirmation' as const,
};

/** WhatsApp prefill: the listing the visitor is looking at, and the date. */
export function inquiryMessage(listing?: string, date?: string): string {
  const parts = ['Hello Desert Soul, I would like to ask about'];
  if (listing) parts.push(listing);
  if (date) parts.push(`for ${date}`);
  return `${parts.join(' ')}.`;
}
