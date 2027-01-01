import { games, gameSite, gameSource } from "./games";
import { featuredPainting, paintings } from "./paintings";

export const arcadeUrl = `${gameSite}/shwimpcade/`;

const organizations = [
  {
    name: "Lady International",
    slug: "lady-international",
    parent: null,
    accent: "reef",
    role: "Parent organization",
    description:
      "The parent organization for Shwimp Studios and the rest of the group.",
    overview:
      "Catherine chairs Lady International. Four divisions report to her directly. The fifth, Baby Grand Amusements, reports through Trenchcoat Holdings at her express request.",
  },
  {
    name: "Shwimp Studios",
    slug: "shwimp-studios",
    parent: "lady-international",
    accent: "trove",
    role: "Products",
    description:
      "Living paintings, web apps, football history and everyday tools.",
    overview:
      "Shwimp Studios builds for the web. Watch night fall over Detroit in Living Paintings, trace a club’s history with Footy Stats or visit the early mobile web with Waves.",
  },
  {
    name: "Shrimpworks",
    slug: "shrimpworks",
    parent: "lady-international",
    accent: "kyn",
    role: "Engineering",
    description:
      "Developer tools, AI coding workflows, libraries, and infrastructure.",
    overview:
      "Shrimpworks builds developer tools and libraries. Try out interface designs in Playroom, simulate a ferry crossing with Ordinary Hours or catch missing changes in a review with Kyn.",
  },
  {
    name: "Wimpy Productions",
    slug: "wimpy-productions",
    parent: "lady-international",
    accent: "media",
    role: "Publishing",
    description:
      "Documentation, blogs, datasets, and project publishing.",
    overview:
      "Wimpy Productions publishes the studio catalog, Dylan’s engineering notes and the historical league tables behind Footy Stats.",
  },
  {
    name: "Noodle Ventures",
    slug: "noodle-ventures",
    parent: "lady-international",
    accent: "venture",
    role: "Markets",
    description:
      "Market software, trading simulations, and finance-related research.",
    overview:
      "Noodle Ventures is building Reef v2 to simulate how an institutional trading venue handles orders, matches buyers and sellers, and processes trades.",
  },
  {
    name: "Trenchcoat Holdings",
    slug: "trenchcoat-holdings",
    parent: "lady-international",
    accent: "waves",
    role: "Holdings",
    description: "A holding company for certain assets, including Baby Grand Amusements.",
    overview:
      "When the arcade lease called for one adult signature, Catherine produced a trench coat. She took the bottom, Serena worked the sleeves and Cynthia wore the hat. The incorporation papers were already in the pocket.",
    portrait: {
      src: "/trenchcoat-board.webp",
      width: 800,
      height: 534,
      alt: "The three cats sharing a yellow trench coat at a press conference.",
      caption: "Board of directors, pictured in full.",
      link: {
        label: "Play One (1) Adult",
        href: `${gameSite}/shwimp-for-mayor-game-jam/games/Toaster/`,
      },
    },
  },
  {
    name: "Baby Grand Amusements",
    slug: "baby-grand-amusements",
    parent: "trenchcoat-holdings",
    accent: "trove",
    role: "Games",
    description: "The studio’s games, game jams and free browser arcade, Shwimpcade.",
    overview:
      "Baby Grand Amusements runs Shwimpcade and hosts the studio’s game jams. We named it after Serena, our intern, known around the office as The Baby. Catherine approved one quarter of funding. Serena batted it under the fridge. D.\u00a0Steele set every machine to free play.",
    portrait: {
      src: "/games/shwimpcade.webp",
      width: 1400,
      height: 788,
      alt: "Shwimp, Catherine and Serena on the rooftops of Port Marzipan.",
      caption: "The Ninth Life, now playing at Shwimpcade",
    },
  },
];

type Organization = (typeof organizations)[number];

function ancestorsOf(org: Organization) {
  const ancestors: Organization[] = [];
  while (org.parent) {
    const parent = organizations.find((item) => item.slug === org.parent);
    if (!parent || ancestors.includes(parent)) throw new Error(`Invalid parent for ${org.name}`);
    ancestors.unshift(parent);
    org = parent;
  }
  return ancestors;
}

export const ecosystem = organizations.map((org, index) => ({
  ...org,
  number: String(index + 1).padStart(2, "0"),
  ancestors: ancestorsOf(org),
  subsidiaries: organizations.filter((item) => item.parent === org.slug),
}));

export function projectsFor(org: (typeof ecosystem)[number]) {
  const divisions = ecosystem
    .filter((item) => item.slug === org.slug || item.ancestors.some((parent) => parent.slug === org.slug))
    .map((item) => item.name);
  return projects.filter((project) => divisions.includes(project.division));
}

export const projects = [
  {
    name: "Living Paintings",
    division: "Shwimp Studios",
    kicker: "A gallery that keeps time",
    summary:
      "Watch a ferry cut a path through the ice or take a seat across from an all-night café. Each painting runs in your browser. Come back later and see what changed while you were away.",
    status: "Live gallery",
    tone: "waves",
    phase: "current",
    featured: true,
    cover: featuredPainting.preview,
    links: [{ label: `Explore all ${paintings.length} paintings`, href: "/living-paintings/" }],
  },
  {
    name: "Reef",
    division: "Noodle Ventures",
    kicker: "Moving to Reef v2",
    summary:
      "All current work on Reef is focused on the institutional trading simulator in v2. It accepts and matches orders. We’re still designing what happens after a trade. The invite-only Bot Arena will become a separate project.",
    status: "In development",
    tone: "reef",
    phase: "current",
    featured: true,
    links: [
      { label: "Reef v2 on GitHub", href: "https://github.com/Shrimpworks/reef-v2" },
      { label: "Reef v1 site", href: "https://dills122.github.io/reef/" },
      { label: "Reef v1 source", href: "https://github.com/dills122/reef" },
      { label: "Bot Arena", href: "https://reef-arena-admin.shrimpworks.dev/" },
      { label: "Reef Records", href: "https://github.com/dills122/reef-records" },
    ],
  },
  {
    name: "Playroom",
    division: "Shrimpworks",
    kicker: "Build a web interface that feels like a classroom CD-ROM",
    summary:
      "Try out illustrated buttons and switches in the live workshop, pick a palette and copy the HTML and CSS. Install playroom-theme from npm for Tailwind CSS 4 or use the standalone stylesheet.",
    status: "Released",
    tone: "waves",
    phase: "current",
    featured: true,
    links: [
      { label: "Open workshop", href: "https://dills122.github.io/playroom/showcase/" },
      { label: "Demo gallery", href: "https://dills122.github.io/playroom/gallery/" },
      { label: "Install guide", href: "https://dills122.github.io/playroom/docs/components/#get-started" },
      { label: "GitHub", href: "https://github.com/dills122/playroom" },
    ],
  },
  {
    name: "Shwimpcade",
    division: "Baby Grand Amusements",
    kicker: "No quarters required",
    summary:
      "A free browser arcade in the spirit of the school computer lab. Pull a hotel heist in The Ninth Life, race an office chair through a closed mall or put your name on the leaderboard.",
    status: "Playable",
    tone: "trove",
    phase: "current",
    links: [
      { label: "Play at Shwimpcade", href: arcadeUrl },
      { label: "GitHub", href: `${gameSource}/shwimpcade` },
    ],
  },
  {
    name: "Holiday Game Jam",
    division: "Baby Grand Amusements",
    kicker: "Shwimp picked up a few holiday shifts",
    summary:
      "Drive a sleigh full of cats, fix a faulty confetti cannon or help Shwimp replace the Christmas dinner she ate. Alongside six games starring Shwimp, you’ll find a rhythm shooter and a trip back to the school computer lab in 2004.",
    status: "Playable",
    tone: "trove",
    phase: "current",
    featured: true,
    cover: "/games/shwimp-valley.webp",
    links: [{ label: `Browse all ${games.length} games`, href: "/games/?collection=holiday-game-jam#library" }],
  },
  {
    name: "Session Chat",
    division: "Shrimpworks",
    kicker: "A shared protocol for temporary conversations",
    summary:
      "Session Chat explores how two people could use different apps and delivery services for one encrypted conversation. An experimental terminal client lets you try invitations and messaging between two computers. Use test data only.",
    status: "Research",
    tone: "kyn",
    phase: "current",
    featured: true,
    links: [
      { label: "Project site", href: "https://dills122.github.io/session-chat/" },
      { label: "Terminal test", href: "https://github.com/dills122/session-chat/releases/tag/v0.1.0-rc.10" },
      { label: "GitHub", href: "https://github.com/dills122/session-chat" },
    ],
  },
  {
    name: "Footy Stats",
    division: "Shwimp Studios",
    kicker: "Follow a club up and down the English leagues",
    summary:
      "Look up a season’s final table, trace a club’s promotions and relegations, or compare two rivals over the years. Share a link to the exact teams and season you picked.",
    status: "Public site",
    tone: "trove",
    phase: "current",
    featured: true,
    links: [
      { label: "Website", href: "https://footy.dsteele.dev/" },
      { label: "Compare rivals", href: "https://footy.dsteele.dev/rivalries/" },
      { label: "Footy Data Kit", href: "https://github.com/dills122/footy-data-kit" },
      { label: "GitHub", href: "https://github.com/dills122/footy-stats" },
    ],
  },
  {
    name: "Footy Data Kit",
    division: "Wimpy Productions",
    kicker: "The league tables behind Footy Stats",
    summary:
      "Download English league tables as JSON or use the kit to collect and check results from Wikipedia season by season. The club records track name changes, mergers and successor teams.",
    status: "Released",
    tone: "trove",
    phase: "current",
    featured: true,
    links: [
      { label: "Download datasets", href: "https://github.com/dills122/footy-data-kit/releases" },
      { label: "Footy Stats", href: "https://footy.dsteele.dev/" },
      { label: "GitHub", href: "https://github.com/dills122/footy-data-kit" },
    ],
  },
  {
    name: "Capsule",
    division: "Shrimpworks",
    kicker: "Review a coding agent’s plan before it runs",
    summary:
      "Capsule’s internal alpha lets you rehearse a proposed JavaScript task offline with sample data. Approval and execution in a disposable environment on a Mac are still in development. Don’t use Capsule to isolate untrusted code.",
    status: "Internal alpha",
    tone: "kyn",
    phase: "current",
    featured: true,
    links: [
      { label: "Project site", href: "https://shrimpworks.github.io/capsule-corp/" },
      { label: "GitHub", href: "https://github.com/Shrimpworks/capsule-corp" },
      {
        label: "Security overview",
        href: "https://github.com/Shrimpworks/capsule-corp/blob/main/docs/SECURITY_OVERVIEW.md",
      },
      {
        label: "Work status",
        href: "https://github.com/Shrimpworks/capsule-corp/blob/main/docs/STATUS_LANGUAGE.md",
      },
    ],
  },
  {
    name: "Sandtable",
    division: "Baby Grand Amusements",
    kicker: "Two commanders, one browser",
    summary:
      "An unofficial adaptation of the 1979 wargame The Campaign for North Africa. Two players share a browser for three turns of Race to the Wells v2, an original scenario. The live map and results screen are still in progress.",
    status: "Technical preview",
    tone: "waves",
    phase: "current",
    featured: true,
    links: [
      { label: "GitHub", href: `${gameSource}/sandtable` },
      { label: "Run locally", href: `${gameSource}/sandtable#technical-preview` },
    ],
  },
  {
    name: "Sportsball 9000",
    division: "Baby Grand Amusements",
    kicker: "Five a side, 90 seconds on the clock",
    summary:
      "Pass, shoot or knock the ball loose in a browser arena. Take on the computer, watch two teams play each other or invite a friend with a room code. Run the game locally with a desktop keyboard and a Chromium browser.",
    status: "Source available",
    tone: "waves",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/Shrimpworks/sportsball-9000" }],
  },
  {
    name: "Scorecade",
    division: "Baby Grand Amusements",
    kicker: "A scoreboard for your own game",
    summary: "Add a name field, results screen and leaderboard with a web component. Keep scores in the browser or connect a shared board.",
    status: "Beta",
    tone: "trove",
    phase: "current",
    links: [{ label: "GitHub", href: `${gameSource}/scorecade` }],
  },
  {
    name: "Tiny Tongues",
    division: "Baby Grand Amusements",
    kicker: "How small can a language get?",
    summary: "Six competitors had 90 minutes to invent a programming language and squeeze its interpreter into as few bytes as possible. Try all six in the browser.",
    status: "Public site",
    tone: "trove",
    phase: "current",
    links: [
      { label: "Try the languages", href: `${gameSite}/tiny-tongues/` },
      { label: "GitHub", href: `${gameSource}/tiny-tongues` },
    ],
  },
  {
    name: "Ordinary Hours",
    division: "Shrimpworks",
    kicker: "A clock for living worlds",
    summary: "A JavaScript library for games and paintings. Give it a starting point, a seed and rules, then ask what happened at any time. Try clearing the fog in Little Harbour and see where the next ferry sails from.",
    status: "Release candidate",
    tone: "kyn",
    phase: "current",
    links: [
      { label: "Try Little Harbour", href: "https://dills122.github.io/ordinary-hours/" },
      { label: "GitHub", href: "https://github.com/dills122/ordinary-hours" },
    ],
  },
  {
    name: "Playroom Studio",
    division: "Shwimp Studios",
    kicker: "Draw a website you can play",
    summary: "Start with a blank page or remix a scene. Draw a fish, make it swim and give visitors a secret cave to drag it into. The editor runs in your browser.",
    status: "Public site",
    tone: "waves",
    phase: "current",
    links: [
      { label: "Open Studio", href: "https://dills122.github.io/playroom-studio/" },
      { label: "Gallery", href: "https://dills122.github.io/playroom-studio/gallery/" },
      { label: "GitHub", href: "https://github.com/dills122/playroom-studio" },
    ],
  },
  {
    name: "Visualizer",
    division: "Shwimp Studios",
    kicker: "A light show for your music",
    summary: "Drop a song into the browser and watch the shapes follow its beat and pitch. In desktop Chrome and Edge you can also use audio from another tab.",
    status: "Public site",
    tone: "media",
    phase: "current",
    links: [
      { label: "Open Visualizer", href: "https://dills122.github.io/visualizer/" },
      { label: "GitHub", href: "https://github.com/dills122/visualizer" },
    ],
  },
  {
    name: "Independent Reviewer",
    division: "Shrimpworks",
    kicker: "A second opinion on a code change",
    summary:
      "A command-line experiment in how models review code. One model reads the changes before it sees the author’s explanation. A fresh review challenges the findings, and the report records the evidence and cost.",
    status: "Research",
    tone: "kyn",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/dills122/independent-reviewer" }],
  },
  {
    name: "Trove",
    division: "Shwimp Studios",
    kicker: "Sort out your bookmarks",
    summary:
      "Trove finds duplicates in an imported bookmark file and helps you organize what’s left. It works locally and exports a new copy, leaving the original alone. You can also check for broken links.",
    status: "Prototype",
    tone: "trove",
    phase: "current",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/trove" },
      { label: "Website", href: "https://trove.dsteele.dev/" },
    ],
  },
  {
    name: "Kyn",
    division: "Shrimpworks",
    kicker: "Catch the files you forgot to update",
    summary:
      "Changed an API handler but forgot its test? Kyn checks related files against rules you write in YAML, locally or in CI. Release 0.2.0 requires version 3 configs. The upgrade guide walks through the switch.",
    status: "Released",
    tone: "kyn",
    phase: "current",
    featured: true,
    links: [
      { label: "GitHub", href: "https://github.com/dills122/kyn" },
      { label: "Website", href: "https://dills122.github.io/kyn/" },
      { label: "Upgrade guide", href: "https://dills122.github.io/kyn/upgrade/" },
      { label: "WinGet package", href: "https://github.com/microsoft/winget-pkgs/tree/master/manifests/d/DylanSteele/Kyn" },
    ],
  },
  {
    name: "Waves",
    division: "Shwimp Studios",
    kicker: "Browse the early mobile web",
    summary:
      "Waves is the desktop browser in WAP Labs. Its web simulator lets you step through the cards that made up a page on an early mobile phone. The project also includes a WAP gateway and a test lab. Desktop builds still require a source checkout.",
    status: "Pre-alpha",
    tone: "waves",
    phase: "current",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/wap-labs" },
      { label: "Project site", href: "https://dills122.github.io/wap-labs/" },
      { label: "Try the simulator", href: "https://dills122.github.io/wap-labs/simulator/" },
      { label: "Project Atlas", href: "https://dills122.github.io/wap-labs/atlas/" },
    ],
  },
  {
    name: "wtls-lab",
    division: "Shrimpworks",
    kicker: "How early mobile browsers talked to gateways",
    summary:
      "A Rust research tool for studying Wireless Transport Layer Security, the protocol used by early WAP devices. It displays a timeline of recorded exchanges so you can compare them with the behavior of period browsers in an isolated lab.",
    status: "Research",
    tone: "waves",
    phase: "current",
    links: [
      { label: "Project site", href: "https://dills122.github.io/wtls-lab/" },
      { label: "GitHub", href: "https://github.com/dills122/wtls-lab" },
    ],
  },
  {
    name: "Angular Usage Lookup",
    division: "Shrimpworks",
    kicker: "Check where an Angular component is used",
    summary:
      "Before a migration, give a coding agent a component name or selector. This skill traces templates, imports and indirect uses across Angular and Nx projects. It flags gaps in the search and leaves the code alone.",
    status: "Pilot release",
    tone: "kyn",
    phase: "current",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/angular-usage-lookup" },
      { label: "Release", href: "https://github.com/dills122/angular-usage-lookup/releases/tag/v0.1.0" },
    ],
  },
  {
    name: "ask-formly",
    division: "Shrimpworks",
    kicker: "Give coding agents a Formly reference",
    summary:
      "Coding agents can look up how Angular Formly handles things like validation or hidden fields and cite the sources. The packaged MCP server covers Formly 6.3.12 core and Material. Its default mode runs without a model of its own.",
    status: "Release candidate",
    tone: "kyn",
    phase: "current",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/ask-formly" },
      { label: "Release candidate", href: "https://github.com/dills122/ask-formly/releases/tag/v0.1.0-rc.1" },
    ],
  },
  {
    name: "Formly Contract",
    division: "Shrimpworks",
    kicker: "Describe a form so tools can work with it",
    summary:
      "Turns selected Angular Formly configurations into JSON describing the fields, rules and controls. Test authors and coding agents can inspect a form without loading the app. The packages haven’t shipped on npm.",
    status: "Pre-release",
    tone: "kyn",
    phase: "current",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/formly-contract" },
      { label: "Documentation", href: "https://dills122.github.io/formly-contract/" },
    ],
  },
  {
    name: "Package Spelunker",
    division: "Shrimpworks",
    kicker: "Look inside a package without running it",
    summary:
      "An experiment in tracing which copy of an installed package a project uses and what it exports. Broader repository analysis remains an idea. There’s no commitment to further development or a release.",
    status: "Exploratory",
    tone: "kyn",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/dills122/package-spelunker" }],
  },
  {
    name: "TMDb SDK",
    division: "Shrimpworks",
    kicker: "Movie data for Node.js apps",
    summary:
      "A published TypeScript library for The Movie Database, covering movies, people, companies, images, and credits. Responses are typed, and requests retry within a set limit when the service asks clients to slow down.",
    status: "Released",
    tone: "kyn",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/dills122/tmdb" }],
  },
  {
    name: "AI Central",
    division: "Shrimpworks",
    kicker: "Project instructions for coding agents",
    summary:
      "Shared instructions, skills, and setup tools for AI-assisted development. They cover planning, coding, and review while preserving instructions already in the project.",
    status: "Source available",
    tone: "kyn",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/dills122/ai-central" }],
  },
  {
    name: "Image Fingerprint",
    division: "Shrimpworks",
    kicker: "Compare images in Node.js or a browser",
    summary:
      "Our fork of image-hash, now a TypeScript library with several ways to fingerprint and compare images. Matching cropped images is still experimental. The browser playground lets you try the comparisons yourself.",
    status: "Source available",
    tone: "kyn",
    phase: "current",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/image-fingerprint" },
      { label: "Browser playground", href: "https://dills122.github.io/image-fingerprint/" },
    ],
  },
  {
    name: "NeDB Fork",
    division: "Shrimpworks",
    kicker: "NeDB for newer versions of Node.js",
    summary:
      "A maintained fork of the small JavaScript database NeDB. Version 2.x targets modern Node.js and keeps the existing callbacks and data-file format. Version 1.9.2 remains available for older runtimes.",
    status: "Source available",
    tone: "kyn",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/dills122/nedb" }],
  },
  {
    name: "Engineering Starters",
    division: "Shrimpworks",
    kicker: "Skip some of the project setup",
    summary:
      "Starter projects and container images for Angular, Tailwind, Material, and Rush. Reusable setup for the next project.",
    status: "Source available",
    tone: "kyn",
    phase: "current",
    links: [
      { label: "Angular starter", href: "https://github.com/dills122/angular-mat-tailwind-starter" },
      { label: "Rush base image", href: "https://github.com/dills122/rushjs-base-img" },
    ],
  },
  {
    name: "Forage",
    division: "Shwimp Studios",
    kicker: "Find that repo you starred",
    summary:
      "Forage imports your starred GitHub repositories so you can sort them into categories and find them again. It keeps the collection in your browser. You can run the prototype locally and export the results.",
    status: "Prototype",
    tone: "trove",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/dills122/forage" }],
  },
  {
    name: "Random Dungeon Creator",
    division: "Baby Grand Amusements",
    kicker: "A dungeon, one room at a time",
    summary:
      "This 2017 Python prototype gives each room a random mood and a resident monster. The part that joins the rooms into a dungeon was left unfinished.",
    status: "Archived",
    tone: "waves",
    phase: "past",
    gameArchive: true,
    links: [{ label: "View source", href: "https://github.com/dills122/Random-Dungeon-Creator" }],
  },
  {
    name: "Small App Archive",
    division: "Shwimp Studios",
    kicker: "Earlier small-app experiments",
    summary:
      "Older public experiments in tracking golf, receipt rewards, and editing Markdown in a browser.",
    status: "Archived",
    tone: "trove",
    phase: "past",
    links: [
      { label: "Puttr", href: "https://github.com/dills122/puttr" },
      { label: "Receipt Rack", href: "https://github.com/dills122/receipt-rack" },
      { label: "Marked", href: "https://github.com/dills122/Marked" },
    ],
  },
  {
    name: "Backbone Infrastructure",
    division: "Shrimpworks",
    kicker: "How the studio hosts its web apps",
    summary:
      "Terraform and Caddy configuration for hosting the studio’s web apps on DigitalOcean, with setup examples.",
    status: "Source available",
    tone: "kyn",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/dills122/backbone-infa" }],
  },
  {
    name: "Veritas",
    division: "Shrimpworks",
    kicker: "One set of instructions for several coding agents",
    summary:
      "Veritas turned a shared library of instructions and skills into project files for Codex, Claude Code and Kiro. Teams could preview the changes and check for local edits before syncing.",
    status: "Archived",
    tone: "kyn",
    phase: "past",
    links: [{ label: "GitHub", href: "https://github.com/dills122/veritas-ai.md" }],
  },
  {
    name: "Capsule Experiments",
    division: "Shrimpworks",
    kicker: "Early tests behind Capsule",
    summary:
      "An archive of the one-off tests and results that informed Capsule’s design. The active project lives in the separate Capsule repository.",
    status: "Archived",
    tone: "kyn",
    phase: "past",
    links: [{ label: "GitHub", href: "https://github.com/Shrimpworks/capsule-experiments" }],
  },
  {
    name: "Capsule Orchestrator",
    division: "Shrimpworks",
    kicker: "An earlier experiment in scheduled tasks",
    summary:
      "A shelved experiment in scheduling background tasks and controlling what they could execute.",
    status: "Shelved",
    tone: "kyn",
    phase: "past",
    links: [{ label: "GitHub", href: "https://github.com/dills122/capsule-orchestrator" }],
  },
  {
    name: "Corporate Marketing",
    division: "Wimpy Productions",
    kicker: "This website",
    summary:
      "The source for this site, including the project catalog, browser games directory and open-source contribution feed.",
    status: "Public site",
    tone: "trove",
    phase: "current",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/corp-marketing" },
      { label: "Website", href: "https://shwimp.studio/" },
    ],
  },
  {
    name: "Dylan Steele — Technical Writing",
    division: "Wimpy Productions",
    kicker: "Notes on building the projects",
    summary:
      "Dylan Steele’s personal site, with software engineering articles and notes on projects such as Reef.",
    status: "Public site",
    tone: "trove",
    phase: "current",
    links: [
      { label: "Website", href: "https://dsteele.dev/" },
      { label: "GitHub", href: "https://github.com/dills122/dev-landing" },
    ],
  },
  {
    name: "Blog",
    division: "Wimpy Productions",
    kicker: "Earlier posts and technical notes",
    summary:
      "An archive of personal posts, technical notes, and earlier experiments in publishing on the web.",
    status: "Archived",
    tone: "trove",
    phase: "past",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/Blog" },
      { label: "Website", href: "https://dills122.github.io/Blog/" },
    ],
  },
  {
    name: "Where My Cage At",
    division: "Shwimp Studios",
    kicker: "Where can you watch Nicolas Cage?",
    summary:
      "An app for finding where to stream, rent or buy Nicolas Cage films. You can run it locally and refresh the catalog from TMDb and JustWatch while the hosting setup is rebuilt.",
    status: "Rebuilding",
    tone: "waves",
    phase: "current",
    links: [
      { label: "GitHub", href: "https://github.com/dills122/where-my-cage-at" },
    ],
  },
  {
    name: "Work Nest",
    division: "Shwimp Studios",
    kicker: "An earlier task-management app",
    summary:
      "A prototype for organizing tasks, built with a Next.js interface and a separate NestJS service.",
    status: "Archived",
    tone: "trove",
    phase: "past",
    links: [
      { label: "Web repo", href: "https://github.com/dills122/work-nest" },
      { label: "API repo", href: "https://github.com/dills122/work-nest-api" },
    ],
  },
  {
    name: "Cardboard Crack",
    division: "Shwimp Studios",
    kicker: "Turn sports-card checklists into browsable data",
    summary:
      "A prototype for extracting information from sports-card checklist PDFs and exploring it in a web app.",
    status: "Archived",
    tone: "waves",
    phase: "past",
    links: [
      { label: "App repo", href: "https://github.com/dills122/cardboard-crack" },
      { label: "Parser repo", href: "https://github.com/dills122/checklist-parser" },
    ],
  },
  {
    name: "MTG Card Analyzer",
    division: "Shwimp Studios",
    kicker: "Identify Magic cards from a photo",
    summary:
      "Uses text recognition, image matching, and Scryfall data to identify Magic: The Gathering cards and their likely printings. It runs from the command line and can keep track of a local collection.",
    status: "Source available",
    tone: "waves",
    phase: "current",
    links: [{ label: "GitHub", href: "https://github.com/dills122/MTG-Card-Analyzer" }],
  },
  {
    name: "ShamWow",
    division: "Shrimpworks",
    kicker: "An experiment in removing personal information",
    summary:
      "An earlier C# experiment for finding and removing personally identifiable information from documents.",
    status: "Archived",
    tone: "kyn",
    phase: "past",
    links: [{ label: "GitHub", href: "https://github.com/dills122/ShamWow" }],
  },
  {
    name: "Patent View Tools",
    division: "Shrimpworks",
    kicker: "Explore historical US patent data",
    summary:
      "A TypeScript library and test app for accessing historical patent data through the USPTO Patent View API.",
    status: "Archived",
    tone: "kyn",
    phase: "past",
    links: [
      { label: "API repo", href: "https://github.com/dills122/patent-view-api" },
      { label: "App repo", href: "https://github.com/dills122/patent-view-app" },
    ],
  },
  {
    name: "WeasyPrint Tools",
    division: "Shrimpworks",
    kicker: "Use WeasyPrint from Node.js",
    summary:
      "Tools for turning HTML and URLs into PDFs with WeasyPrint. They support both CommonJS and ES modules and are checked against multiple WeasyPrint versions. A companion Docker service is also available.",
    status: "Source available",
    tone: "kyn",
    phase: "current",
    links: [
      { label: "Wrapper repo", href: "https://github.com/dills122/weasyprint-wrapper" },
      { label: "Docker repo", href: "https://github.com/dills122/weasyprint-docker" },
    ],
  },
  {
    name: "Tadpole",
    division: "Shrimpworks",
    kicker: "More Git worktrees on the same Mac",
    summary:
      "Tadpole’s early alpha uses APFS clones to save disk space across Git worktrees on Apple silicon Macs. We recommend clove for new worktrees and plan to switch to it ourselves. It can reuse installed dependencies and build caches.",
    status: "Winding down",
    tone: "kyn",
    phase: "current",
    links: [
      { label: "Try clove", href: "https://github.com/pierre-borckmans/clove" },
      { label: "GitHub", href: "https://github.com/dills122/tadpole" },
      { label: "Releases", href: "https://github.com/dills122/tadpole/releases" },
    ],
  },
  {
    name: "Snips",
    division: "Shrimpworks",
    kicker: "Keep code snippets handy",
    summary:
      "A small Node.js command-line app for saving and managing code snippets.",
    status: "Archived",
    tone: "kyn",
    phase: "past",
    links: [{ label: "GitHub", href: "https://github.com/dills122/Snips" }],
  },
  {
    name: "Excelium",
    division: "Noodle Ventures",
    kicker: "An early stock exchange prototype",
    summary:
      "Excelium explored how separate services could handle stock orders. The design used a broker to receive orders and a Redis queue to hold them for matching.",
    status: "Archived",
    tone: "reef",
    phase: "past",
    links: [{ label: "GitHub", href: "https://github.com/dills122/excelium" }],
  },
  {
    name: "Trading Tools",
    division: "Noodle Ventures",
    kicker: "Earlier market-data experiments",
    summary:
      "Older experiments with stocks, portfolios, and currency data that helped shape the studio’s later trading-simulator work.",
    status: "Archived",
    tone: "reef",
    phase: "past",
    links: [
      { label: "Trader tools", href: "https://github.com/dills122/trader-tools" },
      { label: "Stock Talk", href: "https://github.com/dills122/Stock-Talk" },
      { label: "Portfolio Manager", href: "https://github.com/dills122/Portfolio-Manager" },
      { label: "Currency rates", href: "https://github.com/dills122/currency-exchange-rates-app" },
    ],
  },
  {
    name: "P2P Test",
    division: "Shrimpworks",
    kicker: "An experiment in direct messaging between computers",
    summary:
      "A Go experiment for trying peer-to-peer messaging through an interactive command-line interface.",
    status: "Archived",
    tone: "kyn",
    phase: "past",
    links: [{ label: "GitHub", href: "https://github.com/dills122/p2p-test" }],
  },
  {
    name: "Utility Libraries",
    division: "Shrimpworks",
    kicker: "Small libraries from earlier projects",
    summary:
      "Libraries for rule evaluation, image hashing, and other shared application code.",
    status: "Archived",
    tone: "kyn",
    phase: "past",
    links: [
      { label: "Aries", href: "https://github.com/dills122/Aries" },
      { label: "Image Hash", href: "https://github.com/dills122/image-hash" },
    ],
  },
  {
    name: "Pokemon FS",
    division: "Baby Grand Amusements",
    kicker: "A command-line Pokémon experiment",
    summary:
      "An experimental game that turns navigating a computer’s files into a Pokémon adventure.",
    status: "Archived",
    tone: "waves",
    phase: "past",
    gameArchive: true,
    links: [{ label: "GitHub", href: "https://github.com/dills122/Pokemon-FS" }],
  },
  {
    name: "Stellar Archives",
    division: "Shwimp Studios",
    kicker: "Browse Star Wars information",
    summary:
      "An Angular app for exploring information from the public Star Wars API.",
    status: "Archived",
    tone: "waves",
    phase: "past",
    links: [{ label: "GitHub", href: "https://github.com/dills122/stellar-archives" }],
  },
];

export const leaders = [
  {
    name: "Catherine",
    alias: "The Lady / The Noodle",
    title: "Chairwoman, Lady International",
    image: "/Catherine",
    note:
      "Much of Catherine's professional history remains classified, sealed, or otherwise unavailable through conventional channels. Following a series of successful engagements throughout Eastern Europe, she accepted the role of Chairwoman at Lady International, where she provides strategic oversight, executive leadership, and occasional guidance on matters best left undocumented.",
  },
  {
    name: "D. Steele",
    alias: "Founder / Operator",
    title: "Founder, Shwimp Studios",
    image: "/venture-bro-newest",
    note:
      "Responsible for turning the organization's questionable ideas into working software, shaping the technical direction, and keeping the growing collection of projects moving from loose concept to usable thing.",
  },
  {
    name: "Cynthia",
    alias: "Shrimp / Wimpy / Shwimp",
    title: "Director of Product Instinct",
    image: "/Cynthia",
    note:
      "Cynthia's career was defined less by expertise and more by persistence. Although frequently confused about the details, she approached every challenge with confidence, enthusiasm, and a remarkable willingness to improvise. Many of the studio's ideas can be traced back to questions she probably should not have been asking, and her influence continues to be felt throughout the organization today.",
  },
  {
    name: "Serena",
    alias: "The Baby",
    title: "Intern, Shwimp Studios · Middle Management, Trenchcoat Holdings",
    image: "/Serena",
    note:
      "Serena joined the studio with no qualifications, no references, and the unanimous support of everyone who saw her face. She landed in middle management at Trenchcoat Holdings because Catherine was the strongest and Cynthia insisted on wearing the hat. The board has since named Baby Grand Amusements after her. Her probationary period remains in effect.",
  },
];
