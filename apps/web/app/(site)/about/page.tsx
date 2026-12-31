import Link from 'next/link';

import { ContentPage } from '../../../components/site/content-page';

export const metadata = {
  alternates: { canonical: '/about' },
  description: 'Meet Neo Game Labs, a small studio making 3D games for phones.',
  title: 'About',
};

export default function AboutPage() {
  return (
    <ContentPage
      introduction="Neo Game Labs is a small studio making 3D games for phones."
      title="We make the toys, then we play with them"
    >
      <section>
        <h2>What we make</h2>
        <p>
          One of our games is an off-road race. One is a murder mystery in a
          family house. One is a street full of zombies. We like starting from a
          new idea each time.
        </p>
      </section>
      <section>
        <h2>How we work</h2>
        <p>
          We build a game, play it, fix what is not fun, and play it again.
          Every change goes in the <Link href="/updates">updates</Link>, so you
          can always see what is new.
        </p>
      </section>
      <section>
        <h2>Work by other artists</h2>
        <p>
          Some models in our games come from other 3D artists. They are all
          named on the <Link href="/credits">credits page</Link>.
        </p>
      </section>
    </ContentPage>
  );
}
