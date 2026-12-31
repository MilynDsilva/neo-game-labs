import { GamePanels } from '../../../components/site/game-panels';
import { games } from '../../../content/games';

export const metadata = {
  alternates: { canonical: '/games' },
  description: 'Every game from Neo Game Labs.',
  title: 'Games',
};

export default function GamesPage() {
  return (
    <main>
      <header className="page-title pad">
        <h1>Our games</h1>
        <p className="big">Pick one. They are nothing like each other.</p>
      </header>
      <GamePanels games={games} />
    </main>
  );
}
