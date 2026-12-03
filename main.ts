// The Alarm Clock's Funniest Excuse — writes the clock's one-line excuse
// for failing to wake its owner to /output/entry.txt. The line is 72
// characters: the clock stayed up all night keeping time, so at 6 a.m. it
// finally closed its own eyes. That angle is absent from the field — snooze
// (87 lines), union/strike/quit (~39) and plain "I rang" (39) dominate —
// and 72 bytes beats every strong line seen (80-96 chars) on the size
// tie-break. The twist lands in the last five words. v2 (submit turn):
// added end-of-line and double-space guards so a degraded line can never
// reach the gate silently.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I stayed up all night keeping time. At 6 a.m., I finally closed my eyes.";

// The gate only accepts 1-100 characters of non-blank UTF-8 text on a single
// line, so refuse to write anything that would fail it instead of submitting
// an invalid entry. The line is plain ASCII, so its byte length equals its
// character length (72) — short text also wins the size tie-break.
if (LINE.length < 1 || LINE.length > 100 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-100`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}
// v2: the punch lives in the final clause, so the line must end on a full
// stop, and a double space anywhere would waste two bytes of the 100-char
// cap and blunt the read — reject both rather than submitting a weaker line.
if (!LINE.endsWith(".")) {
  throw new Error("line must end with a full stop so the punch lands");
}
if (LINE.includes("  ")) {
  throw new Error("line must not contain a double space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
