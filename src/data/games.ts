const owner = "Baby-Grand-Amusements";
export const gameSite = `https://${owner.toLowerCase()}.github.io`;
export const gameSource = `https://github.com/${owner}`;
const diskPicker = "512-byte-game-jam/game-jam/web";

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
    play: `${gameSite}/${path}/`,
    source: `${gameSource}/${repo}`,
    action: path === diskPicker ? "Choose disk" : "Play",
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
    slug: "the-ninth-life",
    name: "The Ninth Life",
    genre: "Heist",
    summary: "Switch between three cats and pull off four heists in Port Marzipan. Your getaway vehicle is a dessert trolley.",
    alt: "Three cats on a rooftop under a full moon.",
  },
  {
    slug: "the-other-left",
    name: "The Other Left",
    genre: "Interactive fiction",
    summary: "Get Dad where he’s going from inside the dashboard. The only directions you can give are the ones his daughter recorded when she was eight.",
    alt: "Dad and Josie seen from a dashboard with handwritten navigation buttons.",
  },
  {
    slug: "take-it-from-the-end",
    name: "Take It From the End",
    genre: "Musical comedy",
    summary: "Start at the curtain call and work backwards. Aim the spotlight to decide who has to sing the next line.",
    alt: "A cast of tiny performers takes the stage between red curtains.",
  },
  {
    slug: "the-great-indoors",
    name: "The Great Indoors",
    genre: "Fishing",
    summary: "Cast a line into Granddad’s wallpaper. When the pattern starts tugging back, reel it in.",
    alt: "An enormous orange fish swims through the wallpaper above an armchair.",
  },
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
    slug: "there-there",
    name: "There, There",
    genre: "Horror",
    summary: "It’s 3:07 in the morning. Follow the crying down the hall, settle her and try to get back to bed. Ages 12 and up. Contains jump scares and screaming.",
    alt: "A grainy monitor shows a dark corridor under a single ceiling lamp.",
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

// Three disks share the picker. Core Dump has its own emulator.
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
].map((game) => browserGame(game, "512-byte-game-jam",
  game.slug === "core-dump" ? "512-byte-game-jam/core-dump/web" : diskPicker));

type Jam = {
  id: string;
  name: string;
  summary: string;
  cover: string;
  site?: string;
  games: ReturnType<typeof browserGame>[];
};

// These jams publish each build under a case-sensitive team directory.
function teamJam(id: string, name: string, summary: string, cover: string, entries: (Game & { team: string })[]): Jam {
  return {
    id, name, summary,
    cover: `/games/${cover}.webp`,
    site: `${gameSite}/${id}/`,
    games: entries.map(({ team, ...game }) => browserGame(game, id, `${id}/games/${team}`)),
  };
}

export const jams: Jam[] = [
  teamJam("one-more-turn-game-jam", "One More Turn", "Five games about unintended consequences. Even a bad shot can set up the next one.", "jam-one-more-turn", [
    {
      slug: "hold-paws", team: "Skipper", name: "Hold Paws!", genre: "Puzzle",
      summary: "Link the otters paw to paw and use the whole chain to guide a flock of ducklings home.",
      alt: "Three otters splash through white water with a duckling.",
    },
    {
      slug: "going-going-goblin", team: "Copper", name: "Going, Going, Goblin!", genre: "Strategy",
      summary: "Run a wizard’s auction. The trouble starts when the enchanted lots go to work for their new owners.",
      alt: "A goblin in a purple top hat raises an auction hammer.",
    },
    {
      slug: "pocket-taffy", team: "Gumball", name: "Pocket Taffy", genre: "Billiards",
      summary: "Line up a shot on a table full of candy. Pluck the strand of gum it leaves behind for another go.",
      alt: "A red candy ball trails ribbons of pink taffy.",
    },
    {
      slug: "the-last-edition", team: "Lantern", name: "The Last Edition", genre: "Word puzzle",
      summary: "The island is sinking. Rearrange the front page to get the residents out before the presses stop.",
      alt: "Newspaper pages fly over an island in the path of a huge wave.",
    },
    {
      slug: "snip-shop", team: "Orchid", name: "Snip Shop", genre: "Puzzle",
      summary: "Fill bouquet orders from one enchanted plant. Each snip decides what will bloom next.",
      alt: "Gold scissors among red and pink flowers.",
    },
  ]),
  teamJam("floppy-disk-game-jam", "Floppy Disk Game Jam", "Eight takes on “The Other Side.” Each team had to fit its game on a single 3½-inch floppy.", "jam-floppy", [
    {
      slug: "backstitch", team: "Halftone", name: "Backstitch", genre: "Puzzle",
      summary: "Stitch a path across the cloth for the mice. Flip it over to see where your thread can catch bugs.",
      alt: "A mouse carries a needle and red thread over a stitched village.",
    },
    {
      slug: "ding-and-dent", team: "Apricot", name: "Ding & Dent", genre: "Physics puzzle",
      summary: "Get both ladybugs into place by tilting a lid. Make a dent on one side and the other bug has a hill to climb.",
      alt: "A red and a blue ladybug ride opposite sides of a tin lid.",
    },
    {
      slug: "thar-she-blows-back", team: "Spindle", name: "Thar She Blows Back!", genre: "Arcade",
      summary: "The whalers have caught you. Dive and turn to send their ships swinging on the harpoon ropes.",
      alt: "A great whale rises from the waves beside sailing ships.",
    },
    {
      slug: "six-feet-downhill", team: "Lobster", name: "Six Feet Downhill", genre: "Racing",
      summary: "Shift your skeleton from side to side in a speeding coffin. You’ve got one last ferry to catch.",
      alt: "A skeleton in a red top hat rides in a coffin.",
    },
    {
      slug: "the-away-end", team: "Nightjar", name: "The Away End", genre: "Sports",
      summary: "Get a section of the stands to shout together. With enough breath you can blow a giant fish into the net.",
      alt: "A yellow fish flies above raised scarves in a stadium.",
    },
    {
      slug: "buttonhook", team: "Button", name: "Buttonhook", genre: "Boxing",
      summary: "Call the fight from the corner with a code only your boxer knows. Change the signals as the bout wears on.",
      alt: "Two boxers square off in red and blue gloves.",
    },
    {
      slug: "the-drachma-drop", team: "Kestrel", name: "The Drachma Drop", genre: "Arcade",
      summary: "Bounce a coin across the deck of Poseidon’s barge and land it in a cup.",
      alt: "A crowned Poseidon holds up a glowing coin.",
    },
    {
      slug: "please-remain-on-the-air", team: "Marble", name: "Please Remain on the Air", genre: "Strategy",
      summary: "Dispatch trains over the radio and find time between calls to coax a very large salamander home.",
      alt: "A spotted salamander towers over a radio mast at sunset.",
    },
  ]),
  teamJam("shwimp-for-mayor-game-jam", "Shwimp for Mayor", "Seven campaign stops in Port Marzipan. Shwimp needs every vote, including the ones under the pier.", "jam-mayor", [
    {
      slug: "wide-appeal", team: "Velvet", name: "Wide Appeal", genre: "Driving",
      summary: "Widen the campaign limo to collect votes across several lanes. Squeeze it back together for the next sign.",
      alt: "A turquoise limo stretches across a palm-lined highway.",
    },
    {
      slug: "shove-city", team: "Tuba", name: "Shove City!", genre: "City puzzle",
      summary: "Slide a whole block of buildings at a time to rearrange the city before high tide.",
      alt: "Colorful buildings on a square grid with yellow arrows around the edges.",
    },
    {
      slug: "one-adult", team: "Toaster", name: "One (1) Adult", genre: "Racing",
      summary: "Get three cats into a trench coat and beat a dog to City Hall. Duck when the street gets crowded.",
      alt: "Three cats stacked in a trench coat on a shopping street.",
    },
    {
      slug: "bait-and-ballot", team: "Wildcard", name: "Bait & Ballot", genre: "Arcade",
      summary: "Word just came in that fish have the vote. Lower Shwimp into the harbor from a crane to canvass the schools.",
      alt: "Fish swim beneath the harbor as Shwimp hangs from a crane.",
    },
    {
      slug: "act-casual-shwimp", team: "Marmalade", name: "Act Casual, Shwimp!", genre: "Stealth",
      summary: "Slip away from the party to steal some fish for the voters. Be back on two feet when the cameras flash.",
      alt: "Party guests and a camera’s field of view on a tiled floor.",
    },
    {
      slug: "shwimps-swing-vote", team: "Pickle", name: "Shwimp’s Swing Vote!", genre: "Arcade",
      summary: "Pick up supporters in a conga line on the pier. Swing past Walter and take some of his with you.",
      alt: "Two lines of voters wind across a wooden pier.",
    },
    {
      slug: "pier-pressure", team: "Sardine", name: "Pier Pressure!", genre: "Brawler",
      summary: "Debate night has come down to a duel on the pier. Swing a tuna and knock your opponent into the water three times.",
      alt: "Two candidates collide in a burst of stars on the pier.",
    },
  ]),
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
    site: `${gameSite}/boxing-day-game-jam/`,
    cover: "/games/boxing-day-game-jam.webp",
    games: boxingDay,
  },
  {
    id: "lunch-break-jam",
    name: "Lunch Break Jam",
    summary: "A city builder in ten minutes? Five games put big genres on a lunch break.",
    site: `${gameSite}/lunch-break-jam/`,
    cover: "/games/lunch-break-jam.webp",
    games: lunchBreak,
  },
  {
    id: "512-byte-game-jam",
    name: "512-byte Game Jam",
    summary: "Each game fits in a single boot sector. Choose one of three disks or play Core Dump on its own.",
    site: disks[0].play,
    cover: "/games/512-byte-game-jam.webp",
    games: disks,
  },
];

export const collections = [{ id: "standalone", name: "Standalone", games: standalone }, ...jams];
