export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');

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
