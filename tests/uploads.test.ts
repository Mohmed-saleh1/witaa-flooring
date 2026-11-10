import assert from "node:assert/strict";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { firstImage, isVideoSrc } from "../lib/media";
import { findUpload, isSafeFilename, parseRange } from "../lib/uploads";
import { GET } from "../app/uploads/[filename]/route";

async function dirs() {
  const base = await mkdtemp(path.join(os.tmpdir(), "witaa-"));
  const primary = path.join(base, "storage");
  const legacy = path.join(base, "public");
  await mkdir(primary);
  await mkdir(legacy);
  return { primary, legacy };
}

const ctx = (filename: string) => ({ params: Promise.resolve({ filename }) });

test("finds a file in the persistent folder with the right type and size", async () => {
  const { primary, legacy } = await dirs();
  await writeFile(path.join(primary, "a.png"), "PNGDATA");
  const result = await findUpload("a.png", [primary, legacy]);
  assert.equal(result?.type, "image/png");
  assert.equal(result?.size, 7);
});

test("falls back to the legacy public/uploads folder", async () => {
  const { primary, legacy } = await dirs();
  await writeFile(path.join(legacy, "old.jpg"), "OLD");
  assert.equal((await findUpload("old.jpg", [primary, legacy]))?.type, "image/jpeg");
});

test("persistent folder wins when both have the name", async () => {
  const { primary, legacy } = await dirs();
  await writeFile(path.join(primary, "x.webp"), "NEW");
  await writeFile(path.join(legacy, "x.webp"), "OLD");
  assert.equal((await findUpload("x.webp", [primary, legacy]))?.filePath, path.join(primary, "x.webp"));
});

test("returns null for missing files", async () => {
  const { primary, legacy } = await dirs();
  assert.equal(await findUpload("nope.jpg", [primary, legacy]), null);
});

test("rejects traversal, hidden files and unsupported extensions", () => {
  for (const bad of ["../.env", "..%2f.env", "a/b.jpg", ".gitkeep", "x.svg", "x.html", "x.exe", "x", "a\\b.png"]) {
    assert.equal(isSafeFilename(bad), false, bad);
  }
  for (const good of ["71407871-be3e-498a-bb76-981df2589795.jpg", "a.mp4", "a.webm", "a.MOV"]) {
    assert.equal(isSafeFilename(good), true, good);
  }
});

test("parseRange handles normal, open-ended, suffix and invalid ranges", () => {
  assert.deepEqual(parseRange("bytes=0-3", 10), { start: 0, end: 3 });
  assert.deepEqual(parseRange("bytes=4-", 10), { start: 4, end: 9 });
  assert.deepEqual(parseRange("bytes=-3", 10), { start: 7, end: 9 });
  assert.deepEqual(parseRange("bytes=5-999", 10), { start: 5, end: 9 });
  assert.equal(parseRange(null, 10), null);
  assert.equal(parseRange("bytes=20-30", 10), "invalid");
  assert.equal(parseRange("bytes=5-2", 10), "invalid");
  assert.equal(parseRange("items=0-1", 10), "invalid");
});

test("isVideoSrc and firstImage", () => {
  assert.equal(isVideoSrc("/uploads/a.mp4"), true);
  assert.equal(isVideoSrc("/uploads/a.WEBM"), true);
  assert.equal(isVideoSrc("/uploads/a.jpg"), false);
  const items = [{ src: "/uploads/a.mp4" }, { src: "/uploads/b.jpg" }];
  assert.equal(firstImage(items)?.src, "/uploads/b.jpg");
  assert.equal(firstImage([{ src: "/uploads/a.mp4" }]), undefined);
});

test("GET route: full file, headers, and 404", async () => {
  const { primary } = await dirs();
  process.env.UPLOAD_DIR = primary;
  await writeFile(path.join(primary, "ok.jpg"), "JPG");
  const ok = await GET(new Request("http://x/uploads/ok.jpg"), ctx("ok.jpg"));
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get("content-type"), "image/jpeg");
  assert.equal(ok.headers.get("x-content-type-options"), "nosniff");
  assert.equal(ok.headers.get("accept-ranges"), "bytes");
  assert.equal(ok.headers.get("content-length"), "3");
  assert.equal(await ok.text(), "JPG");
  assert.equal((await GET(new Request("http://x/uploads/no.jpg"), ctx("no.jpg"))).status, 404);
});

test("GET route: video range requests return 206 with the right slice", async () => {
  const { primary } = await dirs();
  process.env.UPLOAD_DIR = primary;
  await writeFile(path.join(primary, "v.mp4"), "0123456789");
  const res = await GET(new Request("http://x/uploads/v.mp4", { headers: { range: "bytes=2-5" } }), ctx("v.mp4"));
  assert.equal(res.status, 206);
  assert.equal(res.headers.get("content-type"), "video/mp4");
  assert.equal(res.headers.get("content-range"), "bytes 2-5/10");
  assert.equal(res.headers.get("content-length"), "4");
  assert.equal(await res.text(), "2345");
  const bad = await GET(new Request("http://x/uploads/v.mp4", { headers: { range: "bytes=50-60" } }), ctx("v.mp4"));
  assert.equal(bad.status, 416);
  assert.equal(bad.headers.get("content-range"), "bytes */10");
});
