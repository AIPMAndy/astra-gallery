# Astra Gallery · GPT-6.3 Astra 作品集

**175 个案例 · 124 个发布账号 · 10 个主题 · 30 组双语练习 · 22 条延伸资料**

[在线浏览](https://astra-gallery.andyaipm.chatgpt.site/) · [GitHub](https://github.com/AIPMAndy/astra-gallery) · [作品索引](CATALOG.md) · [原创练习](EXERCISES.md) · [资料库](RESOURCES.md) · [源码 ZIP](https://astra-gallery.andyaipm.chatgpt.site/source.zip)

用一段声音还原球的轨迹，还是把一幅长卷变成可以走进去的街市？这里收录创作者公开分享的 GPT-6.3 Astra 实验。每条记录标出发布账号、时长和原帖，点击标题可读观察问题和同题材练习。

## 用一张海报开始

在画布下方选「暮色」「星潮」「和弦」或「流城」，拖动画面进度，换一种配色，点「保存与分享海报」即可免费下载 1920 × 1080 PNG。画面来自本站原创程序，不调用模型。配方只包含场景、进度和色调。打开链接即可接着做，也可以用离线配方码交换画面。

独立站提供可选的团队 AI 创作咨询。摘要和沟通清单只在浏览器中生成，需自行发送。范围、价格、交付时间由双方确认。使用作品库、练习和下载不需要联系作者或付费。

## 先看哪一组

| 主题导览 | 从这里开始 |
| --- | --- |
| [从一张图到一座城](https://astra-gallery.andyaipm.chatgpt.site/#trail/world) | 从汴京街市到水晶宫，观察镜头移动时显出的空间层次。 |
| [听见画面](https://astra-gallery.andyaipm.chatgpt.site/#trail/music) | 看剪辑、语调、运动轨迹与节拍如何互相解释。 |
| [代码造景](https://astra-gallery.andyaipm.chatgpt.site/#trail/render) | 从 64 KiB 汇编演示到星际航行，比较场景的生成方式。 |
| [让世界动起来](https://astra-gallery.andyaipm.chatgpt.site/#trail/motion) | 观察列车、水族箱和拍线怎样遵循各自的运动规则。 |

想自己试试，可以先看 [48 秒本站原创动画](https://astra-gallery.andyaipm.chatgpt.site/#film)，再打开[轨道雕塑练习](https://astra-gallery.andyaipm.chatgpt.site/#brief/p25)，对照 [Canvas 源码](assets/projection.js)。四段动画和导览配图均由程序绘制，和原帖视频分别展示。

网页支持中英文搜索、分类、按附件时长筛选、随机浏览、收藏与导出 Markdown。语言和收藏仅在当前浏览器保存。外部作品只链接回原帖，X 可能要求登录。

## 离线使用

下载并解压源码，直接打开 `index.html`。搜索、练习和原创动画都可离线使用。也可以从 GitHub 克隆项目。

```sh
git clone https://github.com/AIPMAndy/astra-gallery.git
cd astra-gallery
node scripts/build.mjs --check
```

重新整理的版本使用独立 Git 历史。若保留着早期副本，请克隆到新目录。运行网页不需要 Node、API Key 或依赖安装。修改数据后用 Node.js 20 或更高版本执行 `node scripts/build.mjs`，再运行上面的检查。

本机测试完整独立站可运行 `node scripts/preview.mjs`，打开 [127.0.0.1 预览](http://127.0.0.1:49363/)。预览链接仅在本机有效。直接打开 `index.html`、嵌入或未确认域名时不显示品牌联系入口，分享使用配方码。

只读镜像也支持匿名克隆，地址为 `https://astra-gallery.andyaipm.chatgpt.site/git/awesome-gpt-6.3-astra`。

## 数据与参与

- [作品 JSON](data/works.json) 保存原帖、发布时间、首段附件时长、工具标签和双语标题。
- [主题](data/topics.json) 和[导览](data/routes.json) 组织观看顺序。[练习](data/exercises.json) 给出具体交付物和验收方法。
- [来源与许可](SOURCES.md) 记录选题和核对范围。[贡献说明](CONTRIBUTING.md) 包括更新、比对与发布方法。
- [推荐案例](https://github.com/AIPMAndy/astra-gallery/issues/new?template=submit.md) · [更正或撤下](https://github.com/AIPMAndy/astra-gallery/issues/new?template=correction.md) · [联系 Andy](https://x.com/AIPMAndy)。GitHub 反馈公开可见，请勿附上私人资料。

本站由 Andy 独立维护，与 OpenAI 无隶属关系。模型使用情况依据发布者陈述。本站原创部分按 [MIT](LICENSE) 开源，第三方内容权利归其权利人。

## English

A bilingual index of GPT-6.3 Astra work, with four curated routes, 30 original practice briefs and a collection of official guides, code projects and reviews. Search for a tool or an account, bookmark entries and export a reading list. Select **EN** in the [gallery](https://astra-gallery.andyaipm.chatgpt.site/) to switch languages.

Choose a scene, change the palette and frame, then save a free 1920 × 1080 PNG. Share a recipe link or an offline code to let others remix it. Optional team consulting is arranged separately. No inquiries are sent automatically.

Open `index.html` locally or run `node scripts/preview.mjs` to preview the standalone website at [localhost](http://127.0.0.1:49363/en/). The four animated studies are rendered in Canvas with no dependencies. Linked posts open at the source. Model use is self-reported. MIT covers the original code, exercises, writing and artwork. See [provenance](SOURCES.md) and [contribution guidelines](CONTRIBUTING.md).

---

微信：`AIPMAndy` · 公司官网：[www.a6no1.cn](https://www.a6no1.cn/) · 个人官网：[metaver.vip](https://metaver.vip/)
