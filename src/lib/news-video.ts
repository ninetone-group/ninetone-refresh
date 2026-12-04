/** The four historical ytLink slots also carry non-YouTube video links. */
export function newsVideo(value: unknown) {
  if (typeof value !== "string" || value.length > 2048 || /[\u0000-\u0020\u007f\\]/.test(value)) return null;
  let url: URL;
  try { url = new URL(value); } catch { return null; }
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  if (url.protocol !== "https:" || url.username || url.password || (url.port && url.port !== "443") || !host.includes(".") || !/^[a-z0-9.-]+$/.test(host) || /^\d+$/.test(host.split(".").at(-1) ?? "") || host.includes(":") || /^\d+(?:\.\d+){3}$/.test(host) || /\.(?:local|internal|localhost)$/.test(host)) return null;
  const youtube = ["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com", "youtu.be"].includes(host);
  const candidate = host === "youtu.be" ? url.pathname.slice(1) : youtube && url.pathname === "/watch" ? url.searchParams.get("v") : youtube ? url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})\/?$/)?.[1] : null;
  const id = candidate && /^[\w-]{11}$/.test(candidate) ? candidate : null;
  const vimeo = ["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(host);
  const vimeoId = vimeo ? url.pathname.match(host === "player.vimeo.com" ? /^\/video\/(\d+)\/?$/ : /^\/(\d+)\/?$/)?.[1] : null;
  const vimeoHash = url.searchParams.get("h");
  const embed = id ? `https://www.youtube.com/embed/${id}` : vimeoId ? `https://player.vimeo.com/video/${vimeoId}${vimeoHash && /^[a-zA-Z0-9]+$/.test(vimeoHash) ? `?h=${vimeoHash}` : ""}` : null;
  const providers: Record<string, string> = { "tv4play.se": "TV4 Play", "svtplay.se": "SVT Play", "vimeo.com": "Vimeo", "instagram.com": "Instagram", "tiktok.com": "TikTok", "facebook.com": "Facebook" };
  const provider = youtube ? "YouTube" : vimeo ? "Vimeo" : providers[host.replace(/^www\./, "")] ?? host.replace(/^www\./, "");
  return { href: url.href, provider, embed };
}

export function newsVideos(post: Record<string, unknown>) {
  const seen = new Set<string>();
  return [post.ytLinkA, post.ytLinkB, post.ytLinkC, post.ytLinkD]
    .map(newsVideo).filter((video) => {
      if (!video || seen.has(video.href)) return false;
      seen.add(video.href); return true;
    }) as NonNullable<ReturnType<typeof newsVideo>>[];
}
