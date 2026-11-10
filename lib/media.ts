// Pure helpers, safe to import from client components.

const videoPattern = /\.(mp4|webm|mov)$/i;

export function isVideoSrc(src: string) {
  return videoPattern.test(src.split("?")[0] ?? "");
}

/** First gallery item that is a photo. Used for covers, since a video cannot be a cover image. */
export function firstImage<T extends { src: string }>(items: T[]): T | undefined {
  return items.find((item) => item.src.trim() && !isVideoSrc(item.src));
}
