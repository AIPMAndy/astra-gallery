'use strict';
const $ = (id) => document.getElementById(id);
const { works, topics, routes, exercises, resources } = JSON.parse($('data').textContent);
const icons = {
  save: 'M6 3h12v18l-6-4-6 4z',
  out: 'M5 19 19 5M6 5h13v13',
  right: 'M5 12h14m-6-6 6 6-6 6',
  prev: 'm15 5-7 7 7 7',
  next: 'm9 5 7 7-7 7',
  pause: 'M7 5h3v14H7zm7 0h3v14h-3z',
  play: 'M5 3v18l15-9z',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
  globe: 'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
  search: 'M18 10a8 8 0 1 0-16 0 8 8 0 1 0 16 0m-2 6 6 6',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  share:
    'M8 12v0m-1 2 10 5M7 10l10-5M8 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0M22 5a3 3 0 1 0-6 0 3 3 0 1 0 6 0M22 19a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
  s: 'm12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5m-9 5L3 7',
  m: 'M2 5h20v14H2zm4 0v14M18 5v14m-8-10 4 3-4 3z',
  c: 'M2 18 8 6l5 9 3-5 6 8zM16 5v1',
  a: 'M3 10v4m4-8v12m5-16v20m5-15v10m4-7v4',
  v: 'M2 12Q12-4 22 12 12 28 2 12m13 0a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
  e: 'M3 4h18v12H3zm5 16h8M9 8l5 2-5 3z',
  g: 'M6 5h12q3 0 4 12-1 4-6-1H8q-5 5-6 1Q3 5 6 5m0 6h5M8.5 8.5v5M15 11h.5M18 9h.5',
  u: 'M3 3h18v18H3zm0 5h18M9 8v13',
  r: 'M2 17Q8 2 12 12t10-5M2 21h20M2 3v18',
  f: 'M6 3h12m-9 0v6L3 19q-1 2 2 2h14q3 0 2-2L15 9V3m-8 11h10',
};
const svg = (k) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[k] + '"/></svg>';
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
const pad = (n) => String(n).padStart(2, '0');
const duration = (n) => pad(Math.floor(n / 60)) + ':' + pad(Math.floor(n % 60));
const uniq = (arr) => [...new Set(arr)];
const origin = 'https://astra-gallery.andyaipm.chatgpt.site/';
const github = 'https://github.com/AIPMAndy/astra-gallery';
const clone = 'git clone ' + github + '.git';
const get = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem('andy-astra-' + key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const put = (key, value) => {
  try {
    localStorage.setItem('andy-astra-' + key, JSON.stringify(value));
  } catch {
    notify(t('浏览器未允许保存，当前页面可用', 'Storage unavailable. Kept for this page.'));
  }
};
const saved = new Set([].concat(get('stars', [])).filter((id) => works.some((w) => w.id === id)));
let lang = get('locale', 'zh') === 'en' ? 'en' : 'zh';
const t = (zh, en) => (lang === 'zh' ? zh : en);
const label = (obj) => esc(obj[lang]);
const ext = (href, text, cls = 'link') =>
  '<a target="_blank" rel="noopener noreferrer" href="' +
  esc(href) +
  '" class="' +
  cls +
  '">' +
  text +
  svg('out') +
  '</a>';
const btn = (act, txt, cls = 'btn', title = '') =>
  '<button data-act="' +
  act +
  '" class="' +
  cls +
  '" ' +
  (title ? 'aria-label="' + esc(title) + '" title="' + esc(title) + '"' : '') +
  '>' +
  txt +
  '</button>';
const copy = (type, text) => btn('copy-' + type, svg('copy') + text);
const pages = () => ({
  works: t('作品库', 'Works'),
  lab: t('原创练习', 'Exercises'),
  read: t('资料库', 'Resources'),
  saved: t('收藏', 'Saved'),
});
const kinds = () => ({
  official: t('官方指南', 'Official guides'),
  code: t('代码项目', 'Code projects'),
  review: t('评测与观点', 'Reviews'),
});
const names = () => t(['星潮', '暮色', '和弦', '流城'], ['Orbits', 'Dusk', 'Chord', 'Blocks']);
const arrow = (a, icon, title) => btn(a, svg(icon), 'round', title);
let page = 'works',
  filter = '',
  query = '',
  lengthFilter = '',
  order = '',
  limit = 24,
  route = null,
  detail = null,
  lastHash = '',
  focusAnchor;
let toastTimer;
function notify(msg) {
  clearTimeout(toastTimer);
  ($('popup').open ? $('popup') : document.body).append($('toast'));
  $('toast').textContent = msg;
  toastTimer = setTimeout(() => ($('toast').textContent = ''), 2100);
}
function nav() {
  $('nav').innerHTML = Object.entries(pages())
    .map(
      ([key, name]) =>
        '<a href="#' +
        key +
        '" ' +
        (page === key ? 'aria-current="page"' : '') +
        '>' +
        (key === 'saved' ? svg('save') : '') +
        name +
        (key === 'saved' && saved.size ? ' ' + saved.size : '') +
        '</a>',
    )
    .join('');
}
function chrome() {
  document.documentElement.lang = t('zh-CN', 'en');
  document.title = t('GPT-6.3 Astra 作品集', 'GPT-6.3 Astra creative index') + ' · Astra Gallery';
  nav();
  $('code').innerHTML = svg('code') + t('开源代码', 'Source');
  $('lang').innerHTML = svg('globe') + t('EN', '中文');
  $('deck').textContent = t(
    '看看创作者如何用 Astra 做动画、写音乐、搭建互动世界。',
    'A field guide to moving images, music and interactive worlds made with Astra.',
  );
  $('stats').innerHTML = [
    [works.length, t('个案例', 'works')],
    [uniq(works.map((w) => w.by.toLowerCase())).length, t('个账号', 'accounts')],
    [exercises.length, t('组练习', 'exercises')],
  ]
    .map(([n, k]) => '<span><b>' + n + '</b>' + k + '</span>')
    .join('');
  $('watch').innerHTML =
    svg('play') + t('播放本站原创', 'Play our film') + ' <span class="time">00:48</span>';
  $('walks').innerHTML =
    '<div class="sectionLabel"><h2>' +
    t('主题导览', 'Curated trails') +
    '</h2><span class="dim">' +
    t('每组 6 个原帖 · 配图为本站原创', '6 posts each · Original artwork') +
    '</span></div><div class="routes">' +
    routes
      .map(
        (r, i) =>
          '<a class="route" href="#trail/' +
          r.id +
          '"><canvas aria-hidden="true" data-scene="' +
          (3 - i) +
          '"></canvas><span class="num">0' +
          (i + 1) +
          ' / 04</span><span class="routeTitle">' +
          label(r) +
          svg('right') +
          '</span></a>',
      )
      .join('') +
    '</div>';
  $('footer').innerHTML =
    '<span>© 2026 Andy · ' +
    t('独立整理，与 OpenAI 无隶属关系', 'Independent project, unaffiliated with OpenAI') +
    '</span><div>' +
    ext(github, 'GitHub', 'link') +
    '<a href="#about">' +
    t('来源与许可', 'Sources & license') +
    '</a><a href="#report">' +
    t('更正或撤下', 'Corrections & removal') +
    '</a><a href="' +
    origin +
    'source.zip">' +
    t('下载源码', 'Source ZIP') +
    ' ↓</a></div>';
  sceneButtons();
  redraw();
}
const colors = [
  '#74dcc2',
  '#ed95b7',
  '#f5c378',
  '#92aaff',
  '#87d8fb',
  '#d59aef',
  '#ee9d72',
  '#bb91fc',
  '#abd387',
  '#f0c36b',
];
const ico = (k) =>
  '<span class="icon" style="color:' +
  colors[Object.keys(topics).indexOf(k)] +
  '">' +
  svg(k) +
  '</span>';
const star = (w) =>
  '<button data-star="' +
  w.id +
  '" class="save" aria-pressed="' +
  saved.has(w.id) +
  '" aria-label="' +
  t('收藏', 'Save') +
  ' ' +
  label(w) +
  '">' +
  svg('save') +
  '</button>';
const option = (k, txt, v) =>
  '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + txt + '</option>';
const select = (id, name, options, v) =>
  '<select id="' +
  id +
  '" aria-label="' +
  name +
  '">' +
  options.map(([k, txt]) => option(k, txt, v)).join('') +
  '</select>';
function reset() {
  query = '';
  filter = '';
  lengthFilter = '';
  order = '';
  limit = 24;
}
function controls() {
  const read = page === 'read',
    lab = page === 'lab';
  const title = route ? label(route) : pages()[page];
  $('walks').hidden = page !== 'works' || !!route;
  document.querySelector('.cover').hidden = page !== 'works' || !!route;
  $('headRow').innerHTML =
    '<h2>' +
    title +
    '<span id="total" class="count"></span></h2>' +
    (route
      ? '<a class="link" href="#works">' + t('全部作品', 'All works') + ' ↗</a>'
      : page === 'saved'
        ? btn('export', t('导出收藏', 'Export saved') + ' ↓', 'link')
        : page === 'works'
          ? btn('random', t('随机看一件', 'Surprise me') + ' ↗', 'link')
          : '');
  const hint = read
    ? t('搜索文档、项目或网站', 'Search resources or sites')
    : lab
      ? t('搜索练习与要求', 'Search the briefs')
      : t('搜索作品、@账号、工具，例如 Blender', 'Find work, @account or tool, e.g. Blender');
  const search =
    '<label class="search">' +
    svg('search') +
    '<input id="q" type="search" value="' +
    esc(query) +
    '" placeholder="' +
    hint +
    '" aria-label="' +
    hint +
    '"></label>';
  const lens = select(
    'length',
    t('附件时长', 'Duration'),
    [
      ['', t('全部时长', 'All durations')],
      ['short', t('30 秒以内', '≤ 30s')],
      ['mid', t('31 至 60 秒', '31–60s')],
      ['long', t('超过 1 分钟', 'Over 1 min')],
    ],
    lengthFilter,
  );
  const sort = select(
    'sort',
    t('排序', 'Sort'),
    [
      ['', route ? t('导览顺序', 'Trail order') : t('最新发布', 'Newest')],
      ['fast', t('短片优先', 'Shortest')],
      ['slow', t('长片优先', 'Longest')],
      ['author', t('按账号', 'By account')],
    ],
    order,
  );
  $('tools').innerHTML = route
    ? '<p class="dim">' + label(route.intro) + '</p>'
    : search + (read || lab ? '' : lens + sort);
  $('filters').hidden = !!route;
  const cats = read
    ? kinds()
    : Object.fromEntries(Object.entries(topics).map(([k, x]) => [k, label(x)]));
  $('filters').innerHTML = Object.entries({ '': t('全部', 'All'), ...cats })
    .map(
      ([k, x]) =>
        '<button data-filter="' + k + '" aria-pressed="' + (filter === k) + '">' + x + '</button>',
    )
    .join('');
  if (!route)
    $('q').oninput = (e) => {
      query = e.target.value;
      limit = 24;
      show();
    };
  if ($('length'))
    $('length').onchange = (e) => {
      lengthFilter = e.target.value;
      limit = 24;
      show();
    };
  if ($('sort'))
    $('sort').onchange = (e) => {
      order = e.target.value;
      show();
    };
  show();
}
let view = [];
function matches(w) {
  const k = w.category || w.type;
  if (filter && k !== filter) return false;
  if (lengthFilter && lengthFilter !== (w.seconds <= 30 ? 'short' : w.seconds <= 60 ? 'mid' : 'long'))
    return false;
  const text = [
    w.zh,
    w.en,
    w.by,
    w.post,
    w.url,
    ...(w.tools || []),
    topics[k]?.en,
    topics[k]?.zh,
    kinds()[k],
    ...Object.values(w.brief || {}),
    ...Object.values(w.check || {}),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return query
    .toLowerCase()
    .trim()
    .replace(/^@/, '')
    .split(/\s+/)
    .every((x) => text.includes(x));
}
function row(w) {
  const lab = !!w.brief,
    href = lab ? '#brief/' + w.id : '#work/' + w.id;
  const info =
    label(topics[w.category]) +
    (!lab && w.tools.length ? ' · ' + esc(w.tools.slice(0, 3).join(' / ')) : '');
  const open =
    '<a class="open" href="' +
    href +
    '">' +
    ico(w.category) +
    '<span>' +
    label(w) +
    '<b>' +
    info +
    '</b></span></a>';
  if (lab)
    return (
      '<div class="item practice">' +
      open +
      '<a class="link" href="' +
      href +
      '">' +
      t('打开练习', 'Open') +
      svg('right') +
      '</a></div>'
    );
  return (
    '<div class="item">' +
    open +
    '<span class="by">@' +
    esc(w.by) +
    '</span><span class="stamp">' +
    duration(w.seconds) +
    '</span>' +
    ext(w.post, t('看原帖', 'Original')) +
    star(w) +
    '</div>'
  );
}
function show() {
  const lab = page === 'lab',
    read = page === 'read';
  let source = lab
    ? exercises
    : read
      ? resources
      : page === 'saved'
        ? works.filter((w) => saved.has(w.id))
        : works;
  view = route ? route.ids.map((id) => works.find((w) => w.id === id)) : source.filter(matches);
  if (order === 'fast') view.sort((a, b) => a.seconds - b.seconds);
  if (order === 'slow') view.sort((a, b) => b.seconds - a.seconds);
  if (order === 'author') view.sort((a, b) => a.by.localeCompare(b.by));
  $('total').textContent =
    view.length + (route || source.length === view.length ? '' : ' / ' + source.length);
  const blurb = read
    ? t('项目与评测各自独立，使用前请查阅对应许可。', 'Check each project’s license before reuse.')
    : lab
      ? t('本站独立编写 · 每题附验收方法', 'Original briefs with acceptance checks')
      : page === 'saved'
        ? t('仅保存在本浏览器，可导出 Markdown。', 'Stored only in this browser. Export as Markdown.')
        : t('点击标题查看导读，原帖在 X 打开。', 'Open a title for notes. Originals open on X.');
  $('summary').innerHTML =
    '<span>' +
    blurb +
    '</span>' +
    (query || filter || lengthFilter || order ? btn('reset', t('清空筛选', 'Reset'), 'link') : '');
  const groups = Object.entries(kinds());
  $('results').innerHTML = !view.length
    ? '<div class="empty">' +
      (page === 'saved' && !source.length
        ? t('点击作品旁的书签，就能在这里找到它。', 'Bookmark a work to find it here.')
        : t('没有匹配的内容，试试其他关键词。', 'No results. Try another keyword.')) +
      '</div>'
    : read
      ? groups
          .map(([k, title]) => {
            const links = view.filter((x) => x.type === k);
            return !links.length
              ? ''
              : '<h3 class="group">' +
                  title +
                  '</h3>' +
                  links
                    .map((x) =>
                      ext(
                        x.url,
                        '<span>' +
                          label(x) +
                          '</span><span class="dim">' +
                          new URL(x.url).hostname +
                          (x.url.startsWith('https://github.com/') ? new URL(x.url).pathname : '') +
                          '</span>',
                        'resource',
                      ),
                    )
                    .join('');
          })
          .join('')
      : view.slice(0, limit).map(row).join('');
  $('more').innerHTML =
    view.length > limit && !read
      ? btn('more', t('继续浏览', 'Show more') + ' · ' + limit + ' / ' + view.length)
      : '';
}
function modalTitle(over, under) {
  return '<div class="eyebrow">' + over + '</div><h2 id="title">' + under + '</h2>';
}
function renderDetail(w) {
  const cat = topics[w.category];
  const date = new Date(w.posted).toLocaleDateString(t('zh-CN', 'en-GB'), {
    timeZone: 'Asia/Shanghai',
  });
  const related = exercises.filter((p) => p.category === w.category);
  return (
    modalTitle(label(cat), label(w)) +
    '<p>@' +
    esc(w.by) +
    ' · ' +
    date +
    ' · ' +
    duration(w.seconds) +
    '</p>' +
    (w.tools.length
      ? '<div class="tags">' +
        w.tools.map((x) => '<span class="tag">' + esc(x) + '</span>').join('') +
        '</div>'
      : '') +
    '<div class="action">' +
    ext(w.post, t('去 X 看原帖', 'View post on X'), 'btn primary') +
    star(w) +
    copy('url', t('复制链接', 'Share')) +
    '</div>' +
    '<div class="box"><h3>' +
    t('带着问题看', 'What to watch for') +
    '</h3><p>' +
    label(cat.tip) +
    '</p></div>' +
    '<h3>' +
    t('同题材原创练习', 'Original exercises on this topic') +
    '</h3>' +
    related
      .map((p) => '<p><a class="textLink" href="#brief/' + p.id + '">' + label(p) + ' ↗</a></p>')
      .join('') +
    '<div class="box dim">' +
    t(
      '账号为原帖发布者。模型使用情况依据帖文描述，时长取首段视频。',
      'Account shown is the poster. Model use is self-reported. Duration refers to the first video.',
    ) +
    ' <a class="textLink" href="#report/' +
    w.id +
    '">' +
    t('更正或撤下', 'Corrections & removal') +
    ' ↗</a></div>'
  );
}
function brief(p) {
  return (
    modalTitle(label(topics[p.category]) + ' / ' + p.id.toUpperCase(), label(p)) +
    '<p>' +
    label(p.brief) +
    '</p><div class="box"><h3>' +
    t('怎么验收', 'How to check') +
    '</h3><p>' +
    label(p.check) +
    '</p></div>' +
    '<div class="action">' +
    btn('copy-brief', svg('copy') + t('复制完整提示词', 'Copy prompt'), 'btn primary') +
    copy('url', t('复制链接', 'Share')) +
    '</div>' +
    '<div class="dim">' +
    t(
      '本站独立编写，未收录原帖提示词。实际结果依工具和输入而异。',
      'Original brief for this site. Results depend on your tools and input.',
    ) +
    '</div>'
  );
}
function about() {
  return (
    modalTitle('ASTRA GALLERY / MIT', t('开源代码与来源', 'Open source & credits')) +
    '<p>' +
    t(
      'Andy 独立整理。站点代码、四段程序动画和原创练习采用 MIT 许可。外部帖子、作品及相关素材的权利归各自权利人。',
      'Curated by Andy. Site code, four procedural animations and original exercises are MIT licensed. Rights in external posts and media stay with their respective holders.',
    ) +
    '</p>' +
    '<div class="action">' +
    ext(github, 'GitHub', 'btn primary') +
    '<a class="btn" href="' +
    origin +
    'source.zip">' +
    t('下载源码 ZIP', 'Source ZIP') +
    ' ↓</a><a class="btn" href="data/works.json" download>' +
    t('作品数据', 'Works') +
    ' JSON ↓</a></div>' +
    '<h3>' +
    t('从 GitHub 克隆', 'Clone from GitHub') +
    '</h3><code>' +
    clone +
    '</code><div class="action">' +
    copy('clone', t('复制克隆命令', 'Copy clone command')) +
    ext(github + '/issues/new?template=submit.md', t('推荐案例', 'Suggest a post'), 'btn') +
    '</div>' +
    '<div class="box"><h3>' +
    t('收录方法', 'How entries were selected') +
    '</h3><p>' +
    t(
      '从 Flowith 公开的 CC0 索引发现线索，核对原帖编号、发布账号、版本描述和视频附件。标题、分类与导览由本站撰写，模型使用情况以发帖人陈述为准。',
      'Posts were discovered via Flowith’s CC0 index. We checked post IDs, accounts, model mentions and video metadata. Titles, topics and trails are our own. Model use is as reported by posters.',
    ) +
    '</p>' +
    '<p>' +
    t(
      '我们只提供原帖链接，不托管或嵌入第三方视频。打开外站可能需要登录。',
      'We link to posts without hosting or embedding outside media. Some sites may require sign-in.',
    ) +
    '</p>' +
    '<div class="action">' +
    ext(
      'https://github.com/flowith-ai/awesome-gpt-6.3-astra/tree/44d17d2daa6225e438876928676698ac8817adc7',
      'Flowith CC0',
      'btn',
    ) +
    ext(github + '/blob/main/SOURCES.md', t('来源明细', 'Provenance'), 'btn') +
    '<a href="#report" class="btn">' +
    t('更正或撤下', 'Request removal') +
    '</a></div></div>'
  );
}
function report(w) {
  return (
    modalTitle('ASTRA GALLERY', t('更正或撤下', 'Corrections & removal')) +
    '<p>' +
    t(
      '如果署名有误、链接失效，或你希望撤下条目，请把公开链接和希望的处理方式告知 Andy。请勿提交身份证件、联系方式或未公开的素材。',
      'Send Andy the public link and the requested change for a credit error, broken link or removal. Omit IDs, contact details and unpublished material.',
    ) +
    '</p><div class="box"><code>' +
    esc(reportText(w)) +
    '</code></div><div class="action">' +
    ext(
      github + '/issues/new?template=correction.md',
      t('在 GitHub 上反馈', 'Open a GitHub issue'),
      'btn primary',
    ) +
    copy('report', t('复制模板', 'Copy request')) +
    ext('https://x.com/AIPMAndy', '@AIPMAndy', 'btn') +
    '</div><p class="dim">' +
    t('GitHub 反馈公开可见。复制模板不会自动发送。', 'GitHub issues are public. Copying does not send a message.') +
    '</p>'
  );
}
function reportText(w) {
  return (
    t('Astra Gallery 作品链接 ', 'Astra Gallery URL ') +
    (w ? w.post : origin) +
    t('。希望更正或撤下的内容及原因……', ' · Requested change and reason …')
  );
}
const popup = $('popup');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let heroId = 0,
  heroTime = 0,
  playing = !motion.matches,
  filmTime = 0,
  running = false,
  visible = true,
  raf,
  stamp = 0;
function sceneButtons() {
  $('sceneCtrls').innerHTML =
    '<span class="label">0' +
    (heroId + 1) +
    ' / 04 &nbsp; ' +
    names()[heroId] +
    '</span>' +
    arrow('prev', 'prev', t('上一幕', 'Previous scene')) +
    arrow(
      'pause',
      playing ? 'pause' : 'play',
      playing ? t('暂停背景', 'Pause backdrop') : t('播放背景', 'Play backdrop'),
    ) +
    arrow('next', 'next', t('下一幕', 'Next scene'));
}
function film() {
  return (
    '<canvas id="movie" role="img" aria-label="' +
    t('四段原创几何动画', 'Four procedural animations') +
    '"></canvas>' +
    '<div class="filmbar">' +
    arrow('run', 'pause', t('暂停', 'Pause')) +
    '<input id="scrub" type="range" min="0" max="48" step="0.05" value="0" aria-label="' +
    t('影片进度', 'Film position') +
    '"><span id="timer" class="time"></span></div>' +
    '<div class="tabs" id="title">' +
    names()
      .map((n, i) => btn('cut' + i, '0' + (i + 1) + ' ' + n, ''))
      .join('') +
    '</div>'
  );
}
function drawFilm() {
  const scene = Math.min(3, Math.floor(filmTime / 12));
  projection.render($('movie'), scene, filmTime % 12);
  $('scrub').value = filmTime;
  $('timer').textContent = duration(filmTime) + ' / 00:48';
  const run = popup.querySelector('[data-act=run]');
  if (run.dataset.state !== String(running)) {
    run.dataset.state = String(running);
    run.innerHTML = svg(running ? 'pause' : 'play');
    run.title = running ? t('暂停', 'Pause') : t('播放', 'Play');
    run.setAttribute('aria-label', run.title);
  }
  $('title')
    .querySelectorAll('button')
    .forEach((b, i) => b.setAttribute('aria-pressed', i === scene));
}
const onFilm = () => popup.open && popup.classList.contains('film');
function redraw() {
  if (onFilm()) {
    drawFilm();
    return;
  }
  if (document.querySelector('.cover').hidden) return;
  projection.render($('sky'), heroId, heroTime);
  document
    .querySelectorAll('[data-scene]')
    .forEach((c) => projection.render(c, Number(c.dataset.scene), 1.5, true));
}
function canRun() {
  return (
    !document.hidden &&
    (onFilm() ? running : playing && visible && !popup.open && !document.querySelector('.cover').hidden)
  );
}
function tick(time) {
  if (!canRun()) return;
  if (time - stamp >= 1000 / 25) {
    const dt = Math.min((time - stamp) / 1000, 0.1);
    stamp = time;
    if (onFilm()) {
      filmTime = Math.min(48, filmTime + dt);
      if (filmTime === 48) running = false;
      drawFilm();
    } else {
      heroTime += dt * 0.55;
      projection.render($('sky'), heroId, heroTime);
    }
  }
  raf = requestAnimationFrame(tick);
}
function schedule() {
  cancelAnimationFrame(raf);
  stamp = performance.now();
  if (canRun()) raf = requestAnimationFrame(tick);
}
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  schedule();
}).observe($('sky'));
motion.addEventListener('change', () => {
  playing = !motion.matches;
  sceneButtons();
  schedule();
});
document.addEventListener('visibilitychange', schedule);
window.addEventListener('resize', redraw);
function openModal(type, id) {
  detail = (type === 'brief' ? exercises : works).find((w) => w.id === id);
  const player = type === 'film';
  let html =
    type === 'about'
      ? about()
      : type === 'report'
        ? report(detail)
        : player
          ? film()
          : !detail
            ? ''
            : type === 'brief'
              ? brief(detail)
              : renderDetail(detail);
  if (!html) {
    location.replace('#works');
    return;
  }
  popup.classList.toggle('film', player);
  $('inner').innerHTML = html;
  if (!popup.open) {
    focusAnchor = document.activeElement;
    popup.showModal();
  }
  popup.scrollTop = 0;
  if (player) {
    running = true;
    filmTime = 0;
    drawFilm();
    $('scrub').oninput = (e) => {
      filmTime = Number(e.target.value);
      running = false;
      drawFilm();
      schedule();
    };
  }
  schedule();
}
let baseHash = '#works';
function go() {
  const hash = location.hash || '#works';
  const [type, id] = hash.slice(1).split('/');
  if (['about', 'film', 'work', 'report', 'brief'].includes(type)) {
    if (!lastHash) {
      chrome();
      controls();
    }
    openModal(type, id);
  } else {
    if (popup.open) popup.close();
    const samePage = lastHash && baseHash === hash;
    baseHash = hash;
    page = Object.hasOwn(pages(), type) ? type : 'works';
    route = type === 'trail' ? routes.find((r) => r.id === id) : null;
    if (!samePage) reset();
    chrome();
    controls();
    redraw();
    if (!samePage) window.scrollTo(0, 0);
    schedule();
  }
  lastHash = hash;
}
popup.addEventListener('close', () => {
  if (location.hash !== baseHash) {
    history.replaceState(null, '', baseHash);
    lastHash = baseHash;
  }
  if (focusAnchor?.isConnected) focusAnchor.focus({ preventScroll: true });
  schedule();
});
popup.addEventListener('click', (e) => {
  if (e.target !== popup) return;
  const b = popup.getBoundingClientRect();
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    popup.close();
});
window.addEventListener('hashchange', go);
async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    notify(t('已复制', 'Copied'));
  } catch {
    window.prompt(t('请手动复制', 'Copy this text'), value);
  }
}
function exportSaved() {
  const data = works
    .filter((w) => saved.has(w.id))
    .map((w) => '- [' + w[lang] + ' · @' + w.by + '](' + w.post + ')')
    .join('\n');
  if (!data) {
    notify(t('还没有收藏', 'No bookmarks yet'));
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob(['# Astra Gallery\n\n' + data + '\n'], { type: 'text/markdown;charset=utf-8' }),
  );
  a.download = 'astra-bookmarks.md';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
$('lang').onclick = () => {
  lang = t('en', 'zh');
  put('locale', lang);
  chrome();
  controls();
  if (popup.open) go();
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('button,a');
  if (!b) return;
  const { act, star: id, filter: k } = b.dataset;
  if (id) {
    saved.has(id) ? saved.delete(id) : saved.add(id);
    put('stars', [...saved]);
    nav();
    document
      .querySelectorAll('[data-star="' + id + '"]')
      .forEach((s) => s.setAttribute('aria-pressed', saved.has(id)));
    if (page === 'saved') show();
    return;
  }
  if (k !== undefined) {
    filter = k;
    limit = 24;
    $('filters')
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === filter));
    show();
    return;
  }
  if (!act) return;
  if (act === 'more') {
    limit += 24;
    show();
  }
  if (act === 'reset') {
    reset();
    controls();
  }
  if (act === 'export') exportSaved();
  if (act === 'random') {
    if (view.length) location.hash = 'work/' + view[Math.floor(Math.random() * view.length)].id;
    else notify(t('请先清空筛选', 'Reset filters first'));
  }
  if (act === 'copy-clone') copyText(clone);
  if (act === 'copy-url') copyText(origin + location.hash);
  if (act === 'copy-report') copyText(reportText(detail));
  if (act === 'copy-brief')
    copyText(
      detail.brief[lang] + '\n\n' + t('验收要求', 'Acceptance check') + '\n' + detail.check[lang],
    );
  if (['next', 'prev', 'pause'].includes(act)) {
    if (act === 'pause') playing = !playing;
    else {
      heroId = (heroId + (act === 'next' ? 1 : 3)) % 4;
      heroTime = 0;
    }
    sceneButtons();
    redraw();
    schedule();
    $('sceneCtrls')
      .querySelector('[data-act=' + act + ']')
      .focus({ preventScroll: true });
  }
  if (act === 'run') {
    if (filmTime >= 48) filmTime = 0;
    running = !running;
    drawFilm();
    schedule();
  }
  if (act.startsWith('cut')) {
    filmTime = 12 * Number(act.slice(3));
    drawFilm();
    schedule();
  }
});
go();
