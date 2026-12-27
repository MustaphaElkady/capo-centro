import { notFound } from 'next/navigation';

// Evaluated per request so the response carries a real 404 status, not a
// streamed 200 that merely looks like a 404 page.
export const dynamic = 'force-dynamic';

/**
 * Any path inside a locale that matches no real route lands here and renders the
 * branded 404 from src/app/[locale]/not-found.tsx, inside the site layout, so a
 * mistyped link keeps the header, the footer and the brand instead of falling
 * through to the bare Next.js default page.
 */
export default function CatchAllPage() {
  notFound();
}
