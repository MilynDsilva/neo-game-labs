import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main>
      <header className="page-title pad">
        <h1>This toy is not in the box.</h1>
        <p className="big">The page may have moved, or the link is wrong.</p>
        <Link className="button" href="/games">
          See our games
        </Link>
      </header>
    </main>
  );
}
