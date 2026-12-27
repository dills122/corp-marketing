import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL("../dist" + path, import.meta.url), "utf8");
const home = read("/index.html");
const catalog = read("/projects/index.html");
const games = read("/games/index.html");

function collectionIds(html) {
  const data = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1];
  const page = JSON.parse(data)["@graph"].find((entry) => entry["@type"] === "CollectionPage");
  return page.mainEntity.itemListElement.map((item) => decodeURIComponent(new URL(item.url).hash.slice(1)));
}

const articleIds = (html) => Array.from(html.matchAll(/<article [^>]*\bid="([^"]+)"/g), (match) => match[1]);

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

test("organization numbers agree across the directory, heading and summary", () => {
  const directory = read("/org/index.html");
  const entries = Array.from(directory.matchAll(/<a [^>]*href="(\/org\/[^/]+\/)"[^>]*>\s*<div class="org-number"[^>]*><span[^>]*>(\d+)<\/span>/g));
  assert.ok(entries.length > 0);
  for (const [, path, number] of entries) {
    const html = read(path + "index.html");
    assert.ok(html.includes(`ORG–${number} ·`), path);
    assert.match(html, new RegExp(`class="identity-number"[^>]*>${number}</span>`));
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

test("Tadpole leads the homepage and the seasonal shortcut opens the jam", () => {
  const featured = articleIds(home);
  assert.equal(featured[0], "project-tadpole");
  const jamIndex = featured.indexOf("project-holiday-game-jam");
  assert.ok(jamIndex > 0 && jamIndex < 4);
  const intro = home.slice(home.indexOf("<main"), home.indexOf("<article"));
  assert.match(intro, /class="action primary"[^>]*href="#project-tadpole"/);
  assert.match(intro, /href="\/games\/"[^>]*>.*?Holiday Game Jam/s);
  const jam = home.match(/<article [^>]*id="project-holiday-game-jam".*?<\/article>/s)[0];
  assert.match(jam, /<img [^>]*src="\/games\//);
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

test("Playroom is featured and Reef Records stays attached to Reef", () => {
  for (const html of [home, catalog]) {
    const playroom = html.match(/<article [^>]*id="project-playroom".*?<\/article>/s)?.[0];
    assert.ok(playroom?.includes('href="https://dills122.github.io/playroom/"'));
    assert.ok(playroom.includes('href="https://dills122.github.io/playroom/#setup"'));
    const reef = html.match(/<article [^>]*id="project-reef".*?<\/article>/s)?.[0];
    assert.ok(reef?.includes('href="https://github.com/dills122/reef-records"'));
    assert.ok(!articleIds(html).includes("project-reef-records"));
  }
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

test("the holiday jam stays one eight-game feature linking to the Games tab", () => {
  assert.equal(articleIds(catalog).filter((id) => id === "project-holiday-game-jam").length, 1);
  for (const html of [home, catalog, read("/org/shwimp-studios/index.html")]) {
    const entry = Array.from(html.matchAll(/<article\b.*?<\/article>/gs))
      .find(([article]) => article.includes("Holiday Game Jam"));
    assert.ok(entry, "Expected the holiday game jam in the project list");
    assert.match(entry[0], /Browse all 8 games/);
    const link = entry[0].match(/<a [^>]*href="\/games\/"[^>]*>/)[0];
    assert.doesNotMatch(link, /target="_blank"/);
  }
  assert.match(games, /href="\/games\/" aria-current="page"[^>]*>Games</);
  assert.match(read("/sitemap.xml"), /\/games\/<\/loc>/);
});

test("the Games overview offers direct play links for the three studio favorites", () => {
  const overview = games.match(/<header [^>]*id="overview".*?<\/header>/s)[0];
  const picks = Array.from(overview.matchAll(/<a [^>]*href="https:\/\/dills122\.github\.io\/([^/]+)\/"[^>]*>(.*?)<\/a>/gs));
  assert.deepEqual(picks.map(([, slug]) => slug), ["uninstall-wizard", "shwimp-valley", "pulse-drive"]);
  for (const [, slug, link] of picks) {
    assert.ok(articleIds(games).includes(slug));
    const cover = link.match(/<img [^>]*src="([^"]+)"/)[1];
    assert.ok(existsSync(new URL("../dist" + cover, import.meta.url)), cover);
  }
});

test("the library lists each browser game once and keeps its collection's play and source URLs", () => {
  const ids = articleIds(games);
  assert.equal(ids.length, new Set(ids).size);
  assert.deepEqual(ids, collectionIds(games));
  const counts = {};
  for (const [, id, group, entry] of games.matchAll(/<article [^>]*id="([^"]+)"[^>]*data-collection="([^"]+)"[^>]*>(.*?)<\/article>/gs)) {
    counts[group] = (counts[group] ?? 0) + 1;
    const repo = ["standalone", "holiday-game-jam"].includes(group) ? id : group;
    const play = repo === id ? id : group === "512-byte-game-jam" ? repo + "/game-jam/web" : repo + "/" + id;
    assert.ok(entry.includes('href="https://dills122.github.io/' + play + '/"'), id);
    assert.ok(entry.includes('href="https://github.com/dills122/' + repo + '"'), id);
    const action = entry.match(/<a class="play"[^>]*aria-label="([^"]+)"[^>]*>\s*([^<]+)</);
    assert.ok(action[1].startsWith(action[2].trim()), `Visible action missing from accessible name for ${id}`);
    const preview = entry.match(/<img [^>]*src="([^"]+)"/)[1];
    assert.ok(existsSync(new URL("../dist" + preview, import.meta.url)), preview);
  }
  assert.deepEqual(counts, {
    standalone: 10, "holiday-game-jam": 8, "boxing-day-game-jam": 4, "lunch-break-jam": 5, "512-byte-game-jam": 4,
  });
  assert.ok(ids.includes("shwimp-valley"));
  assert.ok(ids.includes("successmaker-computer-lab"));
  const local = games.match(/<section [^>]*id="local".*?<\/section>/s)[0];
  assert.match(local, /sportsball-9000/);
  assert.match(local, /sandtable/);
  assert.doesNotMatch(local, /class="play"/);
});
