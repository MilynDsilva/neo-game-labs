import Link from 'next/link';

import { ContentPage } from '../../../components/site/content-page';
import { Email } from '../../../components/site/legal-page';

export const metadata = {
  alternates: { canonical: '/delete-account' },
  description:
    'How to delete your Rumble Ridge or Dead Cordon account, and what is deleted.',
  title: 'Delete your account',
};

// Google Play and the App Store can link here. Keep the address the same.
export default function DeleteAccountPage() {
  return (
    <ContentPage
      introduction="You can delete your Rumble Ridge or Dead Cordon account in the game, or ask us to do it. House of Alibis has no accounts."
      title="Delete your account"
    >
      <section>
        <h2>In the game</h2>
        <ol>
          <li>Open Rumble Ridge or Dead Cordon and go to Settings.</li>
          <li>Open Account.</li>
          <li>Tap “Delete account”, then tap again to confirm.</li>
        </ol>
        <p>
          You need an internet connection. Google may ask you to sign in once
          more, to check that it is you. Each game has its own account, so do
          this in both games if you use both.
        </p>
      </section>
      <section>
        <h2>By email</h2>
        <p>
          No longer have the game? Write to <Email /> from the email address of
          your Google account. Tell us which game it is, and that you want your
          account deleted. We aim to do it within 30 days and will write back
          when it is done.
        </p>
      </section>
      <section>
        <h2>What is deleted</h2>
        <ul>
          <li>Your account with us: name, email address and picture</li>
          <li>Your progress saved online</li>
          <li>Your results on every leaderboard in that game</li>
        </ul>
        <p>
          This cannot be undone. Google may need up to 180 days to remove the
          last copies from its backups.
        </p>
      </section>
      <section>
        <h2>What stays</h2>
        <ul>
          <li>
            Progress saved on your phone. Delete the game or clear its data to
            remove it.
          </li>
          <li>
            Your Google account itself. We only delete your account in our game.
          </li>
        </ul>
        <p>
          Our <Link href="/privacy">privacy policy</Link> explains everything we
          save.
        </p>
      </section>
    </ContentPage>
  );
}
