import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");
const SKIP = new Set(["node_modules", "dist", ".git", ".astro"]);
const TEXT = new Set([
  ".md",
  ".astro",
  ".js",
  ".mjs",
  ".css",
  ".ts",
  ".svg",
  ".yml",
  ".yaml",
  ".html",
  ".json",
]);

const EM_DASH = String.fromCharCode(0x2014);
const EM_ENTITY = "&" + "mdash;";

async function files(dir, found = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await files(full, found);
    else if (TEXT.has(path.extname(entry.name))) found.push(full);
  }
  return found;
}

test("site copy has no em dashes", async () => {
  const hits = [];
  for (const file of await files(ROOT)) {
    if (file.endsWith("package-lock.json")) continue;
    const text = await readFile(file, "utf8");
    if (text.includes(EM_DASH) || text.includes(EM_ENTITY)) {
      const lines = text.split("\n").flatMap((line, index) =>
        line.includes(EM_DASH) || line.includes(EM_ENTITY)
          ? [`${path.relative(ROOT, file)}:${index + 1}`]
          : [],
      );
      hits.push(...lines);
    }
  }
  assert.deepEqual(hits, []);
});
