export function isDirectVideo(url: string): boolean {
  return url.startsWith("/") || /\.(mp4|webm|mov)(\?|$)/i.test(url);
}

/** Turn a YouTube page URL into an iframe embed src. */
export function getEmbedSrc(url: string): string {
  if (url.includes("youtube.com/embed/")) {
    return url.includes("?") ? `${url}&autoplay=1` : `${url}?autoplay=1`;
  }

  const youtubeWatch = url.match(/[?&]v=([^&]+)/);
  if (youtubeWatch) {
    return `https://www.youtube.com/embed/${youtubeWatch[1]}?autoplay=1`;
  }

  const youtubeShort = url.match(/youtu\.be\/([^?]+)/);
  if (youtubeShort) {
    return `https://www.youtube.com/embed/${youtubeShort[1]}?autoplay=1`;
  }

  return url;
}

export function isVerticalVideo(url: string): boolean {
  return isDirectVideo(url) || url.includes("tiktok.com");
}
