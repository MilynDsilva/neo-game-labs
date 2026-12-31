import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { games, getLatestUpdates, getUpdates } from './games';
import type { Game } from './types';

function pictures(game: Game): string[] {
  return [
    game.icon.src,
    game.hero.src,
    ...(game.panel.lineup ?? []).map((picture) => picture.src),
    ...game.notes.flatMap((note) => note.image ?? []),
    ...game.sections.flatMap((section) =>
      section.kind === 'picker'
        ? section.options.map((option) => option.image.src)
        : section.items.map((item) => item.image),
    ),
  ];
}

describe.each(games.map((game) => [game.name, game] as const))(
  '%s',
  (_name, game) => {
    it('has every picture it uses', () => {
      const missing = pictures(game).filter(
        (src) => !existsSync(join(process.cwd(), 'public', src)),
      );
      expect(missing).toEqual([]);
    });

    it('has release notes with real dates, newest first', () => {
      const dates = game.notes.map((note) => note.date);
      for (const date of dates) {
        expect(new Date(`${date}T00:00:00Z`).toISOString()).toContain(date);
      }
      expect(dates).toEqual([...new Set(dates)].sort().reverse());
      expect(game.notes.length).toBeGreaterThan(0);
    });

    it('links only to the real stores', () => {
      const { appStore, googlePlay } = game.stores;
      if (googlePlay) {
        expect(googlePlay).toMatch(
          /^https:\/\/play\.google\.com\/store\/apps\//,
        );
      }
      if (appStore) expect(appStore).toMatch(/^https:\/\/apps\.apple\.com\//);
    });

    it('has a unique id for each section', () => {
      const ids = game.sections.map((section) => section.id);
      expect(new Set([...ids, 'notes', 'download']).size).toBe(ids.length + 2);
    });
  },
);

describe('game list', () => {
  it('gives every game its own address', () => {
    const slugs = games.map((game) => game.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('sorts updates newest first and shows one per game on the home page', () => {
    const dates = getUpdates().map(({ note }) => note.date);
    expect(dates).toEqual([...dates].sort().reverse());

    const latest = getLatestUpdates().map(({ game }) => game.slug);
    expect(new Set(latest).size).toBe(latest.length);
  });
});
