// main.ts — entrypoint for "The Worst Sentence in a Code Review" (Node 22,
// standard library only). It writes one line to /output/entry.txt: the
// single most painful sentence you could hear in a code review, said as
// the line itself, with no setup or explanation. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The sentence, as a reviewer would actually say it across a desk: the
// failing test is not the code's fault, it is the test's. No trailing
// newline: the gate counts characters, and the sentence is the whole entry,
// all 77 of them.
const entry =
  'Can we just delete the test that fails? The test is clearly the problem here.';

if (entry.length < 1 || entry.length > 280 || !entry.trim()) {
  throw new Error(`entry is ${entry.length} characters, the gate wants 1 to 280`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
