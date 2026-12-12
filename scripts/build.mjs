import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const check = process.argv.includes('--check');
const file = (name) => readFileSync(name, 'utf8');
const write = (name, body) => {
  if (!check) writeFileSync(name, body);
  else assert(file(name) === body, 'Regenerate ' + name + ' with node scripts/build.mjs');
};
const data = Object.fromEntries(
  ['works', 'topics', 'routes', 'exercises', 'resources'].map((k) => [
    k,
    JSON.parse(file('data/' + k + '.json')),
  ]),
);
const { works, topics, routes, exercises, resources } = data;
function unique(rows, field) {
  const values = rows.map((w) => w[field]);
  assert.equal(new Set(values).size, values.length, 'Duplicate ' + field);
}
// Plain text fields cannot smuggle markup or media into generated Markdown.
function title(w) {
  for (const lang of ['zh', 'en'])
    assert(
      typeof w[lang] === 'string' && w[lang].trim() && !/[<>\[\]|\r\n]|https?:/i.test(w[lang]),
      'Invalid ' + lang + ' text',
    );
}
const code = ['assets/page.html', 'assets/app.js', 'assets/projection.js', 'assets/style.css']
  .map(file)
  .join('\n');
assert(
  !/<(?:video|audio|iframe|embed|object)\b|(?:href|src)=["'](?:https?:)?\/\/[^"']+\.(?:png|jpg|mp4)|fetch\s*\(|url\s*\(\s*['"]?(?:https?:)?\/\/|@import\s/i.test(
    code,
  ),
  'Local assets only',
);
assert(
  !/(?:skillry\.dev|twimg\.com|\.mp4\b|\.m3u8\b|\.webm\b|yihui[_-])/i.test(code + JSON.stringify(data)),
  'Unexpected external media or previous catalog reference',
);
for (const w of works) {
  assert.deepEqual(Object.keys(w).sort(), [
    'by',
    'category',
    'en',
    'id',
    'post',
    'posted',
    'seconds',
    'tools',
    'zh',
  ]);
  assert(/^\d{16,20}$/.test(w.id) && /^[a-zA-Z0-9_]{1,15}$/.test(w.by));
  assert.equal(w.post.toLowerCase(), 'https://x.com/' + w.by.toLowerCase() + '/status/' + w.id);
  const ms = Number((BigInt(w.id) >> 22n) + 1288834974657n);
  assert.equal(new Date(ms).toISOString().slice(0, 19) + 'Z', w.posted);
  assert(Number.isInteger(w.seconds) && w.seconds > 0);
  assert(Array.isArray(w.tools) && w.tools.every((t) => /^[\w+ .-]{1,28}$/.test(t)));
  assert(Object.hasOwn(topics, w.category));
  title(w);
}
for (const k of ['id', 'post', 'zh', 'en']) unique(works, k);
for (const [k, topic] of Object.entries(topics)) {
  assert(/^[a-z]$/.test(k));
  title(topic);
  title(topic.tip);
  assert(works.some((w) => w.category === k) && exercises.some((w) => w.category === k));
}
for (const w of exercises) {
  assert(/^p\d+$/.test(w.id) && Object.hasOwn(topics, w.category));
  title(w);
  title(w.brief);
  title(w.check);
}
unique(exercises, 'id');
unique(routes, 'id');
assert.equal(routes.length, 4);
for (const r of routes) {
  title(r);
  title(r.intro);
  assert(
    /^[a-z-]+$/.test(r.id) && r.ids.length === 6 && r.ids.every((id) => works.some((w) => w.id === id)),
  );
}
assert.equal(new Set(routes.flatMap((r) => r.ids)).size, 24);
unique(resources, 'url');
for (const r of resources) {
  title(r);
  const u = new URL(r.url);
  assert(u.protocol === 'https:' && !u.username && !u.password && !/[<>\s()]/.test(r.url));
  assert(['official', 'code', 'review'].includes(r.type));
  if (r.type === 'official') assert(/(^|\.)(openai|chatgpt)\.com$/.test(u.hostname));
  if (r.type === 'code') assert(u.hostname === 'github.com');
}
const template = file('assets/page.html');
assert.equal(template.split('__DATA__').length, 2);
write(
  'index.html',
  template.replace('__DATA__', () => JSON.stringify(data).replaceAll('<', '\\u003c')),
);
let index = '# GPT-6.3 Astra · 作品索引 / Works\n\n';
index +=
  works.length +
  ' 个原帖 · ' +
  new Set(works.map((x) => x.by.toLowerCase())).size +
  ' 个发布账号 · ' +
  Object.keys(topics).length +
  ' 个主题。每个标题链接到发布者的 X 原帖。时长为首个视频附件的约数。\n\n';
index +=
  '[收录与撤下说明 / Sources](SOURCES.md) · [原创练习 / Exercises](EXERCISES.md) · [资料 / Resources](RESOURCES.md)\n\n';
for (const r of routes) {
  index += '### ' + r.zh + ' / ' + r.en + '\n\n' + r.intro.zh + ' ' + r.intro.en + '\n\n';
  index +=
    r.ids
      .map((id) => works.find((w) => w.id === id))
      .map((w) => '1. [' + w.zh + ' · ' + w.en + '](' + w.post + ') · @' + w.by + '\n')
      .join('') + '\n';
}
let prompts =
  '# 原创练习 / Original exercises\n\n由 Andy 独立整理，每组给出任务与验收要求。Use your own or cleared material. Model outputs will vary.\n\n';
for (const [k, n] of Object.entries(topics)) {
  const h = '## ' + n.zh + ' / ' + n.en + '\n\n';
  index +=
    h +
    n.tip.zh +
    ' ' +
    n.tip.en +
    '\n\n| 案例 / Post | 发布者 / Account | 日期 UTC | 秒 / s | 相关工具 / Tags |\n|---|---|---|---:|---|\n';
  index +=
    works
      .filter((w) => w.category === k)
      .map(
        (w) =>
          '| [' +
          w.zh +
          ' · ' +
          w.en +
          '](' +
          w.post +
          ') | @' +
          w.by +
          ' | ' +
          w.posted.slice(0, 10) +
          ' | ' +
          w.seconds +
          ' | ' +
          (w.tools.join(', ') || '—') +
          ' |\n',
      )
      .join('') + '\n';
  prompts += h;
  for (const p of exercises.filter((w) => w.category === k))
    prompts +=
      '### ' +
      p.zh +
      ' / ' +
      p.en +
      '\n\n' +
      p.brief.zh +
      '\n\n**验收**　' +
      p.check.zh +
      '\n\n' +
      p.brief.en +
      '\n\n**Check**　' +
      p.check.en +
      '\n\n';
}
let links = '# 参考资料 / Resources\n\n';
for (const [k, n] of Object.entries({
  official: '官方指南 / Official guides',
  code: '代码项目 / Code projects',
  review: '评测与观点 / Reviews',
})) {
  links += '## ' + n + '\n\n';
  links +=
    resources
      .filter((w) => w.type === k)
      .map((w) => '- [' + w.zh + ' · ' + w.en + '](' + w.url + ') · ' + new URL(w.url).hostname + '\n')
      .join('') + '\n';
}
for (const [name, text] of Object.entries({ CATALOG: index, EXERCISES: prompts, RESOURCES: links }))
  write(name + '.md', text.trimEnd() + '\n');
console.log(
  works.length +
    ' posts, ' +
    exercises.length +
    ' exercises, ' +
    resources.length +
    ' resources, ' +
    routes.length +
    ' trails. ' +
    (check ? 'Verified.' : 'Generated.'),
);
