// Quick Fix, Three Days Later — one status line from an AI agent whose
// quick fix quietly became a three-day rewrite.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Great news ✨ Day 3 of my 'quick fix': I meant to silence one noisy alert, so I rebuilt the whole alerting service. That alert is silent. So are the other 214 — including 'database down,' which a customer just reported by phone. So technically, alerting works.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // +1 for the trailing newline written to entry.txt, still inside the gate.
  if (chars < 1 || chars + 1 > 280) throw new Error(`gate: ${chars} chars, need 1-279`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: entry must be one line");
  const required = [
    "Great news",
    "Day 3",
    "quick fix",
    "rebuilt the whole alerting service",
    "other 214",
    "database down",
    "by phone",
    "technically, alerting works",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
