<div align="center">

<a href="https://motion-demo.belaleeai.com/"><img src="docs/images/bela-motion.webp" width="100%" alt="Bela Motion 动效库，点开在线预览"></a>

# Bela Motion · 动效库

**297 个动效，30 个分类。看中哪一个，就把它的动作和节奏讲给 AI。**

[**打开动效库 ↗**](https://motion-demo.belaleeai.com/)　·　[动态画廊](docs/GALLERY.md)　·　[按编号查组件](CATALOG.md)　·　[本地渲染](docs/GETTING-STARTED.md)

</div>

做视频时，我经常卡在一句话上。想让字幕弹一下，可交给 AI 之后，整行字都在蹦。我想要的其实是**每个字晚一点点跟上来，轻轻越过基线，再落稳**。

所以我把动作做成了一张张能动的卡片。试试在[在线版](https://motion-demo.belaleeai.com/)搜索 `011`，改成自己的标题，调好速度，再点「复制提示词」。

[![动效实录。乱码解码、充气艺术字、轨迹弹球、钟摆字形、排名竞速和径向频谱循环播放](https://cdn.belaleeai.com/bela-motion/docs/previews/showcase.gif)](https://motion-demo.belaleeai.com/)

## 给下条视频挑一个动作

| **开场引出新概念** | **让片头跟着节奏走** |
| :--- | :--- |
| [![046 缩写展开与释义](https://cdn.belaleeai.com/bela-motion/docs/previews/monogram.gif)](https://motion-demo.belaleeai.com/) | [![047 反向字带](https://cdn.belaleeai.com/bela-motion/docs/previews/bands.gif)](https://motion-demo.belaleeai.com/) |
| `046` 缩写展开，解释词沿对应字母显现。 | `047` 两条字带反向滚动，切换字形。 |
| [![125 立方错层](https://cdn.belaleeai.com/bela-motion/docs/previews/cube-layers.gif)](https://motion-demo.belaleeai.com/) | [![155 流量汇聚](https://cdn.belaleeai.com/bela-motion/docs/previews/sankey.gif)](https://motion-demo.belaleeai.com/) |
| `125` 讲模型分层时，用立方块错拍升降。 | `155` 讲用户来源时，用带宽表示流量。 |
| [![278 滚动声谱](https://cdn.belaleeai.com/bela-motion/docs/previews/spectrogram.gif)](https://motion-demo.belaleeai.com/) | [![279 节拍轨道](https://cdn.belaleeai.com/bela-motion/docs/previews/beat-track.gif)](https://motion-demo.belaleeai.com/) |
| `278` 让旁白有画面，声谱沿时间轴滚动。 | `279` 对齐剪辑点，拍点经过游标时亮起。 |

这里的动图由组件逐帧渲染，静音循环。到[动态画廊](docs/GALLERY.md)还可以看 13 个不同的例子。配色、参数与编号见[预览清单](docs/previews/manifest.json)。

## 试一次，从预览到提示词

[![在线实拍 · 048 图片开窗和 049 叠片轮播并排预览](docs/images/live-gallery.jpg)](https://motion-demo.belaleeai.com/)

1. **找动作**　按用途筛选，或直接输入 `053` 看「便当格展开」。有「亲手试试」的卡片可以切换到交互模式。
2. **调节奏**　打开「调整参数」，试试自己的文字、字体、配色和速度。想听反馈，点标题边的「音效」。默认静音，同一时间只试听一张卡。
3. **讲清需求**　复制出来的是编号、名称和动作说明。把画面内容和时长补上，就能发给 AI 助手或剪辑师。

> 请参考 Bela Motion 的 053「便当格展开」，为我的 AI 周报做一段 4 秒片头。点开中间那格，折线从左往右画，旁边的数字跟着增长，进度条同步走到 80%。停半秒，让观众看清数据，再收回网格。保留原来的字体和配色。

想逐帧控制结果，可以直接用 [React / Remotion 组件](src/) 和相同的参数。[复用与视频导出指南 →](docs/GETTING-STARTED.md)

<details>
<summary><strong>展开操作截图 · 参数、音效和复制按钮</strong></summary>

[![在线实拍 · 同一句话分别用逐词出现和模糊上推](docs/images/live-type.jpg)](https://motion-demo.belaleeai.com/)

![预览设置中的文字、字体、配色、速度与强度](docs/images/settings.png)

| 试听音色 | 复制动作说明 |
| --- | --- |
| ![音量和试听入口](docs/images/sound-options.png) | ![复制提示词后的反馈](docs/images/copy-prompt.png) |

</details>

## 本地运行

在线版不需要账号或 API Key。想改组件或本地渲染视频，准备 Node.js 22.12+ 和 npm。

```bash
git clone https://github.com/belalee-ai/bela-motion.git
cd bela-motion
npm ci
npm run dev -- --port 3108
```

打开 [本地动效库](http://127.0.0.1:3108/)。网页预览使用 CDN 上的字体和示例图。需要本地渲染时运行 `npm run assets:restore` 下载资源，接着运行 `npm run studio`。发布到 Cloudflare 时使用 `npm run build` 及 `npx wrangler@4 deploy`，配置见 [wrangler.toml](wrangler.toml)。

<details>
<summary><strong>更新记录、复用范围与许可</strong></summary>

最近加入 `295` 滚动显隐导航、`296` 图表区间缩放、`297` 图例筛选重组。维护安排为每 5 天检查一次，先核对来源和许可，再对照已有动作，检查预览、交互和渲染。克隆项目不会创建定时任务。

- [更新记录](docs/intake/UPDATES.md) · [维护安排](docs/intake/UPDATE-POLICY.md) · [工作流](docs/intake/WORKFLOW.md) · [发布检查](docs/RELEASE-CHECK.md)
- 支持系统的「减少动态效果」。不同卡片的可调参数不同，图片和音频替换在浏览器本地读取。语音、人机验证及系统交互为界面演示。
- 前 30 种基础文字另有 ChatCut 载荷生成器。其他 Demo 的 ChatCut 接入尚未逐一验证。
- 自有代码和文档采用 [MIT 许可](LICENSE)。字体、照片、Remotion 等保留各自许可，详见[素材来源](docs/LICENSING.md)和[第三方说明](THIRD-PARTY-NOTICES.md)。

</details>

---

[李贝拉Bela](https://github.com/belalee-ai) 制作　·　[在线动效库](https://motion-demo.belaleeai.com/)　·　[反馈问题或推荐动作](https://github.com/belalee-ai/bela-motion/issues)
