import { ContentPage } from '../../../components/site/content-page';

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
        <h2>Player support</h2>
        <p>
          For game and account assistance, include the game title and platform
          in the subject.
        </p>
        <a href="mailto:admin@neogamelabs.com">admin@neogamelabs.com</a>
      </section>
      <section>
        <h2>Business enquiries</h2>
        <p>For partnerships, publishing, and general studio enquiries:</p>
        <a href="mailto:admin@neogamelabs.com">admin@neogamelabs.com</a>
      </section>
    </ContentPage>
  );
}
