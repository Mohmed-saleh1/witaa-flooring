import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { findUpload, parseRange } from "@/lib/uploads";

/**
 * Serves admin-uploaded images and videos at /uploads/{filename}.
 * `next start` only serves files that were in `public/` at startup, so runtime uploads are read from disk here.
 * Range requests are supported because Safari and iOS will not play a video without them, and seeking needs them.
 */
export async function GET(request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  const file = await findUpload(filename);
  if (!file) return new Response("Not found", { status: 404 });

  const headers: Record<string, string> = {
    "Content-Type": file.type,
    "Accept-Ranges": "bytes",
    // File names are random UUIDs and never overwritten, so they can be cached for good.
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };

  const range = parseRange(request.headers.get("range"), file.size);
  if (range === "invalid") {
    return new Response(null, { status: 416, headers: { ...headers, "Content-Range": `bytes */${file.size}` } });
  }

  const start = range?.start ?? 0;
  const end = range?.end ?? file.size - 1;
  if (file.size === 0) return new Response(null, { status: 200, headers: { ...headers, "Content-Length": "0" } });

  const body = Readable.toWeb(createReadStream(file.filePath, { start, end })) as ReadableStream;
  return new Response(body, {
    status: range ? 206 : 200,
    headers: {
      ...headers,
      "Content-Length": String(end - start + 1),
      ...(range ? { "Content-Range": `bytes ${start}-${end}/${file.size}` } : {}),
    },
  });
}
