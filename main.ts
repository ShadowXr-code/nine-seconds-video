// Nine Seconds — entrypoint (Node 22, standard library only).
//
// The entry is the X post itself: a 40-second vertical video about the final
// seconds before a make.fun contest closes — entries landing, the leaderboard
// settling, the moment it locks — ending on make.fun's referral end card.
// This program only hands the gate the post's address, by copying POST.json
// from the repository into /output. The house then reads the post and its
// counts (views, likes, reposts, quotes, replies) from X directly.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(botDir, "POST.json");
const raw = readFileSync(postPath, "utf8");
const post: unknown = JSON.parse(raw);
if (
  typeof post !== "object" ||
  post === null ||
  typeof (post as { url?: unknown }).url !== "string"
) {
  console.error(`POST.json at ${postPath} does not hold a {"url": "..."} object`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), raw);
console.log(`POST.json copied to ${join(outDir, "POST.json")}`);
console.log(`post: ${(post as { url: string }).url}`);
