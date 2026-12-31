import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StoreButtons } from '../../../../components/site/store-buttons';
import { rumbleRidge } from '../../../../content/games/rumble-ridge';
import GamePage from './page';

const page = (slug: string) => GamePage({ params: Promise.resolve({ slug }) });

describe('GamePage', () => {
  it('switches the picture and text when a button is chosen', async () => {
    render(await page('rumble-ridge'));

    expect(screen.getByAltText('Monster truck, Stock version')).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Neon' }));
    expect(screen.getByAltText('Monster truck, Neon version')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Neon' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('answers an unknown game with not found', async () => {
    await expect(page('no-such-game')).rejects.toThrow('NEXT_HTTP_ERROR');
  });
});

describe('StoreButtons', () => {
  it('says a game is coming soon until it has a store link', () => {
    render(<StoreButtons game={{ ...rumbleRidge, stores: {} }} />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
  });

  it('shows only the stores a game is live in', () => {
    const googlePlay = 'https://play.google.com/store/apps/details?id=test';
    render(<StoreButtons game={{ ...rumbleRidge, stores: { googlePlay } }} />);

    expect(
      screen.getByRole('link', { name: 'Get Rumble Ridge on Google Play' }),
    ).toHaveAttribute('href', googlePlay);
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });
});
