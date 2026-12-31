'use client';

import { useState } from 'react';

import type { GameSection } from '../../content/types';

type PickerSection = Extract<GameSection, { kind: 'picker' }>;

export function Picker({ section }: Readonly<{ section: PickerSection }>) {
  const [index, setIndex] = useState(0);
  const option = section.options[index] ?? section.options[0];

  if (!option) return null;

  return (
    <section
      className={`picker pad split${section.tall ? ' tall' : ''}`}
      id={section.id}
      style={{ background: option.color }}
    >
      <img alt={option.image.alt} src={option.image.src} />
      <div className="stack">
        <h2>{section.title}</h2>
        <p aria-live="polite" className="big picker-text">
          {option.text}
        </p>
        <div className="row">
          {section.options.map((item, position) => (
            <button
              aria-pressed={position === index}
              key={item.name}
              onClick={() => setIndex(position)}
              type="button"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
