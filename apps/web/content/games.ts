import { deadCordon } from './games/dead-cordon';
import { houseOfAlibis } from './games/house-of-alibis';
import { rumbleRidge } from './games/rumble-ridge';
import type { Game, ReleaseNote } from './types';

/**
 * Every game on the site, in the order they are shown. The first one is the
 * big one on the home page. See docs/adding-a-game.md.
 */
export const games: readonly Game[] = [rumbleRidge, houseOfAlibis, deadCordon];

export function getGame(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

export type GameUpdate = Readonly<{ game: Game; note: ReleaseNote }>;

/** Every release note from every game, newest first. */
export function getUpdates(from: readonly Game[] = games): GameUpdate[] {
  return from
    .flatMap((game) => game.notes.map((note) => ({ game, note })))
    .sort((a, b) => b.note.date.localeCompare(a.note.date));
}

/** The newest note of each game, so one busy game cannot fill the home page. */
export function getLatestUpdates(limit = 3): GameUpdate[] {
  const seen = new Set<string>();
  return getUpdates()
    .filter(({ game }) => !seen.has(game.slug) && seen.add(game.slug))
    .slice(0, limit);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
