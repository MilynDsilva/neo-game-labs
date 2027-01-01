import Link from 'next/link';

import {
  Email,
  LegalPage,
  type LegalSection,
} from '../../../components/site/legal-page';

export const metadata = {
  alternates: { canonical: '/terms' },
  description:
    'The rules for using the Neo Game Labs website and playing our games.',
  title: 'Terms of use',
};

const sections: readonly LegalSection[] = [
  {
    id: 'agreement',
    title: 'About these terms',
    body: (
      <>
        <p>
          These terms are an agreement between you and Neo Game Labs (“we” and
          “us”). They cover this website and our games: Rumble Ridge, House of
          Alibis and Dead Cordon. By using them, you agree to these terms. If
          you do not agree, please do not use them.
        </p>
        <p>
          Our <Link href="/privacy">privacy policy</Link> explains what we save
          about you.
        </p>
      </>
    ),
  },
  {
    id: 'age',
    title: 'Who can play',
    body: (
      <p>
        Our games are not made for children under 13. If you are under 18, a
        parent or guardian must agree to these terms for you. Each game also has
        an age rating in the store, so please follow it.
      </p>
    ),
  },
  {
    id: 'licence',
    title: 'What you may do with our games',
    body: (
      <>
        <p>
          We give you a personal licence to install and play our games on your
          own devices, for fun and not for business. You are not buying the game
          itself, and you cannot pass this licence on to someone else.
        </p>
        <p>
          You are welcome to share screenshots, record videos and stream our
          games, and to earn money from those videos. Just do not suggest that
          we made or approved them.
        </p>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Accounts',
    body: (
      <>
        <p>
          An account is optional. In Rumble Ridge and Dead Cordon you can sign
          in with Google to save your progress online and join the leaderboards.
        </p>
        <ul>
          <li>Use your own Google account, and keep it safe.</li>
          <li>
            Your name and picture appear on public leaderboards, so do not use
            anything hateful, sexual or illegal, or pretend to be someone else.
          </li>
          <li>
            You can <Link href="/delete-account">delete your account</Link> at
            any time.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'rules',
    title: 'Fair play',
    body: (
      <>
        <p>Please do not:</p>
        <ul>
          <li>cheat, use bots or send false leaderboard results;</li>
          <li>
            copy, change, sell or share our games, or take them apart to get the
            code or art, unless the law allows it;
          </li>
          <li>
            attack our website, games or servers, or try to reach other people’s
            accounts;
          </li>
          <li>
            send so many automatic requests that you slow things down for
            others;
          </li>
          <li>use our games or website to break the law or harm anyone.</li>
        </ul>
        <p>
          If you break these rules, we may remove your results or close your
          online account. If you think we made a mistake, write to us and we
          will look at it again.
        </p>
      </>
    ),
  },
  {
    id: 'virtual-items',
    title: 'Coins, dog tags and other game items',
    body: (
      <p>
        Coins, dog tags, points, vehicles, guns and tools exist only inside the
        game. You earn them by playing. They have no value in real money, and
        you cannot sell them, swap them for money or move them to another
        player. We may change what they cost or do to keep the game fair.
      </p>
    ),
  },
  {
    id: 'payments',
    title: 'Payments',
    body: (
      <p>
        Right now this website sells nothing, and our games have nothing to buy
        with real money. If that changes, we will show the price and the refund
        rules before you pay, and update these terms.
      </p>
    ),
  },
  {
    id: 'changes-to-games',
    title: 'Updates and availability',
    body: (
      <>
        <p>
          We keep working on our games, so features, balance and content can
          change. You may need the newest version for online features. A game
          may not be available in every country or on every phone, and release
          dates on this website can change.
        </p>
        <p>
          Online features need an internet connection and can stop working for a
          while. If we ever close them for good, we will try to tell you first.
        </p>
      </>
    ),
  },
  {
    id: 'ownership',
    title: 'Who owns what',
    body: (
      <>
        <p>
          The games, website, names, logos, art, sound and code belong to us or
          to the people who let us use them. Some 3D models were made by other
          artists, who are named on the{' '}
          <Link href="/credits">credits page</Link>. Their own licences apply to
          those models.
        </p>
        <p>
          If you send us an idea or feedback, we may use it in our games without
          paying you. If you think something of ours uses your work without
          permission, write to us with the details.
        </p>
      </>
    ),
  },
  {
    id: 'stores',
    title: 'Google Play and the App Store',
    body: (
      <p>
        When you download a game from a store, the store’s own terms apply too.
        These terms are between you and us, not Google or Apple. They are not
        responsible for our games or for support. Apple and its subsidiaries may
        enforce these terms for games you download from the App Store.
      </p>
    ),
  },
  {
    id: 'links',
    title: 'Links to other websites',
    body: (
      <p>
        We link to other websites, such as the app stores and artists’ pages. We
        do not control them and are not responsible for what is on them.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Our responsibility to you',
    body: (
      <>
        <p>
          We work hard on our games, but we cannot promise that they will always
          work, have no mistakes or never lose your progress. As far as the law
          allows, we provide the games and website as they are.
        </p>
        <p>
          As far as the law allows, we are not responsible for losses we could
          not have expected, for losses caused by things outside our control, or
          for business losses.
        </p>
        <p>
          Nothing here takes away rights that the law gives you as a consumer,
          or limits responsibility that the law does not let us limit.
        </p>
      </>
    ),
  },
  {
    id: 'ending',
    title: 'Ending this agreement',
    body: (
      <p>
        You can stop at any time by deleting the games and, if you have one,
        your account. We may end this agreement if you seriously break these
        terms. The sections about ownership and responsibility still apply
        afterwards.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We may update these terms and will change the date at the top when we
        do. If a change is important, we will say so clearly before it starts.
        If you keep using the games or website after that, the new terms apply.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact and problems',
    body: (
      <p>
        If something is wrong, please write to <Email /> first. Most problems
        can be solved with a message. You can still use any legal options you
        have where you live.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      introduction="The rules for using this website and playing our games, in plain words."
      sections={sections}
      summary={[
        'Play our games for fun, and share your screenshots and videos.',
        'Do not cheat, copy our games or attack our servers.',
        'Coins and other game items have no value in real money.',
        'Under 18? Ask a parent or guardian first.',
        'These terms never take away your rights as a consumer.',
      ]}
      title="Terms of use"
      updated="2027-01-01"
    />
  );
}
