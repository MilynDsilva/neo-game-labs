export type Picture = Readonly<{ alt: string; src: string }>;

/** A short release note. The newest note goes first in each game. */
export type ReleaseNote = Readonly<{
  /** YYYY-MM-DD */
  date: string;
  image?: string;
  /** One line, used on the home page. */
  summary: string;
  title: string;
  changes: readonly Readonly<{ text: string; title: string }>[];
}>;

export type GameSection =
  /** One big picture with buttons that switch it. */
  | Readonly<{
      kind: 'picker';
      id: string;
      navLabel: string;
      title: string;
      /** Shows tall pictures, such as people, larger. */
      tall?: boolean;
      options: readonly Readonly<{
        /** Background colour. Text on it is dark. */
        color: string;
        image: Picture;
        name: string;
        text: string;
      }>[];
    }>
  /** Cards with a picture, a name and a line of text. */
  | Readonly<{
      kind: 'cards';
      id: string;
      navLabel: string;
      title: string;
      introduction?: string;
      /** 'contain' shows a cut-out picture whole; 'cover' fills the card. */
      fit?: 'contain' | 'cover';
      items: readonly Readonly<{
        color?: string;
        image: string;
        text: string;
        title: string;
      }>[];
    }>
  /** A dark band of cut-out pictures. */
  | Readonly<{
      kind: 'strip';
      id: string;
      label: string;
      items: readonly Readonly<{ image: string; title: string }>[];
    }>;

export type Game = Readonly<{
  slug: string;
  name: string;
  genre: string;
  /** Two short sentences at most: used on panels and in search results. */
  summary: string;
  tagline: string;
  /** Used only when the game is first in the list. */
  headline: string;
  icon: Picture;
  /**
   * Panel on the home and games pages. It shows the icon unless you give
   * see-through pictures: `cutout` (shown whole), `bust` (fills the panel, cut
   * off at the bottom) or `lineup` (several people).
   */
  panel: Readonly<{
    background: string;
    color: string;
    cutout?: Picture;
    bust?: Picture;
    lineup?: readonly Picture[];
  }>;
  /**
   * The wide picture behind the title card. `position` is the part to keep in
   * view. The card covers the left side, so set `shift` when the subject is in
   * the middle: it moves the picture to the right.
   */
  hero: Picture & Readonly<{ position?: string; shift?: boolean }>;
  /** Leave a store out until the game is live there. */
  stores: Readonly<{ appStore?: string; googlePlay?: string }>;
  /** Shown beside the download buttons, such as "Version 1.0.2, 84 MB". */
  release?: string;
  sections: readonly GameSection[];
  notes: readonly ReleaseNote[];
}>;
