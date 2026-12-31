import { notFound } from 'next/navigation';

/** Sends unknown addresses to not-found.tsx: with two root layouts, Next.js
 * would otherwise show its own plain page. */
export default function MissingPage() {
  notFound();
}
