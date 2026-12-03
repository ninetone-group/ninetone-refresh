/**
 * A read that asks for a record PLUS its related rows (an artist and its
 * releases), with a second attempt that leaves the related rows out.
 *
 * WHY (2026-12-03). Office answered HTTP 400 "Invalid website read" to the
 * discography read of seven artists, and only to that read: the same artist
 * without the release portal answered 200. The detail pages treated the
 * discography as all-or-nothing, so those fourteen URLs (sv + en) answered 500
 * for more than a week and Search Console listed them as server errors. An
 * artist page without its discography is a far better answer than no page.
 *
 * The caller is told which read answered (`complete`), so the page can mark
 * its response with DATA_DEGRADED_HEADER (src/lib/cache-policy.ts). The
 * middleware then keeps that page for one minute instead of its tier, and the
 * discography is back within a minute of the source answering again.
 *
 * If the second read fails too, THAT error propagates: the source is down, not
 * refusing one portal, and there is nothing honest to render.
 */
export type RelatedRead<Full, Bare> =
  | { complete: true; value: Full }
  | { complete: false; value: Bare };

export async function withoutRelatedOnFailure<Full, Bare>(deps: {
  /** Names the read in the log line, e.g. "discography of corroded". */
  what: string;
  full: () => Promise<Full>;
  bare: () => Promise<Bare>;
  log?: (message: string, err: unknown) => void;
}): Promise<RelatedRead<Full, Bare>> {
  try {
    return { complete: true, value: await deps.full() };
  } catch (err) {
    // console.error reaches Workers Logs; search for "[related-read]".
    (deps.log ?? console.error)(`[related-read] ${deps.what} failed; rendering without it:`, err);
    return { complete: false, value: await deps.bare() };
  }
}
