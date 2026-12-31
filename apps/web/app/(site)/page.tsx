import Link from 'next/link';

import { GamePanels } from '../../components/site/game-panels';
import { UpdateCards } from '../../components/site/update-cards';
import { games, getLatestUpdates } from '../../content/games';

const toys = [
  '/site/rumble-ridge/drift-coupe.webp',
  '/site/house-of-alibis/uv-torch.webp',
  '/site/rumble-ridge/race-truck.webp',
  '/site/house-of-alibis/magnifying-glass.webp',
  '/site/rumble-ridge/desert-buggy.webp',
  '/site/house-of-alibis/clue-detector.webp',
];

export default function Home() {
  const [featured, ...others] = games;

  return (
    <main>
      {featured ? (
        <section
          className="feature"
          style={{
            background: featured.panel.background,
            color: featured.panel.color,
          }}
        >
          <div className="feature-text">
            <h1>{featured.headline}</h1>
            <p className="big">{featured.summary}</p>
            <Link className="button" href={`/games/${featured.slug}`}>
              See {featured.name}
            </Link>
          </div>
          <img alt={featured.icon.alt} src={featured.icon.src} />
        </section>
      ) : null}
      <GamePanels games={others} />
      <section className="pad">
        <h2>Fresh updates</h2>
        <UpdateCards updates={getLatestUpdates()} />
        <Link className="more" href="/updates">
          All updates
        </Link>
      </section>
      <section className="studio pad split">
        <div className="stack">
          <h2>We make the toys, then we play with them.</h2>
          <p className="big">
            Neo Game Labs is a small studio making 3D games for phones. Trucks,
            mysteries and monsters: no two of our games are alike.
          </p>
          <Link className="button light" href="/contact">
            Say hello
          </Link>
        </div>
        <div className="toys">
          {toys.map((toy) => (
            <img alt="" key={toy} loading="lazy" src={toy} />
          ))}
        </div>
      </section>
    </main>
  );
}
