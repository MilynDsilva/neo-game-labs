import Link from 'next/link';

import { formatDate, type GameUpdate } from '../../content/games';

export function UpdateCards({
  heading: Heading = 'h3',
  updates,
}: Readonly<{ heading?: 'h2' | 'h3'; updates: readonly GameUpdate[] }>) {
  return (
    <div className="cards">
      {updates.map(({ game, note }) => (
        <Link
          className="card"
          href={`/games/${game.slug}#notes`}
          key={`${game.slug}-${note.date}`}
        >
          <img alt="" loading="lazy" src={note.image ?? game.icon.src} />
          <div>
            <Heading>{note.title}</Heading>
            <p>{note.summary}</p>
            <p className="small">
              {game.name}, {formatDate(note.date)}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
