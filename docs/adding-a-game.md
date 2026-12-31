# Adding a game to the website

Each game is one file. Its page, its place on the home page, its release notes
and its sitemap entry all come from that file.

1. Put its pictures in `apps/web/public/site/<game>/`. Use `.webp`, at most
   about 1600 px wide.
2. Copy `apps/web/content/games/rumble-ridge.ts` to a new file, and change the
   details. `apps/web/content/types.ts` explains each field.
3. Add the game to the list in `apps/web/content/games.ts`. The first game in
   the list is the big one on the home page.
4. Run `pnpm --filter @neogamelabs/web test`. It finds missing pictures, wrong
   dates and wrong store links.

## Common changes

| To do this                | Change this                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| Add a release note        | Add it at the top of `notes` in the game's file                                          |
| Show the download buttons | Fill in `stores.googlePlay` or `stores.appStore`. Until then the page says "Coming soon" |
| Show the version and size | Fill in `release`, such as `Version 1.0.2, 84 MB`                                        |
| Feature another game      | Move it to the top of the list in `content/games.ts`                                     |
| Credit an artist          | Add them to `content/credits.ts`. This is required for CC BY models                      |

## The old store pages

`/account`, `/wallet`, `/library` and `/feedback` still work and are in
`app/(account)`, with their own layout and styles. They need the API. The public
pages do not link to them or use the API, and search engines are asked to skip
them.
