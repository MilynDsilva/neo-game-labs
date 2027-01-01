import type { ReactNode } from 'react';

import { formatDate } from '../../content/games';
import { ContentPage } from './content-page';

export type LegalSection = Readonly<{
  body: ReactNode;
  /** Used in links, such as /privacy#delete. Do not change it later. */
  id: string;
  title: string;
}>;

type LegalPageProperties = Readonly<{
  introduction: string;
  sections: readonly LegalSection[];
  /** The main points, one line each. */
  summary: readonly string[];
  title: string;
  /** YYYY-MM-DD. Change it whenever the text changes. */
  updated: string;
}>;

/** A long policy page: the main points, a list of contents, then the text. */
export function LegalPage({
  introduction,
  sections,
  summary,
  title,
  updated,
}: LegalPageProperties) {
  return (
    <ContentPage introduction={introduction} title={title}>
      <p className="small">
        Last updated: <time dateTime={updated}>{formatDate(updated)}</time>
      </p>
      <section aria-labelledby="in-short" className="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          {summary.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
      <nav aria-label="On this page" className="contents">
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>
      {sections.map((section) => (
        <section id={section.id} key={section.id}>
          <h2>{section.title}</h2>
          {section.body}
        </section>
      ))}
    </ContentPage>
  );
}

export function Email() {
  return <a href="mailto:admin@neogamelabs.com">admin@neogamelabs.com</a>;
}
