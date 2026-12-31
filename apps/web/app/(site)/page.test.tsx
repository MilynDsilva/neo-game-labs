import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { games } from '../../content/games';
import Home from './page';

describe('Home', () => {
  it('links to every game', () => {
    render(<Home />);

    const links = screen
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));
    for (const game of games) expect(links).toContain(`/games/${game.slug}`);
  });

  it('has no store features', () => {
    const { container } = render(<Home />);

    expect(container).not.toHaveTextContent(/points|wallet|sign in|buy/i);
  });
});
