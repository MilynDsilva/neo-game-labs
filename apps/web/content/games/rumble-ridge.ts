import type { Game } from '../types';

const art = (name: string) => `/site/rumble-ridge/${name}.webp`;

export const rumbleRidge: Game = {
  slug: 'rumble-ridge',
  name: 'Rumble Ridge',
  genre: 'Off-road racing',
  headline: 'Big wheels. Bigger jumps.',
  tagline:
    'Three laps, three rivals. Hit the ramps, fill your nitro and finish first.',
  summary:
    'Rumble Ridge is our off-road racer: 26 vehicles, seven tracks and a lot of mud.',
  icon: {
    alt: 'An orange monster truck with flames from its exhausts',
    src: art('icon'),
  },
  panel: {
    background: '#ff8a1f',
    color: '#2a1238',
    cutout: {
      alt: 'A flame-painted monster truck',
      src: art('monster-truck-panel'),
    },
  },
  hero: {
    alt: 'A flame-painted monster truck driving through a desert canyon',
    position: '48% 70%',
    shift: true,
    src: art('home'),
  },
  stores: {},
  sections: [
    {
      kind: 'picker',
      id: 'garage',
      navLabel: 'Garage',
      title: '26 vehicles, four ways to dress each one',
      options: [
        {
          color: '#8fd3f5',
          image: {
            alt: 'Monster truck, Stock version',
            src: art('monster-truck'),
          },
          name: 'Stock',
          text: 'Straight from the factory: red paint and clean chrome.',
        },
        {
          color: '#c9f26b',
          image: {
            alt: 'Monster truck, Neon version',
            src: art('monster-truck-neon'),
          },
          name: 'Neon',
          text: 'Purple paint with a green glow under the wheels.',
        },
        {
          color: '#ffd9a0',
          image: {
            alt: 'Monster truck, Nitro version',
            src: art('monster-truck-nitro'),
          },
          name: 'Nitro',
          text: 'A big blower on the hood and fire from the pipes.',
        },
        {
          color: '#f7b6dc',
          image: {
            alt: 'Monster truck, Max version',
            src: art('monster-truck-max'),
          },
          name: 'Max',
          text: 'Everything at once: blower, flames and glow.',
        },
      ],
    },
    {
      kind: 'strip',
      id: 'vehicles',
      label: 'Some of the vehicles',
      items: [
        { image: art('desert-buggy'), title: 'Desert buggy' },
        { image: art('race-truck'), title: 'Race truck' },
        { image: art('street-supercar'), title: 'Street supercar' },
        { image: art('rally-hatch'), title: 'Rally hatchback' },
        { image: art('dump-truck'), title: 'Dump truck' },
        { image: art('classic-rig'), title: 'Classic rig' },
      ],
    },
    {
      kind: 'cards',
      id: 'tracks',
      navLabel: 'Tracks',
      title: 'Seven tracks. Win races to open them all.',
      items: [
        {
          image: art('canyon'),
          text: 'Red rock and long jumps',
          title: 'Canyon Run',
        },
        {
          image: art('swamp'),
          text: 'Mud pits and a log bridge',
          title: 'Swamp Stomp',
        },
        {
          image: art('junk'),
          text: 'Scrap piles after dark',
          title: 'Junkyard Jam',
        },
        {
          image: art('snow'),
          text: 'Ice, and not much grip',
          title: 'Frostbite Pass',
        },
        {
          image: art('beach'),
          text: 'Soft sand and a shallow ford',
          title: 'Coconut Coast',
        },
        {
          image: art('city'),
          text: 'A crane beam that swings',
          title: 'Rebar Rush',
        },
        {
          image: art('volcano'),
          text: 'Falling rocks and lava',
          title: 'Magma Run',
        },
      ],
    },
  ],
  notes: [
    {
      date: '2026-12-28',
      image: art('snow'),
      summary: 'Snow, sand, a building site and a volcano.',
      title: 'Four new tracks',
      changes: [
        {
          text: 'Frostbite Pass, Coconut Coast, Rebar Rush and Magma Run join the race.',
          title: 'New places',
        },
        {
          text: 'Canyon Run, Swamp Stomp and Junkyard Jam have more to look at and more to hit.',
          title: 'Better old places',
        },
        {
          text: 'Spin any vehicle in 3D before you choose it.',
          title: 'A bigger garage',
        },
        {
          text: 'Sign in to save your garage and see your best times on every track.',
          title: 'Leaderboards',
        },
      ],
    },
  ],
};
