// One Emoji for the Market Today — u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// 5 Dec 2026: Bitcoin flash-crashed below $41,000 for the first time since
// January 2024 — roughly 50% down in a month — after a joint statement from
// OpenAI, Anthropic, Microsoft and Google urging faster adoption of
// post-quantum cryptography. The market got nuked by quantum fear:
// $3.9B of positions liquidated in 24 hours, 530,000 traders wiped out,
// the fear index at a record low of 2. BTC later bounced to ~$43-44k,
// but the day belongs to the atom. Quantum did this.
//
// The pick: a single atom. The only glyph that could only be today's pick.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u269B\uFE0F"; // ATOM SYMBOL, emoji presentation

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, EMOJI, "utf8");
// Read back and confirm the file holds exactly the one emoji, nothing else.
const written = readFileSync(outFile, "utf8");
if (written !== EMOJI) {
  throw new Error(`entry.txt mismatch: expected one emoji, got ${JSON.stringify(written)}`);
}
