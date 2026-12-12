# 安装、定制与视频复用

只想查找动效，可以直接打开 [在线动效库](https://motion-demo.belaleeai.com/)，无需安装。需要改源码、定制组件或渲染视频时，再使用下方本地开发路径。

## 第一次使用

这是一个支持本地运行的网页应用，使用 React、Vite 和 Remotion，不是浏览器插件或已安装的 Agent Skill。

准备 Node.js 22.12+（本次实测 Node.js 24）和 npm。下载依赖时需要联网；没有必须填写的 API Key、模型账号或数据库。

把下面这段直接发给 Codex、Claude Code 或其他有终端权限的助手：

> 请下载 https://github.com/belalee-ai/bela-motion 到一个新目录。
> 先阅读 README，检查 Node.js 版本，再运行 npm ci 和 npm run dev。
> 打开终端显示的本地地址，不要覆盖已有文件。

也可以自己在终端运行：

```bash
git clone https://github.com/belalee-ai/bela-motion.git
cd bela-motion
npm ci
npm run dev -- --port 3108
```

打开终端返回的地址，通常为 http://127.0.0.1:3108/ 。页面需要由开发服务器提供，不能直接双击 index.html。

1. 按分区、动作类别筛选，或搜索编号、名称、动作描述。
2. 查看卡片预览；支持交互的卡片可切换“亲手试试”。
3. 点“调整参数”修改该效果支持的文字、字体、颜色、速度、图片或数据。
4. 点“复制提示词”获取编号、名称和动作说明。提示词描述视觉机制，不保证不同 AI 视频平台生成完全相同的结果。
5. 音效默认关闭，可在每张卡片标题旁选择和试听；同时只开启一张卡片。

### 音效、复制与预览设置

- **音效**：卡片标题旁的“音效”可选择音色、调节音量，并通过“试听音色”单独听一遍。默认关闭；开启另一张卡片时，上一张卡片的音效会关闭。
- **复制提示词**：复制的是“编号 + 名称 + 简短动作说明”，成功后显示“已复制 ✓”。它是描述动作的文字，不是直接复制组件源码；可以粘贴给 AI 助手，再补充你的文案、配色和使用场景。
- **预览设置**：可从页面顶部打开；也可以先点目标卡片的“调整参数”，直接查看该效果支持的设置。基础文字可调整中英文本、字体、配色、速度等；创意字形、图片与数据 Demo 使用各自的参数。以面板实际提供的选项为准。

在[在线动效库](https://motion-demo.belaleeai.com/)可以直接体验这些功能。

## 用于剪辑与二次开发

网页预览和 Remotion 视频组合共用按帧计算的动作逻辑。手动交互用于网页体验；视频渲染使用预设自动演示过程，不会录制鼠标操作。

```bash
# 先为本地渲染下载 6 个中文字体和 15 张建筑照片，约 93 MB
npm run assets:restore

# 打开 Remotion Studio，选择组合与参数
npm run studio

# 检查并构建静态网页
npm run check
npm run build
```

网页构建结果在 dist/。Remotion CLI 的视频导出需要可用的浏览器和渲染环境；首次渲染可能下载浏览器或相关运行组件。

在线预览从 `https://cdn.belaleeai.com/bela-motion/` 加载完整中文字体和示例照片。日常看网页无需下载资源包。用 Remotion 渲染视频、生成 GIF 或运行本地字体检查前，运行一次 `npm run assets:restore`。命令按清单核对文件大小和 SHA-256，只补缺失文件，不会覆盖本地文件。已有文件与清单不符时，请先保留自己的版本，再移走该文件重试。

- 基础文字 001–030：WordByWord、Typewriter 等独立命名组合，具体 ID 以 Studio 清单为准。
- 创意字体 031–047、060–068：Study031 等组合。
- 其余 Demo：Demo048、Demo073 等组合。
- 参数下载只在对应设置提供时可用，不把所有 Demo 视为同一个参数结构。
- 前 30 种基础文字另有 ChatCut 载荷生成器，后续所有 Demo 并未全部验证过 ChatCut 接入。

```bash
node scripts/chatcut-payload.mjs --effect 008 \
  --text '把重点讲清楚' --out chatcut/current.json
```

应用代码位于 src/，默认素材在 public/，检查脚本在 scripts/。用自己的图片或音频替换时，需自行具备素材使用权限。

## 运行范围与验证

本次在 macOS、Node.js 24 和本地浏览器中验证。Windows、Linux 以及不同浏览器的完整使用尚未逐项实测；系统回退字体可能产生字形差异。Codex 与 Claude Code 只是可帮助安装和修改项目的助手，没有另行声称其插件安装、Skill 触发或完整客户端兼容性已验证。

语音、人机验证和苹果交互都是本地样式演示，不接入真实录音、验证码服务、系统设置或账号业务。只有 101 等支持替换声音的示例会在浏览器本地读取所选文件，不需要上传到服务端。

当前验证范围见 [发布检查](RELEASE-CHECK.md)。维护者已启用每 5 天一次的定时补充，每批不设数量上限，通过检查后自动发布；需要维护者的执行环境可用。克隆项目不会创建定时任务。见 [持续更新安排](intake/UPDATE-POLICY.md)。

若页面空白，先检查终端错误与 Node.js 版本。若字体或图片未加载，请确认本地开发地址为 127.0.0.1 或 localhost，端口使用 3108 或 5173，并检查浏览器的网络面板。


## 更新与部署

推送或合并到本仓库的 `main` 后，Cloudflare Workers Builds 在仓库根目录依次执行以下检查和构建。全部通过后，Wrangler 按 [wrangler.toml](../wrangler.toml) 把 `dist/` 发布到[正式站](https://motion-demo.belaleeai.com/)。其他分支不触发预览构建。

```bash
npm run check
npm run build
node scripts/check-web-build.mjs
```

查看 GitHub 最新提交旁的 Cloudflare 检查，成功后打开正式站，搜索本次改过的编号并试调参数。新增 CDN 素材需要在提交前单独上传。只有需要手动补发时，才在通过上述检查后运行 `npx wrangler@4 deploy`。

[原 GitHub Pages 地址](https://belalee-ai.github.io/bela-motion/) 保留作兼容入口，由已有的 GitHub Actions 工作流独立构建。两处发布状态分别查看。

```bash
# 本地预览生产构建（保持与 Pages 相同的路径）
DEPLOY_BASE=/bela-motion/ npm run build
node scripts/check-web-build.mjs --base /bela-motion/
DEPLOY_BASE=/bela-motion/ npx vite preview
```

`DEPLOY_BASE` 只影响网站本地资源。中文字体、建筑照片和文档预览 GIF 保留固定的 CDN 地址。测试 Pages 以后，请重新运行 `npm run build` 生成正式站的根路径版本。
