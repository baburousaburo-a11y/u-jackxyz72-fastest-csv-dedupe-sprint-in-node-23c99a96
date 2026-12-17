// main.mjs — CSV dedupe, one linear pass: read once, split once,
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
}
