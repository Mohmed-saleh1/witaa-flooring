import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import { mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { ReadableStream as NodeReadableStream } from "node:stream/web";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadDir } from "@/lib/uploads";

const types: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/pjpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

const imageLimit = 5 * 1024 * 1024;
const videoLimit = 100 * 1024 * 1024;

function isUploadedFile(value: FormDataEntryValue | null): value is File {
  return value instanceof Blob && "name" in value && typeof value.name === "string" && value.size > 0;
}

function extensionFor(file: File) {
  const fromType = types[file.type];
  if (fromType) return fromType;
  const name = file.name.toLowerCase();
  if (name.endsWith(".jpeg") || name.endsWith(".jpg")) return "jpg";
  if (name.endsWith(".png")) return "png";
  if (name.endsWith(".webp")) return "webp";
  if (name.endsWith(".mp4")) return "mp4";
  if (name.endsWith(".webm")) return "webm";
  if (name.endsWith(".mov")) return "mov";
  return null;
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "تعذر قراءة الملف" }, { status: 400 });
  }

  const file = form.get("file");
  if (!isUploadedFile(file)) return NextResponse.json({ error: "الملف مفقود" }, { status: 400 });

  const extension = extensionFor(file);
  if (!extension) {
    return NextResponse.json({ error: "الصيغة يجب أن تكون JPG أو PNG أو WebP أو فيديو MP4 أو WebM" }, { status: 400 });
  }
  const isVideo = extension === "mp4" || extension === "webm" || extension === "mov";
  if (isVideo && file.size > videoLimit) return NextResponse.json({ error: "الحد الأقصى للفيديو 100 ميغابايت" }, { status: 400 });
  if (!isVideo && file.size > imageLimit) return NextResponse.json({ error: "الحد الأقصى للصورة 5 ميغابايت" }, { status: 400 });

  const filename = `${randomUUID()}.${extension}`;
  const directory = uploadDir();
  try {
    await mkdir(directory, { recursive: true });
    const target = path.join(directory, filename);
    try {
      await pipeline(Readable.fromWeb(file.stream() as unknown as NodeReadableStream), createWriteStream(target));
    } catch (error) {
      await unlink(target).catch(() => {});
      throw error;
    }
  } catch {
    return NextResponse.json({ error: "تعذر حفظ الملف" }, { status: 500 });
  }

  return NextResponse.json({ url: `/uploads/${filename}` });
}
