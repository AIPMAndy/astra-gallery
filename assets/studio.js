// Only the standalone web build may expose contact and acquisition links.
// Local inspection uses the dedicated preview origin. Unrecognized hosts and frames stay closed.
'use strict';
const standaloneHosts = new Set([
  'https://astra-gallery.andyaipm.chatgpt.site',
  'http://127.0.0.1:49363',
]);
const independent = window.self === window.top && standaloneHosts.has(location.origin);
const channels = independent
  ? Object.freeze({
      wechat: 'AIPMAndy',
      personal: 'https://metaver.vip/',
      company: 'https://www.a6no1.cn/',
    })
  : null;
const scenes = ['orbits', 'dusk', 'chord', 'blocks'];
const practiceIds = ['p25', 'p26', 'p22', 'p27'];
const sceneFromPath = scenes.indexOf(location.pathname.match(/\/prints\/(\w+)\//)?.[1]);
const pathLanguage = location.pathname.includes('/en/') ? 'en' : 'zh';
const sourceName = (() => {
  if (!independent) return 'offline';
  const via = new URLSearchParams(location.search).get('via');
  if (['share', 'github', 'direct'].includes(via)) return via;
  if (!document.referrer) return 'direct';
  try {
    return new URL(document.referrer).hostname === 'github.com' ? 'github' : 'other';
  } catch {
    return 'other';
  }
})();
// Only allow-listed counters in the current tab. No identifiers, text or network requests.
function measure(name) {
  if (
    !independent ||
    ![
      'visit',
      'edit',
      'result',
      'png_ready',
      'first_activation',
      'checklist_requested',
      'recipe_copied',
      'share_returned',
      'brief_copied',
      'inquiry_drafted',
      'inquiry_copied',
      'wechat_copied',
    ].includes(name)
  )
    return;
  try {
    const key = 'astra.v1.' + sourceName + '.' + name;
    const old = Number(sessionStorage.getItem(key) || 0);
    if (name !== 'first_activation' || old === 0) sessionStorage.setItem(key, String(old + 1));
  } catch {}
}
const recipeCode = () => 'AS1-' + scenes[heroId] + '-' + Math.round(heroTime * 10) + '-' + tone;
function parseRecipe(code) {
  const m = /^AS1-(orbits|dusk|chord|blocks)-(0|[1-9][0-9]{0,2})-([012])$/.exec(code);
  if (!m || Number(m[2]) > 120) return null;
  return { id: scenes.indexOf(m[1]), time: Number(m[2]) / 10, tone: Number(m[3]) };
}
function readMix(code) {
  const mix = parseRecipe(code);
  if (!mix) return false;
  heroId = mix.id;
  heroTime = mix.time;
  tone = mix.tone;
  playing = false;
  return true;
}
function recipeLink() {
  if (!independent) return recipeCode();
  return (
    location.origin +
    (lang === 'en' ? '/en' : '') +
    '/prints/' +
    scenes[heroId] +
    '/?via=share#mix/' +
    recipeCode()
  );
}
function siteLink(fragment) {
  if (!independent) return fragment;
  return location.origin + (lang === 'en' ? '/en/' : '/') + fragment;
}
function setSceneButtons() {
  const titles = names();
  $('sky').setAttribute(
    'aria-label',
    t('可编辑的程序画', 'Editable generative artwork') + ' · ' + titles[heroId],
  );
  $('caption').textContent = t('本站原创', 'Original study') + '   /   ' + titles[heroId];
  $('sceneCtrls').innerHTML = [1, 0, 2, 3]
    .map(
      (i, idx) =>
        '<button data-preset="' +
        i +
        '" aria-pressed="' +
        (i === heroId) +
        '"><span>0' +
        (idx + 1) +
        '</span>' +
        titles[i] +
        '</button>',
    )
    .join('');
  $('phaseLabel').textContent = t('画面进度', 'Frame');
  $('phase').value = Math.round(heroTime * 10);
  $('palette').innerHTML = t(['原色', '蓝调', '琥珀'], ['Original', 'Cobalt', 'Amber'])
    .map(
      (s, i) =>
        '<button data-tone="' +
        i +
        '" aria-pressed="' +
        (i === tone) +
        '" title="' +
        s +
        '" aria-label="' +
        s +
        '"><i></i></button>',
    )
    .join('');
  $('transport').innerHTML = arrow(
    'pause',
    playing ? 'pause' : 'play',
    playing ? t('暂停画面', 'Pause scene') : t('播放画面', 'Play scene'),
  );
}
function studioHeader() {
  const fromMix = location.hash.startsWith('#mix/') && !mixError;
  $('skip').textContent = t('跳至作品库', 'Skip to works');
  $('nav').setAttribute('aria-label', t('主导航', 'Main menu'));
  $('studio').setAttribute('aria-label', t('海报工作台', 'Poster studio'));
  $('kicker').textContent = t('免费开源  /  ANDY', 'FREE & OPEN SOURCE  /  ANDY');
  $('line').textContent = t('创意作品集', 'Creative gallery');
  $('deck').textContent = fromMix
    ? t(
        '这张画保留了分享者的参数。换个色调或拖动进度，就能做出自己的版本。',
        'Start with the shared settings. Adjust the palette or frame to make your own edition.',
      )
    : t(
        '从创作者的原帖里找灵感。选一幅动态图，调出喜欢的画面，免费保存高清海报。',
        'Find inspiration in original posts. Pick a scene, tune the frame and save a free high-resolution print.',
      );
  $('make').innerHTML = svg('download') + t('保存与分享海报', 'Save & share poster');
  $('watch').innerHTML =
    svg('play') + t('看原创短片', 'Watch film') + ' <span class="time">00:48</span>';
  $('mixNote').textContent = mixError
    ? t('这个配方已失效，已打开默认画面。', 'Invalid recipe. Showing the default frame.')
    : !independent
      ? t('离线模式可用配方码交换画面。', 'Use a recipe code to exchange frames offline.')
      : '';
  if (!independent)
    $('mixNote').append(
      Object.assign(document.createElement('button'), {
        textContent: t('输入配方码', 'Load code'),
        type: 'button',
        className: 'textLink',
        onclick: () => {
          const code = prompt(t('输入 AS1 配方码', 'Enter AS1 recipe code'));
          if (code !== null)
            location.hash = 'mix/' + (parseRecipe(code.trim()) ? code.trim() : 'invalid');
        },
      }),
    );
  $('services').hidden = !channels;
  if (channels)
    $('services').innerHTML =
      '<div><h2>' +
      t('把练习用到团队项目里', 'Bring a brief to your team') +
      '</h2><p>' +
      t(
        '和 Andy 沟通 AI 创作流程与团队陪跑。服务范围、费用和排期先确认。',
        'Discuss an AI creative workflow with Andy. Scope, fees and timing are agreed separately.',
      ) +
      '</p></div>' +
      consultButton();
}
function consultButton() {
  return channels
    ? '<a class="btn" href="#consult">' +
        t('整理咨询需求', 'Prepare an inquiry') +
        svg('right') +
        '</a>'
    : '';
}
function contacts() {
  return channels
    ? '<div class="addresses"><span>' +
        t('微信', 'WeChat') +
        ' <b class="handle">' +
        channels.wechat +
        '</b></span>' +
        btn('wechat', svg('copy') + t('复制', 'Copy'), 'link', t('复制微信号', 'Copy WeChat ID')) +
        ext(channels.personal, t('个人官网', 'Andy’s site')) +
        ext(channels.company, t('公司官网', 'Company site')) +
        '</div>'
    : '';
}
function markEdit() {
  if (!edited) {
    measure('edit');
    edited = true;
  }
  mixError = false;
  if (independent) $('mixNote').textContent = '';
  if (location.hash.startsWith('#mix/')) {
    history.replaceState(null, '', '#works');
    baseHash = lastHash = '#works';
  }
}
function renderPrint(canvas) {
  projection.render(canvas, heroId, heroTime, false, tone, 1920);
}
function printResult() {
  const w = exercises.find((x) => x.id === practiceIds[heroId]);
  return (
    modalTitle('ASTRA / ' + recipeCode(), t('你的海报 · ', 'Your print · ') + names()[heroId]) +
    '<canvas id="printCanvas" role="img" aria-label="' +
    names()[heroId] +
    '"></canvas>' +
    '<div class="action">' +
    '<a class="btn primary" id="saveArt" aria-disabled="true">' +
    t('准备图片…', 'Preparing…') +
    '</a>' +
    btn(
      'recipe',
      svg('copy') +
        (independent ? t('复制配方链接', 'Copy remix link') : t('复制配方码', 'Copy recipe code')),
    ) +
    (independent && typeof navigator.share === 'function'
      ? btn('native', svg('share') + t('分享', 'Share'))
      : '') +
    '</div>' +
    '<p class="dim">' +
    t(
      '1920 × 1080 · 原创代码绘制。仅分享画面参数，不包含收藏或咨询内容。',
      '1920 × 1080 · Original code art. Only scene settings are shared. Bookmarks and inquiries stay private.',
    ) +
    '</p>' +
    (location.origin === 'http://127.0.0.1:49363'
      ? '<p class="dim">' +
        t('本机预览链接仅供本机测试。', 'Preview links work on this machine only.') +
        '</p>'
      : '') +
    '<div class="box"><a class="textLink" href="#brief/' +
    w.id +
    '">' +
    t('试试相关练习 · ', 'Try the exercise · ') +
    label(w) +
    ' ↗</a></div>' +
    (channels ? '<div class="action">' + consultButton() + '</div>' : '')
  );
}
let activePrintURL = '';
function discardPrint() {
  if (activePrintURL) URL.revokeObjectURL(activePrintURL);
  activePrintURL = '';
}
function preparePrint() {
  const canvas = $('printCanvas'),
    a = $('saveArt'),
    filename = 'astra-' + recipeCode() + '.png';
  const fail = () => {
    a.textContent = t('请长按或右键保存画面', 'Long-press or right-click the image to save');
    a.removeAttribute('download');
  };
  try {
    renderPrint(canvas);
    canvas.toBlob((blob) => {
      if (!canvas.isConnected) return;
      if (!blob) return fail();
      activePrintURL = URL.createObjectURL(blob);
      a.href = activePrintURL;
      a.download = filename;
      a.removeAttribute('aria-disabled');
      a.innerHTML = svg('download') + t('下载 PNG', 'Save PNG');
      a.onclick = () => {
        measure('png_ready');
        if (edited && startRecipe !== recipeCode()) measure('first_activation');
        notify(t('PNG 已就绪，请查看下载列表。', 'PNG ready. Check downloads.'));
      };
    }, 'image/png');
  } catch {
    fail();
  }
}
async function sharePrint() {
  try {
    await navigator.share({
      title: 'Astra Gallery · ' + names()[heroId],
      text: t('用这组参数，做一张自己的海报。', 'Remix this frame into your own poster.'),
      url: recipeLink(),
    });
    measure('share_returned');
  } catch (e) {
    notify(
      e.name === 'AbortError'
        ? t('已取消分享', 'Share cancelled')
        : t('系统分享不可用，请复制配方链接。', 'Share unavailable. Copy the link instead.'),
    );
  }
}
function consultPanel() {
  return (
    modalTitle('ANDY / AI', t('团队 AI 创作咨询', 'AI creative workflow consultation')) +
    '<p id="serviceScope">' +
    t(
      '面向内容团队，讨论如何把选题、提示词和验收做成可重复的创作流程。可沟通的交付包括流程梳理和团队陪跑，范围、排期与报价均待双方确认。',
      'For teams building a repeatable process from idea to prompt to review. Discuss workflow mapping or coaching. Scope, dates and pricing require agreement.',
    ) +
    '</p>' +
    '<form id="ask" autocomplete="off" novalidate><label for="team">' +
    t('使用方', 'Who is it for?') +
    '</label><select id="team" required>' +
    t(['内容团队', '教育团队', '个人创作者'], ['Content team', 'Educators', 'Solo creator'])
      .map((s) => '<option>' + s + '</option>')
      .join('') +
    '</select>' +
    '<label for="need">' +
    t('要交付什么？现在卡在哪一步？', 'What do you need to deliver and what is getting in the way?') +
    '</label>' +
    '<textarea id="need" rows="3" maxlength="300" required aria-describedby="hint invalid"></textarea>' +
    '<span id="hint" class="dim">' +
    t(
      '请写 12–300 个字，勿填个人信息或客户机密。',
      '12–300 characters. Omit personal or confidential information.',
    ) +
    '</span>' +
    '<label for="when">' +
    t('希望何时开始', 'Preferred start') +
    '</label><select id="when">' +
    t(['本月', '下个月', '时间可商议'], ['This month', 'Next month', 'Flexible'])
      .map((s) => '<option>' + s + '</option>')
      .join('') +
    '</select>' +
    '<span id="invalid" role="alert"></span><button type="submit" class="primary btn">' +
    t('生成咨询摘要', 'Prepare a summary') +
    '</button></form>' +
    '<div id="prepared" hidden><h3 tabindex="-1" id="ready">' +
    t('摘要已备好，尚未发送', 'Summary ready, not sent') +
    '</h3><code id="requestText"></code><div class="action">' +
    btn('request', svg('copy') + t('复制摘要', 'Copy summary')) +
    btn('checklist', svg('download') + t('保存沟通清单', 'Save checklist')) +
    btn('revise', t('返回修改', 'Edit summary'), 'link') +
    '</div></div>' +
    '<div class="box"><p>' +
    t(
      '在微信添加 Andy 并自行发送摘要，收到本人回复后再确认合作。本站不收款，关闭后不保留表单。',
      'Send your summary to Andy on WeChat. Confirm details after a reply. No payment here. The form is discarded on close.',
    ) +
    '</p>' +
    contacts() +
    '</div>'
  );
}
function saveChecklist() {
  const note = [
    t('沟通清单 · 仅供自己保存', 'Consultation checklist · for your own use'),
    $('requestText').textContent,
    t(
      '沟通前，准备一份可公开的参考和现有流程中最费时间的一步。',
      'Bring one public reference and identify the slowest step in your workflow.',
    ),
    t(
      '双方确认范围、产出格式、谁来验收、排期和费用后再开始。',
      'Agree on scope, deliverable format, reviewer, timeline and price before starting.',
    ),
    t('此清单未发送。请自行保管。', 'This file has not been sent. Keep it private.'),
  ].join('\n\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([note], { type: 'text/plain;charset=utf-8' }));
  link.download = 'astra-checklist.txt';
  link.click();
  measure('checklist_requested');
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
}
function prepareRequest() {
  const form = $('ask');
  $('prepared').querySelector('[data-act="revise"]').onclick = () => {
    form.hidden = false;
    $('serviceScope').hidden = false;
    $('prepared').hidden = true;
    $('requestText').textContent = '';
    $('manual')?.remove();
    $('need').focus();
  };
  form.addEventListener('input', () => {
    $('prepared').hidden = true;
    $('requestText').textContent = '';
    $('invalid').textContent = '';
    $('need').removeAttribute('aria-invalid');
  });
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const value = $('need').value.trim().replace(/\s+/g, ' ');
    if (value.length < 12 || value.length > 300) {
      $('invalid').textContent = t(
        '请用 12–300 个字描述目标和困难。',
        'Describe your goal and obstacle in 12–300 characters.',
      );
      $('need').setAttribute('aria-invalid', 'true');
      $('need').focus();
      return;
    }
    $('requestText').textContent = [
      'Astra Gallery · ' + sourceName + ' · ' + recipeCode(),
      $('team').value + ' · ' + $('when').value,
      value,
      t('想了解可提供的支持、交付范围和报价。', 'Please outline possible support, scope and pricing.'),
    ].join('\n');
    form.hidden = true;
    $('serviceScope').hidden = true;
    $('prepared').hidden = false;
    $('ready').focus({ preventScroll: true });
    popup.scrollTop = 0;
    measure('inquiry_drafted');
  });
}
function privacy() {
  return (
    modalTitle('ASTRA GALLERY', t('本地数据与隐私', 'Local data & privacy')) +
    '<p>' +
    t(
      '收藏和语言偏好存在当前浏览器，可清除本站数据来移除。本站只在当前标签页记录来源类别和操作次数，不向统计服务发送。咨询内容只在表单内处理，复制不会自动发送。配方只包含场景、进度和色调。',
      'Language and bookmarks are saved locally. Clear site data to remove them. Source categories and action counts stay in this tab. No analytics service receives them. Inquiries are prepared locally and copying does not send them. Recipes contain only scene, frame and palette.',
    ) +
    '</p><p>' +
    t(
      '托管平台可能按其规则处理访问日志。打开外部链接或主动分享后，所选平台适用各自的隐私规则。',
      'Hosting providers may process access logs. External sites and share targets apply their own privacy policies.',
    ) +
    '</p>' +
    contacts()
  );
}
