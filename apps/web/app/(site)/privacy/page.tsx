import Link from 'next/link';

import {
  Email,
  LegalPage,
  type LegalSection,
} from '../../../components/site/legal-page';

export const metadata = {
  alternates: { canonical: '/privacy' },
  description:
    'What Neo Game Labs games and this website save about you, why, who can see it, and how to delete it.',
  title: 'Privacy policy',
};

// Keep this in step with what the games and the website really do. Accounts:
// gen/acct.js and firebase/firestore.rules in each game's repository.
const sections: readonly LegalSection[] = [
  {
    id: 'who',
    title: 'Who we are',
    body: (
      <>
        <p>
          Neo Game Labs is a small studio that makes 3D games for phones. In
          this policy, “we” and “us” mean Neo Game Labs.
        </p>
        <p>
          The policy covers this website and our games: Rumble Ridge, House of
          Alibis and Dead Cordon. We decide how the information described here
          is used. For anything about privacy, write to <Email />.
        </p>
      </>
    ),
  },
  {
    id: 'website',
    title: 'This website',
    body: (
      <>
        <p>
          You can read the whole website without an account. It has no sign-in,
          no payments and no forms.
        </p>
        <ul>
          <li>
            <strong>Cookies:</strong> we do not set any. We also do not use
            analytics, advertising or social media trackers.
          </li>
          <li>
            <strong>Technical data:</strong> the website is hosted by Netlify.
            Like any web host, it receives your IP address, browser type, the
            page you asked for and the time. This is needed to send you the page
            and to protect the website from attacks.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'guest',
    title: 'Playing without an account',
    body: (
      <>
        <p>
          You can play all our games without signing in. Your progress and
          settings are then saved only on your phone, and we cannot see them.
        </p>
        <p>
          House of Alibis has no online account at all. The detective name you
          type in the game stays on your phone.
        </p>
      </>
    ),
  },
  {
    id: 'sign-in',
    title: 'Signing in with Google',
    body: (
      <>
        <p>
          Rumble Ridge and Dead Cordon let you sign in with Google, to keep your
          progress online and appear on the leaderboards. This is your choice.
          If you sign in, we save:
        </p>
        <ul>
          <li>
            <strong>Your account:</strong> your name, email address, profile
            picture and an account number, which we receive from Google. We
            never see your Google password.
          </li>
          <li>
            <strong>Your progress:</strong> for example your coins or dog tags,
            the vehicles or guns you own, the tracks or zones you have opened,
            your best results, and when it was last saved.
          </li>
          <li>
            <strong>Your leaderboard results:</strong> explained in the next
            section.
          </li>
          <li>
            <strong>Sign-in records:</strong> Google’s sign-in service also
            records technical data, such as your IP address, to keep accounts
            safe.
          </li>
        </ul>
        <p>
          Each game has its own account, so signing in to one does not sign you
          in to the other.
        </p>
      </>
    ),
  },
  {
    id: 'leaderboards',
    title: 'What other players can see',
    body: (
      <>
        <p>
          Leaderboards are public. When you are signed in and set a new best
          result, it is posted for you. Everyone who plays the game can then
          see:
        </p>
        <ul>
          <li>
            <strong>In Rumble Ridge:</strong> your first name, your Google
            profile picture, your best time and the vehicle you used.
          </li>
          <li>
            <strong>In Dead Cordon:</strong> your first name and the first
            letter of your last name, your Google profile picture, your score
            and the wave you reached.
          </li>
        </ul>
        <p>
          The saved result also holds your account number, the date and, in Dead
          Cordon, your number of kills. Your email address and your saved
          progress are never on the leaderboard. If you do not want to appear,
          play as a guest or delete your account.
        </p>
      </>
    ),
  },
  {
    id: 'not-collected',
    title: 'What we do not collect',
    body: (
      <ul>
        <li>Our games have no ads and no analytics or advertising trackers.</li>
        <li>
          Our games do not take payments, so we have no card or bank details.
        </li>
        <li>
          Our games do not ask for your location, contacts, photos, camera or
          microphone.
        </li>
        <li>
          We do not sell your information, and we do not build ad profiles.
        </li>
      </ul>
    ),
  },
  {
    id: 'email',
    title: 'When you write to us',
    body: (
      <p>
        If you send us an email, we receive your address and whatever you write
        or attach. We use it to answer you and to fix the problem. Please do not
        send passwords or payment details.
      </p>
    ),
  },
  {
    id: 'why',
    title: 'Why we use it',
    body: (
      <>
        <p>We use the information above only to:</p>
        <ul>
          <li>
            sign you in, save your progress and bring it back on another phone;
          </li>
          <li>show the leaderboards;</li>
          <li>answer your questions and fix problems;</li>
          <li>keep the website and games safe, and stop cheating and abuse;</li>
          <li>follow the law.</li>
        </ul>
        <p>
          Some laws ask us to name a legal reason. For accounts and leaderboards
          it is that you chose to sign in and we need the information to give
          you the feature. For security and support it is our legitimate
          interest in running safe, working games. Sometimes it is a legal duty.
        </p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who else handles it',
    body: (
      <>
        <p>These companies handle information for us or alongside us:</p>
        <ul>
          <li>
            <strong>Google</strong> runs the sign-in and stores accounts,
            progress and leaderboards (Firebase). Read{' '}
            <a href="https://policies.google.com/privacy">
              Google’s privacy policy
            </a>{' '}
            and{' '}
            <a href="https://firebase.google.com/support/privacy">
              Firebase’s privacy information
            </a>
            .
          </li>
          <li>
            <strong>Netlify</strong> hosts this website. Read{' '}
            <a href="https://www.netlify.com/privacy/">
              Netlify’s privacy policy
            </a>
            .
          </li>
          <li>
            <strong>Hostinger</strong> runs our email. Read{' '}
            <a href="https://www.hostinger.com/legal/privacy-policy">
              Hostinger’s privacy policy
            </a>
            .
          </li>
          <li>
            <strong>Google Play and the App Store</strong> handle your download
            under their own privacy policies.
          </li>
        </ul>
        <p>
          We may also share information if the law requires it, or to protect
          someone from harm. If another company takes over our games, we will
          tell you before your information is covered by a different policy.
        </p>
        <p>
          These companies work in several countries, so your information may be
          stored outside the country you live in.
        </p>
      </>
    ),
  },
  {
    id: 'how-long',
    title: 'How long we keep it',
    body: (
      <ul>
        <li>
          <strong>Account, progress and leaderboard results:</strong> until you
          delete your account. Google may need up to 180 days to remove the last
          copies from its backups.
        </li>
        <li>
          <strong>Progress saved on your phone:</strong> until you delete the
          game or clear its data.
        </li>
        <li>
          <strong>Emails:</strong> for as long as we need them to help you, or
          longer if the law requires it.
        </li>
        <li>
          <strong>Website technical data:</strong> for as long as Netlify keeps
          it under its own policy.
        </li>
      </ul>
    ),
  },
  {
    id: 'choices',
    title: 'Your choices and rights',
    body: (
      <>
        <ul>
          <li>
            <strong>Delete your account</strong> inside the game or by email.
            See <Link href="/delete-account">how to delete your account</Link>.
          </li>
          <li>
            <strong>Sign out</strong> in the game’s settings at any time. What
            is already saved online stays there until you delete your account.
          </li>
          <li>
            <strong>Stop the game’s access to your Google account</strong> in
            your{' '}
            <a href="https://myaccount.google.com/connections">
              Google account settings
            </a>
            .
          </li>
        </ul>
        <p>
          Depending on where you live, you may also have the right to get a copy
          of your information, correct it, limit how we use it, object to its
          use, or take back your consent. Write to <Email /> and tell us what
          you need. We may ask you to prove that the account is yours. We aim to
          answer within 30 days.
        </p>
        <p>
          If you are not happy with our answer, you can complain to the data
          protection authority where you live.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <>
        <p>
          Our games are not made for children under 13, and children under 13
          should not sign in. Dead Cordon has zombies and shooting, and House of
          Alibis is about murder. Please check the age rating in the store.
        </p>
        <p>
          If you are under 18, ask a parent or guardian before you sign in. If
          you think a child has signed in without permission, write to <Email />{' '}
          and we will delete the account.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'How we protect it',
    body: (
      <p>
        Information travels over encrypted connections. Our database rules let
        only you read or change your saved progress from the game, and nobody
        else can change your leaderboard results from their own game. No online
        service is perfectly safe, but if a problem puts your information at
        risk, we will tell you when the law requires it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We will update this page when our games or website change, and change
        the date at the top. If a change is important, such as adding ads,
        payments or accounts on the website, we will say so clearly before it
        starts.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        Questions, requests and complaints about privacy: <Email />.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      introduction="What our games and this website save about you, why, who can see it, and how to delete it."
      sections={sections}
      summary={[
        'You can play every game without an account.',
        'If you sign in with Google, we save your name, email, picture and progress.',
        'Leaderboards are public. They show a short version of your name and your Google picture.',
        'We have no ads and no trackers, and we do not sell your information.',
        'You can delete your account at any time, inside the game or by email.',
      ]}
      title="Privacy policy"
      updated="2027-01-01"
    />
  );
}
