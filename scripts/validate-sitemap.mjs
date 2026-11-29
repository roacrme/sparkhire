/**
 * Validates production sitemap + robots + AEO discovery files.
 * Usage: node scripts/validate-sitemap.mjs [baseUrl]
 */
const base = (process.argv[2] || "https://sparkhire.dpdns.org").replace(/\/$/, "");

async function headOrGet(path) {
  const url = `${base}${path}`;
  const res = await fetch(url, { redirect: "follow" });
  const text = path.endsWith(".xml") || path.endsWith(".txt") ? await res.text() : "";
  return { url, status: res.status, ok: res.ok, text, type: res.headers.get("content-type") || "" };
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function fail(msg) {
  console.error(`FAIL  ${msg}`);
  process.exitCode = 1;
}

function ok(msg) {
  console.log(`OK    ${msg}`);
}

const results = [];

const sitemap = await headOrGet("/sitemap.xml");
results.push(sitemap);
if (!sitemap.ok) fail(`sitemap.xml HTTP ${sitemap.status}`);
else ok(`sitemap.xml HTTP ${sitemap.status}`);

if (!sitemap.text.includes("<urlset") && !sitemap.text.includes("<sitemapindex")) {
  fail("sitemap.xml missing urlset/sitemapindex");
} else {
  ok("sitemap.xml has valid root element");
}

const locs = extractLocs(sitemap.text);
if (locs.length < 8) fail(`expected >=8 URLs, got ${locs.length}`);
else ok(`${locs.length} URLs in sitemap`);

const badHost = locs.filter((u) => !u.startsWith(base));
if (badHost.length) fail(`non-canonical hosts: ${badHost.join(", ")}`);
else ok("all sitemap locs use production origin");

const trailing = locs.filter((u) => u !== `${base}/` && !u.endsWith("/"));
if (trailing.length) fail(`missing trailing slash: ${trailing.join(", ")}`);
else ok("trailing-slash canonicals look correct");

for (const loc of locs) {
  const path = loc.slice(base.length) || "/";
  const page = await headOrGet(path === "" ? "/" : path);
  if (!page.ok) fail(`${loc} -> HTTP ${page.status}`);
  else ok(`${path || "/"} -> ${page.status}`);
}

const robots = await headOrGet("/robots.txt");
if (!robots.ok) fail(`robots.txt HTTP ${robots.status}`);
else ok(`robots.txt HTTP ${robots.status}`);
if (!/sitemap:\s*https:\/\/sparkhire\.dpdns\.org\/sitemap\.xml/i.test(robots.text)) {
  fail("robots.txt missing Sitemap: line");
} else ok("robots.txt declares sitemap");
if (!/User-Agent:\s*GPTBot/i.test(robots.text)) fail("robots.txt missing GPTBot rule");
else ok("robots.txt allows GPTBot");

for (const path of ["/llms.txt", "/llms-full.txt"]) {
  const file = await headOrGet(path);
  if (!file.ok) fail(`${path} HTTP ${file.status}`);
  else ok(`${path} HTTP ${file.status} (${file.text.length} bytes)`);
}

if (process.exitCode) {
  console.error("\nSitemap validation failed.");
  process.exit(1);
}
console.log("\nSitemap validation passed.");
