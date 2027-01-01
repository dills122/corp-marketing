// Keep the studio index explicit. Only works with a public gallery belong here.
function painting(repo: string, hash: string, name: string, note: string, alt: string, image = hash || repo) {
  const slug = hash || repo;
  return {
    slug, name, note, alt,
    preview: `/paintings/${image}.webp`,
    live: `https://dills122.github.io/${repo}/${hash ? "#" + hash : ""}`,
    source: `https://github.com/dills122/${repo}`,
  };
}

export const streets = [
  painting("library-street", "", "Library Street",
    "Look north from the roof of Hudson’s in Detroit. Every three minutes the People Mover slips past the shops.",
    "A curve of elevated track beside a row of lit storefronts at dusk."),
  painting("punxsutawney-1953", "", "Punxsutawney, 1953",
    "Take the upstairs window at Mahoning and Findley. The town keeps Pennsylvania time, right down to the shop lights coming on.",
    "Snow on the downtown crossroads, with streetlamps glowing outside the shops."),
  painting("capitol-park", "", "Capitol Park from the David Stott",
    "At dusk in Detroit, follow the lamps down Griswold and watch the Farwell’s windows light up.",
    "A high view over a snowy triangular park between office buildings."),
  painting("capitol-park-detroit", "", "Capitol Park, Detroit",
    "A second view of the same park. Zoom in on the benches to see who’s spending a lunch break there.",
    "Green trees and pink paving in the park beneath the Farwell building."),
  painting("open-all-night", "", "Open All Night",
    "The harbor café runs on your clock. Look in at three in the morning to see who’s still up.",
    "A green café with a neon sign reflected in the wet road."),
];

function scene(hash: string, name: string, note: string, alt: string) {
  return painting("people-watching", hash, name, note, alt);
}

export const people = [
  scene("cafe", "The corner café", "Paris, 1920s. From three until six, look for a newspaper with a pair of hands at the front table.",
    "A Paris café terrace shaded by a striped red awning."),
  scene("station", "The station", "Weekdays at 8:18, three nuns cross the concourse. Sister Clare always brings up the rear.",
    "Morning light streams through the arched windows of a station hall."),
  scene("market", "Market day", "Flanders, 1500. On Saturday mornings Pauwels is supposed to be guarding the sausages.",
    "Market stalls and shoppers fill a square ringed by gabled roofs."),
  scene("courtyard", "The courtyard", "Forty windows face the courtyard. Try seven in the evening, when several stories unfold at once.",
    "A block of apartments with different scenes playing out in the lit windows."),
  scene("night-market", "The night market", "In Marrakech, follow the crowd to Si Brahim. He’ll be telling stories until nearly eleven.",
    "A line of glowing stalls under a dark blue sky, smoke rising above the square."),
  scene("diner", "The all-night diner", "New York, 1950s. Watch Dot at the register and see whose money she takes.",
    "Customers seated along the counter inside Dot’s brightly lit diner."),
];

// The two editions use different scene orders and different URL fragments.
function pair(style: string, codex: [string, string, string], claude: [string, string, string, string]) {
  const [id, title, alt] = codex;
  const [still, hash, otherTitle, otherAlt] = claude;
  return {
    style,
    works: [
      painting("living-paintings", id, title, style, alt, `codex-${id}`),
      painting("living-paintings-claude", hash, otherTitle, style, otherAlt, `claude-${still}`),
    ],
  };
}

export const studies = [
  pair("Japanese shin-hanga",
    ["e02", "Where the Snow Stops", "A figure carries reeds along a snowy beach below a low orange sun."],
    ["e04", "moon-fields", "The Fields That Keep the Moon", "Moonlight reflects in terraces of water across a dark hillside."]),
  pair("Romantic nocturnes",
    ["e01", "The Miller’s Red Stitch", "A windmill rises above the lamplit roofs of a town."],
    ["e02", "ship-up-the-hill", "The Ship Goes Up the Hill", "A stranded ship on moonlit mudflats below a village."]),
  pair("Urban Impressionism",
    ["e03", "The River Keeps Both Roads", "A red ferry traces a dark curve through a frozen river."],
    ["e05", "everyone-moves-over", "Everyone Moves Over", "A crowd gathers around a sliver of shade in a sunlit square."]),
  pair("American Precisionism",
    ["e04", "A Ring of Straw", "A line of sprinklers cuts across a green circle of farmland."],
    ["e01", "water-tank", "Where the Water Tank Stood", "A blue tank’s shadow falls on a factory wall beside a red truck."]),
  pair("Domestic Intimism",
    ["e05", "The Last Sleeve", "Lamplight falls on a quilt beneath a sewing machine."],
    ["e07", "what-was-spilled", "What Was Spilled", "Sunlight slants across plates, glasses and stains on a tablecloth."]),
  pair("Northern Renaissance",
    ["e06", "The Bite in the Ring", "Villagers work along the edge of an embankment by the sea."],
    ["e09", "whitsters-meadow", "The Whitsters’ Meadow", "Long strips of white cloth spread across a green meadow."]),
  pair("Industrial Romanticism",
    ["e07", "Daylight by the Ton", "Sparks fly from a ship’s hull as a crane lifts away a plate."],
    ["e03", "twelve-doors", "Twelve Doors", "A flame rises from a circular brick structure at dusk."]),
  pair("Nordic Symbolism",
    ["e08", "The Sea Keeps the Shape", "A broken wall of blue ice towers over a lagoon."],
    ["e06", "one-stone-each", "One Stone Each", "Stone cairns stand in a snowy valley under the northern lights."]),
  pair("Tonalism",
    ["e09", "Where the Lapwing Rose", "A bird rises above a hayfield as a worker mows near a lone tree."],
    ["e10", "low-rows", "The Low Rows", "A single lantern shines between rows of trees in the mist."]),
  pair("Dreamlike Symbolism",
    ["e10", "The Floor Keeps Midnight", "A brass pendulum swings across a white circle of salt."],
    ["e08", "one-moon", "Fifteen Houses Share One Moon", "A crescent moon hangs over houses encircling a pool."]),
];

export const paintings = [...streets, ...people, ...studies.flatMap((pair) => pair.works)];
export const featuredPainting = studies[0].works[0];
