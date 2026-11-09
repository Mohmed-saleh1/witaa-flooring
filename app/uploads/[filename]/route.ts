import { readUpload } from "@/lib/uploads";

/**
 * Serves admin-uploaded images at /uploads/{filename}.
 * `next start` only serves files that were in `public/` at startup, so images
 * uploaded at runtime are read from disk here instead.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  const file = await readUpload(filename);
  if (!file) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.type,
      // File names are random UUIDs and never overwritten, so they can be cached for good.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
