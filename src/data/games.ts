type Game = {
  slug: string;
  name: string;
  genre: string;
  summary: string;
  alt: string;
  image?: string;
};

function browserGame(game: Game, repo = game.slug, path = repo) {
  return {
    ...game,
    preview: `/games/${game.image ?? game.slug}.webp`,
    play: `https://dills122.github.io/${path}/`,
    source: `https://github.com/dills122/${repo}`,
  };
}

// The homepage and project catalog count only the original Holiday Game Jam.
export const games = [
  {
    slug: "shwimp-valley",
    name: "Shwimp Valley",
    genre: "Colony sim",
    summary: "Shwimp ate Christmas dinner a week early. Fish for shrimp, grow a few shrimp trees and put the other cats to work before anyone checks the barrel.",
    image: "village",
    alt: "Cats in a snowy village with cardboard houses and a castle.",
  },
  {
    slug: "shwimps-fix-it-shop",
    name: "Shwimp’s Fix-It Shop",
    genre: "Point and click",
    summary: "Dot’s confetti cannon quacks. Pip’s toaster needs a new spring. Take six machines apart at the workbench and see what happens when you press Test.",
    alt: "Dot brings a three-barreled confetti cannon to the repair counter.",
  },
  {
    slug: "shwimps-snow-taxi",
    name: "Shwimp’s Snow Taxi",
    genre: "Arcade",
    summary: "Eight cats need a ride home. Hitch their sleighs together and steer the whole train back to the lodge. A snowball can knock the last passenger loose.",
    alt: "Shwimp crossing a snowy village dotted with cats waiting for rides.",
  },
  {
    slug: "shwimps-midnight-bakery",
    name: "Shwimp’s Midnight Bakery",
    genre: "Time management",
    summary: "Ferry pastries from the ovens to the right customers, two at a time. The first dozen are at your own pace. The late rush gives you 35 seconds to serve 15 more.",
    alt: "Shwimp carries two pastries to the cats at the bakery counter.",
  },
  {
    slug: "shwimps-moving-company",
    name: "Shwimp’s Moving Company",
    genre: "Physics puzzle",
    summary: "Get a banana sofa through a doorway and onto the truck. Where you grab it matters, especially when there’s a piggy bank in the way.",
    alt: "Shwimp preparing to move a banana-shaped sofa out of an arcade.",
  },
  {
    slug: "nothing-there",
    name: "Nothing There",
    genre: "Ghost story",
    summary: "Spend a night tracking three ghosts through the house. In the morning, the family checks the pet camera. It caught everything Shwimp did and none of the ghosts.",
    alt: "Shwimp stares at a tiny ghost holding an elevator door open.",
  },
  {
    slug: "pulse-drive",
    name: "Pulse Drive",
    genre: "Rhythm shooter",
    summary: "Your ship fires on its own. Steer through the gaps, hit Pulse on the beat for a bigger blast and get ready for a boss every fourth wave.",
    alt: "A ship dodges a swarm of enemies above a neon track.",
  },
  {
    slug: "successmaker-computer-lab",
    name: "Violet Computer Lab",
    genre: "Classroom games",
    summary: "It’s January 2004 and it’s your turn on the classroom computer. Guide a turtle, solve sums in space and fill a sticker book across eight activities.",
    alt: "Five classroom activities and a sticker book full of awards.",
  },
].map((game) => browserGame(game));

const standalone = [
  {
    slug: "wrenlight",
    name: "Wrenlight",
    genre: "Turn-based RPG",
    summary: "The sun forgot to rise. Fly through three folk tales with a glowing wren and bring back embers to light the next night. Keyboard required.",
    alt: "A girl with a giant quill floats beside a tree hung with candles.",
  },
  {
    slug: "midnight-zoomies",
    name: "Shwimp’s Midnight Zoomies",
    genre: "Arcade",
    summary: "The mall is closed and Shwimp has an office chair. Steer around cleaning bots and knock over as many tuna towers as you can in 40 seconds.",
    alt: "Shwimp races past pinball bumpers in a neon arcade.",
  },
  {
    slug: "sketchy",
    name: "Sketchy",
    genre: "Comedy puzzle",
    summary: "Describe the thief to Doug, a police sketch artist who takes every word literally. Mention a beehive hairdo and he’ll draw the bees.",
    alt: "Doug poses beside a sketch with a beehive for hair.",
  },
  {
    slug: "frostwick-play",
    name: "Frostwick",
    genre: "Adventure RPG",
    summary: "Find Elder Bryn by the fire to begin The Longest Night, or head out of town to meet a merchant caravan and take a contract.",
    alt: "A snowy town square with a campfire, a decorated tree and a merchant stall.",
  },
  {
    slug: "operation-noodle",
    name: "Operation Noodle",
    genre: "Point and click",
    summary: "Join Catherine on three spy cases. Pick your first city, hunt down clues and collect passport stamps as Agent Noodle.",
    alt: "Catherine joins a fox and a pigeon onstage at the Vienna Opera House.",
  },
  {
    slug: "emotional-baggage",
    name: "Emotional Baggage",
    genre: "Comedy puzzle",
    summary: "The airport’s seven-kilo limit includes emotional baggage. Talk passengers through it or take the weight yourself, with help from Janet the beagle.",
    alt: "The airport X-ray machine reveals an anvil in a passenger’s luggage.",
  },
  {
    slug: "uninstall-wizard",
    name: "Uninstall Wizard",
    genre: "Interactive fiction",
    summary: "Remove Spell Castle from a school computer before the truck arrives. Glenn, the wizard who’s lived there for seven years, has other plans.",
    alt: "Glenn the wizard peers out of an old desktop setup window.",
  },
  {
    slug: "shwimps-thinking-town",
    name: "Shwimp’s Thinking Town",
    genre: "Learning games",
    summary: "Program a robot, find a lost duck and spot patterns at the bakery. Kids can take their time with 50 challenges across four neighborhoods.",
    alt: "Shwimp in a town square between a bakery, a robot lab and a factory.",
  },
  {
    slug: "please-hold-for-the-moon",
    name: "Please Hold for the Moon",
    genre: "Story puzzle",
    summary: "Connect nine callers on the night switchboard. A whale wants to hear the sea and someone needs the number for Yesterday.",
    alt: "A whale floats above the city behind the illuminated switchboard.",
  },
  {
    slug: "may-i-be-excused",
    name: "May I Be Excused?",
    genre: "Horror",
    summary: "Cut yourself loose while the family eats. Sit up straight when the cutlery goes quiet. Contains jump scares, flashing light, body horror and restraint.",
    alt: "A family watches from across a candlelit dinner table.",
  },
].map((game) => browserGame(game));

const boxingDay = [
  {
    slug: "coconuts-for-horses",
    name: "Coconuts for Horses",
    genre: "Sound design",
    summary: "It’s 1931. Give a silent film a soundtrack with a table full of junk, then listen to your work with a cinema full of people.",
    alt: "A black-and-white silent film plays in a crowded cinema.",
  },
  {
    slug: "wave-goodbye",
    name: "Wave Goodbye",
    genre: "Arcade",
    summary: "Steer a wave across the sea, collect stranded passengers and try to put them down gently when you reach land.",
    alt: "A wave carries boats and passengers across the ocean.",
  },
  {
    slug: "grave-misunderstanding",
    name: "Grave Misunderstanding",
    genre: "Comedy",
    summary: "Choose what goes into each grave. Skip forward 3,000 years to see what the archaeologists made of your decisions.",
    alt: "A museum exhibit presents a very unlikely king and his belongings.",
  },
  {
    slug: "acting-moon",
    name: "Acting Moon",
    genre: "Simulation",
    summary: "Fill in for the Moon. Drag yourself around a tiny planet to move the tides and light up the night.",
    alt: "A tiny planet surrounded by stars, with a boat on its surface.",
  },
].map((game) => browserGame(game, "boxing-day-game-jam", `boxing-day-game-jam/${game.slug}`));

const lunchBreak = [
  {
    slug: "frost-fair",
    name: "Frost Fair",
    genre: "Management",
    summary: "Keep a fair open for ten days on a frozen river. Every new stall brings in gold, but the ice has to hold the crowd.",
    alt: "Fairground stalls on a frozen river surrounded by holes in the ice.",
  },
  {
    slug: "thin-walls",
    name: "Thin Walls",
    genre: "Management",
    summary: "Take the night shift in a noisy boarding house. Get everyone to sleep by six or get the whole house singing.",
    alt: "A cutaway view of a boarding house full of restless guests.",
  },
  {
    slug: "parasol",
    name: "Parasol",
    genre: "City builder",
    summary: "One community depends on the sun. The other can’t touch it. Build a city where even the shadows double as roads.",
    alt: "Sunlit towers cast long shadows across a tiled town.",
  },
  {
    slug: "the-crease",
    name: "The Crease",
    genre: "Strategy",
    summary: "Two crowns want you to settle a border dispute. Draw a map for each ruler and decide where the two maps disagree.",
    alt: "Two rulers flank a parchment map divided into territories.",
  },
  {
    slug: "slack-water",
    name: "Slack Water",
    genre: "City builder",
    summary: "Build a coastal town that disappears at high tide. Each building has a second job when the water comes in.",
    alt: "A grid of small buildings and waterways fills a coastal map.",
  },
].map((game) => browserGame(game, "lunch-break-jam", `lunch-break-jam/${game.slug}`));

// All four disks use one public emulator. It has no per-disk URLs.
const disks = [
  {
    slug: "meet-me-halfway",
    name: "Meet Me Halfway",
    genre: "Arcade",
    summary: "The gold light hangs halfway between you and the red light chasing you. Swing it through the ring without getting caught.",
    alt: "A gold light suspended between blue and red lights above a ring.",
  },
  {
    slug: "halfway",
    name: "Halfway",
    genre: "Puzzle",
    summary: "Each move carries you halfway to a wall. Reach the gem in the hops you have left and steer clear of the mines.",
    alt: "Glowing tiles mark possible hops on a grid with a green gem.",
  },
  {
    slug: "mind-the-gap",
    name: "Mind the Gap",
    genre: "One button",
    summary: "Two trains enter a tunnel from opposite ends. Hit the brakes as late as you dare without letting them touch.",
    alt: "Two yellow trains approach a mountain tunnel at sunset.",
  },
  {
    slug: "core-dump",
    name: "Core Dump",
    genre: "Arcade",
    summary: "Turn a shield to block errors flying at the core from four directions. This was the warm-up for the jam.",
    alt: "A bright green core with a shield and incoming errors.",
  },
].map((game) => browserGame(game, "512-byte-game-jam", "512-byte-game-jam/game-jam/web"));

export const jams = [
  {
    id: "holiday-game-jam",
    name: "Holiday Game Jam",
    summary: "Six shifts with Shwimp, a rhythm shooter and a trip back to the school computer lab.",
    cover: "/games/shwimps-snow-taxi.webp",
    games,
  },
  {
    id: "boxing-day-game-jam",
    name: "Boxing Day Game Jam",
    summary: "Four AI agents each made a game in a day. Play them and award your own rosette.",
    site: "https://dills122.github.io/boxing-day-game-jam/",
    cover: "/games/boxing-day-game-jam.webp",
    games: boxingDay,
  },
  {
    id: "lunch-break-jam",
    name: "Lunch Break Jam",
    summary: "A city builder in ten minutes? Five games put big genres on a lunch break.",
    site: "https://dills122.github.io/lunch-break-jam/",
    cover: "/games/lunch-break-jam.webp",
    games: lunchBreak,
  },
  {
    id: "512-byte-game-jam",
    name: "512-byte Game Jam",
    summary: "Each game fits in a single boot sector. Pick a disk to run it in the browser emulator.",
    site: disks[0].play,
    cover: "/games/512-byte-game-jam.webp",
    games: disks,
  },
];

export const collections = [{ id: "standalone", name: "Standalone", games: standalone }, ...jams];
