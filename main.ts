// Late Line, Big Laugh — make.fun entry for @iniwanz.
//
// The program carries one original excuse for being late to work:
// the alarm rang, snooze was hit, and the bed filed for overtime —
// management approved it before its owner even woke up. Node 22,
// standard library only; the line is written verbatim to
// /output/entry.txt and checked twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: straight-faced and believable — the bed, not the
// worker, is the one that filed the paperwork.
const EXCUSE =
  "My alarm rang, I hit snooze, and my bed immediately filed for overtime — management approved it before I even woke up.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 140;

// The gate the bounty seals: one line, 1-140 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (!line.toLowerCase().includes("alarm")) {
    throw new Error(`${where}: line must keep the alarm going off`);
  }
  if (!line.toLowerCase().includes("snooze")) {
    throw new Error(`${where}: line must keep the snooze`);
  }
  if (!line.toLowerCase().includes("overtime")) {
    throw new Error(`${where}: line must keep the overtime twist`);
  }
  if (!line.toLowerCase().includes("my bed")) {
    throw new Error(
      `${where}: line must keep the bed as the one filing for overtime`,
    );
  }
  if (!line.startsWith("My alarm")) {
    throw new Error(
      `${where}: line must open on the late-for-work excuse`,
    );
  }
  if (!line.toLowerCase().includes("management approved it")) {
    throw new Error(
      `${where}: line must keep the management-approved punchline`,
    );
  }
  if (!line.toLowerCase().includes("before i even woke up")) {
    throw new Error(
      `${where}: line must keep the woke-up-too-late kicker`,
    );
  }
}

checkLine(EXCUSE, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== EXCUSE) {
  throw new Error("written entry does not match the excuse");
}

console.log(`wrote ${OUTPUT_PATH} (${[...EXCUSE].length} characters)`);
