import type { MetadataRoute } from 'next';

import { games } from '../content/games';

const pages = [
  '',
  '/games',
  '/updates',
  '/about',
  '/support',
  '/contact',
  '/privacy',
  '/terms',
  '/delete-account',
  '/credits',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

  return [
    ...pages.map((page) => ({ url: `${siteUrl}${page}` })),
    ...games.map((game) => ({
      lastModified: game.notes[0]?.date,
      url: `${siteUrl}/games/${game.slug}`,
    })),
  ];
}
