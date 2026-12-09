// Check final HTML, including Next's nested metadata inheritance behavior.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");

const site = "https://www.ovnnexus.com";
const sitemap = fs.readFileSync(".next/server/app/sitemap.xml.body", "utf8");
const modules = fs.readdirSync("content/education")
  .filter((file) => file.endsWith(".md"))
  .map((file) => `education/${file.slice(0, -3)}`);

for (const route of ["education", "about", "for-hygienists", "ce", "blog", "science", ...modules, "login", "signup"]) {
  const doc = new JSDOM(fs.readFileSync(`.next/server/app/${route}.html`, "utf8")).window.document;
  const url = `${site}/${route}`;
  for (const selector of ['link[rel="canonical"]', 'meta[name="description"]', 'meta[property="og:url"]', 'meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    assert.equal(doc.querySelectorAll(selector).length, 1, `${route}: exactly one ${selector}`);
  }
  assert.equal(doc.querySelector('link[rel="canonical"]')?.href, url, `${route}: canonical`);
  assert.equal(doc.querySelector('meta[property="og:url"]')?.content, url, `${route}: share URL`);
  assert.equal(doc.querySelector('meta[property="og:title"]')?.content, doc.title, `${route}: share title`);
  assert.equal(doc.querySelector('meta[name="twitter:title"]')?.content, doc.title, `${route}: Twitter title`);
  assert.equal(doc.querySelector('meta[property="og:description"]')?.content, doc.querySelector('meta[name="description"]')?.content, `${route}: share description`);
  assert(doc.querySelector('meta[property="og:image"]')?.content, `${route}: share image`);
  if (route === "science") {
    assert.equal(doc.querySelector('meta[property="og:type"]')?.content, "article", "science: article type");
    assert.equal(doc.querySelector('meta[property="article:author"]')?.content, "S. Thaddeus Connelly, DDS, MD, PhD, FACS", "science: attribution");
  }
  if (route === "login" || route === "signup") {
    assert(doc.querySelector('meta[name="robots"]')?.content.includes("noindex"), `${route}: noindex`);
    assert(doc.querySelector('meta[name="googlebot"]')?.content.includes("noindex"), `${route}: Google noindex`);
    assert(!sitemap.includes(`<loc>${url}</loc>`), `${route}: absent from sitemap`);
  } else {
    assert(sitemap.includes(`<loc>${url}</loc>`), `${route}: present in sitemap`);
  }
}

// Full originals live on LinkedIn; this intentional strategy must survive.
const editions = JSON.parse(fs.readFileSync("lib/data/bulletin-editions.json", "utf8"));
for (const edition of editions) {
  const doc = new JSDOM(fs.readFileSync(`.next/server/app/blog/${edition.slug}.html`, "utf8")).window.document;
  assert.equal(doc.querySelector('link[rel="canonical"]')?.href, edition.url, `${edition.slug}: original-source canonical`);
}
console.log(`Verified page metadata, ${modules.length} module sitemap entries, utility noindex, and ${editions.length} syndicated canonicals.`);
