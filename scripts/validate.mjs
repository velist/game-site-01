import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const errors = [];
const fail = (message) => errors.push(message);

const pages = [
  ["public/index.html", "https://catpettingsim.com/", true],
  ["public/about.html", "https://catpettingsim.com/about", true],
  ["public/privacy.html", "https://catpettingsim.com/privacy", true],
  ["public/terms.html", "https://catpettingsim.com/terms", true],
  ["public/contact.html", "https://catpettingsim.com/contact", true],
  ["public/404.html", null, false],
];

const disclaimer =
  "This is an unofficial fan site. It is not affiliated with, endorsed by, or operated by the developer. The game belongs to its creator.";

for (const [file, canonical, indexable] of pages) {
  const html = read(file);
  if (!html.includes("<html lang=\"en\">")) fail(`${file} missing lang=en`);
  if (!html.includes('name="viewport"')) fail(`${file} missing viewport`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  if (title.length < 15 || title.length > 70) fail(`${file} title length ${title.length}: ${title}`);
  if (indexable) {
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1] ?? "";
    if (description.length < 50 || description.length > 170) {
      fail(`${file} description length ${description.length}`);
    }
    if (!html.includes(`<link rel="canonical" href="${canonical}">`)) {
      fail(`${file} canonical should be ${canonical}`);
    }
    for (const tag of [
      "og:title",
      "og:description",
      "og:url",
      "og:image",
      "twitter:card",
      "twitter:image",
    ]) {
      if (!html.includes(tag)) fail(`${file} missing ${tag}`);
    }
    if (!html.includes('content="summary_large_image"')) fail(`${file} missing large twitter card`);
    if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail(`${file} should have exactly one h1`);
  } else if (!html.includes('content="noindex"')) {
    fail(`${file} should be noindex`);
  }
  if (!html.includes(disclaimer)) fail(`${file} missing the unofficial footer note`);
  if (!html.includes('href="/css/styles.css"')) fail(`${file} missing stylesheet`);
  if (!html.includes("zubu") && file !== "public/404.html") fail(`${file} should credit zubu`);
}

const home = read("public/index.html");
if (!home.includes('src="https://pet-the-cat.pages.dev/"')) fail("homepage iframe src is wrong");
if (!home.includes("Play on pet-the-cat.pages.dev")) fail("homepage missing the official-game fallback link");
if (!home.includes("https://x.com/zubububu")) fail("homepage missing the X credit");
if (home.includes("petthecat.fun")) fail("homepage still mentions petthecat.fun");
if (!home.includes('"@type": "VideoGame"')) fail("homepage missing VideoGame JSON-LD");
if (!home.includes('"@type": "FAQPage"')) fail("homepage missing FAQPage JSON-LD");

const stage = home.slice(home.indexOf('<section class="stage"'), home.indexOf('<div class="page-body">'));
if (stage.includes("data-ad-slot")) fail("an ad slot is inside the game stage");
if (!home.includes('data-ad-slot="belowStage"')) fail("missing below-game ad slot");
if (!home.includes('data-ad-slot="midContent"')) fail("missing mid-content ad slot");
if (home.indexOf('data-ad-slot="belowStage"') < home.indexOf("</section>")) {
  fail("belowStage ad slot should come after the game section");
}

const jsonBlocks = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
if (jsonBlocks.length < 1) fail("homepage missing JSON-LD script");
let faq = null;
for (const block of jsonBlocks) {
  let data;
  try {
    data = JSON.parse(block[1]);
  } catch (error) {
    fail(`JSON-LD did not parse: ${error.message}`);
    continue;
  }
  const nodes = data["@graph"] || [data];
  faq = nodes.find((node) => node["@type"] === "FAQPage") || faq;
  if (!nodes.some((node) => node["@type"] === "VideoGame")) {
    /* checked below */
  }
}
const graph = JSON.parse(jsonBlocks[0][1])["@graph"];
if (!graph.some((node) => node["@type"] === "VideoGame" && node.url === "https://pet-the-cat.pages.dev/")) {
  fail("VideoGame JSON-LD should point at the official game");
}
const questions = faq.mainEntity.map((item) => [item.name, item.acceptedAnswer.text]);
const visible = [...home.matchAll(/<article class="faq-item">\s*<h3>([^<]+)<\/h3>\s*<p>([^<]+)<\/p>/g)];
if (visible.length !== questions.length) {
  fail(`FAQ count mismatch: ${visible.length} visible, ${questions.length} in JSON-LD`);
}
for (let i = 0; i < questions.length; i += 1) {
  const [name, text] = questions[i];
  const found = visible.find((item) => item[1] === name);
  if (!found) fail(`FAQ question missing in HTML: ${name}`);
  else if (found[2] !== text) fail(`FAQ answer does not match JSON-LD: ${name}`);
}

const css = read("public/css/styles.css");
if (/position:\s*fixed/i.test(css)) fail("CSS uses position:fixed, which could cover the game");
if (!css.includes(".ad-slot")) fail("CSS missing ad slot rules");

const config = read("public/js/site-config.js");
const publisher = config.match(/adsensePublisherId:\s*"([^"]*)"/)?.[1];
if (publisher !== "ca-pub-3274177369095804") fail(`adsensePublisherId should be set, found ${publisher}`);
const ga = config.match(/ga4MeasurementId:\s*"([^"]*)"/)?.[1];
if (ga !== "") fail(`ga4MeasurementId should ship empty, found ${ga}`);
const adsenseTag =
  '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3274177369095804" crossorigin="anonymous"></script>';
for (const [file] of pages) {
  const html = read(file);
  if (!html.includes(adsenseTag)) fail(`${file} missing the static AdSense script`);
  if (html.includes("petthecat.fun")) fail(`${file} still mentions petthecat.fun`);
}
const adsTxt = read("public/ads.txt").trim();
if (adsTxt !== "google.com, pub-3274177369095804, DIRECT, f08c47fec0942fa0") {
  fail("ads.txt does not match the required line");
}
if (read("README.md").includes("petthecat.fun") || read("src/headers.js").includes("petthecat.fun")) {
  fail("petthecat.fun remains outside the HTML pages");
}
for (const key of ["belowStage", "midContent"]) {
  const value = config.match(new RegExp(`${key}:\\s*"([^"]*)"`))?.[1];
  if (value !== "") fail(`ad slot ${key} should ship empty, found ${value}`);
}
const email = config.match(/contactEmail:\s*"([^"]+)"/)?.[1];
if (!email || !email.includes("@")) fail("contactEmail missing");
for (const file of ["public/contact.html", "public/privacy.html", "public/terms.html"]) {
  const html = read(file);
  const mailtos = [...html.matchAll(/mailto:([^"]+)/g)].map((match) => match[1]);
  if (!mailtos.length || mailtos.some((value) => value !== email)) {
    fail(`${file} mailto links should all be ${email}`);
  }
}

const robots = read("public/robots.txt");
if (!robots.includes("Sitemap: https://catpettingsim.com/sitemap.xml")) fail("robots.txt missing sitemap");
if (!robots.includes("Allow: /")) fail("robots.txt should allow crawling");

const sitemap = read("public/sitemap.xml");
for (const [, canonical] of pages) {
  if (!canonical) continue;
  if (!sitemap.includes(`<loc>${canonical}</loc>`)) fail(`sitemap missing ${canonical}`);
}

const wrangler = read("wrangler.jsonc");
for (const bit of [
  '"name": "catpettingsim"',
  '"compatibility_date": "2026-12-11"',
  '"directory": "./public"',
  '"not_found_handling": "404-page"',
  '"run_worker_first": true',
  '"pattern": "catpettingsim.com"',
  '"pattern": "www.catpettingsim.com"',
]) {
  if (!wrangler.includes(bit)) fail(`wrangler.jsonc missing ${bit}`);
}

for (const asset of ["public/favicon.svg", "public/favicon-32.png", "public/apple-touch-icon.png", "public/og.png"]) {
  if (!fs.existsSync(path.join(root, asset))) fail(`missing ${asset}`);
}

if (errors.length) {
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log("validate: ok");
