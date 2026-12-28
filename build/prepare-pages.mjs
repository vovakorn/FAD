import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { articlePath, publishedArticles, sitemapEntries } from "../app/articles.ts";

const xmlEscape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries().map(entry => `  <url>\n    <loc>${xmlEscape(entry.url)}</loc>\n${entry.lastModified ? `    <lastmod>${xmlEscape(entry.lastModified)}</lastmod>\n` : ""}${entry.changeFrequency ? `    <changefreq>${entry.changeFrequency}</changefreq>\n` : ""}${entry.priority === 1 ? "    <priority>1.0</priority>\n" : ""}  </url>`).join("\n")}\n</urlset>\n`;

if (process.argv.includes("--sitemap-only")) {
  await writeFile("public/sitemap.xml", xml);
  process.exit(0);
}

// Preflight every published article. Vinext writes .html files for flat routes;
// GitHub Pages serves their content under stable trailing-slash directory URLs.
const prerender = "dist/server/prerendered-routes";
const pages = [["index.html", await readFile(join(prerender, "index.html"))]];
try { pages.push(["404.html", await readFile(join(prerender, "404.html"))]); }
catch (error) {
  // With trailingSlash, Vinext may not regenerate a 404; retain the existing Pages 404.
  if (error.code !== "ENOENT") throw error;
  await readFile("docs/404.html");
}
for (const article of publishedArticles) {
  const folder = articlePath(article).slice(1, -1);
  let body;
  try { body = await readFile(join(prerender, `${folder}.html`)); }
  catch (error) {
    if (error.code !== "ENOENT") throw error;
    body = await readFile(join(prerender, folder, "index.html"));
  }
  const html = body.toString("utf8");
  if (!html.includes(`href="https://zero-inbox.ru${articlePath(article)}"`)) throw new Error(`Missing canonical for ${folder}`);
  pages.push([join(folder, "index.html"), body]);
}
const existing = await readdir("docs/blog").catch(error => { if (error.code === "ENOENT") return []; throw error; });
for (const slug of existing) {
  if (!publishedArticles.some(article => article.slug === slug)) throw new Error(`Unregistered existing blog path: ${slug}; remove or redirect it intentionally`);
}
await cp("dist/client", "docs", { recursive: true, force: true });
for (const [file, body] of pages) {
  if (file.includes("/")) await mkdir(join("docs", file, ".."), { recursive: true });
  await writeFile(join("docs", file), body);
}
await writeFile("docs/sitemap.xml", xml);
await writeFile("docs/.nojekyll", "");
// Existing custom domain is preserved; never publish from this script.
console.log(`Prepared ${publishedArticles.length + 1} public page(s) in docs; no deployment performed.`);
