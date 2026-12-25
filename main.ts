// Entry point for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261224-2000).
//
// The entry itself is the posts on X; this program only validates POSTS.json
// (1-4 post addresses, all from one X account) and copies it byte for byte
// into the output directory. Node 22+, standard library only, no network.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const postsPath = join(here, "POSTS.json");
const raw = readFileSync(postsPath, "utf8");

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  throw new Error("POSTS.json is not valid JSON");
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must hold a \"posts\" list of 1 to 4 addresses");
}

// X share links often carry a query string (?s=20&t=...); accept and
// ignore it, and treat addresses that differ only by it as duplicates.
const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)(?:\?\S*)?$/;
const handles = new Set<string>();
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") {
    throw new Error("Every entry in \"posts\" must be a string address");
  }
  const match = pattern.exec(post.trim());
  if (!match) {
    throw new Error(`Not an X post address: ${post}`);
  }
  handles.add(match[1].toLowerCase());
  const canonical = `https://x.com/${match[1].toLowerCase()}/status/${match[2]}`;
  if (seen.has(canonical)) {
    throw new Error(`Duplicate post address: ${post}`);
  }
  seen.add(canonical);
}
if (handles.size !== 1) {
  throw new Error("All posts must come from one X account");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
}

console.log(`POSTS.json ok: ${posts.length} post(s) from @${[...handles][0]}`);
