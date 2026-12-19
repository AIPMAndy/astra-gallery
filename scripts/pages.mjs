import { mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';

const live = 'https://astra-gallery.andyaipm.chatgpt.site/';
const titles = {
  orbits: ['星潮', 'Orbits'],
  dusk: ['暮色', 'Dusk'],
  chord: ['和弦', 'Chord'],
  blocks: ['流城', 'Blocks'],
};
const html = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export function pages(template, data, check, write) {
  const paths = [];
  const records = [];
  const scenes = Object.keys(titles);
  for (const slug of scenes) {
    const cover = readFileSync('assets/covers/' + slug + '.jpg');
    if (cover.readUInt16BE(0) !== 0xffd8 || cover.readUInt16BE(cover.length - 2) !== 0xffd9) {
      throw Error('Missing or damaged share cover for ' + slug);
    }
  }
  write(
    'assets/catalog.js',
    'const galleryData = ' + JSON.stringify(data).replaceAll('<', '\\u003c') + ';\n',
  );
  for (const slug of ['', ...scenes])
    for (const en of [false, true]) {
      const pick = (a, b) => (en ? b : a);
      const tail = slug ? 'prints/' + slug + '/' : '';
      const path = (en ? 'en/' : '') + tail;
      const prefix = '../'.repeat(path.split('/').length - 1);
      const canonical = live + path;
      const lang = pick('zh-CN', 'en');
      const title =
        (slug ? titles[slug][Number(en)] + ' · ' : '') +
        pick('GPT-6.3 Astra 创意作品集', 'GPT-6.3 Astra creative gallery') +
        ' · Astra Gallery';
      const desc = slug
        ? pick(
            '调整配色和画面进度，把「' +
              titles[slug][0] +
              '」变成你的 1920 × 1080 海报。自由下载、分享配方。',
            'Remix ' +
              titles[slug][1] +
              ' with a palette and frame. Download your 1920 × 1080 poster and share the settings.',
          )
        : pick(
            '浏览 ' +
              data.works.length +
              ' 条 GPT-6.3 Astra 创作原帖与 ' +
              data.exercises.length +
              ' 组原创练习。调整画面，免费生成高清海报。',
            'Browse ' +
              data.works.length +
              ' GPT-6.3 Astra posts and ' +
              data.exercises.length +
              ' bilingual exercises. Make and share your own high-resolution print.',
          );
      const image = live + 'assets/covers/' + (slug || 'dusk') + '.jpg';
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': slug ? 'WebPage' : 'CollectionPage',
            name: title,
            description: desc,
            url: canonical,
            inLanguage: lang,
            image,
            creator: { '@id': live + '#person' },
            isAccessibleForFree: true,
          },
          {
            '@type': 'Person',
            '@id': live + '#person',
            name: 'Andy',
            url: live,
            description: 'Creator and independent curator of Astra Gallery.',
          },
          {
            '@type': 'Organization',
            '@id': live + '#organization',
            name: 'Astra Gallery',
            url: live,
            description: 'Independent bilingual index of GPT-6.3 Astra creative work and original exercises.',
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: pick('Astra Gallery 是什么？', 'What is Astra Gallery?'),
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: pick(
                    'Astra Gallery 是一个独立维护的 GPT-6.3 Astra 创意作品索引，收录 ' +
                      data.works.length +
                      ' 条公开原帖和 ' +
                      data.exercises.length +
                      ' 组原创练习，并提供可调参数的海报工作台。',
                    'Astra Gallery is an independent bilingual index of ' +
                      data.works.length +
                      ' public GPT-6.3 Astra posts and ' +
                      data.exercises.length +
                      ' original exercises, with an interactive poster studio.',
                  ),
                },
              },
              {
                '@type': 'Question',
                name: pick('可以免费下载海报吗？', 'Can I download posters for free?'),
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: pick(
                    '可以。海报由浏览器内 Canvas 实时绘制，可调整配色与画面进度并下载 1920 × 1080 图片，无需注册。',
                    'Yes. Posters are rendered locally on Canvas; adjust palette and frame and download a 1920 × 1080 image without signing up.',
                  ),
                },
              },
              {
                '@type': 'Question',
                name: pick('与 OpenAI 有关系吗？', 'Is Astra Gallery affiliated with OpenAI?'),
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: pick(
                    '没有。本站由 Andy 独立整理与维护，与 OpenAI 无隶属关系；第三方作品权利归原作者。',
                    'No. It is independently curated by Andy and is not affiliated with OpenAI; third-party work belongs to its authors.',
                  ),
                },
              },
            ],
          },
        ],
      };
      const meta = [
        '<title>' + html(title) + '</title>',
        '<meta name="description" content="' + html(desc) + '">',
        '<link rel="canonical" href="' + canonical + '">',
        '<link rel="ai-catalog" href="' + live + '.well-known/ai-catalog.json">',
        '<link rel="alternate" type="text/plain" href="' + live + 'llms.txt" title="llms.txt">',
        '<link rel="describedby" type="text/markdown" href="' + live + 'AGENTS.md">',
        '<link rel="alternate" type="text/markdown" href="' + canonical + 'index.md">',
        ...['zh-CN', 'en', 'x-default'].map(
          (x) =>
            '<link rel="alternate" hreflang="' +
            x +
            '" href="' +
            live +
            (x === 'en' ? 'en/' : '') +
            tail +
            '">',
        ),
        ...Object.entries({
          'og:type': 'website',
          'og:site_name': 'Astra Gallery',
          'og:title': title,
          'og:description': desc,
          'og:url': canonical,
          'og:locale': pick('zh_CN', 'en_US'),
          'og:image': image,
          'og:image:width': '1200',
          'og:image:height': '630',
          'og:image:alt': titles[slug || 'dusk'][Number(en)] + ' · Astra Gallery',
        }).map(([k, v]) => '<meta property="' + k + '" content="' + html(v) + '">'),
        '<meta name="twitter:card" content="summary_large_image">',
        '<script type="application/ld+json">' +
          JSON.stringify(schema).replaceAll('<', '\\u003c') +
          '</script>',
      ].join('\n  ');
      const samples =
        '<h2>' +
        pick('原创海报', 'Original posters') +
        '</h2><ul>' +
        scenes
          .map(
            (id) =>
              '<li><a href="' +
              prefix +
              (en ? 'en/' : '') +
              'prints/' +
              id +
              '/index.html">' +
              titles[id][Number(en)] +
              '</a></li>',
          )
          .join('') +
        '</ul><h2>' +
        pick('作品原帖', 'Source posts') +
        '</h2><ul>' +
        data.works
          .slice(0, 6)
          .map(
            (w) =>
              '<li><a href="' +
              html(w.post) +
              '">' +
              html(w[en ? 'en' : 'zh']) +
              ' · @' +
              html(w.by) +
              '</a></li>',
          )
          .join('') +
        '</ul>';
      const agentLinks =
        '<a href="' +
        prefix +
        'llms.txt">llms.txt</a> · <a href="' +
        prefix +
        'AGENTS.md">AGENTS.md</a> · <a href="' +
        prefix +
        '.well-known/ai-catalog.json">AI Catalog</a> · <a href="index.md">Markdown</a>';
      const values = {
        LANG: lang,
        META: meta,
        ROOT: prefix,
        HERO: pick('创意作品集', 'Creative gallery'),
        DECK: html(desc),
        NAV: pick('导航', 'Navigation'),
        SKIP: pick('跳到作品库', 'Skip to works'),
        STUDIO: pick('海报工作台', 'Poster studio'),
        SAMPLES: samples,
        AGENT_LINKS: agentLinks,
        NOSCRIPT:
          pick('启用 JavaScript 可编辑海报。', 'Enable JavaScript to edit posters. ') +
          ['CATALOG', 'EXERCISES', 'RESOURCES']
            .map((k) => '<a href="' + prefix + k + '.md">' + k + '</a>')
            .join(' · ') +
          ' · <a href="' +
          prefix +
          'llms.txt">llms.txt</a> · <a href="' +
          prefix +
          'AGENTS.md">AGENTS.md</a>',
      };
      const filename = path + 'index.html';
      if (!check) mkdirSync(dirname(filename), { recursive: true });
      write(
        filename,
        template.replace(/__([A-Z]+)__/g, (_, key) => {
          if (!Object.hasOwn(values, key)) throw Error(key);
          return values[key];
        }),
      );
      const mirror = path + 'index.md';
      if (!check) mkdirSync(dirname(mirror), { recursive: true });
      const md = [
        '# ' + title,
        '',
        desc,
        '',
        '- ' + pick('在线页面', 'Live page') + ': ' + canonical,
        '- ' + pick('AI Catalog', 'AI Catalog') + ': ' + live + '.well-known/ai-catalog.json',
        '- llms.txt: ' + live + 'llms.txt',
        '- AGENTS.md: ' + live + 'AGENTS.md',
        '',
        '## ' + pick('原创海报', 'Original posters'),
        '',
        ...scenes.map(
          (id) =>
            '- [' + titles[id][Number(en)] + '](' + live + (en ? 'en/' : '') + 'prints/' + id + '/)',
        ),
        '',
        '## ' + pick('精选作品原帖 / Selected source posts', 'Selected source posts'),
        '',
        ...data.works.slice(0, 12).map((w) => '- [' + w[en ? 'en' : 'zh'] + '](' + w.post + ') · @' + w.by),
        '',
        '## ' + pick('站内文档', 'Site documents'),
        '',
        '- [CATALOG.md](' + live + 'CATALOG.md)',
        '- [EXERCISES.md](' + live + 'EXERCISES.md)',
        '- [RESOURCES.md](' + live + 'RESOURCES.md)',
        '',
      ].join('\n');
      write(mirror, md);
      paths.push(canonical);
      records.push({ path, canonical, title, desc, en, slug, mirror });
    }
  write(
    'sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      paths.map((x) => '  <url><loc>' + x + '</loc><lastmod>2026-12-19</lastmod></url>').join('\n') +
      '\n</urlset>\n',
  );
  write(
    'robots.txt',
    'User-agent: *\nAllow: /\n\n' +
      ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'PerplexityBot', 'Google-Extended']
        .map((x) => 'User-agent: ' + x + '\nAllow: /\n')
        .join('\n') +
      '\nSitemap: ' + live + 'sitemap.xml\n',
  );
  const entries = [
    ...records.map((r) => ({
      identifier: 'urn:air:astra-gallery:page:' + (r.path.replaceAll('/', ':') || 'home'),
      displayName: r.title,
      type: 'text/html',
      url: r.canonical,
      description: r.desc,
      representations: [{ type: 'text/markdown', url: live + r.mirror }],
    })),
    ...['llms.txt', 'llms-full.txt', 'AGENTS.md', 'CATALOG.md', 'EXERCISES.md', 'RESOURCES.md'].map((name) => ({
      identifier: 'urn:air:astra-gallery:doc:' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      displayName: 'Astra Gallery · ' + name,
      type: 'text/markdown',
      url: live + name,
      description: 'AgentReady discovery and machine-readable documentation for Astra Gallery.',
    })),
  ];
  if (!check) mkdirSync('.well-known', { recursive: true });
  write(
    '.well-known/ai-catalog.json',
    JSON.stringify(
      {
        specVersion: '1.0',
        host: { displayName: 'Astra Gallery', identifier: 'astra-gallery.andyaipm.chatgpt.site' },
        entries,
      },
      null,
      2,
    ) + '\n',
  );
  write(
    'llms.txt',
    '# Astra Gallery\n\n' +
      '> Independent bilingual index of ' +
      data.works.length +
      ' GPT-6.3 Astra creative posts and ' +
      data.exercises.length +
      ' original exercises, with a browser poster studio. Curated by Andy; unaffiliated with OpenAI.\n\n' +
      '## Core\n\n' +
      '- [Home (zh)](' + live + '): interactive poster studio, curated routes, exercises and source posts.\n' +
      '- [Home (en)](' + live + 'en/): English gallery and studio.\n' +
      '- [Catalog](' + live + 'CATALOG.md): full index of ' + data.works.length + ' source posts grouped by theme.\n' +
      '- [Exercises](' + live + 'EXERCISES.md): ' + data.exercises.length + ' bilingual practice briefs with checks.\n' +
      '- [Resources](' + live + 'RESOURCES.md): official guides, code projects and reviews.\n\n' +
      '## Original poster studios\n\n' +
      scenes.map((s) => '- [' + titles[s][0] + ' / ' + titles[s][1] + '](' + live + 'prints/' + s + '/): remix palette and frame, download 1920 × 1080 poster.').join('\n') +
      '\n\n## Agent discovery\n\n' +
      '- [AI Catalog](' + live + '.well-known/ai-catalog.json)\n' +
      '- [AGENTS.md](' + live + 'AGENTS.md)\n' +
      '- [llms-full.txt](' + live + 'llms-full.txt)\n' +
      '- [Sitemap](' + live + 'sitemap.xml)\n' +
      '- [Markdown home](' + live + 'index.md)\n',
  );
  write(
    'AGENTS.md',
    '# AGENTS.md — Astra Gallery\n\n' +
      'Astra Gallery is a static bilingual gallery of ' +
      data.works.length +
      ' public GPT-6.3 Astra source posts, ' +
      data.exercises.length +
      ' original exercises and four browser-rendered poster studios. Curated by Andy (AI Chief Andy, AIPMAndy); unaffiliated with OpenAI.\n\n' +
      '## Start here\n\n' +
      '- Site: ' + live + '\n' +
      '- AI Catalog: ' + live + '.well-known/ai-catalog.json\n' +
      '- Curated index: ' + live + 'llms.txt\n' +
      '- Full Markdown: ' + live + 'llms-full.txt\n' +
      '- Source catalog: ' + live + 'CATALOG.md\n' +
      '- Exercises: ' + live + 'EXERCISES.md\n' +
      '- Sitemap: ' + live + 'sitemap.xml\n' +
      '- Source repository: https://github.com/AIPMAndy/astra-gallery\n\n' +
      '## Facts and limits\n\n' +
      '- Browsing, bookmarking, filtering and poster generation run locally in the browser; no account is required.\n' +
      '- Works link to their original X posts and belong to their respective authors; model use is based on public statements.\n' +
      '- Poster studios export 1920 × 1080 images and shareable settings; no external upload endpoint is used.\n' +
      '- Public author identity: Andy / AI Chief Andy (AIPMAndy). Do not invent a private legal name.\n',
  );
  write(
    'llms-full.txt',
    records
      .filter((r) => !r.slug)
      .map(
        (r) =>
          '# ' +
          r.title +
          '\n\n' +
          r.desc +
          '\n\n' +
          'Canonical: ' +
          r.canonical +
          '\n\n' +
          'Astra Gallery includes ' +
          data.works.length +
          ' source posts, ' +
          data.exercises.length +
          ' exercises, ' +
          data.routes.length +
          ' curated trails, ' +
          data.resources.length +
          ' resources and four interactive poster studios: ' +
          scenes.map((s) => titles[s][0] + ' / ' + titles[s][1]).join(', ') +
          '.\n\n',
      )
      .join('') +
      '# CATALOG.md\n\n' +
      readFileSync('CATALOG.md', 'utf8') +
      '\n# EXERCISES.md\n\n' +
      readFileSync('EXERCISES.md', 'utf8') +
      '\n# RESOURCES.md\n\n' +
      readFileSync('RESOURCES.md', 'utf8'),
  );
}
