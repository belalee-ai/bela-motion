<div align="center">

<p><strong>简体中文</strong> · <a href="./README.en.md">English</a></p>

<a href="https://motion-demo.belaleeai.com/"><img src="docs/images/bela-motion.webp" width="100%" alt="Bela Motion 动效库，点开在线预览"></a>

# Bela Motion · 动效库

**297 个动效，30 个分类。先看见动作，再把节奏讲给 AI。**

[**打开在线动效库 ↗**](https://motion-demo.belaleeai.com/)　·　[动态画廊](docs/GALLERY.md)　·　[按编号查组件](CATALOG.md)　·　[本地渲染](#本地运行与复用)　·　[更新记录](#更新记录)

</div>

做视频时，我经常卡在一句话上：想让字幕弹一下，可交给 AI 之后，整行字都在乱蹦。我想要的其实是**每个字晚一点点跟上来，轻轻越过基线，再落稳**。

所以我把动作做成了一张张能动、能调参的卡片。试试在[在线版](https://motion-demo.belaleeai.com/)搜索 `011`，改成自己的标题、调好速度，再点「复制提示词」。

[![动效实录：乱码解码、充气艺术字、轨迹弹球、钟摆字形、排名竞速和径向频谱循环播放](https://cdn.belaleeai.com/bela-motion/docs/previews/showcase.gif)](https://motion-demo.belaleeai.com/)

---

## 给下条视频挑一个动作

| **开场引出新概念** | **让片头跟着节奏走** |
| :--- | :--- |
| [![046 缩写展开与释义](https://cdn.belaleeai.com/bela-motion/docs/previews/monogram.gif)](https://motion-demo.belaleeai.com/) | [![047 反向字带](https://cdn.belaleeai.com/bela-motion/docs/previews/bands.gif)](https://motion-demo.belaleeai.com/) |
| `046` 缩写展开，解释词沿对应字母显现。 | `047` 两条字带反向滚动，切换字形。 |
| [![125 立方错层](https://cdn.belaleeai.com/bela-motion/docs/previews/cube-layers.gif)](https://motion-demo.belaleeai.com/) | [![155 流量汇聚](https://cdn.belaleeai.com/bela-motion/docs/previews/sankey.gif)](https://motion-demo.belaleeai.com/) |
| `125` 讲模型分层时，用立方块错拍升降。 | `155` 讲用户来源时，用带宽表示流量。 |
| [![278 滚动声谱](https://cdn.belaleeai.com/bela-motion/docs/previews/spectrogram.gif)](https://motion-demo.belaleeai.com/) | [![279 节拍轨道](https://cdn.belaleeai.com/bela-motion/docs/previews/beat-track.gif)](https://motion-demo.belaleeai.com/) |
| `278` 让旁白有画面，声谱沿时间轴滚动。 | `279` 对齐剪辑点，拍点经过游标时亮起。 |

这里的动图由组件逐帧真实渲染（静音循环）。到 [动态画廊](docs/GALLERY.md) 还可以看另外 13 个示例；配色、参数与编号见 [预览清单](docs/previews/manifest.json)。

---

## 3 步上手：从预览到提示词

[![在线实拍 · 048 图片开窗和 049 叠片轮播并排预览](docs/images/live-gallery.jpg)](https://motion-demo.belaleeai.com/)

1. **找动作**：按分类筛选，或直接搜索编号（如输入 `053` 看「便当格展开」）；带「亲手试试」的卡片可切换交互模式。
2. **调节奏**：打开「调整参数」替换文字、字体、配色与速度；点标题旁的「音效」可试听推荐音色（默认静音，同时仅播放一张）。
3. **带走表达**：点击「复制提示词」拿到编号、名称与精准动作说明，补上画面内容和时长即可发给 AI 助手或剪辑师：

> 请参考 Bela Motion 的 053「便当格展开」，为我的 AI 周报做一段 4 秒片头。点开中间那格，折线从左往右画，旁边的数字跟着增长，进度条同步走到 80%。停半秒让观众看清数据，再收回网格。保留原来的字体和配色。

想逐帧精确复现，可直接使用 [React / Remotion 组件](src/) 和相同参数，详见 [复用与视频导出指南 →](docs/GETTING-STARTED.md)。

<details>
<summary><strong>展开操作截图：参数调节、音效试听与复制提示词</strong></summary>

[![在线实拍 · 同一句话分别用逐词出现和模糊上推](docs/images/live-type.jpg)](https://motion-demo.belaleeai.com/)

![预览设置中的文字、字体、配色、速度与强度](docs/images/settings.png)

| 试听音色 | 复制动作说明 |
| --- | --- |
| ![音量和试听入口](docs/images/sound-options.png) | ![复制提示词后的反馈](docs/images/copy-prompt.png) |

</details>

---

## 本地运行与复用

在线版无需注册或 API Key。如需改写组件或通过 Remotion 本地导出视频，准备 **Node.js 22.12+** 和 npm。

### 一句话让 AI 助手帮你启动
把下面这段发给 Claude Code、Codex、Cursor、Antigravity 或 Gemini CLI：

```text
请先阅读 https://github.com/belalee-ai/bela-motion 的 README，
在本地克隆仓库、执行 npm ci 和 npm run dev -- --port 3108，
并帮我按当前需求挑选合适的动效编号与参数。
```

### 手动终端启动

```bash
git clone https://github.com/belalee-ai/bela-motion.git
cd bela-motion
npm ci
npm run dev -- --port 3108
```

打开 [http://127.0.0.1:3108/](http://127.0.0.1:3108/)。网页预览使用 CDN 字体和示例图；如需 Remotion 本地渲染，运行 `npm run assets:restore` 恢复素材后执行 `npm run studio`。`main` 分支由 Cloudflare 自动构建部署，详见 [更新与部署](docs/GETTING-STARTED.md#更新与部署)。

---

## 更新记录

- **2026-12-14**：完善中英文双语 README（新增 [README.en.md](./README.en.md)），补充 AI 助手一句话启动与清晰更新记录。
- **2026-12-12**：上线独立域名 `motion-demo.belaleeai.com`，接入 CDN 媒体托管、`main` 自动部署检查与实机预览。
- **2026-11-25**：新增 `297` 图例筛选重组，完成全库 **297 项、30 个分类** 覆盖。
- **2026-11-15**：正式更名 **Bela Motion**，新增 `295` 滚动显隐导航、`296` 图表区间缩放。

<details>
<summary><strong>维护周期、使用边界与许可说明</strong></summary>

- 每 5 天核查一次新动作候选，逐项核对来源、许可与真机预览，详见 [更新记录](docs/intake/UPDATES.md) · [维护安排](docs/intake/UPDATE-POLICY.md) · [工作流](docs/intake/WORKFLOW.md) · [发布检查](docs/RELEASE-CHECK.md)（克隆本仓库不会创建定时任务）。
- 支持系统「减少动态效果」；图片与音频替换仅在浏览器本地读取；语音、人机验证及系统交互为界面样式演示。
- 前 30 种基础文字另附 ChatCut 载荷生成器，其余 Demo 的 ChatCut 接入尚未逐一验证；本仓库为 React/Remotion 应用，不是 Agent Skill。
- 自有代码与文档采用 [MIT 许可](LICENSE)，字体、摄影与 Remotion 等遵循各自许可，见 [素材来源](docs/LICENSING.md) 与 [第三方说明](THIRD-PARTY-NOTICES.md)。

</details>

---

[李贝拉Bela](https://github.com/belalee-ai) 制作　·　[在线动效库](https://motion-demo.belaleeai.com/)　·　[反馈问题或推荐动作](https://github.com/belalee-ai/bela-motion/issues)
