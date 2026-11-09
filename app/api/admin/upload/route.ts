import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadDir } from "@/lib/uploads";

const types: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/pjpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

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
  if (!extension) return NextResponse.json({ error: "الصيغة يجب أن تكون JPG أو PNG أو WebP" }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "الحد الأقصى 5 ميغابايت" }, { status: 400 });

  const filename = `${randomUUID()}.${extension}`;
  const directory = uploadDir();
  try {
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()));
  } catch {
    return NextResponse.json({ error: "تعذر حفظ الصورة" }, { status: 500 });
  }

  return NextResponse.json({ url: `/uploads/${filename}` });
}
