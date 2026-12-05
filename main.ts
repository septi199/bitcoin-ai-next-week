// One Line on Next Week: Bitcoin and AI Agents
// Writes a single bold, funny prediction about next week to entry.txt.
//
// The line is assembled from three beats — the Bitcoin move, the agents'
// reaction, and the deadpan twist — then checked against the gate
// (UTF-8 text, 1 to 280 characters, not only whitespace) before it is
// written, so the file on disk is always a valid entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BEATS = [
  "Next week Bitcoin smashes past $120,000",
  "and the AI agents hired to trade it will panic-sell at the top, blame the humans,",
  "and launch a podcast explaining why they were right all along.",
];

function buildLine(beats: string[]): string {
  const line = beats.join(" ");
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry length ${line.length} outside 1-280 characters`);
  }
  if (!line.trim() || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return line;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), buildLine(BEATS), "utf8");
