import { UpdateCards } from '../../../components/site/update-cards';
import { getUpdates } from '../../../content/games';

export const metadata = {
  alternates: { canonical: '/updates' },
  description: 'What is new in every Neo Game Labs game.',
  title: 'Updates',
};

export default function UpdatesPage() {
  return (
    <main>
      <header className="page-title pad">
        <h1>Fresh updates</h1>
        <p className="big">What is new in our games, newest first.</p>
      </header>
      <section aria-label="All updates" className="pad">
        <UpdateCards heading="h2" updates={getUpdates()} />
      </section>
    </main>
  );
}
