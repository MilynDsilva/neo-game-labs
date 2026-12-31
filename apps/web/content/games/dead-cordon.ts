import type { Game } from '../types';

const art = (name: string) => `/site/dead-cordon/${name}.webp`;

export const deadCordon: Game = {
  slug: 'dead-cordon',
  name: 'Dead Cordon',
  genre: 'Zombie shooter',
  headline: 'Hold the street.',
  tagline: 'Aim for the head. Body shots only slow them down.',
  summary:
    'Zombies come out of the fog. You have four guns, ten waves and good aim.',
  icon: {
    alt: 'A black zombie shape with red eyes, arms raised',
    src: art('icon'),
  },
  panel: {
    background: '#e2bd55',
    color: '#17190f',
    bust: {
      alt: 'A zombie with red eyes reaching out',
      src: art('zombie-panel'),
    },
  },
  hero: {
    alt: 'A soldier facing zombies in a foggy street',
    position: '80% 30%',
    src: art('soldier'),
  },
  stores: {},
  sections: [
    {
      kind: 'picker',
      id: 'guns',
      navLabel: 'Guns',
      title: 'Four guns. You start with two.',
      options: [
        {
          color: '#e2bd55',
          image: { alt: 'Warden AR', src: art('gun-ar') },
          name: 'Warden AR',
          text: 'Assault rifle, 30 rounds. Good at most things.',
        },
        {
          color: '#ffb08a',
          image: { alt: 'Breacher 12', src: art('gun-shot') },
          name: 'Breacher 12',
          text: 'Shotgun, 6 shells. Best when they are far too close.',
        },
        {
          color: '#b9dcae',
          image: { alt: 'Hush 9', src: art('gun-smg') },
          name: 'Hush 9',
          text: 'Quiet SMG, 36 rounds. Useful near a sleeping zombie.',
        },
        {
          color: '#a9d3e8',
          image: { alt: 'Longwatch', src: art('gun-long') },
          name: 'Longwatch',
          text: 'Sniper rifle, 5 rounds. Make each one count.',
        },
      ],
    },
    {
      kind: 'cards',
      id: 'zones',
      navLabel: 'Zones',
      title: 'Three zones, ten waves each',
      items: [
        {
          image: art('street'),
          text: 'A wide road, with cars for cover.',
          title: 'Main Street',
        },
        {
          image: art('metro'),
          text: 'A tight platform and very little light.',
          title: 'Line 4 Station',
        },
        {
          image: art('docks'),
          text: 'A container maze. Clear Line 4 to open it.',
          title: 'North Docks',
        },
      ],
    },
  ],
  notes: [
    {
      date: '2026-12-28',
      image: art('horde'),
      summary: 'Let the sleeping zombie sleep.',
      title: 'Meet Twitch',
      changes: [
        {
          text: 'Twitch turns up on waves 5 to 9, asleep on his feet. A shot, a grenade or a careless step wakes him, and then he runs.',
          title: 'A new zombie',
        },
      ],
    },
    {
      date: '2026-12-25',
      image: art('street'),
      summary: 'New zombies, a boss, leaderboards and cloud save.',
      title: 'New horde, new street',
      changes: [
        {
          text: 'A burnt runner, a screamer that speeds up the others, and a mutant boss on wave 10.',
          title: 'New horde',
        },
        {
          text: 'Main Street and the Docks now have wrecked cars and barriers.',
          title: 'New street',
        },
        {
          text: 'Sign in with Google to keep your progress and see your rank in each zone.',
          title: 'Leaderboards and cloud save',
        },
      ],
    },
  ],
};
