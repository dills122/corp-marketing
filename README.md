# Lady International / Shwimp Studios

The Astro site for Shwimp Studios and Lady International.

## Development

Install dependencies:

```bash
npm ci
```

Start the local dev server:

```bash
npm run dev
```

Build the static site:

```bash
npm run build
```

Run Astro checks:

```bash
npm run check
```

Check the generated catalog, gallery, game directory and site links after a production build.

```bash
npm run build && node --test tests/catalog.test.mjs
```

Preview the production build locally:

```bash
npm run preview
```

To check the homepage organization list, open `/#ecosystem`. Hover over
Trenchcoat Holdings and then Baby Grand Amusements. Move the pointer away
and repeat with keyboard focus. The active row should show dark text on blue
for Trenchcoat or gold for Baby Grand, with an inset outline for keyboard focus.
The other row should stay readable on its dark background.

To check motion across pages, hover over a project link on `/projects/`,
a section link on `/open-source/`, and a company on `/org/`. Repeat with
Tab. Arrows should move in the direction they point, with the surrounding
layout staying still. With reduced motion enabled, arrows and artwork
should stay put and keyboard focus should remain visible.

Compare the section links on `/projects/`, `/open-source/` and `/games/`
at phone, tablet and desktop widths. The first label should line up with
the page title. The footer links should start under the footer heading.
On `/org/` and the individual company pages, both menus highlight Studio.

To check collection changes, open `/games/#library` and switch from All
collections to Holiday Game Jam and back. Repeat the switch. Only covers
that change position or appear should animate. Typing in Search games
should update results immediately. With reduced motion on, switch collections
again. Turning reduced motion off should leave the covers still until the
next collection change.

Open `/living-paintings/` and compare Dawn, At work and Later with the mouse
and arrow keys. The fence and footprints should change. Follow each room
link, then open a painting from each edition. These controls also work with
JavaScript disabled in browsers that support CSS `:has()`.

## Project Structure

```text
src/data/site.ts         Shared project catalog, organizations, and leadership
src/data/games.ts        Browser games, jam collections, previews, and play links
src/data/paintings.ts    Public paintings, direct scene links and paired studies
src/data/open-source.ts  Curated upstream contributions and verification date
src/styles/global.css    Site typography, section links, spacing and motion
src/styles/catalog.css   Shared Projects and Open Source header styles
src/pages/index.astro    Homepage markup and scoped styles
src/pages/projects/      Full current and archived project catalog
src/pages/games/         Games overview, searchable library, local play, and archive
src/pages/living-paintings/  Gallery and three moments from the featured work
public/games/            Optimized WebP covers and gameplay screenshots
public/paintings/        Local gallery stills and social preview
src/pages/open-source/   Open-source contributions and merged PR histories
src/pages/org/           Organization directory and division pages
public/og-image.jpg      Default social sharing image
public/favicon.svg       Site favicon
public/CNAME             GitHub Pages custom domain
docs/deployment.md       GitHub Pages deployment notes
```

## Updating content

Edit `src/data/site.ts` to update projects across the homepage, catalog, and
organization pages. Current entries with `featured: true` appear on the homepage
and under “In focus” in the catalog. Other current entries appear under “More
projects” and past entries appear in the archive. Keep release status separate
from development activity and check public repository evidence before adding projects or making availability
claims. The [September 2026 refresh notes](docs/content-refresh-2026-09.md) record
the sources and editorial decisions behind that update. The [October 2026 refresh
notes](docs/content-refresh-2026-10.md) cover the open-source page. The
[December 2026 refresh notes](docs/content-refresh-2026-12.md) cover the
holiday game jam. The [January 2027 refresh notes](docs/content-refresh-2027-01.md)
cover Living Paintings and the move to Baby Grand Amusements.

Set each organization’s `parent` to its immediate owner’s slug in
`src/data/site.ts`. Lady International is the root. Assign each project to one
operating division. The directory and organization pages include projects from
all subsidiaries, so Baby Grand Amusements projects also appear under Trenchcoat
Holdings and Lady International. The homepage uses the same parent links to
nest each subsidiary inside its owner’s entry.

Living Paintings counts as one featured project. Add verified works to
`src/data/paintings.ts` with WebP stills under `public/paintings/`.
Check each published scene fragment against the gallery README. The two
editions number their works differently. The first pair supplies the feature,
so update its three preview frames, introduction and sharing image together.

The [Shwimpcade arcade](https://baby-grand-amusements.github.io/shwimpcade/)
maintains its own [game list](https://github.com/Baby-Grand-Amusements/shwimpcade/blob/main/docs/games.md).
Check both the main list and The Lady’s Hour. The GitHub owner in
`src/data/games.ts` supplies the source and Pages origins across the site.

To add a browser game, choose its collection in `src/data/games.ts` and place
a WebP preview in `public/games/`. Give each game a unique, stable slug for
links like `/games/#shwimp-valley`. The `browserGame` helper defaults to a
Baby Grand Amusements repository and Pages site named after the slug. Pass
the repository and play path for shared sites. Use `teamJam` for builds under
`games/<Team>/`, preserving the case of the team directory. Verify both public URLs.

Add a jam to `jams` with its cover, description, games and optional public site.
Visitors can share a filter with `/games/?collection=lunch-break-jam#library`.
The `games` export is the original Holiday Game Jam. Its eight entries count
as one catalog project. The homepage and catalog shortcuts open
`/games/?collection=holiday-game-jam#library` directly. Other collections only
affect the Games page.

Local play uses existing catalog entries selected in `src/pages/games/index.astro`.
For archived game projects, set `phase: "past"` and `gameArchive: true` in
`src/data/site.ts`. Neither group contributes to the browser game count.

Edit `src/data/open-source.ts` to maintain verified upstream contributions.
Totals, the homepage preview, and the RSS feed at `/feed.xml` derive from that
curated data. Feed readers use contribution URLs as permanent item identifiers
and merge dates as publication dates. `src/layouts/BaseLayout.astro` renders
metadata and structured data. The sitemap is generated at `/sitemap.xml`.

## Deployment

The site deploys to GitHub Pages from `main` using `.github/workflows/deploy.yml`.

The intended custom domain is:

```text
shwimp.studio
```

If the final domain changes, update both:

- `astro.config.mjs`
- `public/CNAME`

See [docs/deployment.md](docs/deployment.md) for DNS and GitHub Pages setup notes.
