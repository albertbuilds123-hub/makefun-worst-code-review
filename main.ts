// Entry for make.fun's "The Worst Sentence in a Code Review" bounty
// (u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f), Node 22,
// standard library only.
//
// The task: write the single most painful sentence you could hear in a
// code review, at most 280 characters. The line below is the one that
// stings because it is specific and total: the reviewer stopped at line
// 40 because the design needs rethinking, and still left 47 comments on
// the rest. It is not a generic insult — it is the exact shape of a
// review that tells you the whole thing has to go, after you already
// read every comment.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = 'I stopped reviewing at line 40 because the design needs rethinking, but I left 47 comments on the rest anyway.';

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
