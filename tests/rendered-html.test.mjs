import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const html = await readFile(new URL("../dist/server/prerendered-routes/index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

test("prerendered page describes the course accurately", () => {
  assert.match(html, /<html[^>]*lang="ru"/);
  for (const phrase of ["порядок в рабочей почте", "7–14 дней", "18 уроков", "12 тестов", "399 ₽", "сертификат Stepik", "Фрагмент первого урока", "Архив и синхронизация", "Профиль автора на Stepik"]) assert.ok(html.includes(phrase), phrase);
  assert.match(html, /https:\/\/stepik\.org\/users\/31051080/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
});
test("demo and purchase remain distinct, including the final section", () => {
  const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map(m=>m[0]);
  const at = (position, type) => anchors.filter(a=>a.includes(`data-cta-position="${position}"`) && a.includes(`data-cta-type="${type}"`));
  for (const pos of ["hero", "outcomes", "program", "final"]) {
    assert.equal(at(pos,"demo").length,1,pos);
    assert.match(at(pos,"demo")[0], /href="https:\/\/stepik\.org\/lesson\/1726205\/step\/1"/);
  }
  for (const pos of ["header", "final", "footer"]) {
    assert.equal(at(pos,"purchase").length,1,pos);
    assert.match(at(pos,"purchase")[0], /href="https:\/\/stepik\.org\/a\/239349\/pay\?promo=4d37e51baa88139a"/);
  }
  assert.match(html, /111780110/);
});
test("mobile layout and FAQ icons have explicit compact styles", () => {
  assert.match(css, /\.hero h1\{font-size:clamp\(34px,10.25vw,42px\)/);
  assert.match(css, /\.method-card\{min-height:0;padding:20px\}/);
  assert.match(css, /\.faq-list summary span\{flex:0 0 24px/);
  assert.match(css, /\.program-label\{font-size:13px;color:#a6481b/);
});

test("homepage canonical, editorial sources and structured data are accurate", () => {
  assert.match(html, /<title>Inbox Zero: как навести порядок в рабочей почте<\/title>/);
  assert.match(html, /<h1><em>Inbox Zero:<\/em> как навести порядок в рабочей почте<\/h1>/);
  assert.match(html, /rel="canonical" href="https:\/\/zero-inbox\.ru\/?"/);
  assert.match(html, /https:\/\/speakerdeck\.com\/merlinmann\/inbox-zero-action-based-email/);
  assert.match(html, /https:\/\/fi\.co\/insight\/how-to-take-control-of-your-email-build-the-inbox-zero-habit-in-exactly-21-days/);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
  const course = schemas.find(schema => schema["@type"] === "Course");
  assert.equal(course.offers.price, "399");
  assert.equal(course.offers.priceCurrency, "RUB");
  assert.equal(course.timeRequired, "PT5H");
  assert.ok(!("numberOfCredits" in course));
  assert.equal(schemas.find(schema => schema["@type"] === "FAQPage").mainEntity.length, 4);
});
