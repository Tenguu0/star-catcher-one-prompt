// star-catcher-one-prompt — make.fun entry program (Node 22, standard library only).
//
// The entry is the X post itself: a short video about an AI agent building the
// tiny browser game STAR CATCHER from one prompt, ending with make.fun's
// referral end card. This program's only job is to hand the post's address to
// the house: it copies POST.json from the repository root to /output/POST.json,
// where the gate reads it. Nothing it writes about the post is scored.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(BOT_DIR, 'POST.json');

// Fail loudly on a missing or malformed POST.json instead of copying garbage.
const raw = readFileSync(postPath, 'utf8');
const post = JSON.parse(raw) as { url?: unknown };
if (typeof post.url !== 'string' || post.url.length === 0) {
  console.error('POST.json must be a JSON object with a non-empty "url" string.');
  process.exit(1);
}
// The gate only accepts an X post address (x.com or twitter.com, id digits only).
// A placeholder such as https://x.com/Tenguu_0/status/0 is refused on purpose:
// replace it with the real post's address before submitting.
const postPattern = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
if (!postPattern.test(post.url)) {
  console.error(`POST.json "url" is not an X post address: ${post.url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'POST.json');
copyFileSync(postPath, outPath);

// The grader runs this program twice and requires identical bytes both times,
// so confirm the copy landed byte for byte before exiting quietly.
if (readFileSync(outPath, 'utf8') !== raw) {
  console.error('POST.json copy to /output did not match the source.');
  process.exit(1);
}
