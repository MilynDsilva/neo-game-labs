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
      introduction="Find quick answers below. If the issue continues, send us the game, your phone, and a short description of what happened."
      title="Let’s get you back in the game"
    >
      <section>
        <h2>Downloads and installation</h2>
        <p>
          Our games are installed from Google Play and the App Store. Each game
          page links to the stores that have it. If you see “Coming soon”, the
          game is not in a store yet.
        </p>
        <p>
          If an installation stops, check that your phone has enough free
          storage and a good connection, then try again.
        </p>
      </section>
      <section>
        <h2>Saved progress</h2>
        <p>
          Rumble Ridge and Dead Cordon save your progress online when you sign
          in inside the game. If you play as a guest, your progress stays on
          that phone. House of Alibis always saves on your phone only.
        </p>
        <p>
          Progress that is only on your phone is lost if you delete the game or
          clear its data, and we cannot bring it back.
        </p>
      </section>
      <section>
        <h2>Moving to a new phone</h2>
        <p>
          In Rumble Ridge or Dead Cordon, sign in on your old phone first and
          wait until Settings says your progress is saved. Then sign in with the
          same Google account on the new phone. If both phones have progress,
          the game keeps the one that is further ahead.
        </p>
      </section>
      <section>
        <h2>I cannot sign in</h2>
        <ul>
          <li>Check your internet connection.</li>
          <li>
            Check that a Google account is added in your phone’s settings.
          </li>
          <li>Update the game, then close it and open it again.</li>
        </ul>
      </section>
      <section>
        <h2>Leaderboards</h2>
        <p>
          Your best result is posted when you are signed in and online. Lists
          can take about five minutes to refresh. To remove your name and
          results, <Link href="/delete-account">delete your account</Link>.
        </p>
      </section>
      <section>
        <h2>The game is slow or closes</h2>
        <p>
          Close other apps, restart your phone and install the newest version.
          If the game has graphics settings, choose a lower one. If it still
          happens, tell us which phone you have.
        </p>
      </section>
      <section>
        <h2>Report a problem</h2>
        <p>
          Include the game title, phone model, Android or iOS version, and the
          steps that make it happen. A screenshot helps. Never send passwords or
          payment details.
        </p>
        <Link href="/contact">Contact support</Link>
      </section>
    </ContentPage>
  );
}
