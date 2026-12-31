import type { Game } from '../types';

const art = (name: string) => `/site/house-of-alibis/${name}.webp`;

export const houseOfAlibis: Game = {
  slug: 'house-of-alibis',
  name: 'House of Alibis',
  genre: 'Detective game',
  headline: 'Everyone has an alibi.',
  tagline:
    'Search the house, find the lie, and accuse the killer with two clues that prove it.',
  summary:
    'Somebody in this house is lying. Search the rooms, ask five people, and prove who did it.',
  icon: {
    alt: 'A magnifying glass held over a big house at night',
    src: art('icon'),
  },
  panel: {
    background: '#1f7a5c',
    color: '#ffffff',
    lineup: [
      { alt: 'The wife', src: art('wife') },
      { alt: 'The friend', src: art('friend') },
      { alt: 'The brother', src: art('brother') },
      { alt: 'The chef', src: art('chef') },
      { alt: 'The maid', src: art('maid') },
    ],
  },
  hero: {
    alt: 'The house at night with every window lit',
    position: '66% 50%',
    src: art('exterior'),
  },
  stores: {},
  // Never hint at who did it here: no killers, no key clues.
  sections: [
    {
      kind: 'picker',
      id: 'suspects',
      navLabel: 'Suspects',
      title: 'Who was in the house that night?',
      tall: true,
      options: [
        {
          color: '#8fd3f5',
          image: { alt: 'The wife, in a green sari', src: art('wife') },
          name: 'The wife',
          text: 'She was married to the man in the study.',
        },
        {
          color: '#c9f26b',
          image: { alt: 'The friend, in a green jacket', src: art('friend') },
          name: 'The friend',
          text: 'The owner’s friend and business partner.',
        },
        {
          color: '#ffd9a0',
          image: { alt: 'The brother, in a red shirt', src: art('brother') },
          name: 'The brother',
          text: 'The owner’s younger brother.',
        },
        {
          color: '#f7b6dc',
          image: { alt: 'The chef, in a red apron', src: art('chef') },
          name: 'The chef',
          text: 'He cooks for the family.',
        },
        {
          color: '#cbbcff',
          image: { alt: 'The maid, in a white apron', src: art('maid') },
          name: 'The maid',
          text: 'She looks after the house.',
        },
      ],
    },
    {
      kind: 'strip',
      id: 'tools',
      label: 'Your detective tools',
      items: [
        { image: art('magnifying-glass'), title: 'Magnifying glass' },
        { image: art('uv-torch'), title: 'UV torch' },
        { image: art('fingerprint-kit'), title: 'Fingerprint kit' },
        { image: art('clue-detector'), title: 'Clue detector' },
      ],
    },
    {
      kind: 'cards',
      id: 'cases',
      navLabel: 'Cases',
      title: 'Three cases to solve',
      items: [
        {
          image: art('study'),
          text: 'A death in the study while the lights were out.',
          title: 'The Night of the Power Cut',
        },
        {
          image: art('living'),
          text: 'A family party, and a death in the night.',
          title: 'The Birthday Night',
        },
        {
          image: art('exterior'),
          text: 'An art collector, found on the lawn at dawn.',
          title: 'The Morning in the Garden',
        },
      ],
    },
  ],
  notes: [
    {
      date: '2026-12-31',
      image: art('study'),
      summary: 'Every suspect now has a voice.',
      title: 'Three full cases',
      changes: [
        {
          text: 'The Birthday Night and The Morning in the Garden join the first case.',
          title: 'Two more cases',
        },
        {
          text: 'Every suspect talks, and there is music in the house.',
          title: 'Voices and music',
        },
        {
          text: 'People wear different clothes each time you start a case.',
          title: 'A change of clothes',
        },
      ],
    },
    {
      date: '2026-12-30',
      image: art('living'),
      summary: 'The Night of the Power Cut is ready to solve.',
      title: 'The first case',
      changes: [
        {
          text: 'The Night of the Power Cut can be played from the first question to the final accusation.',
          title: 'Start to finish',
        },
      ],
    },
  ],
};
