# 补充案例与更正 / Contributing

[推荐案例](https://github.com/AIPMAndy/astra-gallery/issues/new?template=submit.md)时，请提供公开原帖、发布账号、使用 GPT-6.3 Astra 的文字依据，以及一句推荐理由。署名更正、失效链接或撤下请求请给出公开地址和希望的处理方式，可使用[更正或撤下模板](https://github.com/AIPMAndy/astra-gallery/issues/new?template=correction.md)或[联系 Andy](https://astra-gallery.andyaipm.chatgpt.site/#report)。请不要上传他人的素材、私人信息或凭据。

## 增加案例

1. 在原帖核对账号、版本与视频附件。仅记录公开事实，自己撰写中英文标题。避免转载帖文、原提示词、图片或视频。
2. 参考 `data/works.json` 现有记录。帖子 ID 保留为字符串，账号不带 @，时间为 UTC，时长取第一个视频附件的整秒。按发布时间倒序排列。分类键见 `data/topics.json`，工具只标帖子确实提到的项目。
3. 修改导览时检查每组 6 条且不跨组重复。撤下条目时同步调整关联导览。所有原创练习要有中英文任务和验收方法。更新 README 中的统计数字。
4. 在项目根目录运行下列命令，提交源文件与重新生成的中英文页面、数据脚本、站点地图和三个 Markdown 索引。打开页面检查搜索、链接、收藏、语言切换及手机布局。

```sh
node scripts/build.mjs
node scripts/build.mjs --check
node --check assets/app.js
node --check assets/studio.js
node --check assets/projection.js
```

页面由 `assets/page.html` 和 `scripts/pages.mjs` 生成。修改画面时，可选用 Playwright 与 Chromium 执行 `node scripts/covers.cjs` 更新四张分享封面。浏览和日常构建无需安装依赖。

在 `node scripts/preview.mjs` 提供的地址验证一次配方复现、高清下载、双语切换、摘要修改和剪贴板拒绝。站点域名在 `assets/studio.js` 配置。只有已确认的独立站顶层窗口和指定本机预览显示联系入口。不要在平台限制外链的版本复用独立站分发包。检查部署地址和分享元数据后再对外发布。

## 核对另一份公开目录

可在本机指定一份仓库外的 JSON 数组，离线比对原帖 ID 及规范化后的中英文标题。参考项使用 `post_url` 或 `post`，标题使用 `title`、`title_zh`、`title_zh_tw`、`zh` 或 `en`。脚本仅读取文件，匹配时返回非零状态和本站条目编号。外部目录不随源码分发。检查通过仅表示具体文件中没有同编号或同名记录，不能判定素材权属。

```sh
node scripts/compare.mjs /path/to/reference.json
```

## 发布

在已审查、已提交的干净仓库中运行 `sh scripts/release.sh`。它把网页、数据、说明与源代码压缩包输出到新的 `dist/`。自行部署前，把页面与文档中的站点地址、GitHub 仓库链接和联系账号改为自己的信息。

需要提供只读 Git 镜像时，可在专用于公开发布的仓库执行 `sh scripts/mirror.sh`。该脚本会发布当前提交可达的全部 Git 历史，包括历史文件和提交者邮箱。请先确认这些内容可以公开，私有仓库不要运行此步骤。

## English

Suggest a public post with account name, model evidence and a short reason. For corrections or removal, include only a public link and the requested change. Write new bilingual headings and link to original posts. Keep external media and raw post text out of contributions. Update the JSON, rebuild and check the outputs using the commands above. The optional offline comparison tool checks post IDs and normalized titles against an external JSON file. It does not assess rights.
