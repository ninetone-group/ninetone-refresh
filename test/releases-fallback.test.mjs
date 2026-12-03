// 2026-12-03 — Office answered HTTP 400 to the discography read of seven
// artists and their pages answered 500 for over a week. The detail read now
// falls back to the same artist without its releases. These pin the three
// outcomes of src/lib/releases-fallback.ts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { withoutRelatedOnFailure } from "../src/lib/releases-fallback.ts";

test("a read that succeeds is returned as complete and the fallback is never called", async () => {
  const logged = [];
  const read = await withoutRelatedOnFailure({
    what: "discography of karakou",
    full: async () => [{ fieldData: { SLUG: "karakou" }, portalData: { "Green Web Category": [{}, {}] } }],
    bare: async () => { throw new Error("the fallback must not run"); },
    log: (...args) => logged.push(args),
  });
  assert.equal(read.complete, true);
  assert.equal(read.value[0].portalData["Green Web Category"].length, 2);
  assert.equal(logged.length, 0);
});

test("a refused release read falls back to the record without releases, and says so", async () => {
  const logged = [];
  const refusal = new Error("Office API_ARTIST_DETAIL unavailable: HTTP 400");
  const read = await withoutRelatedOnFailure({
    what: "discography of julian_hall",
    full: async () => { throw refusal; },
    bare: async () => ({ SLUG: "julian_hall", "Head Artist": "Julian Hall" }),
    log: (...args) => logged.push(args),
  });
  assert.equal(read.complete, false, "the caller must be able to tell an empty discography from a failed read");
  assert.deepEqual(read.value, { SLUG: "julian_hall", "Head Artist": "Julian Hall" });
  assert.equal(logged.length, 1, "a silent fallback would hide the outage");
  assert.match(logged[0][0], /^\[related-read\] discography of julian_hall failed/);
  assert.equal(logged[0][1], refusal);
});

test("when the fallback read fails too, its error propagates: the source is down, not refusing one portal", async () => {
  await assert.rejects(
    withoutRelatedOnFailure({
      what: "discography of corroded",
      full: async () => { throw new Error("HTTP 400"); },
      bare: async () => { throw new Error("Office API_ARTIST_DETAIL unavailable: HTTP 503"); },
      log: () => {},
    }),
    /HTTP 503/,
  );
});
