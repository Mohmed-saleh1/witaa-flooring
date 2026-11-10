import { stat } from "node:fs/promises";
import path from "node:path";

export const contentTypes: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  // iPhone clips. Browsers play them when the video inside is H.264, so they are served as MP4.
  ".mov": "video/mp4",
};

/** Persistent folder for runtime uploads. It lives outside `public/` and `.next/`, so rebuilds never touch it. */
export function uploadDir() {
  return process.env.UPLOAD_DIR || path.join(process.cwd(), "storage", "uploads");
}

/** Folder used before the fix. Older products still point at files here. */
export function legacyUploadDir() {
  return path.join(process.cwd(), "public", "uploads");
}

/** Only plain file names with an allowed extension. Blocks `..`, slashes and hidden files. */
export function isSafeFilename(name: string) {
  return /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name) && path.extname(name).toLowerCase() in contentTypes;
}

export async function findUpload(
  name: string,
  dirs: string[] = [uploadDir(), legacyUploadDir()],
): Promise<{ filePath: string; size: number; type: string } | null> {
  if (!isSafeFilename(name)) return null;
  for (const dir of dirs) {
    const filePath = path.join(dir, name);
    try {
      const info = await stat(filePath);
      if (info.isFile()) return { filePath, size: info.size, type: contentTypes[path.extname(name).toLowerCase()] };
    } catch {
      // not in this folder, try the next one
    }
  }
  return null;
}

/** Parses a single `Range: bytes=…` header. Returns null when absent and "invalid" when it cannot be satisfied. */
export function parseRange(header: string | null, size: number): { start: number; end: number } | "invalid" | null {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return "invalid";

  let start: number;
  let end: number;
  if (!match[1]) {
    const suffix = Number(match[2]);
    if (suffix === 0) return "invalid";
    start = Math.max(size - suffix, 0);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  }
  if (start >= size || start > end) return "invalid";
  return { start, end };
}
