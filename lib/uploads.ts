import { readFile } from "node:fs/promises";
import path from "node:path";

export const contentTypes: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

/** Persistent folder for runtime uploads. It lives outside `public/` and `.next/`, so rebuilds never touch it. */
export function uploadDir() {
  return process.env.UPLOAD_DIR || path.join(process.cwd(), "storage", "uploads");
}

/** Folder used before the fix. Older products still point at files here. */
export function legacyUploadDir() {
  return path.join(process.cwd(), "public", "uploads");
}

/** Only plain file names with an allowed image extension. Blocks `..`, slashes and hidden files. */
export function isSafeFilename(name: string) {
  return /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name) && path.extname(name).toLowerCase() in contentTypes;
}

export async function readUpload(
  name: string,
  dirs: string[] = [uploadDir(), legacyUploadDir()],
): Promise<{ data: Buffer; type: string } | null> {
  if (!isSafeFilename(name)) return null;
  for (const dir of dirs) {
    try {
      const data = await readFile(path.join(dir, name));
      return { data, type: contentTypes[path.extname(name).toLowerCase()] };
    } catch {
      // not in this folder, try the next one
    }
  }
  return null;
}
