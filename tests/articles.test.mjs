import assert from "node:assert/strict";
import test from "node:test";
import { articlePath, articleMetadata, articleSchema, breadcrumbSchema, jsonLd, publishedArticles, sitemapEntries } from "../app/articles.ts";

const sample = { slug: "test-slug", title: "Тестовая статья", description: "Технические данные для проверки." };

test("article routes use unique, canonical directory URLs", () => {
  assert.equal(articlePath(sample), "/blog/test-slug/");
  assert.equal(articleMetadata(sample).alternates.canonical, "https://zero-inbox.ru/blog/test-slug/");
  assert.equal(articleMetadata(sample).openGraph.url, articleMetadata(sample).alternates.canonical);
  assert.equal(articleMetadata(sample).openGraph.type, "article");
  assert.throws(() => articlePath({ slug: "../private" }));
  assert.throws(() => sitemapEntries([sample, sample]), /Duplicate/);
});
test("structured data omits unconfirmed facts and matches breadcrumbs", () => {
  const schema = articleSchema(sample);
  assert.equal(schema["@type"], "Article");
  assert.equal(schema.headline, sample.title);
  assert.equal(schema.mainEntityOfPage["@id"], schema.url);
  assert.ok(!("author" in schema));
  assert.ok(!("datePublished" in schema));
  assert.ok(!("dateModified" in schema));
  assert.equal(breadcrumbSchema(sample).itemListElement[1].item, schema.url);
  assert.equal(jsonLd({ text: "</script>" }), '{"text":"\\u003c/script>"}');
  assert.equal(articleSchema({ ...sample, author: { name: "Автор" }, datePublished: "2027-01-02" }).author.name, "Автор");
});
test("sitemap contains only the homepage and registered articles", () => {
  assert.deepEqual(sitemapEntries().map(entry => entry.url), ["https://zero-inbox.ru/", ...publishedArticles.map(article => `https://zero-inbox.ru${articlePath(article)}`)]);
  assert.deepEqual(sitemapEntries([]).map(entry => entry.url), ["https://zero-inbox.ru/"]);
  assert.equal(sitemapEntries([{ ...sample, dateModified: "2027-01-02" }])[1].lastModified, "2027-01-02");
});
