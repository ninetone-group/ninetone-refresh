import test from "node:test";
import assert from "node:assert/strict";
import { newsVideo, newsVideos } from "../src/lib/news-video.ts";

const tv4 = "https://www.tv4play.se/klipp/3b12d9cffc7e37c31236/video-linnea-och-viola-om-youtube-och-nya-boken?playlist=2yE9Sc0QB2bv4SkDfRdSzt";
test("TV4 and other providers keep their real destination and use a link card", () => {
  assert.deepEqual(newsVideo(tv4), { href: tv4, provider: "TV4 Play", embed: null });
  assert.equal(newsVideo("https://vimeo.com/123456").provider, "Vimeo");
  assert.equal(newsVideo("https://video.example.org/clip?id=42").embed, null);
});
test("Vimeo uses its pinned player while custom video URLs keep a direct link", () => {
  assert.equal(newsVideo("https://vimeo.com/123456").embed, "https://player.vimeo.com/video/123456");
  assert.equal(newsVideo("https://player.vimeo.com/video/123456?h=abc123").embed, "https://player.vimeo.com/video/123456?h=abc123");
  assert.equal(newsVideo("https://vimeo.com/creator/custom-title").embed, null);
  assert.equal(newsVideo("https://vimeo.com.evil.example/123456").embed, null);
});
test("YouTube watch, short, embed, live and shortened links use only a pinned player", () => {
  for (const url of ["https://www.youtube.com/watch?v=abcdefghijk&list=abc", "https://youtu.be/abcdefghijk", "https://www.youtube.com/shorts/abcdefghijk", "https://www.youtube.com/live/abcdefghijk", "https://www.youtube-nocookie.com/embed/abcdefghijk"]) {
    assert.equal(newsVideo(url).embed, "https://www.youtube.com/embed/abcdefghijk");
  }
  assert.equal(newsVideo("https://youtube.com/channel/UCtest").embed, null);
  assert.equal(newsVideo("https://youtube.com.evil.example/watch?v=abcdefghijk").embed, null);
});
test("unsafe addresses are hidden and never become frames or links", () => {
  for (const url of ["javascript:alert(1)", "data:text/html,test", "http://tv4play.se/clip", "//tv4play.se/clip", "https://user:pass@tv4play.se/clip", "https://localhost/clip", "https://media.internal/clip", "https://media.local./clip", "https://127.0.0.1/clip", "https://0x7f000001/clip", "https://[::1]/clip", "https://tv4play.se:444/clip", "https://tv4play.se\\@evil.example/clip", "https://tv4play.se/\nclip", null]) assert.equal(newsVideo(url), null, String(url));
});
test("existing Office slots preserve ordering, remove duplicates and drive badges", () => {
  const rows = newsVideos({ ytLinkA: tv4, ytLinkB: "https://youtu.be/abcdefghijk", ytLinkC: tv4, ytLinkD: "javascript:alert(1)" });
  assert.equal(rows.length, 2);
  assert.equal(rows[0].provider, "TV4 Play");
  assert.equal(rows[1].provider, "YouTube");
});
