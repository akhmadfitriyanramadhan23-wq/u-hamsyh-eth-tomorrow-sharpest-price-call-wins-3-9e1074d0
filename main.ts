// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun entry.
// Writes one 583-character ETH forecast for tomorrow (Sat Dec 6, 2026)
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides the output dir).
// Node 22 stdlib only. Deterministic: no network, no clock, no randomness.
// Grounded on the live ETH tape checked Sat Dec 5, 2026 ~23:25 WIB:
// ETH $1,293 (Finnhub, Binance ETH/USDT, 16:25 UTC), -17.15% on the day
// from a $1,560.24 open, day range $1,243.20–$1,564.19, 24h volume $42.8B.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const MAX_CHARS = 600;

const ENTRY = `ETH tomorrow, Dec 6: SHORT the bounce — $1,210–$1,260.

ETH printed $1,293 at 23:25 WIB, down 17% from a $1,560 open, on $42.8B volume: a liquidation cascade, not a dip. Every rally was sold into the $1,300 shelf, and the break below it tripped stops stacked under the round number. Weekend books are thin, so forced sellers set the tape: the only bids sit at the $1,243 day low and the $1,200 round number, and a 4h close under $1,243 opens the $1,200 magnet.

Invalidation: a daily close back above $1,415, the Dec 4 close — proof buyers absorbed the cascade instead of fleeing it.`;

if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verify: what landed on disk must be byte-identical to ENTRY.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}
const sha = createHash("sha256").update(back, "utf8").digest("hex");
console.log(`wrote ${outPath}: ${ENTRY.length} chars, sha256 ${sha}`);
