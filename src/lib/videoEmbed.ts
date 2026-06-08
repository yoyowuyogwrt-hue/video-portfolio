/** Turn a YouTube or TikTok page URL into an iframe embed src. */
export function getEmbedSrc(url: string): string {
  const tiktokMatch = url.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/);
  if (tiktokMatch) {
    return `https://www.tiktok.com/embed/v2/${tiktokMatch[1]}`;
  }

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
  return url.includes("tiktok.com");
}
