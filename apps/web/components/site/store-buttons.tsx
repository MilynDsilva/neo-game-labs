import type { Game } from '../../content/types';

const stores = [
  { icon: 'M5 3.5v17L20 12z', key: 'googlePlay', label: 'Google Play' },
  {
    icon: 'M10.6 3h2.8v9h4.1L12 17.8 6.5 12h4.1zM4 19h16v2.6H4z',
    key: 'appStore',
    label: 'App Store',
  },
] as const;

/** Links to the stores a game is live in, or says that it is coming. */
export function StoreButtons({ game }: Readonly<{ game: Game }>) {
  const live = stores.filter((store) => game.stores[store.key]);

  if (live.length === 0) {
    return (
      <p className="soon">
        <strong>Coming soon</strong> to Google Play and the App Store
      </p>
    );
  }

  return (
    <div className="row">
      {live.map((store) => (
        <a
          aria-label={`Get ${game.name} on ${store.label}`}
          className="store"
          href={game.stores[store.key]}
          key={store.key}
        >
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d={store.icon} fill="currentColor" />
          </svg>
          {store.label}
        </a>
      ))}
    </div>
  );
}
