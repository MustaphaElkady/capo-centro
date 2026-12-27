export const ENTITY_TABLES = [
  'trips',
  'hotels',
  'transfer_vehicles',
  'blog_posts',
  'faq_entries',
  'guides',
  'destinations',
  'reviews',
] as const;
export type EntityTable = (typeof ENTITY_TABLES)[number];
