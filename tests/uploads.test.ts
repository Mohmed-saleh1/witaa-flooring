import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { isSafeFilename, readUpload } from "../lib/uploads";
import { GET } from "../app/uploads/[filename]/route";

async function dirs() {
  const base = await mkdtemp(path.join(os.tmpdir(), "witaa-"));
  const primary = path.join(base, "storage");
  const legacy = path.join(base, "public");
  const { mkdir } = await import("node:fs/promises");
  await mkdir(primary);
  await mkdir(legacy);
  return { primary, legacy };
}

test("serves a file from the persistent folder with the right type", async () => {
  const { primary, legacy } = await dirs();
  await writeFile(path.join(primary, "a.png"), "PNGDATA");
  const result = await readUpload("a.png", [primary, legacy]);
  assert.equal(result?.type, "image/png");
  assert.equal(result?.data.toString(), "PNGDATA");
});

test("falls back to the legacy public/uploads folder", async () => {
  const { primary, legacy } = await dirs();
  await writeFile(path.join(legacy, "old.jpg"), "OLD");
  const result = await readUpload("old.jpg", [primary, legacy]);
  assert.equal(result?.type, "image/jpeg");
});

test("persistent folder wins when both have the name", async () => {
  const { primary, legacy } = await dirs();
  await writeFile(path.join(primary, "x.webp"), "NEW");
  await writeFile(path.join(legacy, "x.webp"), "OLD");
  assert.equal((await readUpload("x.webp", [primary, legacy]))?.data.toString(), "NEW");
});

test("returns null for missing files", async () => {
  const { primary, legacy } = await dirs();
  assert.equal(await readUpload("nope.jpg", [primary, legacy]), null);
});

test("rejects traversal, hidden files and non-image extensions", () => {
  for (const bad of ["../.env", "..%2f.env", "a/b.jpg", ".gitkeep", "x.svg", "x.html", "x", "a\\b.png"]) {
    assert.equal(isSafeFilename(bad), false, bad);
  }
  assert.equal(isSafeFilename("71407871-be3e-498a-bb76-981df2589795.jpg"), true);
});

test("GET route: 200 with headers, 404 when missing", async () => {
  const { primary } = await dirs();
  process.env.UPLOAD_DIR = primary;
  await writeFile(path.join(primary, "ok.jpg"), "JPG");
  const ok = await GET(new Request("http://x/uploads/ok.jpg"), { params: Promise.resolve({ filename: "ok.jpg" }) });
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get("content-type"), "image/jpeg");
  assert.equal(ok.headers.get("x-content-type-options"), "nosniff");
  const missing = await GET(new Request("http://x/uploads/no.jpg"), { params: Promise.resolve({ filename: "no.jpg" }) });
  assert.equal(missing.status, 404);
});
