import assert from "node:assert/strict";
import { test } from "node:test";
import { COURSE_URLS, getTrackedCourseUrl } from "../app/course-url.ts";
const search = "?utm_source=yandex&utm_medium=cpc&utm_campaign=inbox_zero_search_test_01&utm_content=1.2&utm_term=abc&yclid=123&openstat=x&promo=bad&unknown=private";
test("separate demo and purchase routes preserve attribution", () => {
  for (const type of ["demo", "purchase"]) {
    const url = new URL(getTrackedCourseUrl(type, search));
    assert.equal(url.origin, "https://stepik.org");
    assert.equal(url.pathname, new URL(COURSE_URLS[type]).pathname);
    for (const [k,v] of new URLSearchParams(search))
      if (k.startsWith("utm_") || ["yclid","openstat"].includes(k)) assert.equal(url.searchParams.get(k),v);
    assert.equal(url.searchParams.has("unknown"),false);
    assert.equal(url.searchParams.get("promo"),new URL(COURSE_URLS[type]).searchParams.get("promo"));
  }
});
test("no attribution remains valid and yclid is not duplicated", () => {
  assert.equal(getTrackedCourseUrl("demo",""),COURSE_URLS.demo);
  assert.equal(getTrackedCourseUrl("purchase",""),COURSE_URLS.purchase);
  assert.equal(new URL(getTrackedCourseUrl("purchase","?yclid=1&yclid=2")).searchParams.getAll("yclid").length,1);
});
