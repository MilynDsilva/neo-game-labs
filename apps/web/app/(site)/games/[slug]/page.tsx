import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { GameSections } from '../../../../components/site/game-sections';
import { StoreButtons } from '../../../../components/site/store-buttons';
import { formatDate, games, getGame } from '../../../../content/games';

type GamePageProperties = Readonly<{ params: Promise<{ slug: string }> }>;

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GamePageProperties): Promise<Metadata> {
  const game = getGame((await params).slug);
  if (!game) return { title: 'Game not found' };

  return {
    alternates: { canonical: `/games/${game.slug}` },
    description: `${game.genre}. ${game.summary}`,
    openGraph: {
      description: game.tagline,
      images: [game.hero.src],
      title: game.name,
    },
    title: game.name,
  };
}

export default async function GamePage({ params }: GamePageProperties) {
  const game = getGame((await params).slug);
  if (!game) notFound();

  return (
    <main>
      <section className="hero">
        <img
          alt={game.hero.alt}
          className={game.hero.shift ? 'shift' : undefined}
          src={game.hero.src}
          style={{ objectPosition: game.hero.position }}
        />
        <div className="hero-card">
          <h1>{game.name}</h1>
          <p className="big">{game.tagline}</p>
          <StoreButtons game={game} />
        </div>
      </section>
      <nav aria-label={game.name} className="links jump">
        {game.sections.map((section) =>
          section.kind === 'strip' ? null : (
            <a href={`#${section.id}`} key={section.id}>
              {section.navLabel}
            </a>
          ),
        )}
        <a href="#notes">Release notes</a>
        <a href="#download">Download</a>
      </nav>
      <GameSections sections={game.sections} />
      <section className="notes pad" id="notes">
        <h2>Release notes</h2>
        {game.notes.map((note) => (
          <article key={note.date}>
            <h3>{note.title}</h3>
            <p>
              <time dateTime={note.date}>{formatDate(note.date)}</time>
            </p>
            <div className="changes">
              {note.changes.map((change) => (
                <div key={change.title}>
                  <h4>{change.title}</h4>
                  <p>{change.text}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
      <section className="download pad" id="download">
        <div>
          <h2>Get {game.name}</h2>
          <p className="big">For Android and iPhone.</p>
          {game.release ? <p>{game.release}</p> : null}
        </div>
        <StoreButtons game={game} />
      </section>
      <p className="back">
        <Link className="more" href="/games">
          All our games
        </Link>
      </p>
    </main>
  );
}
