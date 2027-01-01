import Link from 'next/link';

import { ContentPage } from '../../../components/site/content-page';
import { Email } from '../../../components/site/legal-page';

export const metadata = {
  alternates: { canonical: '/contact' },
  description: 'Contact Neo Game Labs.',
  title: 'Contact',
};

export default function ContactPage() {
  return (
    <ContentPage
      introduction="Questions, feedback, or a technical issue? Send us a message and include enough detail for us to help."
      title="Say hello"
    >
      <section>
        <h2>One address for everything</h2>
        <p className="big">
          <Email />
        </p>
        <p>
          Start the subject with what it is about, so we can find it faster.
        </p>
      </section>
      <section>
        <h2>Help with a game</h2>
        <p>
          Write the game title in the subject. Tell us your phone model, Android
          or iOS version, and what happened. The{' '}
          <Link href="/support">help page</Link> may already have the answer.
        </p>
      </section>
      <section>
        <h2>Privacy and accounts</h2>
        <p>
          You can <Link href="/delete-account">delete your account</Link>{' '}
          yourself in the game. For anything else about your information, write
          “Privacy” in the subject.
        </p>
      </section>
      <section>
        <h2>Your work in our games</h2>
        <p>
          Artists are named on the <Link href="/credits">credits page</Link>. If
          a credit is wrong or missing, write “Credits” in the subject and send
          us a link to your work.
        </p>
      </section>
      <section>
        <h2>Business and press</h2>
        <p>
          For partnerships, publishing, interviews and pictures, write
          “Business” or “Press” in the subject.
        </p>
      </section>
    </ContentPage>
  );
}
