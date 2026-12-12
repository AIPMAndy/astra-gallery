// Optional, offline check. The reference file stays outside this project.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const referencePath = process.argv[2];
assert(referencePath, 'Pass a path to an external JSON array of posts.');
const records = JSON.parse(readFileSync(referencePath, 'utf8'));
assert(Array.isArray(records) && records.length, 'A nonempty array is required');
const ours = JSON.parse(readFileSync(new URL('../data/works.json', import.meta.url), 'utf8'));
const key = (text) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
const ids = new Set(),
  titles = new Set();
for (const r of records) {
  const m = String(r.post_url ?? r.post).match(/\/status\/(\d+)(?:$|[/?#])/);
  assert(m, 'A reference entry is missing a post URL');
  ids.add(m[1]);
  const labels = [r.title, r.title_zh, r.title_zh_tw, r.zh, r.en].filter(
    (v) => typeof v === 'string' && key(v),
  );
  assert(labels.length, 'A reference entry is missing its title');
  for (const v of labels) titles.add(key(v));
}
const duplicateIDs = ours.filter((w) => ids.has(w.id));
const duplicateTitles = ours.filter((w) => titles.has(key(w.zh)) || titles.has(key(w.en)));
console.log(
  'Posts checked: ' +
    ours.length +
    ', reference IDs: ' +
    ids.size +
    ', matching IDs: ' +
    duplicateIDs.length +
    ', matching titles: ' +
    duplicateTitles.length,
);
if (duplicateIDs.length || duplicateTitles.length) {
  console.error('Review these local entry IDs:', [
    ...new Set([...duplicateIDs, ...duplicateTitles].map((w) => w.id)),
  ]);
  process.exitCode = 1;
}
