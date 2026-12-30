# 0.3.3.18 · 2026-11-18

## 0.3.3.35 — 2026-12-30

- Use Ninetone's full white logo on its red background for search-result and browser icons. Provide a 96px PNG, a multi-size ICO and a matching Apple touch icon; keep the legacy SVG consistent. Google Search needs to recrawl the homepage before its cached icon changes.

## 0.3.3.34 — 2026-12-28

- Resolve local article images to absolute URLs for X and Open Graph previews.

## 0.3.3.33 — 2026-12-15

- Contact submissions that are only "test" are dropped: the name and every written answer are "Test", "testing", "Test Company" and the like. The sender sees the normal success message; nothing is stored or emailed (same treatment as the honeypot), and the Worker logs `contact: dropped test submission division=…` without personal data. The same Gmail address kept sending "Test" in every visible field of the Nation and Records forms after 0.3.3.29 required a message, leaving the honeypot empty, so it looks like someone checking the form before pitching rather than a naive bot. A real enquiry from someone named Test, or one that links to a "test" URL, still arrives.

## 0.3.3.32 — 2026-12-09

- /management/contact-client (the client enquiry form) 301'd to /management/clients/contact-client, a 404: the legacy `/management/{slug}` rule redirects anything not in `MANAGEMENT_PAGES`. Added it there, and a test now checks every page file under src/pages/management against that list.

## 0.3.3.31 — 2026-12-09

- Artist enquiry form laid out in one column again. The company field's `cols: 1` adds `sm:col-span-2`, which gave the single-column form grid a second column and squeezed email, message and the privacy notice side by side.

## 0.3.3.30 — 2026-12-09

The "Get in touch" button on an artist page opened the demo form ("We want your music", links to your music required), and on a client page the talent-application form. Wrong form for a booker, brand or journalist asking about that artist.

- New artist enquiry form at /records/contact-artist and /management/contact-client: name, email, optional company, required message, plus "Gäller: <artist>". Records artist and Management client buttons now open it. Same inboxes as before; a Records enquiry is titled "[Ninetone Records] Enquiry from …" instead of "Demo from …". noindex, not in the sitemap.
- `/api/contact` accepts either links (demo/talent form) or a message (enquiry form) for Records and Management; Nation still requires booking details.
- Demo form heading read "We vill ha din musik." on the Swedish page; it now has a fixed wording, "Vi vill ha din musik.", as do all the enquiry form's texts (src/i18n/overrides.json).

## 0.3.3.29 — 2026-12-09

Two contact-form requests from Patrik.

- The contact form now records which artist or client the visitor came from. The "Get in touch" and booking buttons on Records artist, Management client and Nation pages link with `?artist=<name>`; the form shows "Gäller: <name>" above the fields and sends it along. The email subject ends in "(re: <name>)" and the body starts with "Regarding: <name>". `artist` is an ignorable cache param: the form reads it in the browser, so every artist shares one cached contact page.
- A submission without the form's message field (links for Records and Management, details for Nation) is now rejected by `/api/contact` too, not only by the browser. The empty "Test" mails had only a name and an email, which a bot posting straight to the endpoint could send. A message of only spaces now gets the browser's "please fill in" prompt instead of an error.

## 0.3.3.28 — 2026-12-04

- News articles accept public video links from any platform in Office's existing four media slots. YouTube and standard Vimeo links stay inline, including YouTube Shorts/live URLs; other platforms show an accessible video card linking to the original clip.
- News video badges use the same validated links as the article. Provider links and query parameters are preserved; unknown platforms are never framed automatically.

## 0.3.3.27 — 2026-12-03

Seven Records artist pages answered 500 in both languages (Search Console: 14 server errors). Office refuses the discography read for those artists with HTTP 400 "Invalid website read"; the same artist without releases reads fine. The cause is in Office and is reported to Patrik.

- An artist page whose release read fails now renders without a discography instead of answering 500. The failure is logged as `[related-read]`.
- Such a page sends `x-data-degraded: discography` and is cached for one minute instead of the artist tier, and is never served stale, so the discography returns by itself within a minute of Office answering again.

## 0.3.3.26 — 2026-11-29

Search Console "Not found (404)" export, 199 URLs. 95 already resolved; this fixes the ones the site itself could fix.

- Roster cards no longer link to a bare YouTube channel id or "@handle" from Office. Those were relative links (/records/UC…) that Google crawled as 404s; only real web addresses become links now, as on the detail pages.
- Old URL shapes redirect: /clients and /clients/{slug} to the Management roster, /management/{slug} to the client page, and /index, /index.html, /index.php to the home page.
- A hyphenated slug from an older site (/artists/mia-elfqvist, /management/joakim-lundell) is tried in its underscore form before the page answers 404.

## 0.3.3.25 — 2026-11-21

- Use the flattened Office detail values returned by fmFind when loading an artist’s shop catalog.

## 0.3.3.24 — 2026-11-21

- Fetch public artist products using Shopify’s tokenless Storefront API with explicit currency and store-specific links. Public Storefront products also fill empty legacy Admin API results.

## 0.3.3.23 — 2026-11-21

- Read selected public collection names, images and storefront links from Office to avoid Shopify blocking Worker catalog reads.

## 0.3.3.22 — 2026-11-21

- Use the Workers-supported manual redirect mode for public Shopify reads, still rejecting redirects without forwarding credentials.

## 0.3.3.21 — 2026-11-21

- Artist merch uses the Shopify store saved in Office, including multiple collections and store-specific purchase links.
- Every selected public collection remains accessible when product reads are temporarily unavailable; legacy Ninetone selections retain their existing behavior.


- Turnélistans adress visas en gång även när Office-platsfältet redan innehåller spelplats och adress. Extra platsanvisning bevaras.

# 0.3.3.17 · 2026-11-18

- Nation-profiler visar endast webbmarkerade Office-bokningar, grupperade per turné med publik beskrivning, datum, spelplats, ort och adress.
- Tidigare spelningar finns kvar under respektive turné med märkningen Passerat datum.

# Changelog

## [0.3.3.20] - 2026-11-21

- Artist merch follows all Collection IDs selected in Office, combining products without duplicates. Clearing the selection hides merch. Existing single-ID profiles remain supported.

## [0.3.3.19] - 2026-11-21

- Records release descriptions now use Office Links → SoMe/Web → Svenska. English pages translate this Swedish source. Empty web text no longer displays the Spotify pitch.

All notable changes to the Ninetone Group site. Versions follow `MAJOR.MINOR.PATCH.MICRO`
(the number in `VERSION`).

## [0.3.3.16] - 2026-11-17

### Fixed
- Display the Nation booking category Humor/Komiker without an incorrect plural suffix. Office supplies this category when Comedy is selected for a Booking client.

## [0.3.3.15] - 2026-11-10

### Fixed
- `http://www.ninetone.com/...` now redirects to HTTPS. Plain HTTP on the www host answered with the full page; only the naked domain redirected.

## [0.3.3.14] - 2026-11-10

### Fixed
- When IndexNow refuses a report, the sitemap sync now keeps what it answered (HTTP status and message, with the key removed) in its record and in the Worker log. The first live run was refused and left no trace of why.

## [0.3.3.13] - 2026-11-10

### Added
- New pages are reported to IndexNow (Bing and the engines that share its feed) without anyone pressing Publish. Every five minutes the Worker compares its own sitemap with the one it last reported and sends the new URLs, plus news articles whose date changed. The first run reports the whole sitemap once. A refused ping waits six hours before the next try, and a sitemap that suddenly lost most of its URLs is ignored. Set the `INDEXNOW_SYNC` var to `off` to pause it. An edit to an existing profile is not reported, because the sitemap does not change.

## [0.3.3.12] - 2026-11-10

### Changed
- The site now states that Ninetone Group and Ninetone Records are the same organisation. The structured data on every page carries the alternate names "Ninetone" and "Ninetone Records", the legal name, a plain description in the page's language, founding year 2006, founder Patrik Frisk (linked to his team page) and the three divisions as sub-organisations.
- Homepage title is "Ninetone Group – Ninetone Records, Management & Nation" instead of "Ninetone Group".

## [0.3.3.11] - 2026-11-10

### Fixed
- Old artist links without a division (`/artists/harley_huke`, `/artists`) redirect to the Records artist pages instead of returning 404. English Wikipedia's reference for Harley Huke uses that address.

## [0.3.3.10] - 2026-11-10

### Fixed
- Homepage "Artist of the week" and "Client in focus" tiles show the profile's headline (the subheading on its page, without the name) instead of the full biography. Office returns the whole biography in the "short" text fields, which filled both tiles. A profile with no headline falls back to its short text, held to about 200 characters and ended at a full sentence.

## [0.3.3.9] - 2026-11-10

### Fixed
- Use the exact Swedish label Klienter in the Management roster heading and tabs, keeping Clients in English.

## [0.3.3.8] - 2026-11-03

### Added
- Refresh the website cache automatically from Office's committed public-content revision every minute.
- Keep explicitly published Office clients without photos visible when they move to the former-client roster.

## [0.3.3.7] - 2026-11-01

### Added
- **Office data-parity audit.** `scripts/office-parity-audit.mjs` runs every find the site
  issues against FileMaker and Office (read-only) and diffs them record by record and field
  by field, separating the normalisations the Codex report declares from real differences.
  Findings in `docs/office-parity-audit-2026-11-01.md`, every differing value under
  `docs/audit-evidence/office-parity-2026-11-01/`, follow-ups for Codex in
  `docs/handoff-codex-parity-2026-11-01.md`. No slug or image lost; one visible
  regression (Spotify pitch text on 945 releases) and 42 corrected release dates, both
  Office-side. Docs and script only; no site code change.

## [0.3.3.6] - 2026-11-01

### Added
- **Workflow rules in CLAUDE.md.** `main` is what production runs; one branch per
  change from fresh `main`; pull request before deploy; version and changelog in the
  same commit; the same rules go into every agent brief. Written after production ran
  an unmerged branch on 2026-11-01. Docs only.

## [0.3.3.5] - 2026-11-01

### Fixed
- Keep former Management clients with valid Office image URLs in lists, detail pages, sitemap and legacy redirects.
- Restore original team profile addresses and redirect the nine temporary Office-generated URLs permanently.

## [0.3.3.4] - 2026-11-01

### Changed
- Use the exact Swedish heading “Klienter” for the Management client portal;
  keep its English heading “Clients” and the existing destination unchanged.

## [0.3.3.3] - 2026-11-01

### Changed
- Serve website content from Ninetone Office through a compatible server-only adapter;
  retain the existing field names, slugs, Publish/cache and translation behavior.
- Serve prepared, immutable WebP images through the same-origin Cloudflare image cache.
  Release covers use the Office image URL; the GitHub Pages preview uses production
  image URLs and its own server build credential.
- Add bounded transport validation, redirect rejection, source-specific cache keys,
  image integrity/type checks, and transport tests. Disable Astro's development-only
  dependency discovery to avoid parsing raw Astro frontmatter as JavaScript.
- Preserve the existing roster and explicitly include reactivated Margaux Dietz and
  new Records artist Annika Ljungberg. See the dated migration report for database
  mapping, one-time image import, verification and remaining editorial work.

## [0.3.3.2] - 2026-10-26

### Added
- **Handover to Codex for the database migration.** Patrik is replacing the FileMaker
  database with a new one on Google Cloud. `docs/handoff-codex-database-migration-2026-10-26.md`
  documents, from the code, how the site reads FileMaker today (one adapter in
  `src/lib/filemaker.ts`), the complete field map per layout with query filters and
  value formats, the homepage slot binding to portal row ids, what the image pipeline
  needs from a new source, the secrets, and the parts wired to FileMaker semantics.
  Recommends a new adapter under the existing getters rather than editing the 38 files
  that mention field names. Docs only; no code change.

## [0.3.3.1] - 2026-10-15

### Changed
- **News videos span the text column.** YouTube embeds on an article were laid out in a
  two-column grid, so a post with one video showed it at half width. Videos now stack one
  per row at the full width of the article text.

## [0.3.3.0] - 2026-10-15

### Added
- **RSS feed for news.** `/news.xml` (Swedish) and `/en/news.xml` (English) carry the 20
  latest articles with the full body as `content:encoded`, the excerpt as `description`,
  the proxied image as `media:content`, author, category and the FileMaker publish date.
  Every page advertises the feed for its own locale with a `rel="alternate"` link, so
  readers and browsers discover it from any URL. The feed translates through the same
  `fmText` kinds as the news pages, so it shares their cache keys and adds no new
  translation work; edge TTL is the news tier (15 min). Asked for by Patrik.

## [0.3.2.9] - 2026-10-12

### Added
- **Search Console baseline.** The GSC export taken four days after launch (Web search,
  2025-06-11 .. 2026-10-10) is checked in under `docs/seo/gsc/2026-10-12/` with a summary
  in `docs/seo/gsc/README.md`: 45 clicks and 1,800 impressions a day going in, brand
  queries a third of all clicks, artist detail pages two thirds of impressions at 1.2% CTR.
  Every `www.ninetone.com` URL in the export was fetched from production: 196 answer 200
  directly, 280 reach 200 through the legacy-URL redirects (mostly roster pages that now
  live under `/records/artists/previous/single/`), 20 are 404s worth 61 clicks in 16 months.
  Two read-only scripts for the monthly follow-up: `scripts/gsc-compare.mjs` (deltas by
  host, section, page and query between two exports) and `scripts/gsc-url-probe.mjs`
  (re-fetches the export's URLs and lists 404s and redirect chains).

## [0.3.2.8] - 2026-10-12

### Changed
- **Sitemap news entries carry `lastmod`.** Each `/news/...` URL (sv and en) now lists the
  article's FileMaker publish date, the same value the page already states as
  datePublished/dateModified in its JSON-LD. Google uses lastmod to choose which sitemap URLs
  to recrawl, so a freshly posted article is picked up sooner instead of waiting for the
  regular crawl of the news list. Roster, team and Nation entries still have no date field
  and still emit none. The FM date converter moved to `src/lib/fm-date.ts` (re-exported from
  `schema.ts`) so the pure sitemap builder can share it.

## [0.3.2.7] - 2026-10-11

### Fixed
- **Homepage tiles show their section colour in the hover mark.** The growing bar in a
  tile's top-left corner was white on every photo and dark tile, so only the paper-coloured
  "Demos" tile showed Records red while the Nation and Management tiles looked the same. The
  mark now takes the section colour on photo and dark tiles too; only a tile painted in its
  own accent (the navy Management tile) keeps a paper mark, where navy on navy would vanish.

## [0.3.2.6] - 2026-10-11

### Changed
- **"Client in focus" on the homepage rotates weekly, like the artist tile.** It used to show
  the most recently added Management client and only changed when one was added. It now
  walks the Management roster one client a week, offset half a week from the artist
  (artist steps Monday 00:00 UTC, client Thursday 12:00 UTC), so the two tiles never
  change on the same morning and "updated weekly" is true for both. The rotation lives in
  `src/lib/rotation.ts` with tests; `getLatestClient()` is gone.

## [0.3.2.5] - 2026-10-10

### Fixed
- **Artists without a Shopify collection no longer trigger a failed merch request on every
  render.** FileMaker holds the word "Upcoming" in `collectionId` for them (Tommy Nilsson,
  Tim Liljegren, Corroded, Joakim Lundell today); the pages sent it to Shopify, which
  answered 400, and each render logged a merch failure. A collection id that is not numeric
  now means "no merch", decided once in `src/lib/shopify.ts`. Nothing visible changes: the
  merch section was already hidden for them.

### Changed
- `CLAUDE.md` describes the launched setup (Cloudflare Worker in production, GitHub Pages
  as preview only, ship directly rather than through the review pipeline) and records why
  contact email goes out from `send.ninetone.com` and the apex mail records are off limits.

## [0.3.2.4] - 2026-10-10

### Fixed
- **Contact-form enquiries reach Ninetone by email.** Since launch every Records, Management
  and Nation submission was stored (90 days, `CONTACT_SUBMISSIONS`) but no email went out:
  Cloudflare Email Sending was never enabled for the domain, and the visitor was still told
  it had worked. The form now sends from `noreply@send.ninetone.com`, a dedicated subdomain
  onboarded to Email Sending, so Cloudflare's mail records live under `send.ninetone.com`
  and the apex records that carry Google Workspace mail are untouched. Enabling it on
  `ninetone.com` itself would have written a `p=reject` DMARC on the apex. Replies go to
  the visitor (`replyTo`), so the sender address is never answered.

## [0.3.2.3] - 2026-10-10

### Changed
- **New and edited text is translated by the 5.5 models.** The fast tier (news, bios,
  releases) moves from `claude-haiku-4-5` to `claude-haiku-5-5`, the quality tier (homepage
  voice, page chrome) from `claude-sonnet-5` to `claude-sonnet-5-5`. Haiku 5.5 is priced at
  $0.10 / $0.50 per million tokens against $1 / $5; it counts about 30% more tokens for the
  same text, so the fast tier costs roughly an eighth of what it did. Sonnet 5.5 is priced
  as Sonnet 5 was. Model names, prices and settings were checked against Anthropic's live
  documentation on the day, not recalled.
- **Each model is asked not to think in the way it accepts.** Both 5.5 models think by
  default, and thinking is billed as output. Haiku 5.5 is sent `output_config.effort: "low"`;
  Sonnet 5.5 rejects `thinking: "disabled"` with a 400 and is sent `thinking: "between_tools"`,
  which on a request without tools returns text only. A setting the model rejects would stop
  every new translation, so `test/translate.test.mjs` pins the exact request per tier and
  that a reply opening with a thinking block is still read correctly.
- `scripts/translate-warm.mjs` prices a run with the new rates and recognises the new model
  names (it counted any other model as "unknown" and left it out of the total); a test keeps
  its table in step with the site's.

### Not changed, on purpose
- **Translations already stored are kept.** The cache key names the text, not the model, so
  the 14,662 translations in production are served as they are and nothing goes untranslated
  at deploy. Retiring them (the audit's "new generation" step) needs every page translated
  again before the switch, and is a separate decision.
- The real 5.5 output could not be measured before release: the API key exists only as a
  Cloudflare secret. The first translations are checked on production right after deploy;
  rolling back is one command and affects only text not yet translated.
- When a model's answer is rejected the other tier is still tried once, in both directions,
  as before.

## [0.3.2.2] - 2026-10-10

Fixes from the Codex audit of the admin area (`docs/admin-articles-translations-audit-2026-10-10.md`), first batch: F01, F12, F11, F14.

### Fixed
- **Saving a locked wording can no longer erase another one.** Every lock used to live in
  one KV value that each save read and wrote back. KV has no compare-and-swap and can
  return a minute-old value even where it was just written, so a second save could drop
  the first and an unlock could bring a removed lock back, with both reported as saved.
  The "one person at a time" advice in 0.3.2.0 was not enough either. Each lock is now
  its own key (`tr-lock:v1:<lang>:<hash>`); a save writes that key and reads nothing
  else, so a stale read can only delay a lock, never lose one. `translate()` still reads
  locks from memory only. No lock existed in production (the old key was never written),
  so nothing is migrated.
- **A lock is seen as soon as it is saved, and a removed one is gone as soon.** A KV
  listing can lag a write by up to a minute, so the listing alone no longer decides what
  is locked: a refresh confirms, by key, everything listed, everything the isolate already
  holds, and the ids in a small "recently changed" note that each save updates.
- **A site refresh can no longer pin an out-of-date page for hours.** For two minutes
  after Publish or the admin's "show changes now", pages are cached for one minute
  instead of their full tier, because what the refresh reveals can take a minute to reach
  another location (`x-cache-settling: 1` marks those responses).
- **A lock can no longer be pinned to text the editor never saw.** A page left open while
  the FileMaker text was rewritten would lock the old wording onto the new text. Review
  now hands out the hash of the source and the timestamp of the lock on screen, a lock
  or unlock must send both back, and the answer is 409 with nothing written when either
  has changed. The check for "another editor saved first" is best effort: it reads KV,
  which can be up to 30 s behind across locations, so two people saving the same text in
  that window still end with the later one winning. No other lock is affected.
- **Sign-in storage failures answer properly.** A KV error while issuing or checking a
  session escaped as an unhandled failure. Both now answer 503 with a clear message, and
  the session-key read is bounded at 1.5 s.
- A first-ever sign-in signs with the key it reads back after storing one, which narrows
  (not closes) the case where two simultaneous first sign-ins leave one of them having to
  sign in again.

### Changed
- The Lock and Remove buttons are disabled while their request runs. KV allows one write
  a second to a key; a refused write now says nothing was changed and to try again.

## [0.3.2.1] - 2026-10-09

### Fixed
- **English pages no longer sit on their Swedish source for three visits.** A page rendered
  with untranslated text is cached for one minute, and its translation lands in KV seconds
  later. But the next visitor was still handed that same copy as "stale" while a fresh one
  rendered in the background, so a page showed source text on the first visit and the
  second, however far apart, and only the third got the translation. After 0.3.0.1 gave
  every multi-paragraph text a new translation key, that was every English article and
  bio; 37 of 80 English article bodies were still Swedish hours later. A stale copy that
  was rendered with untranslated text is now re-rendered for that visitor instead of
  served again (`src/middleware.ts`). First visit shows the source, the next one a minute
  or more later shows the translation.
- **A text the model hands back untranslated is no longer stored as its translation.** The
  fast tier returned one Swedish article body unchanged for English; its paragraphs and
  links were intact, so it passed the structure guard, was cached, and `/en/` served the
  Swedish article as a complete page that nothing retried. Such an answer is now rejected
  and retried at the other tier, and an entry already stored that way is treated as
  missing and replaces itself (`leftUntranslated` in `src/lib/translate.ts`).

### Notes
- Nothing was failing to translate: every forced render during the investigation produced
  a stored, intact translation on the first try (14 of 14). The 80 English news articles
  were visited by hand afterwards; artist, client and booking pages still translate on
  their first visit.

## [0.3.2.0] - 2026-10-09

### Added
- **An admin area at `/admin`**, behind the Publish password. Sign in once per browser tab;
  the password is exchanged for an eight-hour session (`src/lib/admin-auth.ts`). Sessions
  are signed with a random key the Worker creates and keeps in KV, never with the password,
  so a session cannot be forged from a password guess. Changing the password ends every
  open session.
  - **Homepage blocks** (`/admin/homepage`): every FileMaker block under "Ninetone Group"
    and the part of the homepage it fills, with a clear flag on a block the page does not
    read yet and a list of slots still showing built-in text.
  - **Translations** (`/admin/translations`): for the homepage or any news article, the
    FileMaker text next to what the Swedish and the English site show, and whether that is
    the original, an automatic translation, a locked wording, or still waiting. An editor
    can lock a wording, update it, or remove the lock, and refresh the site from the page.
  - **Content health** (`/admin/health`): every news and homepage text checked in both
    languages, counted as shown-as-written, translated, locked, waiting or damaged, with
    links to the page and to its review.
- **Locked wordings** (`src/lib/translation-locks.ts`): the runtime twin of
  `src/i18n/overrides.json`. A lock is keyed on the exact source text and beats the
  automatic translation. All locks live in one KV value that the middleware loads beside
  the translation bundle; `translate()` only looks in memory, so a render makes no extra
  per-string reads.

### Notes
- A lock is the only admin action that changes what visitors read. The source is looked
  up on the server, and the new wording must keep the original's paragraphs and render
  exactly the same links and images (any scheme), so a lock cannot add, drop or repoint a
  link. The source language's own site cannot be locked.
- **Known limit: one person saves locks at a time.** All locks share one KV value that is
  read and written back. Two saves at the same moment, or within about a minute from
  different Cloudflare locations, can drop one of them while both report success. The fix
  is one KV key per lock; until then, a save that cannot read the current list is refused
  and nothing is overwritten. *(Fixed in 0.3.2.2.)*
- Found before first deploy by the coverage audit and the security review, and fixed here:
  a save could erase other locks when its read failed; a lock could add a `mailto:`,
  `tel:` or site-relative link; and sessions were first signed with the password itself,
  which made the session check an unthrottled way to test password guesses.
- The review and health pages list the homepage copy and news only. Artist, client and
  booking texts, and wording written in the page files, are not listed yet.

## [0.3.1.0] - 2026-10-09

### Added
- **The homepage copy is edited in FileMaker.** Patrik's "Ninetone Group" category in
  `API_WEBPOSTS` now feeds the hero, the positioning band, the three division cards,
  "Vi bygger bron" (including its cases, however many there are), and the headings and
  intros for What's on, the roster, news, About and Merch. The Swedish site shows the
  text exactly as written, with no translation pass; `/en/` translates it.
- Each FM block is bound to its homepage slot by FM's row id, because the subject is the
  headline itself and five blocks share one sort timestamp (`src/lib/homepage-copy.ts`).
  A slot whose block is missing keeps the built-in copy. A new block in FM is ignored
  until it is mapped there.
- English wording for the current FM headlines and the two client names in the bridge
  section is pinned in `src/i18n/overrides.json`, so `/en/` keeps the brief's own lines
  until a headline is edited.

### Notes
- Kickers, buttons, the What's on cards, the numbers heading, "Talk to us" and the footer
  are not in FM and stay in code.
- Markup in these fields is read for structure only: `## ` or `*…*` marks a lead line,
  a plain `## Name` starts a case. Links and bold inside body text render as plain text.

## [0.3.0.1] - 2026-10-09

### Fixed
- **Swedish pages show what the editor wrote in FileMaker again.** Reported by Patrik on
  the newest article: the body rendered as one block with its links run together. Every
  FM text was being passed through the translation model in both directions, trusting it
  to hand Swedish back "unchanged" on the Swedish site. It did not. Measured against FM,
  73 of 80 Swedish news articles differed from their source: 65 had lost their paragraph
  breaks, 8 had lost links, and wording had been rewritten ("artister" became "Artist",
  "Vi på NINETONE" became "Vi på Ninetone Management"). Text that is already in the
  page's language is now served as written and never reaches the model
  (`detectLanguage` in `src/lib/translate.ts`); short strings it cannot classify keep
  the old path. English-language posts are still translated for the Swedish site.
- **Translated articles keep their paragraphs and links.** FileMaker stores a line break
  as a bare carriage return, and that reached the model un-normalised; 51 of 80 English
  articles had come back as a single paragraph. Line endings are now normalised before
  the cache key is computed and before the model call, and a Markdown translation that
  changes the number of paragraphs or the set of link targets is rejected instead of
  cached, so the page falls back to the source text rather than a run-on block.
- **News excerpts are plain text.** FM's `shortMessage` is the raw body up to its first
  full stop, so cards, the article standfirst and the meta description could show
  `## `, `**bold**`, `<h2>` or a link cut off mid-URL
  (`[Jämtlands Bryggeri](https://jamtlandsbryggeri.`). `getNews()` now cleans it once
  for every consumer (`src/lib/excerpt.ts`); 16 of 80 excerpts change, the other 64 are
  byte-identical so their cached translations still apply.

### Notes
- Every source containing a FileMaker line break gets a new translation cache key, so
  English article bodies and bios show their Swedish source on the first render after
  deploy and pick up the fresh translation on the next. The old entries are simply no
  longer read.
- Verified with unit tests and against the production KV entry for the reported article.
  The model's behaviour with normalised line endings could not be exercised locally (the
  dev Anthropic key returns 401); the structure guard covers that case either way.

## [0.3.0.0] - 2026-10-08

### Launch
- **ninetone.com is served by the new site.** `www.ninetone.com` and `ninetone.com` are
  Custom Domains on the `ninetone-site` Worker; Cloudflare owns their DNS records and
  certificates. `www` stays the canonical host, as it was on the old site and in every
  URL Google holds; the naked domain 301s to it (`src/lib/canonical-host.ts`, gated on
  `PUBLIC_CANONICAL_HOST` so the static build, dev and tests never redirect).
- **Search engines are let in.** The three noindex flips moved together: `PUBLIC_NOINDEX=false`
  is now part of `build:cf`, `public/_headers` lost its `X-Robots-Tag`, and `robots.txt`
  serves the allow-all variant with the sitemap. One rule (`src/lib/noindex.ts`) decides
  the meta tag, `robots.txt` and the middleware header, and keeps any `*.workers.dev`
  host noindex so the staging URL is never indexed as a copy of the live site.
- Nameservers moved from one.com to Cloudflare on 2026-10-08 15:55 UTC with every
  record verified identical (Google Workspace mail, FileMaker, Shopify, smart links).

## [0.2.5.7] - 2026-10-08

### Fixed
- **Old URLs for people who moved between divisions now redirect instead of 404.** The
  previous site served the same person under several sections, so Google still sends
  visitors to `/ninetone-nation/booking/tommy_nilsson` or `/management/clients/ronny_and_ragge`
  even though both are Records artists today. The detail routes already looked a missing
  slug up in their own division's previous roster; they now also ask the other divisions
  (current pages first, then previous rosters) before giving up. Verified against the
  Search Console 16-month export: 99.65% of the old site's search clicks now land on a
  page, up from 99.3%; the remaining misses are people who left and junk URLs the old
  site emitted. Locale is kept on the redirect.
- **The Swedish 404 page reads properly.** The headline was served half-translated
  ("This page tog ett annat uppdrag."); it now says "Den här sidan tog ett annat gig."
  via `src/i18n/overrides.json`, along with "Talanger & klienter" (the site says
  *klienter*, not *kunder*) and the "Öppna →" action label, which also fixes the same
  label in the command palette.

## [0.2.5.6] - 2026-09-19

### Security
- **No credentials inside the deployed Worker any more.** The FileMaker login, the Shopify
  admin token, the Anthropic key and the publish password were being baked into the server
  bundle from the deploying laptop, where they silently overrode the secrets stored in
  Cloudflare (rotating a secret in the dashboard did nothing). They were never publicly
  reachable. Secrets are now read from the runtime only, and the deploy refuses to go out
  if any local secret value is found in the build.

## [0.2.5.5] - 2026-09-19

### Fixed
- **The FileMaker layer can no longer hang on work another visitor abandoned.** The same
  weakness fixed for translations in 0.2.5.4 existed in the shared FileMaker login and the
  in-memory response cache: a request that joined a login or a fetch started by someone
  else would wait forever if that visitor left midway. Joiners now wait a few seconds at
  most, then do the work themselves. FileMaker calls also have a plain timeout (10 s for a
  login, 30 s for a find). Nothing changes on the FileMaker side.

## [0.2.5.4] - 2026-09-19

### Fixed
- **Pages no longer hang after a deploy.** On a fresh Worker the first request for a route
  answered and the second one could wait forever (visitors saw error 1101, and the language
  switch looked dead while it waited for the English page). A translation read left behind
  by a finished request was being handed to the next one. Reads shared between requests are
  now bounded, and an abandoned read queue is picked up by the next request.

## [0.2.5.3] - 2026-09-19

### Fixed
- Images already on screen no longer shimmer and fade in again after a language switch (or
  any in-place navigation). The incoming page's matching images are marked loaded before the
  swap, so they paint from the browser cache on the first frame while the text decodes.

## [0.2.5.2] - 2026-09-14

### Fixed
- The header no longer settles from full to shrunk height after a language switch made
  while scrolled: the shrink state is applied before the swapped-in page's first paint.

## [0.2.5.1] - 2026-09-14

### Fixed
- **Smoother language decode.** Noise letters now come from the same width class as the
  letter they replace, so lines keep their length and nothing reflows; the noise reshuffles
  about 20 times a second instead of every frame and the resolve front eases out. The sticky
  header is excluded from the sweep (its short labels wrapped and grew the bar).

## [0.2.5.0] - 2026-09-14

### Added
- **In-place navigation.** Astro's client router is mounted site-wide: links swap the page
  without a full reload, with no page fade. Every client script now re-binds on
  `astro:page-load` (inline behaviour scripts rerun), pinned by a contract test.
- **Language switch keeps your place and decodes.** Switching SV/EN no longer jumps to the
  top: the same section and offset are restored before first paint, and the visible text
  resolves from a character scramble in a top-to-bottom sweep. Plain swap under
  reduced-motion. Analytics gets a `page_view` per client-side navigation.

## [0.2.4.4] - 2026-09-14

Lighthouse follow-up (mobile and desktop).

### Fixed
- **Fonts were cached for 10 minutes.** The static-asset header file ended with an HTML
  catch-all rule; Workers Static Assets appends every matching rule instead of stopping at
  the first, so every asset carried two `Cache-Control` values and the fonts (391 KiB,
  no rule of their own) got only the catch-all's 10 minutes. The catch-all is gone (HTML
  gets its headers from the Worker) and `/fonts/*` is cached for a year. Replacing a font
  now requires a new file name, documented in `public/_headers`.

### Changed
- **Stylesheets are inlined** into every page: the two CSS files were the only
  render-blocking requests.
- **The search palette loads fuse.js on first use** instead of on every page.
- The cookie banner focuses its first button one frame after appearing, removing a forced
  layout during load; the header and footer logos declare their dimensions.

## [0.2.4.3] - 2026-09-14

### Fixed
- **Multi-second cold renders after quiet periods.** Each route's translation bundle in KV
  expired 6 hours after its last *change*, because an unchanged bundle was never rewritten
  and KV has no touch. Once it lapsed, the next uncached render fetched every string one
  by one: measured 4.3 s of a 4.5 s homepage render (about 70 serial reads). Bundles now
  live seven days and are renewed on use (at most hourly per isolate), so any route
  rendered weekly never lapses. Uncached renders with an unrecognised query string now
  preload the bundle too. Deploys still empty the edge cache (18 today), but a miss costs
  well under a second instead of seconds.

## [0.2.4.2] - 2026-09-14

Security audit follow-up (`docs/security-audit-2026-09-14.md`).

### Fixed
- **Withdrawn pages no longer outlive their cache entry.** A stale-while-revalidate
  re-render that comes back 404, as a redirect, or as an uncacheable response now
  evicts the stored copy at once instead of leaving it servable for the seven-day hard
  TTL. Transient failures still keep the last good copy.
- **Image proxy cache-busting closed.** `?v=` is honoured only when it equals the
  current Publish epoch (read from the site's `CACHE_STATE` KV); any other value
  collapses onto the canonical key. Every route has one exact shape; surplus path
  segments are a 404 before the cache or FileMaker is touched. Cache misses, the requests
  that cost an FM find, are rate-limited per client IP (120/min, hashed IP), 429 over
  budget and 503 if the limiter fails; hits are unmetered.
- **Old Gmail-account Workers decommissioned.** `ninetone-site` and
  `ninetone-fm-image-proxy` on the personal account (their FM credentials and cron
  triggers with them) are deleted; only the Ninetone-account deployments remain.
- Wrangler 4.131.2 in both trees and `npm audit fix`: root tree reports 0 advisories.

## [0.2.4.1] - 2026-09-14

### Fixed
- **Former clients without a picture are no longer listed.** 20 of the 140 "Not Active"
  Management records hold a FileMaker plugin error ("[MBS] Invalid image reference") in
  both picture fields and rendered as empty cards; they read as test entries. The list
  now drops any row without a URL-shaped picture, so the archive shows 120 clients and
  the sitemap, llms.txt, redirects and homepage "since the start" figure agree. A row
  returns by itself once FM holds a real image.

## [0.2.4.0] - 2026-09-14

### Fixed
- The Swedish previous-artists list carried an English `<title>` ("Previous Artists");
  both paginated archive lists now build `<title>` from the translated heading.

### Added
- **Tidigare klienter (previous clients).** New Management archive mirroring the
  previous-artists pages: paginated list at `/management/clients/previous` (30 per page,
  A–Ö index on page 1, "Klienter / Tidigare klienter" tabs) and detail pages at
  `/management/clients/previous/single/{slug}`, both locales. Reads the cron-warmed
  `getPreviousClients()` list — no new FileMaker finds.
- **Cross-roster 301s for clients.** `/management/clients/{slug}` for a Not Active client
  redirects to the archive page and a re-signed client's archive URL redirects back, locale
  kept — the four former-client URLs still drawing traffic in Search Console
  (`raketforskaren`, `johanna_and_marcus`) no longer 404. The other two Search Console
  URLs (`bangarden_customs`, `luddze_`) turned out to be old slugs of clients that are
  Active today under `bangarden` / `luddze`; a two-entry alias in the legacy redirect
  table sends them there.
- **Placeholder bios are hidden.** 64 former-client records hold FileMaker's
  "-----Placeholder Text-----" template instead of a bio. Client cards and detail pages
  now treat that template as an empty field (no blurb, no bio, description falls back)
  and never send it for translation. Real prose replaces it automatically once entered
  in FM.
- Sitemap and `llms.txt` list the new pages; middleware caches the list at the roster tier
  (6 h) and the detail pages at 1 h; footer links to the archive; the translation warm
  script covers previous-client prose.

## [0.2.3.0] - 2026-09-13

### Added
- **Homepage metrics from data.** Profiles = every active and former profile across
  Records, Management and Nation, merged by slug ("540+ · Sedan starten"); years since
  2006 computed at render; releases counted nightly by a new `0 4 * * *` cron (one 9 s /
  6 MB FileMaker find, stored in KV, editorial fallback when absent). "4 recording studios"
  replaces "1 house". Two new getters (former clients, former booking) are warmed by the
  FM cron.
- **Tracker ids carried over** from the old ninetone.com (GA4, Meta Pixel, Microsoft
  Clarity), pinned by a test; still dormant until `PUBLIC_NOINDEX` is off.
- **Cookie banner rendered on every page**, trackers or not, so the footer link works and
  the banner can be reviewed on staging.

### Fixed
- **Background translation never ran on Cloudflare.** The scheduler was the execution
  context's `waitUntil` detached from its receiver ("Illegal invocation", swallowed).
  New strings now translate within about a minute of their first render.
- Long Swedish compounds overflowing heading columns (headings hyphenate).
- Swedish overrides: "Teamet", "Vi bygger bron.", the metrics headline, "Sedan starten".
- Flaky bulk-read test made timing-independent; proxy deploys documented as
  `npm run deploy` in `worker-fm-proxy/`.

## [0.2.2.0] - 2026-09-13

### Added
- **Stale-while-revalidate at the edge.** A page-cache entry past its tier is served
  immediately (`x-cache: stale`) and re-rendered in the background through a
  self-referential `SELF` service binding; the stored copy lives 7 days with the tier
  carried as a freshness stamp. The first visitor after hours of quiet, or the first
  language switch after a lull, no longer waits for a cold render (4–6 s measured).
  A Publish still changes the cache key, so editorial changes are never served stale.
  Verified on staging: after the homepage tier lapsed, `/` answered in 443 ms and
  `/en` in 67 ms as stale, and both were fresh hits 8 s later.

### Fixed
- "We build the bridge." was served untranslated on the Swedish homepage (override:
  "Vi bygger bron.").

## [0.2.1.0] - 2026-09-13

Page-speed deep dive. Measured first (20 timed reloads of `/`, 20 alternating `/` and
`/en`, a Fast-3G browser trace of both), then fixed what the numbers pointed at. On
staging every fifth reload of the homepage was a miss at the 300 s tier and every one of
those misses paid FileMaker live, because the FM read-through expired on the same clock;
every image request went to FileMaker because the proxy never used the edge cache.

### Added
- **FM warm-up cron** (`*/5 * * * *`, `src/lib/fm-warm.ts`): re-runs the nine finds the
  pages perform, one at a time, in refresh mode, so the KV read-through never expires on
  a quiet host. ~2,600 FM finds/day against the ~11,500 the paused discovery tick did.
  `FM_WARM: "off"` in the Worker vars pauses it from the dashboard.
- **Image proxy edge cache.** `worker-fm-proxy` now serves image bytes through the Cache
  API (6 h edge, `x-fm-status: hit`), keyed by path plus the new `?v=<publish-epoch>`
  the site appends to every proxy URL, so a Publish is the cache buster and no other
  query string can force a FileMaker read.
- **Shopify products in KV** (1 h, epoch in the key): the last cold-isolate network call
  on the homepage is gone.
- `x-translation-bundle: hit; entries=N | miss` on every page-cache miss, so whether the
  route translation bundle seeded a render is visible in-band.

### Changed
- Only the Newsreader roman face is preloaded; the italic preload (147 KB, the largest
  asset on the page) competed with the render-blocking CSS and finished 2 s after first
  paint anyway.
- The artist-of-the-week tile no longer carries `fetchpriority="high"`; it sits three
  viewports below the fold and the LCP element is the h1.

## [0.2.0.0] - 2026-09-12

The first merge to `main` since the site went server-rendered on Cloudflare. Everything
below is live on staging (`ninetone-site.micke-ohlen.workers.dev`) and still noindexed;
`PUBLIC_NOINDEX` is untouched, so nothing here makes the site indexable yet.

### Added
- **English edition under `/en/`.** Swedish stays at the root. Every page renders in
  both languages from one set of route files; the header switch links to the exact
  alternate URL, and Swedish-only pages (privacy policy, guides) have no English URL.
- **Machine translation with a permanent cache.** Copy and FileMaker content are
  translated by Claude on first sight, cached in KV forever, and never block a page:
  a miss renders the source text and schedules the translation for the next visitor.
  Human overrides in `src/i18n/overrides.json` always win. A warm script pre-translates
  the whole site (`scripts/translate-warm.mjs`).
- **Search-engine groundwork.** Canonical, Open Graph and Twitter tags, hreflang pairs,
  JSON-LD (Organization, WebSite, Article, breadcrumbs, entity pages), a dynamic
  per-locale sitemap, `robots.txt` and `llms.txt` endpoints, meta descriptions with a
  bio fallback, one `<h1>` per page, distinct titles for paginated pages, an A–Ö index
  of every previous artist, and Nation category pages plus a guides route.
- **Legacy URL redirects** (`/previous-artists/*`, `/blog`) and trailing-slash
  canonicalisation.
- **Real contact-form delivery on Cloudflare**: submissions stored in KV first, then
  emailed per division, rate-limited.
- **YouTube channel feeds** on Records artist and Nation talent pages, quota-cached.
- **Locale-aware dates** on every `<time>` element, with machine-readable `datetime`.
- **Self-hosted fonts** and a WebP version of the hover artwork (2.8 MB → 114 KB).
- **`Server-Timing` on every response** so a slow render can be attributed to
  FileMaker, translation reads, rendering or buffering.
- **Translate-before-publish subsystem** (shadow mode only): discovery of FM edits,
  a translation queue, immutable release bundles and a Durable Object coordinator.
  Nothing is served from it yet, and its cron is paused (`PUBLICATION_TICK=off`).

### Changed
- **Cold renders are no longer seconds slow.** A page's translations are stored as one
  bundle per route and read in one KV round trip instead of one per string; parallel
  reads are batched into KV bulk gets; FileMaker list queries are shared across
  isolates through a short KV read-through keyed by the Publish epoch.
- A page that could not translate every string (the 25-call budget) is cached for one
  minute instead of its full tier, so it converges instead of sticking half-translated.
- Missing entities return a real 404 instead of a 200 "not found" page, and the full
  response body is buffered before caching to fix a zero-byte-response race.
- Security headers hardened (CSP, HSTS, frame and referrer policies); `X-Robots-Tag`
  now covers server-rendered HTML while the preview is gated.
- Nation green adjusted to AA contrast; stronger division accents.

### Fixed
- English pages canonicalised to their Swedish twin (would have dropped the English
  corpus from the index).
- `/en/admin` and `/en/404` lost their cache bypass; `/en/api/*` could reach real
  handlers; `/en/en/...` minted unbounded cache entries.
- Swedish-only pages were advertised as having an English alternate and served a
  Swedish page at `/en/…` (now a 301 to the Swedish URL).
- English pagination titles said "Sida"; the English `llms.txt` linked only Swedish URLs.
- 404 pages asserted a canonical URL and hreflang cluster for a URL that does not exist.
- A KV miss was pinned in the isolate cache for the isolate's lifetime; a long edge
  `cacheTtl` pinned misses per colo for hours.
- Translation guard rejected ordinary copy and cached truncated model output forever.
- Duplicate translation of already-translated card blurbs and CTA labels.
- Publication tick: the stale-scan guard read the coordinator revision after the FM
  scan and never fired; unchanged releases were rewritten every minute.
- XSS, proxy-hardening and cache-policy findings from the 2026-09-09 security audit.

### Removed
- `@astrojs/sitemap` (replaced by the hand-written per-locale endpoints).
- The `SearchAction` in WebSite JSON-LD (its target is permanently noindexed).
