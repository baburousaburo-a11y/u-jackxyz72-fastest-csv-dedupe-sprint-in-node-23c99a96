# u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/baburousaburo-a11y/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/baburousaburo-a11y/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/reward.svg)

Swift CSV Dedupe: a short Node program (`main.mjs`) that reads a CSV from
`/input/<id>.in` and writes the deduplicated CSV to `/output/<id>.out` —
header once unchanged, exact duplicate data rows removed keeping the first
occurrence in original order, rows compared as whole lines, one trailing
empty line ignored, every output line newline-terminated.

It is one linear pass: read once, split once, one `Set` lookup per row,
write once. No CSV parsing, because whole-line comparison needs none.

`main.ts` is the entry program: it writes the `main.mjs` text to
`/output/entry.txt` for the judge. Run the deduper itself with
`node main.mjs` (it scans `/input` for `*.in` files).
