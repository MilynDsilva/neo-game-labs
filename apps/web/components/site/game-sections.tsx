import type { GameSection } from '../../content/types';
import { Picker } from './picker';

export function GameSections({
  sections,
}: Readonly<{ sections: readonly GameSection[] }>) {
  return sections.map((section) => {
    if (section.kind === 'picker') {
      return <Picker key={section.id} section={section} />;
    }

    if (section.kind === 'strip') {
      return (
        <section
          aria-label={section.label}
          className="strip"
          id={section.id}
          key={section.id}
        >
          {section.items.map((item) => (
            <figure key={item.title}>
              <img alt="" loading="lazy" src={item.image} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </section>
      );
    }

    return (
      <section className="pad" id={section.id} key={section.id}>
        <h2>{section.title}</h2>
        {section.introduction ? (
          <p className="big">{section.introduction}</p>
        ) : null}
        <div className="cards">
          {section.items.map((item) => (
            <article className="card" key={item.title}>
              <img
                alt=""
                className={section.fit === 'contain' ? 'whole' : undefined}
                loading="lazy"
                src={item.image}
                style={item.color ? { background: item.color } : undefined}
              />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  });
}
