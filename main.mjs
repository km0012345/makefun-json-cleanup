// JSON cleanup: keep the first record per id, sort by numeric id,
// preserve every field. Node.js 22, standard library only.
import { readFileSync } from "node:fs";

// One read of stdin; input is a valid JSON array (empty input
// is treated as an empty array rather than a parse error).
const input = readFileSync(0, "utf8");
const records = input.trim() ? JSON.parse(input) : [];

// One pass: a Map keeps only the first record seen for each id,
// so later duplicates (even with different data) are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric comparison, not string order and not subtraction:
// negatives and large safe integers order exactly.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

// Records are written back untouched, so every field is preserved.
process.stdout.write(JSON.stringify(cleaned) + "\n");
