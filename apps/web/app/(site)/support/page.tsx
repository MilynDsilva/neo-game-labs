import Link from 'next/link';

import { ContentPage } from '../../../components/site/content-page';

export const metadata = {
  alternates: { canonical: '/support' },
  description: 'Get help with Neo Game Labs games.',
  title: 'Support',
};

export default function SupportPage() {
  return (
    <ContentPage
      introduction="Find quick answers below. If the issue continues, send us the game, platform, and a short description of what happened."
      title="Let’s get you back in the game"
    >
      <section>
        <h2>Downloads and installation</h2>
        <p>
          Our games are installed from Google Play and the App Store. Each game
          page links to the stores that have it. If an installation stops, check
          that your phone has enough free storage and try again.
        </p>
      </section>
      <section>
        <h2>Saved progress</h2>
        <p>
          Rumble Ridge and Dead Cordon save your progress online when you sign
          in inside the game. If you play as a guest, your progress stays on
          that phone.
        </p>
      </section>
      <section>
        <h2>Report a problem</h2>
        <p>
          Include the game title, device, operating-system version, and steps
          that reproduce the issue. Never include passwords or payment details.
        </p>
        <Link href="/contact">Contact support</Link>
      </section>
    </ContentPage>
  );
}
