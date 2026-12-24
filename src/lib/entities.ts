export const ENTITY_TABLES = ['trips', 'hotels', 'transfer_vehicles', 'blog_posts'] as const;
export type EntityTable = (typeof ENTITY_TABLES)[number];
