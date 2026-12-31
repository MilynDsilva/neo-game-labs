import { render } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';

import { games } from '../../content/games';
import CreditsPage from './credits/page';
import GamePage from './games/[slug]/page';
import GamesPage from './games/page';
import Home from './page';
import UpdatesPage from './updates/page';

async function expectNoAccessibilityViolations(
  container: Element,
): Promise<void> {
  const results = await axe.run(container, {
    rules: {
      // jsdom has no layout or canvas implementation; contrast remains a
      // real-browser/manual validation concern.
      'color-contrast': { enabled: false },
    },
  });
  expect(
    results.violations,
    results.violations
      .map((violation) => `${violation.id}: ${violation.help}`)
      .join('\n'),
  ).toEqual([]);
}

describe('public page accessibility', () => {
  it.each([
    ['home', Home],
    ['games', GamesPage],
    ['updates', UpdatesPage],
    ['credits', CreditsPage],
  ])('has no automated violations on the %s page', async (_name, Page) => {
    const { container } = render(<Page />);
    await expectNoAccessibilityViolations(container);
  });

  it.each(games.map((game) => game.slug))(
    'has no automated violations on the %s page',
    async (slug) => {
      const { container } = render(
        await GamePage({ params: Promise.resolve({ slug }) }),
      );
      await expectNoAccessibilityViolations(container);
    },
  );
});
