import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL("../dist" + path, import.meta.url), "utf8");
const home = read("/index.html");
const catalog = read("/projects/index.html");
const games = read("/games/index.html");
const paintings = read("/living-paintings/index.html");
const gameSite = "https://baby-grand-amusements.github.io";
const gameSource = "https://github.com/Baby-Grand-Amusements";

function collectionPage(html) {
  const data = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1];
  return JSON.parse(data)["@graph"].find((entry) => entry["@type"] === "CollectionPage");
}

function collectionIds(html) {
  return collectionPage(html).mainEntity.itemListElement.map((item) => decodeURIComponent(new URL(item.url).hash.slice(1)));
}

const articleIds = (html) => Array.from(html.matchAll(/<article [^>]*\bid="([^"]+)"/g), (match) => match[1]);

test("link arrows are decorative and move in the direction they point", () => {
  const directions = { "←": "left", "→": "right", "↑": "up", "↓": "down", "↗": "up-right" };
  const seen = new Set();
  for (const [, url] of read("/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const html = read(new URL(url).pathname + "index.html");
    for (const [, attrs, glyph] of html.matchAll(/<(?:span|b)\b([^>]*)>([←→↑↓↗])<\/(?:span|b)>/g)) {
      assert.match(attrs, /\baria-hidden="true"/, url);
      assert.equal(attrs.match(/\bdata-arrow="([^"]+)"/)?.[1], directions[glyph], url + " " + glyph);
      seen.add(glyph);
    }
  }
  assert.deepEqual(seen, new Set(Object.keys(directions)));
});

test("the sitemap covers every built page and local links resolve to pages, files and anchors", () => {
  const pages = new Map();
  for (const file of readdirSync(new URL("../dist/", import.meta.url), { recursive: true })) {
    if (!file.endsWith("index.html")) continue;
    const path = "/" + file.replaceAll("\\", "/").replace(/index\.html$/, "");
    const html = read(path + "index.html");
    const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), ([, id]) => id);
    assert.equal(new Set(ids).size, ids.length, `Duplicate id on ${path}`);
    pages.set(path, { html, ids: new Set(ids) });
  }
  const origin = "https://shwimp.studio";
  const urls = Array.from(read("/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
  assert.deepEqual(urls.sort(), Array.from(pages.keys(), (path) => origin + path).sort());
  for (const [path, { html }] of pages) {
    assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
    for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
      const target = new URL(href, origin + path);
      if (target.origin !== origin) continue;
      if (!target.pathname.endsWith("/")) {
        assert.ok(existsSync(new URL("../dist" + target.pathname, import.meta.url)), `${path} links to missing file ${href}`);
        continue;
      }
      const page = pages.get(target.pathname);
      assert.ok(page, `${path} links to missing page ${href}`);
      if (target.hash) {
        assert.ok(page.ids.has(decodeURIComponent(target.hash.slice(1))), `${path} links to missing anchor ${href}`);
      }
    }
  }
});

test("desktop and mobile navigation identify the same current page or Studio section", () => {
  for (const [, url] of read("/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(url).pathname;
    const html = read(path + "index.html");
    const menus = Array.from(html.matchAll(/<nav [^>]*aria-label="Primary navigation"[^>]*>(.*?)<\/nav>/gs));
    assert.equal(menus.length, 2, path);
    const expected = path.startsWith("/org/") ? [["/#ecosystem", "location"]] : [[path, "page"]];
    for (const [, menu] of menus) {
      const current = Array.from(menu.matchAll(/<a [^>]*href="([^"]+)"[^>]*aria-current="([^"]+)"/g),
        ([, href, state]) => [href, state]);
      assert.deepEqual(current, path === "/" ? [] : expected, path);
    }
  }
});

test("all published pages use Baby Grand addresses for migrated game projects", () => {
  const moved = new Set(["shwimpcade", "sandtable", "scorecade", "tiny-tongues", "shwimp-scores"]);
  for (const [, repo] of games.matchAll(/href="https:\/\/github\.com\/Baby-Grand-Amusements\/([^/#"]+)/g)) {
    moved.add(repo);
  }
  for (const [, url] of read("/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const html = read(new URL(url).pathname + "index.html");
    assert.ok(html.includes('href="' + gameSource + '"'), url);
    for (const [, href] of html.matchAll(/href="(https:\/\/[^"]+)"/g)) {
      const { hostname, pathname } = new URL(href);
      const [, first, second] = pathname.split("/");
      if (hostname === "github.com" && moved.has(second)) {
        assert.equal(first, "Baby-Grand-Amusements", url + " links to " + href);
      }
      if (hostname.endsWith(".github.io") && moved.has(first)) {
        assert.equal(hostname, "baby-grand-amusements.github.io", url + " links to " + href);
      }
    }
  }
  for (const url of ["https://github.com/Shrimpworks/sportsball-9000",
    "https://github.com/dills122/Random-Dungeon-Creator", "https://github.com/dills122/Pokemon-FS"]) {
    assert.ok(games.includes('href="' + url + '"'), url);
  }
});

test("organization numbers agree across the homepage, directory, heading and summary", () => {
  const directory = read("/org/index.html");
  const entries = Array.from(directory.matchAll(/<a [^>]*href="(\/org\/[^/]+\/)"[^>]*>\s*<div class="org-number"[^>]*><span[^>]*>(\d+)<\/span>/g));
  assert.ok(entries.length > 0);
  for (const [, path, number] of entries) {
    const html = read(path + "index.html");
    if (path === "/org/lady-international/") {
      assert.ok(home.includes(`${number} · Lady International`));
    } else {
      assert.ok(home.includes(`href="${path}"`));
      assert.match(home.split(`href="${path}"`)[1], new RegExp(`^[^>]*>\\s*<span[^>]*>${number}</span>`));
    }
    assert.ok(html.includes(`ORG–${number} ·`), path);
    assert.match(html, new RegExp(`class="identity-number"[^>]*>${number}</span>`));
  }
});

test("the homepage nests Baby Grand under its holding company", () => {
  const studio = home.match(/<section [^>]*id="ecosystem"[^>]*>(.*?)<\/section>/s)[1];
  const holding = studio.split('href="/org/trenchcoat-holdings/"')[1];
  assert.ok(holding, "Missing Trenchcoat link");
  const children = holding.split("</li>")[0];
  assert.match(children, /<ul [^>]*aria-label="Subsidiaries of Trenchcoat Holdings"/);
  assert.match(children, /href="\/org\/baby-grand-amusements\/"/);
  assert.match(children, /Subsidiary of Trenchcoat Holdings/);
  assert.equal(studio.split('href="/org/baby-grand-amusements/"').length, 2);
  assert.ok(studio.includes('href="/org/"'));
});

test("each studio branch reveals as one unit, including its subsidiaries", () => {
  const divisions = home.match(/<div class="divisions"[^>]*>.*?<\/section>/s)[0];
  assert.doesNotMatch(divisions, /<(?:div|ul)\b[^>]*\bdata-reveal\b/);
  const rows = Array.from(divisions.matchAll(/<li\b([^>]*)>\s*<a [^>]*href="(\/org\/[^"]+)"/g));
  assert.ok(rows.length > 1);
  for (const [, attributes, href] of rows) {
    assert.equal(/\bdata-reveal\b/.test(attributes), href !== "/org/baby-grand-amusements/", href);
  }
});

test("catalog groups match the homepage, directory and structured data", () => {
  const sections = Array.from(catalog.matchAll(/<section [^>]*\bid="([^"]+)"[^>]*>(.*?)<\/section>/gs));
  assert.deepEqual(sections.map(([, id]) => id), ["current", "more", "archive"]);
  assert.deepEqual(articleIds(sections[0][2]), articleIds(home));
  const ids = articleIds(catalog);
  assert.equal(ids.length, new Set(ids).size);
  assert.deepEqual(ids, collectionIds(catalog));
  assert.deepEqual(new Set(ids), new Set(collectionIds(read("/org/lady-international/index.html"))));
});

test("Trenchcoat holds Baby Grand, with one catalog entry per game project", () => {
  const directory = read("/org/index.html");
  const holding = read("/org/trenchcoat-holdings/index.html");
  const gamesDivision = read("/org/baby-grand-amusements/index.html");
  const parent = collectionPage(holding).about;
  const child = collectionPage(gamesDivision).about;
  assert.equal(parent.parentOrganization.name, "Lady International");
  assert.equal(child.parentOrganization.name, "Trenchcoat Holdings");
  assert.equal(child.parentOrganization.url, parent.url);
  assert.match(holding.split("</main>")[0], /Publicly disclosed holdings[\s\S]*href="\/org\/baby-grand-amusements\/"/);
  assert.ok(holding.includes('href="' + gameSite + '/shwimp-for-mayor-game-jam/games/Toaster/"'));
  assert.match(gamesDivision.split("</main>")[0], /href="\/org\/trenchcoat-holdings\/"/);
  for (const page of [holding, gamesDivision]) {
    const portrait = page.match(/<figure[^>]*>\s*<img [^>]*src="([^"]+)"/)[1];
    assert.ok(existsSync(new URL("../dist" + portrait, import.meta.url)), portrait);
  }
  for (const html of [home, directory]) {
    for (const slug of ["trenchcoat-holdings", "baby-grand-amusements"]) {
      assert.ok(html.split("</main>")[0].includes(`href="/org/${slug}/"`));
    }
  }
  const titles = ["shwimpcade", "holiday-game-jam", "sandtable", "sportsball-9000", "scorecade", "tiny-tongues", "random-dungeon-creator", "pokemon-fs"];
  const ids = titles.map((slug) => `project-${slug}`);
  assert.deepEqual(collectionIds(gamesDivision), ids);
  assert.deepEqual(collectionIds(holding), ids);
  for (const slug of ["shwimp-studios", "shrimpworks"]) {
    assert.ok(collectionIds(read(`/org/${slug}/index.html`)).every((id) => !ids.includes(id)));
  }
  for (const html of [gamesDivision, games, catalog]) {
    assert.ok(html.includes('href="' + gameSite + '/shwimpcade/"'));
    assert.ok(html.includes('href="' + gameSource + '/sandtable#technical-preview"'));
  }
  assert.ok(gamesDivision.includes('href="' + gameSource + '"'));
  assert.ok(games.includes('href="' + gameSource + '"'));
  assert.ok(games.includes('href="/org/baby-grand-amusements/"'));
});

test("Living Paintings leads the homepage and the seasonal shortcut opens the jam", () => {
  const featured = articleIds(home);
  assert.equal(featured[0], "project-living-paintings");
  const jamIndex = featured.indexOf("project-holiday-game-jam");
  assert.ok(jamIndex > 0 && jamIndex < 4);
  const intro = home.slice(home.indexOf("<main"), home.indexOf("<article"));
  assert.match(intro, /class="action primary"[^>]*href="\/living-paintings\/"/);
  for (const page of [home, catalog, read("/org/shwimp-studios/index.html")]) {
    assert.match(page, /<a [^>]*href="\/living-paintings\/"[^>]*>\s*Explore all 31 paintings/);
  }
  assert.match(intro, /href="\/games\/\?collection=holiday-game-jam#library"[^>]*>.*?Holiday Game Jam/s);
  const jam = home.match(/<article [^>]*id="project-holiday-game-jam".*?<\/article>/s)[0];
  assert.match(jam, /<img [^>]*src="\/games\//);
});

test("Tadpole stays in More projects while development winds down", () => {
  assert.doesNotMatch(home, /Tadpole/i);
  const more = catalog.match(/<section [^>]*id="more".*?<\/section>/s)[0];
  const entry = more.match(/<article [^>]*id="project-tadpole".*?<\/article>/s)?.[0];
  assert.ok(entry, "Tadpole should remain in the current catalog");
  assert.match(entry, /Winding down/);
  assert.match(entry, /early alpha/i);
  assert.ok(entry.includes('href="https://github.com/dills122/tadpole"'));
  assert.ok(entry.includes('href="https://github.com/dills122/tadpole/releases"'));
  const division = read("/org/shrimpworks/index.html");
  assert.doesNotMatch(collectionPage(division).about.description, /Tadpole/i);
  assert.ok(collectionIds(division).includes("project-tadpole"));
  for (const html of [entry, division, read("/org/lady-international/index.html")]) {
    const tadpole = Array.from(html.matchAll(/<article\b.*?<\/article>/gs))
      .find(([article]) => article.includes('aria-label="Tadpole links"'))?.[0];
    assert.ok(tadpole?.includes("We recommend clove"));
    assert.ok(tadpole.includes('href="https://github.com/pierre-borckmans/clove"'));
  }
  assert.ok(!articleIds(catalog).includes("project-clove"));
});

test("the gallery indexes each public work once and links to the corresponding live scene", () => {
  const ids = articleIds(paintings);
  assert.deepEqual(ids, collectionIds(paintings));
  const live = Array.from(paintings.matchAll(/<article [^>]*id="([^"]+)"[^>]*>\s*<a href="https:\/\/dills122\.github\.io\/([^"]+)"/g),
    ([, id, path]) => [id, path]);
  assert.equal(live.length, ids.length);
  const destinations = new Set(live.map(([, path]) => path));
  assert.equal(destinations.size, 31);
  for (const repo of ["library-street", "punxsutawney-1953", "capitol-park", "capitol-park-detroit", "open-all-night"]) {
    assert.ok(destinations.has(repo + "/"), repo);
  }
  for (const id of ["cafe", "station", "market", "courtyard", "night-market", "diner"]) {
    assert.ok(destinations.has("people-watching/#" + id), id);
  }
  for (let n = 1; n <= 10; n++) {
    assert.ok(destinations.has("living-paintings/#e" + String(n).padStart(2, "0")));
  }
  for (const id of ["moon-fields", "ship-up-the-hill", "everyone-moves-over", "water-tank", "what-was-spilled",
    "whitsters-meadow", "twelve-doors", "one-stone-each", "low-rows", "one-moon"]) {
    assert.ok(destinations.has("living-paintings-claude/#" + id), id);
  }
  const previews = Array.from(paintings.matchAll(/<img [^>]*src="(\/paintings\/[^"]+)"[^>]*alt="([^"]+)"/g));
  assert.equal(previews.length, ids.length + 3);
  assert.equal(new Set(previews.map(([, path]) => path)).size, 33);
  for (const [, path] of previews) assert.ok(existsSync(new URL("../dist" + path, import.meta.url)), path);
  assert.equal(paintings.match(/type="radio" name="moment"/g).length, 3);
  assert.match(paintings, /property="og:image" content="https:\/\/shwimp\.studio\/paintings\/share\.jpg"/);
  assert.ok(existsSync(new URL("../dist/paintings/share.jpg", import.meta.url)));
});

test("Session Chat and the two football projects follow the jam in the featured list", () => {
  const featured = articleIds(home);
  const start = featured.indexOf("project-holiday-game-jam") + 1;
  assert.deepEqual(featured.slice(start, start + 3), [
    "project-session-chat",
    "project-footy-stats",
    "project-footy-data-kit",
  ]);
  const numbers = Array.from(home.matchAll(/>Project (\d+)</g), (match) => match[1]);
  assert.deepEqual(numbers, featured.map((_, i) => String(i + 1).padStart(2, "0")));
  const stats = home.match(/<article [^>]*id="project-footy-stats".*?<\/article>/s)[0];
  assert.ok(stats.includes('href="https://github.com/dills122/footy-data-kit"'));
  const kit = home.match(/<article [^>]*id="project-footy-data-kit".*?<\/article>/s)[0];
  assert.ok(kit.includes('href="https://github.com/dills122/footy-data-kit/releases"'));
});

test("Playroom is featured with workshop and setup links", () => {
  for (const html of [home, catalog]) {
    const playroom = html.match(/<article [^>]*id="project-playroom".*?<\/article>/s)?.[0];
    assert.ok(playroom?.includes('href="https://dills122.github.io/playroom/showcase/"'));
    assert.ok(playroom.includes('href="https://dills122.github.io/playroom/docs/components/#get-started"'));
  }
});

test("Reef leads with v2 and distinguishes the planned Bot Arena split", () => {
  const division = read("/org/noodle-ventures/index.html");
  assert.match(collectionPage(division).about.description, /Reef v2/);
  for (const html of [home, catalog, division, read("/org/lady-international/index.html")]) {
    const reef = Array.from(html.matchAll(/<article\b.*?<\/article>/gs))
      .find(([article]) => article.includes('aria-label="Reef links"'))?.[0];
    assert.ok(reef);
    assert.match(reef, /institutional trading simulator/i);
    assert.match(reef, /Bot Arena will become a separate project/);
    assert.match(reef, /invite-only/);
    assert.equal(reef.match(/<a [^>]*href="([^"]+)"/)[1], "https://github.com/Shrimpworks/reef-v2");
    for (const url of ["https://github.com/dills122/reef", "https://dills122.github.io/reef/",
      "https://reef-arena-admin.shrimpworks.dev/", "https://github.com/dills122/reef-records"]) {
      assert.ok(reef.includes('href="' + url + '"'), url);
    }
  }
  assert.ok(articleIds(home).includes("project-reef"));
  assert.ok(!articleIds(catalog).includes("project-reef-records"));
  assert.ok(!articleIds(catalog).includes("project-bot-arena"));
});

test("archived projects stay separate from the playable jam games", () => {
  const archive = catalog.match(/<section [^>]*id="archive".*?<\/section>/s)[0];
  for (const id of ["project-veritas", "project-excelium", "project-random-dungeon-creator"]) {
    assert.ok(articleIds(archive).includes(id), id);
    assert.ok(!articleIds(home).includes(id), id);
  }
  const gamesArchive = games.match(/<section [^>]*id="archive".*?<\/section>/s)[0];
  assert.ok(gamesArchive.includes('href="https://github.com/dills122/Random-Dungeon-Creator"'));
  assert.doesNotMatch(gamesArchive, /class="play"/);
  assert.doesNotMatch(games, /github\.io\/random-dungeon-creator/i);
});

test("the holiday jam stays one feature linking to the eight-game collection", () => {
  assert.equal(articleIds(catalog).filter((id) => id === "project-holiday-game-jam").length, 1);
  for (const html of [home, catalog, read("/org/baby-grand-amusements/index.html")]) {
    const entry = Array.from(html.matchAll(/<article\b.*?<\/article>/gs))
      .find(([article]) => article.includes("Holiday Game Jam"));
    assert.ok(entry, "Expected the holiday game jam in the project list");
    assert.match(entry[0], /Browse all 8 games/);
    const link = entry[0].match(/<a [^>]*href="\/games\/\?collection=holiday-game-jam#library"[^>]*>/)[0];
    assert.doesNotMatch(link, /target="_blank"/);
  }
  assert.match(games, /href="\/games\/" aria-current="page"[^>]*>Games</);
  assert.match(read("/sitemap.xml"), /\/games\/<\/loc>/);
});

test("the Games overview offers direct play links for the three studio favorites", () => {
  const overview = games.match(/<header [^>]*id="overview".*?<\/header>/s)[0];
  const picks = Array.from(overview.matchAll(/<a class="cover" [^>]*href="https:\/\/baby-grand-amusements\.github\.io\/([^/]+)\/"[^>]*>(.*?)<\/a>/gs));
  assert.deepEqual(picks.map(([, slug]) => slug), ["uninstall-wizard", "shwimp-valley", "pulse-drive"]);
  for (const [, slug, link] of picks) {
    assert.ok(articleIds(games).includes(slug));
    const cover = link.match(/<img [^>]*src="([^"]+)"/)[1];
    assert.ok(existsSync(new URL("../dist" + cover, import.meta.url)), cover);
  }
});

test("the library lists each browser game once and keeps its collection's play and source URLs", () => {
  const teams = {
    "hold-paws": "Skipper", "going-going-goblin": "Copper", "pocket-taffy": "Gumball",
    "the-last-edition": "Lantern", "snip-shop": "Orchid",
    backstitch: "Halftone", "ding-and-dent": "Apricot", "thar-she-blows-back": "Spindle",
    "six-feet-downhill": "Lobster", "the-away-end": "Nightjar", buttonhook: "Button",
    "the-drachma-drop": "Kestrel", "please-remain-on-the-air": "Marble",
    "wide-appeal": "Velvet", "shove-city": "Tuba", "one-adult": "Toaster",
    "bait-and-ballot": "Wildcard", "act-casual-shwimp": "Marmalade", "shwimps-swing-vote": "Pickle", "pier-pressure": "Sardine",
  };
  const ids = articleIds(games);
  assert.equal(ids.length, new Set(ids).size);
  assert.deepEqual(ids, collectionIds(games));
  const counts = {};
  for (const [, id, group, entry] of games.matchAll(/<article [^>]*id="([^"]+)"[^>]*data-collection="([^"]+)"[^>]*>(.*?)<\/article>/gs)) {
    counts[group] = (counts[group] ?? 0) + 1;
    const repo = ["standalone", "holiday-game-jam"].includes(group) ? id : group;
    const diskPicker = group === "512-byte-game-jam" && id !== "core-dump";
    let play = repo === id ? id : repo + "/" + id;
    if (teams[id]) play = repo + "/games/" + teams[id];
    if (diskPicker) play = repo + "/game-jam/web";
    if (id === "core-dump") play = repo + "/core-dump/web";
    assert.ok(entry.includes('href="' + gameSite + '/' + play + '/"'), id);
    assert.ok(entry.includes('href="' + gameSource + '/' + repo + '"'), id);
    const action = entry.match(/<a class="play"[^>]*aria-label="([^"]+)"[^>]*>\s*([^<]+)</);
    assert.ok(action[1].startsWith(action[2].trim()), `Visible action missing from accessible name for ${id}`);
    assert.equal(action[2].trim(), diskPicker ? "Choose disk" : "Play");
    const preview = entry.match(/<img [^>]*src="([^"]+)"/)[1];
    assert.ok(existsSync(new URL("../dist" + preview, import.meta.url)), preview);
  }
  assert.deepEqual(counts, {
    standalone: 15, "holiday-game-jam": 8, "boxing-day-game-jam": 4, "lunch-break-jam": 5, "512-byte-game-jam": 4,
    "one-more-turn-game-jam": 5, "floppy-disk-game-jam": 8, "shwimp-for-mayor-game-jam": 7,
  });
  assert.ok(ids.includes("shwimp-valley"));
  assert.ok(ids.includes("successmaker-computer-lab"));
  const local = games.match(/<section [^>]*id="local".*?<\/section>/s)[0];
  assert.match(local, /sportsball-9000/);
  assert.match(local, /sandtable/);
  assert.doesNotMatch(local, /class="play"/);
});
