// Swift CSV Dedupe — entry program (Node 22, standard library only).
// This bounty is judged on one text: the main.mjs program below, which
// deduplicates a CSV from /input/<id>.in to /output/<id>.out. The same
// program is kept beside this file as main.mjs; here it is written to
// /output/entry.txt for the judge (String.raw keeps its '\n' escapes
// literal). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const program = String.raw`// main.mjs — CSV dedupe, one linear pass: read once, split once,
// one Set lookup per row, write once. Whole-line compare; no CSV parsing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'utf8').split('\n');
  if (lines.at(-1) === '') lines.pop(); // final newline is not a row
  if (lines.at(-1) === '') lines.pop(); // one trailing empty line ignored
  const out = '/output/' + name.slice(0, -3) + '.out';
  if (!lines.length) { writeFileSync(out, ''); continue; }
  const [header, ...rows] = lines;
  const seen = new Set(), kept = [header]; // header once, unchanged;
  // only data rows dedupe; a CRLF '\r' stays part of its line
  for (const row of rows) // keep first occurrence, original order
    if (!seen.has(row)) { seen.add(row); kept.push(row); }
  writeFileSync(out, kept.join('\n') + '\n');
}`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), program + '\n');
