import Link from 'next/link';

import type { Game } from '../../content/types';

/** Big coloured panels, two across. An odd last one takes the full width. */
export function GamePanels({ games }: Readonly<{ games: readonly Game[] }>) {
  return (
    <div className="panels">
      {games.map((game) => (
        <Link
          className="panel"
          href={`/games/${game.slug}`}
          key={game.slug}
          style={{
            background: game.panel.background,
            color: game.panel.color,
          }}
        >
          <div className="panel-text">
            <h2>{game.name}</h2>
            <p>{game.summary}</p>
          </div>
          {game.panel.lineup ? (
            <div className="lineup">
              {game.panel.lineup.map((picture) => (
                <img alt={picture.alt} key={picture.src} src={picture.src} />
              ))}
            </div>
          ) : (
            <img
              alt={game.icon.alt}
              className="panel-art"
              src={game.icon.src}
            />
          )}
        </Link>
      ))}
    </div>
  );
}
