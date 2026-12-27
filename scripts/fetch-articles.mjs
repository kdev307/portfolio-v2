// Syncs published Medium articles into src/data/articles.json.
// Runs before every build (see "prebuild" in package.json), or by hand with
// `npm run articles`. Medium sends no CORS headers, so the browser can't read
// the feed directly; syncing at build time also keeps the page fast and static.
//
// It never fails a build: if Medium is unreachable, the last synced file stays.
import { readFile, writeFile } from "node:fs/promises";

const USERNAME = "kdev307";
const FEEDS = process.env.MEDIUM_FEED_URL
  ? [process.env.MEDIUM_FEED_URL]
  : [
      `https://medium.com/feed/@${USERNAME}`,
      `https://${USERNAME}.medium.com/feed`,
    ];
const OUTPUT = new URL("../src/data/articles.json", import.meta.url);
const TIMEOUT_MS = 15_000;
const WORDS_PER_MINUTE = 238;
const SUMMARY_LENGTH = 360;

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

const decode = (text) =>
  text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, code) => {
    if (code[0] !== "#") return ENTITIES[code] ?? match;
    const hex = code[1].toLowerCase() === "x";
    return String.fromCodePoint(parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10));
  });

const toText = (html) =>
  decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const tagValues = (xml, tag) =>
  [...xml.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "g"))].map(
    ([, value]) => value.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, "").trim(),
  );

/** Opening paragraphs, up to roughly SUMMARY_LENGTH characters. */
function summarize(html) {
  let summary = "";
  for (const paragraph of tagValues(html, "p").map(toText).filter(Boolean)) {
    summary = `${summary} ${paragraph}`.trim();
    if (summary.length >= SUMMARY_LENGTH / 2) break;
  }
  if (summary.length <= SUMMARY_LENGTH) return summary;
  return `${summary.slice(0, SUMMARY_LENGTH).replace(/\s+\S*$/, "")}…`;
}

/** Section headings, minus the first one: Medium repeats the title there. */
const outlineOf = (html) =>
  [...html.matchAll(/<(h[34])[^>]*>([\s\S]*?)<\/\1>/g)]
    .map(([, , heading]) => toText(heading))
    .filter(Boolean)
    .slice(1);

function parseItem(item) {
  const [title = ""] = tagValues(item, "title");
  const [link = ""] = tagValues(item, "link");
  const [guid = ""] = tagValues(item, "guid");
  const [pubDate = ""] = tagValues(item, "pubDate");
  const [html = ""] = tagValues(item, "content:encoded");

  const url = new URL(decode(link));
  if (url.protocol !== "https:" || !/(^|\.)medium\.com$/.test(url.hostname)) {
    throw new Error(`unexpected article link: ${link}`);
  }
  url.search = "";

  const words = toText(html).split(" ").length;
  return {
    id: guid.split("/").pop(),
    title: toText(title).replace(/\s+([?!])/g, "$1"),
    url: url.href,
    publishedAt: new Date(pubDate).toISOString(),
    readingTime: `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min`,
    tags: tagValues(item, "category").map(toText),
    summary: summarize(html),
    outline: outlineOf(html),
  };
}

async function fetchFeed() {
  const errors = [];
  for (const feed of FEEDS) {
    try {
      const response = await fetch(feed, {
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const xml = await response.text();
      if (!xml.includes("<rss")) throw new Error("not an RSS feed");
      return tagValues(xml, "item").map(parseItem);
    } catch (error) {
      errors.push(`${feed}: ${error.message}`);
    }
  }
  throw new Error(errors.join("; "));
}

try {
  const fetched = await fetchFeed();
  const saved = JSON.parse(await readFile(OUTPUT, "utf8").catch(() => "[]"));

  // The feed only carries the most recent articles, so keep older saved ones.
  // To remove an article deleted on Medium, delete its entry from the JSON.
  const byId = new Map([...saved, ...fetched].map((a) => [a.id, a]));
  const articles = [...byId.values()].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  await writeFile(OUTPUT, `${JSON.stringify(articles, null, 2)}\n`);
  console.log(`[articles] synced ${fetched.length}, ${articles.length} total`);
} catch (error) {
  console.warn(`[articles] keeping the last synced list — ${error.message}`);
}
