/**
 * Validates production sitemap + robots + AEO + on-page SEO signals.
 * Usage: node scripts/validate-sitemap.mjs [baseUrl]
 */
const base = (process.argv[2] || "https://sparkhire.dpdns.org").replace(/\/$/, "");

async function get(path) {
  const url = path.startsWith("http") ? path : `${base}${path}`;
  const res = await fetch(url, { redirect: "follow" });
  const text = await res.text();
  return {
    url,
    status: res.status,
    ok: res.ok,
    text,
    type: res.headers.get("content-type") || "",
  };
}

function extractPageLocs(xml) {
  // Only top-level <loc> under <url>, not <image:loc>
  return [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function metaContent(html, attrName, attrValue) {
  const re = new RegExp(
    `<meta[^>]+${attrName}=["']${attrValue}["'][^>]+content=["']([^"']+)["']|<meta[^>]+content=["']([^"']+)["'][^>]+${attrName}=["']${attrValue}["']`,
    "i",
  );
  const m = html.match(re);
  return m ? m[1] || m[2] : null;
}

function linkHref(html, rel) {
  const re = new RegExp(
    `<link[^>]+rel=["']${rel}["'][^>]+href=["']([^"']+)["']|<link[^>]+href=["']([^"']+)["'][^>]+rel=["']${rel}["']`,
    "i",
  );
  const m = html.match(re);
  return m ? m[1] || m[2] : null;
}

function fail(msg) {
  console.error(`FAIL  ${msg}`);
  process.exitCode = 1;
}

function ok(msg) {
  console.log(`OK    ${msg}`);
}

const sitemap = await get("/sitemap.xml");
if (!sitemap.ok) fail(`sitemap.xml HTTP ${sitemap.status}`);
else ok(`sitemap.xml HTTP ${sitemap.status} (${sitemap.type})`);

if (!sitemap.text.includes("<urlset")) fail("sitemap.xml missing urlset");
else ok("sitemap.xml has urlset");

if (!sitemap.text.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"')) {
  fail("sitemap.xml missing image namespace");
} else ok("sitemap.xml includes image extension");

const imageLocs = [...sitemap.text.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((m) =>
  m[1].trim(),
);
if (imageLocs.length < 6) fail(`expected image locs, got ${imageLocs.length}`);
else ok(`${imageLocs.length} image sitemap entries`);

const unstable = [...sitemap.text.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)]
  .map((m) => m[1])
  .filter((d) => !/T12:00:00\.000Z$/.test(d));
if (unstable.length) fail(`unstable lastmod timestamps: ${unstable.join(", ")}`);
else ok("stable lastmod timestamps (not build-time)");

const locs = extractPageLocs(sitemap.text);
if (locs.length < 8) fail(`expected >=8 URLs, got ${locs.length}`);
else ok(`${locs.length} page URLs in sitemap`);

const badHost = locs.filter((u) => !u.startsWith(base));
if (badHost.length) fail(`non-canonical hosts: ${badHost.join(", ")}`);
else ok("all sitemap locs use production origin");

const trailing = locs.filter((u) => u !== `${base}/` && !u.endsWith("/"));
if (trailing.length) fail(`missing trailing slash: ${trailing.join(", ")}`);
else ok("trailing-slash canonicals look correct");

for (const loc of locs) {
  const path = loc.slice(base.length) || "/";
  const page = await get(path === "" ? "/" : path);
  if (!page.ok) {
    fail(`${loc} -> HTTP ${page.status}`);
    continue;
  }

  const canonical = linkHref(page.text, "canonical");
  const ogUrl = metaContent(page.text, "property", "og:url");
  const robots = metaContent(page.text, "name", "robots") || "";
  const hasSitemapLink = /rel=["']sitemap["']/i.test(page.text);
  const hasLlms = /href=["']\/llms\.txt["']/i.test(page.text);
  const jsonLd = [...page.text.matchAll(/application\/ld\+json/gi)].length;

  if (canonical !== loc) fail(`${path} canonical=${canonical} expected=${loc}`);
  else if (ogUrl !== loc) fail(`${path} og:url=${ogUrl} expected=${loc}`);
  else if (/noindex/i.test(robots)) fail(`${path} robots noindex`);
  else if (!hasSitemapLink) fail(`${path} missing <link rel="sitemap">`);
  else if (!hasLlms) fail(`${path} missing llms.txt discovery link`);
  else if (jsonLd < 1) fail(`${path} missing JSON-LD`);
  else ok(`${path} 200 · canonical+og match · ld=${jsonLd}`);
}

for (const img of new Set(imageLocs)) {
  const asset = await get(img);
  if (!asset.ok) fail(`image ${img} -> HTTP ${asset.status}`);
  else ok(`image ${img.slice(base.length)} -> ${asset.status}`);
}

const robots = await get("/robots.txt");
if (!robots.ok) fail(`robots.txt HTTP ${robots.status}`);
else ok(`robots.txt HTTP ${robots.status}`);
if (!/^Host:\s*sparkhire\.dpdns\.org\s*$/m.test(robots.text)) {
  fail("robots.txt Host must be sparkhire.dpdns.org (no scheme)");
} else ok("robots.txt Host is scheme-free");
if (!/Sitemap:\s*https:\/\/sparkhire\.dpdns\.org\/sitemap\.xml/i.test(robots.text)) {
  fail("robots.txt missing Sitemap: line");
} else ok("robots.txt declares sitemap");
if (!/User-Agent:\s*GPTBot/i.test(robots.text)) fail("robots.txt missing GPTBot rule");
else ok("robots.txt allows GPTBot");
if (!/User-Agent:\s*Bytespider[\s\S]*?Disallow:\s*\//i.test(robots.text)) {
  fail("robots.txt should block Bytespider");
} else ok("robots.txt blocks Bytespider");

for (const path of ["/llms.txt", "/llms-full.txt"]) {
  const file = await get(path);
  if (!file.ok) fail(`${path} HTTP ${file.status}`);
  else if (!/sparkhire\.dpdns\.org/i.test(file.text)) fail(`${path} missing site URL`);
  else if (!/sitemap\.xml/i.test(file.text)) fail(`${path} missing sitemap pointer`);
  else ok(`${path} HTTP ${file.status} (${file.text.length} bytes)`);
}

const manifest = await get("/manifest.webmanifest");
if (!manifest.ok) fail(`manifest.webmanifest HTTP ${manifest.status}`);
else ok(`manifest.webmanifest HTTP ${manifest.status}`);

if (process.exitCode) {
  console.error("\nSEO validation failed.");
  process.exit(1);
}
console.log("\nSEO validation passed.");
