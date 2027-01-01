# December 2026 catalog and holiday game jam

On December 26, 2026, the catalog listed 48 projects across four divisions.
Ten were featured, 21 were in the wider collection and 17 were archived.

## December 28 organization update

Lady International directly owns Shwimp Studios, Shrimpworks, Wimpy Productions,
Noodle Ventures and Trenchcoat Holdings. Trenchcoat owns Baby Grand Amusements,
the fifth operating division. The arcade lease and Serena’s promotion are part
of the studio’s fictional backstory.

[Shwimpcade](https://baby-grand-amusements.github.io/shwimpcade/) joins the wider collection,
bringing the catalog to 49 projects. Baby Grand has four current entries
(Shwimpcade, Holiday Game Jam, Sandtable and Sportsball 9000) and two archived
entries (Random Dungeon Creator and Pokemon FS). Its parents show the same work
without adding duplicate catalog entries. The studio still curates 31 browser
games here. The arcade maintains its own full list.

Trenchcoat’s board portrait comes from the [Shwimp for Mayor Game Jam](https://github.com/Baby-Grand-Amusements/shwimp-for-mayor-game-jam/blob/main/images/crew.webp)
and links to [One (1) Adult](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/games/Toaster/).
Baby Grand uses [The Ninth Life cover from Shwimpcade](https://github.com/Baby-Grand-Amusements/shwimpcade/blob/main/public/art/hero.webp).
The artwork retains the terms of the original games.

## Editorial choices

The [public profile](https://github.com/dills122/dills122#readme) identifies
Capsule, Tadpole, Sandtable and Reef as the main projects. Tadpole leads the
homepage, followed by Reef and Playroom. The Holiday Game Jam appears fourth
with a shortcut beside “Studio highlights”. Session Chat comes next, followed
by Footy Stats and its data library, Footy Data Kit. Capsule, Sandtable and Kyn
complete the list. The catalog’s “In focus” section uses the same order.
Waves and Independent Reviewer remain in “More projects”. Neither a quiet
repository nor an omitted homepage slot establishes that work has stopped.

The [Capsule experiments archive](https://github.com/Shrimpworks/capsule-experiments#readme)
preserves completed feasibility tests. Capsule Orchestrator was already described
as shelved and now carries that label. Package Spelunker remains exploratory,
with no commitment to further development. Only public projects are listed.

The studio also selected [Veritas](https://github.com/dills122/veritas-ai.md)
for the Shrimpworks archive and [Excelium](https://github.com/dills122/excelium)
for the Noodle Ventures archive. [Reef Records](https://github.com/dills122/reef-records)
is a supporting archive linked directly from Reef.

## What visitors can try

| Project | Public evidence and scope |
| --- | --- |
| [Playroom](https://dills122.github.io/playroom/) | Featured under Shrimpworks. The [npm registry](https://registry.npmjs.org/playroom-theme/0.4.0) confirms the 0.4.0 release. The workshop includes an [installation guide](https://dills122.github.io/playroom/#setup) and a [demo gallery](https://dills122.github.io/playroom/gallery/). |
| [Tadpole](https://github.com/dills122/tadpole#readme) | Early alpha for Apple silicon Macs. APFS clones share tracked files across Git worktrees. |
| [Capsule](https://github.com/Shrimpworks/capsule-corp#where-the-product-stands) | The repository’s internal alpha supports offline rehearsals. Installed approval and guest execution are still blocked. The project README takes precedence over the shorter profile summary. |
| [Reef](https://github.com/dills122/reef#readme) | Order handling and replay in a simulator. Retained the invitation requirement for Bot Arena. |
| [Sandtable](https://github.com/Baby-Grand-Amusements/sandtable#technical-preview) | Three turns of the original Race to the Wells scenario, locally in one browser. The live map and result screen are unfinished. |
| [Sportsball 9000](https://github.com/Shrimpworks/sportsball-9000#play) | Local setup for desktop Chromium. Listed separately from hosted games. |
| [Kyn](https://dills122.github.io/kyn/upgrade/) | Version 0.2.0 requires version 3 configuration. Link to the WinGet directory so visitors can see available versions. |
| [Session Chat](https://github.com/dills122/session-chat#two-computer-test) | Open protocol work and experimental RC10 terminal builds for synthetic data. |
| [ask-formly](https://github.com/dills122/ask-formly/releases/tag/v0.1.0-rc.1) | Packaged release candidate with a defined library scope. |
| [WAP Labs](https://github.com/dills122/wap-labs#readme) and [wtls-lab](https://github.com/dills122/wtls-lab#readme) | Distinguish the simulator, source-built Waves browser and separate research lab. |
| [Footy Data Kit](https://github.com/dills122/footy-data-kit/releases/tag/v1.5.0) and [Footy Stats](https://github.com/dills122/footy-stats#readme) | The data release includes league tables and club metadata. The site supports rivalry comparisons and shareable views. |
| [Forage](https://github.com/dills122/forage/blob/main/docs/README.md) | Staging redirects to a sign-in page. The documented production URL returned 404. Retained local setup via GitHub. |

## Games

The [Games page](../src/pages/games/index.astro) lists 31 browser games.
Ten are standalone and 21 belong to four jam collections. Each game has its
own anchor, preview, play link and GitHub link. The three favorites at the top
link directly to Uninstall Wizard, Shwimp Valley and Pulse Drive. They keep
their original collections and count once each. The original Holiday Game Jam
still counts once in the catalog and retains its eight anchors, including
`successmaker-computer-lab` for Violet Computer Lab. Sandtable and Sportsball
9000 have a separate section for local setup.

| Collection | Games | Play links |
| --- | ---: | --- |
| Standalone | 10 | Each game opens its own GitHub Pages site. [Frostwick](https://github.com/Baby-Grand-Amusements/frostwick-play) links to the public build. |
| Holiday Game Jam | 8 | Each game opens its own site, as before. |
| [Boxing Day Game Jam](https://github.com/Baby-Grand-Amusements/boxing-day-game-jam#readme) | 4 | Individual game paths under the jam site. |
| [Lunch Break Jam](https://github.com/Baby-Grand-Amusements/lunch-break-jam#readme) | 5 | Individual game paths under the jam site. |
| [512-byte Game Jam](https://github.com/Baby-Grand-Amusements/512-byte-game-jam#readme) | 4 | The four games, including the warm-up Core Dump, share a [disk picker](https://baby-grand-amusements.github.io/512-byte-game-jam/game-jam/web/). |

All 28 distinct play URLs and the Boxing Day and Lunch Break landing pages
returned HTTP 200. Only public repositories appear in the [game list](../src/data/games.ts).

[Random Dungeon Creator](https://github.com/dills122/Random-Dungeon-Creator)
is a 2017 Python prototype. Its [unfinished dungeon generator](https://github.com/dills122/Random-Dungeon-Creator/blob/master/Main.py)
is listed in the Games archive with a source link. It counts separately in
the project archive and does not add a ninth game to the jam.

The Holiday Game Jam previews come from the games’ own documentation. Shwimp Valley uses
[cover.jpg](https://github.com/Baby-Grand-Amusements/shwimp-valley/blob/main/docs/images/cover.jpg)
and [village.jpg](https://github.com/Baby-Grand-Amusements/shwimp-valley/blob/main/docs/images/village.jpg).
Nothing There uses its
[cover](https://github.com/Baby-Grand-Amusements/nothing-there/blob/main/docs/images/cover.jpg).
The other six use `docs/gameplay.png` from the corresponding repository.
The new previews use the public games’ README artwork and gameplay images.
The Boxing Day and Lunch Break covers and individual entries come from the
two jam repositories’ `docs/images/` directories. Frostwick and the 512-byte
games use screenshots captured from their public builds. The site serves the
WebP files locally and links out to gameplay.

## Open source

Checked the curated list against public, merged upstream pull requests by
`dills122` outside the personal account and Shrimpworks. The three
[October exclusions](content-refresh-2026-10.md#contribution-selection) still
apply. [LLRT #1841](https://github.com/awslabs/llrt/pull/1841) merged on October
26 UTC, bringing the page and RSS feed to 28 verified entries. All selected
titles, URLs, authors and UTC merge dates matched GitHub.
