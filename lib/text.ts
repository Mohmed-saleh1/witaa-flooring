import type { Localized } from "@/lib/types";

export function ar(value: Localized | null | undefined, fallback = "") {
  const text = value?.ar?.trim();
  return text || value?.en?.trim() || fallback;
}

export function localized(arText: string): Localized {
  return { ar: arText.trim() };
}

export function lines(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function pairLines(value: string) {
  return lines(value).map((line) => {
    const [left, ...rest] = line.split("|");
    return {
      left: left?.trim() ?? "",
      right: rest.join("|").trim(),
    };
  });
}

export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
