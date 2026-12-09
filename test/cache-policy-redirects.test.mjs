import fs from "node:fs";
/**
 * Direct unit coverage for the two pure redirect-target helpers in
 * src/lib/cache-policy.ts.
 *
 * These were previously exercised only INDIRECTLY, through the esbuild-
 * bundled middleware in test/middleware.test.mjs. That bundle gates the
 * redirect branch on `PUBLIC_HAS_RUNTIME` (see the define in that file), so
 * the helpers' own edge cases — in particular the "/previous-artists/single"
 * listing-vs-slug guard, whose absence redirects into a 404 — had no test
 * that would fail if the guard were deleted.
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
  canonicalSearch,
  legacyPreviousArtistTarget,
  legacyRedirectTarget,
  trailingSlashRedirectTarget,
} from "../src/lib/cache-policy.ts";

// --- legacyRedirectTarget (all old deep-link shapes, 2026-09-14) -----------

test("legacyRedirectTarget: old blog and Nation booking deep links reach today's paths", () => {
  assert.equal(legacyRedirectTarget("/blog/ninetone_signar_avdelning"), "/news/ninetone_signar_avdelning");
  assert.equal(legacyRedirectTarget("/blog/ninetone_signar_avdelning/"), "/news/ninetone_signar_avdelning");
  assert.equal(legacyRedirectTarget("/ninetone-nation/booking/joakim_lundell"), "/ninetone-nation/joakim_lundell");
  // Still owns the previous-artist shapes.
  assert.equal(legacyRedirectTarget("/previous-artists/kuokka"), "/records/artists/previous/single/kuokka");
});

test("legacyRedirectTarget: re-slugged client URLs from the GSC export reach the client's current slug (2026-09-14)", () => {
  // Verified in FM: bangarden_customs → "bangarden" (Active), luddze_ → "luddze" (Active).
  assert.equal(legacyRedirectTarget("/management/clients/bangarden_customs"), "/management/clients/bangarden");
  assert.equal(legacyRedirectTarget("/management/clients/bangarden_customs/"), "/management/clients/bangarden");
  assert.equal(legacyRedirectTarget("/management/clients/luddze_"), "/management/clients/luddze");
  // Every other client slug is left to the page (data-driven cross-roster 301 or 404).
  assert.equal(legacyRedirectTarget("/management/clients/raketforskaren"), null);
  assert.equal(legacyRedirectTarget("/management/clients/bangarden"), null);
  assert.equal(legacyRedirectTarget("/management/clients/previous"), null);
  assert.equal(legacyRedirectTarget("/management/clients/previous/single/raketforskaren"), null);
  // Prototype keys are not aliases.
  assert.equal(legacyRedirectTarget("/management/clients/constructor"), null);
});

test("legacyRedirectTarget: artist URLs with no division reach the Records artist pages (Wikipedia's Harley Huke reference, 2026-11-10)", () => {
  assert.equal(legacyRedirectTarget("/artists/harley_huke"), "/records/artists/harley_huke");
  assert.equal(legacyRedirectTarget("/artists/harley_huke/"), "/records/artists/harley_huke");
  assert.equal(legacyRedirectTarget("/artists/joakim_lundell"), "/records/artists/joakim_lundell");
  assert.equal(legacyRedirectTarget("/artists"), "/records/artists");
  assert.equal(legacyRedirectTarget("/artists/"), "/records/artists");
  // Only the two shapes that existed: nothing deeper, and no look-alike prefix.
  assert.equal(legacyRedirectTarget("/artists/a/b"), null);
  assert.equal(legacyRedirectTarget("/artistsx/harley_huke"), null);
  assert.equal(legacyRedirectTarget("/records/artists"), null);
  assert.equal(legacyRedirectTarget("/records/artists/harley_huke"), null);
});

test("legacyRedirectTarget: client URLs with no division, /management/{slug} and the old home URLs (Search Console 404 export, 2026-11-29)", () => {
  assert.equal(legacyRedirectTarget("/clients"), "/management/clients");
  assert.equal(legacyRedirectTarget("/clients/"), "/management/clients");
  assert.equal(legacyRedirectTarget("/clients/mekbrudarna"), "/management/clients/mekbrudarna");
  assert.equal(legacyRedirectTarget("/clients/a/b"), null);
  assert.equal(legacyRedirectTarget("/clientsx/theo"), null);

  assert.equal(legacyRedirectTarget("/management/joakim-lundell"), "/management/clients/joakim-lundell");
  assert.equal(legacyRedirectTarget("/management/luddze_/"), "/management/clients/luddze_");
  // The real pages under /management are never redirected.
  assert.equal(legacyRedirectTarget("/management"), null);
  assert.equal(legacyRedirectTarget("/management/"), null);
  assert.equal(legacyRedirectTarget("/management/clients"), null);
  assert.equal(legacyRedirectTarget("/management/clients/"), null);
  assert.equal(legacyRedirectTarget("/management/contact-management"), null);
  // Every real page file directly under src/pages/management must be exempt, or it 301s
  // to a client page that does not exist (/management/contact-client did, 2026-12-09).
  for (const file of fs.readdirSync(new URL("../src/pages/management/", import.meta.url))) {
    if (!file.endsWith(".astro") || file === "index.astro") continue;
    const page = `/management/${file.replace(/\.astro$/, "")}`;
    assert.equal(legacyRedirectTarget(page), null, page);
  }

  for (const home of ["/index", "/index.html", "/index.php", "/index.html/"]) {
    assert.equal(legacyRedirectTarget(home), "/", home);
  }
  assert.equal(legacyRedirectTarget("/index.php/pantherfarm"), null, "old Joomla deep links stay 404");
  assert.equal(legacyRedirectTarget("/indexes"), null);
});

test("legacyRedirectTarget: real routes and unrelated paths are never rewritten", () => {
  assert.equal(legacyRedirectTarget("/ninetone-nation/booking"), null, "the booking LISTING is a real page");
  assert.equal(legacyRedirectTarget("/ninetone-nation/booking/"), null);
  assert.equal(legacyRedirectTarget("/ninetone-nation/kategori/artist"), null, "new category pages");
  assert.equal(legacyRedirectTarget("/blog"), null, "astro.config owns the bare /blog");
  assert.equal(legacyRedirectTarget("/blog/a/b"), null);
  assert.equal(legacyRedirectTarget("/news/x"), null);
  assert.equal(legacyRedirectTarget("/records/artists/doug_seegers"), null, "roster-driven, not a pattern");
});

// --- legacyPreviousArtistTarget -------------------------------------------

test("legacyPreviousArtistTarget: both legacy shapes reach today's detail path", () => {
  assert.equal(
    legacyPreviousArtistTarget("/previous-artists/kuokka"),
    "/records/artists/previous/single/kuokka",
  );
  assert.equal(
    legacyPreviousArtistTarget("/previous-artists/single/kuokka"),
    "/records/artists/previous/single/kuokka",
  );
  // A trailing slash on the legacy link resolves to the same canonical target,
  // not to a second redirect hop.
  assert.equal(
    legacyPreviousArtistTarget("/previous-artists/kuokka/"),
    "/records/artists/previous/single/kuokka",
  );
});

test("legacyPreviousArtistTarget: bare '/previous-artists/single' is the LISTING, not a slug", () => {
  // Without the guard this becomes /records/artists/previous/single/single —
  // a permanent redirect into a 404. public/_redirects carries the same rule.
  assert.equal(
    legacyPreviousArtistTarget("/previous-artists/single"),
    "/records/artists/previous",
  );
  assert.equal(
    legacyPreviousArtistTarget("/previous-artists/single/"),
    "/records/artists/previous",
  );
});

test("legacyPreviousArtistTarget: returns null for anything it does not own", () => {
  // The bare listing is owned by astro.config.mjs's static `redirects`.
  assert.equal(legacyPreviousArtistTarget("/previous-artists"), null);
  assert.equal(legacyPreviousArtistTarget("/previous-artists/"), null);
  // Deeper than one slug segment is not a legacy shape.
  assert.equal(legacyPreviousArtistTarget("/previous-artists/single/a/b"), null);
  // Unrelated paths, and the modern path itself, must never be rewritten —
  // rewriting the destination would be a redirect loop.
  assert.equal(legacyPreviousArtistTarget("/records/artists/previous/single/kuokka"), null);
  assert.equal(legacyPreviousArtistTarget("/"), null);
  assert.equal(legacyPreviousArtistTarget("/news/some-post"), null);
});

// --- trailingSlashRedirectTarget ------------------------------------------

test("trailingSlashRedirectTarget: strips exactly one trailing slash", () => {
  assert.equal(trailingSlashRedirectTarget("/records/"), "/records");
  assert.equal(trailingSlashRedirectTarget("/records/artists/anjo/"), "/records/artists/anjo");
});

test("trailingSlashRedirectTarget: null when there is nothing to canonicalize", () => {
  // Root is never redirected — stripping would produce "", not a path.
  assert.equal(trailingSlashRedirectTarget("/"), null);
  assert.equal(trailingSlashRedirectTarget("/records"), null);
});

test("trailingSlashRedirectTarget: honours the SKIP list it shares with the cache bypass", () => {
  // A redirect here would bounce a POST /api/contact/ and, for /404, feed the
  // nested-rewrite path the middleware deliberately never caches.
  assert.equal(trailingSlashRedirectTarget("/api/contact/"), null);
  assert.equal(trailingSlashRedirectTarget("/404/"), null);
});

// --- canonicalSearch -------------------------------------------------------

test("canonicalSearch: tracking-only params collapse onto the bare cache key", () => {
  assert.equal(canonicalSearch(""), "");
  assert.equal(canonicalSearch("?utm_source=newsletter&utm_medium=email"), "");
  // The contact page reads ?artist= in the browser only.
  assert.equal(canonicalSearch("?artist=Joakim%20Lundell"), "");
});

test("canonicalSearch: any meaningful param returns null so the request bypasses the shared cache", () => {
  // /search-result?q=… must never be served another visitor's cached answer.
  assert.equal(canonicalSearch("?q=anjo"), null);
  // One real param alongside tracking params still disqualifies the whole URL.
  assert.equal(canonicalSearch("?utm_source=x&q=anjo"), null);
});

// ---------------------------------------------------------------------------
// 2026-09-12 adversarial review: doubled slashes
// ---------------------------------------------------------------------------
import { collapseSlashes } from "../src/lib/cache-policy.ts";

test("collapseSlashes: folds every run of slashes and returns null when already canonical", () => {
  assert.equal(collapseSlashes("//evil.com/"), "/evil.com/");
  assert.equal(collapseSlashes("/en//admin/publish"), "/en/admin/publish");
  assert.equal(collapseSlashes("///a////b"), "/a/b");
  assert.equal(collapseSlashes("/records/artists"), null);
  assert.equal(collapseSlashes("/"), null);
});
