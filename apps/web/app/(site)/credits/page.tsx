import { ContentPage } from '../../../components/site/content-page';
import { deadCordonCredits } from '../../../content/credits';

export const metadata = {
  alternates: { canonical: '/credits' },
  description: 'The artists whose work appears in Neo Game Labs games.',
  title: 'Credits',
};

export default function CreditsPage() {
  return (
    <ContentPage
      introduction="Some of the 3D models in our games were made by other artists. Thank you to all of them."
      title="Credits"
    >
      <section>
        <h2>Dead Cordon</h2>
        <p>
          We changed these models for the game: we resized them, reduced their
          detail and gave the zombies new movements. CC BY models are used under
          the{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/">
            Creative Commons Attribution 4.0 licence
          </a>
          .
        </p>
        <ul>
          {deadCordonCredits.map((credit) => (
            <li key={credit.url}>
              <a href={credit.url}>{credit.title}</a> by {credit.artist} (
              {credit.licence})
            </li>
          ))}
        </ul>
      </section>
    </ContentPage>
  );
}
