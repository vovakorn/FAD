import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { articlePath, publishedArticles, SITE_URL } from "../app/articles.ts";

const readPage = file => readFile(new URL(`../dist/server/prerendered-routes/${file}`, import.meta.url), "utf8");
test("published articles are prerendered, indexable, connected, and have valid Article and BreadcrumbList", async () => {
  const home = await readPage("index.html");
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.equal(publishedArticles.length, 3);
  for (const article of publishedArticles) {
    const path = articlePath(article);
    const html = await readPage(`${path.slice(1, -1)}.html`);
    assert.match(html, /<meta name="robots" content="index, follow"/);
    assert.doesNotMatch(html, /<meta name="robots"[^>]*noindex/);
    assert.ok(html.includes(`<title>${article.title}</title>`));
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL}${path}"`));
    assert.ok(html.includes(`property="og:url" content="${SITE_URL}${path}"`));
    assert.equal((html.match(/<h1>/g) ?? []).length, 1);
    assert.ok(html.includes(`<h1>${article.title}</h1>`));
    assert.ok(html.includes(`class="article-description">${article.description}`));
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
    assert.equal(schemas.length, 2);
    const story = schemas.find(s=>s["@type"] === "Article");
    assert.equal(story.url, `${SITE_URL}${path}`);
    assert.equal(story.headline, article.title);
    assert.ok(!("author" in story) && !("datePublished" in story));
    assert.equal(schemas.find(s=>s["@type"] === "BreadcrumbList").itemListElement[1].item, story.url);
    assert.match(html, /data-cta-type="demo" data-cta-position="article"/);
    assert.match(html, /111780110/);
    assert.ok(home.includes(`href="${path}"`));
    for (const other of publishedArticles.filter(other=>other.slug!==article.slug)) assert.ok(html.includes(`href="${articlePath(other)}"`));
    assert.ok(sitemap.includes(`${SITE_URL}${path}`));
  }
});
