# Living Paintings and Baby Grand Amusements

The January 1, 2027 UTC review brings the catalog to 55 projects. The site
lists only projects with public repositories. Each gallery work and browser
game also has a public viewing or play link. The lists are curated in source
and require no GitHub credentials at build time.

## Living Paintings

[Living Paintings](../src/pages/living-paintings/index.astro) leads the
homepage and counts as one Shwimp Studios project. The gallery has 31 works.
The three stills at the top show one of those works at different moments.

| Group | Works | Public sources |
| --- | ---: | --- |
| Street views | 5 | [Library Street](https://github.com/dills122/library-street), [Punxsutawney, 1953](https://github.com/dills122/punxsutawney-1953), [Capitol Park from the David Stott](https://github.com/dills122/capitol-park), [Capitol Park, Detroit](https://github.com/dills122/capitol-park-detroit) and [Open All Night](https://github.com/dills122/open-all-night) |
| People Watching | 6 | [People Watching](https://github.com/dills122/people-watching) has a separate fragment for each scene. The corner café appears on the homepage. |
| Paired studies | 20 | The [Codex edition](https://github.com/dills122/living-paintings) and [Claude edition](https://github.com/dills122/living-paintings-claude) each have ten works. Pairs match on artistic tradition. |

The stills come from the public projects. Street views use the README images
and People Watching uses `site/pictures/`. The studies use the Codex
`scenes/eNN/evidence/during.png` and Claude `gallery/stills/eNN.jpg` files.
The featured study, Where the Snow Stops, also uses the Codex E02 before
and after frames. The site serves local WebP previews and links to the live
paintings, so opening the index does not start 31 simulations.

## Games

The [Baby Grand Amusements organization](https://github.com/Baby-Grand-Amusements)
hosts [Shwimpcade](https://baby-grand-amusements.github.io/shwimpcade/).
Its [public list](https://github.com/Baby-Grand-Amusements/shwimpcade/blob/main/docs/games.md)
has 54 main arcade entries. The Lady’s Hour adds two distinct titles,
There, There and May I Be Excused? The other three appear on both lists.

The studio directory keeps the original 31 anchors, including the eight
Holiday Game Jam games. Five new standalone games and 20 more jam games
bring the total to 56. The new covers come from Shwimpcade’s
`public/art/large/` and `public/art/` directories. Artwork retains its
original terms.

| Collection | Games | Destination |
| --- | ---: | --- |
| Standalone | 15 | Individual Pages sites |
| Holiday Game Jam | 8 | Individual Pages sites, grouped as one project in the catalog |
| [One More Turn](https://baby-grand-amusements.github.io/one-more-turn-game-jam/) | 5 | Case-sensitive team folders |
| [Floppy Disk Game Jam](https://baby-grand-amusements.github.io/floppy-disk-game-jam/) | 8 | Case-sensitive team folders |
| [Shwimp for Mayor](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/) | 7 | Case-sensitive team folders, including [One (1) Adult](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/games/Toaster/) on Trenchcoat’s page |
| [Boxing Day](https://baby-grand-amusements.github.io/boxing-day-game-jam/) | 4 | Individual game folders |
| [Lunch Break](https://baby-grand-amusements.github.io/lunch-break-jam/) | 5 | Individual game folders |
| [512-byte Game Jam](https://baby-grand-amusements.github.io/512-byte-game-jam/game-jam/web/) | 4 | Three disks share a picker. [Core Dump](https://baby-grand-amusements.github.io/512-byte-game-jam/core-dump/web/) has its own build. |

The audit checked all 13 generated HTML pages. All 98 distinct game-related
HTTP destinations returned 200 without redirects, including 54 distinct
play URLs. We also checked page titles and the
[Sandtable setup heading](https://github.com/Baby-Grand-Amusements/sandtable#technical-preview).
Sandtable remains a local preview. [Sportsball 9000](https://github.com/Shrimpworks/sportsball-9000)
still lives at Shrimpworks. [Random Dungeon Creator](https://github.com/dills122/Random-Dungeon-Creator)
and [Pokemon FS](https://github.com/dills122/Pokemon-FS) still live on the
personal account. The website keeps those source links outside the hosted library.

## Other catalog changes

[Reef v2](https://github.com/Shrimpworks/reef-v2) is the focus of current
Reef development. The institutional simulator handles order intake and
matching. Post-trade processing is still in design. Bot Arena remains
invite-only and will become a separate project. The existing Reef entry
keeps its anchor, v1 links and Reef Records archive.

[Tadpole](https://github.com/dills122/tadpole) moves from the homepage to
“More projects” as development winds down. The early alpha and release links
remain available. The studio recommends [clove](https://github.com/pierre-borckmans/clove)
for new worktrees and plans to switch to it. The recommendation stays with
Tadpole, which remains outside the archive for now.

[Ordinary Hours](https://github.com/dills122/ordinary-hours) is a release
candidate with a [ferry simulation](https://dills122.github.io/ordinary-hours/).
[Playroom Studio](https://github.com/dills122/playroom-studio) and
[Visualizer](https://github.com/dills122/visualizer) run in the browser.
[Playroom](https://github.com/dills122/playroom) has new workshop and setup
links. Baby Grand’s [Scorecade](https://github.com/Baby-Grand-Amusements/scorecade)
is a scoreboard library in beta. [Tiny Tongues](https://github.com/Baby-Grand-Amusements/tiny-tongues)
is a programming language contest. Both appear in the catalog and stay
outside the browser game count.
