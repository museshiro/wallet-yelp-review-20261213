// Your Wallet's One-Line Yelp Review of Your Spending
// Writes a single line (<= 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The review itself: 152 characters, within the 199-character limit.
const line =
  "★★☆☆☆ Service was me: I carried his 2 a.m. impulse buys, ghost subscriptions, and round-up savings—now $0.41 and emotionally unavailable, but still his.";

const outputPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
