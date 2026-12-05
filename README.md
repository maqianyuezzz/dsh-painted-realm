# DSH 画境 · Painted Realm（dsh-painted-realm）

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-painted-realm.svg)](https://www.npmjs.com/package/dsh-painted-realm)
[![Mascots: CC BY-NC-SA 4.0](https://img.shields.io/badge/mascots-CC%20BY--NC--SA%204.0-lightgrey.svg)](./THIRD_PARTY_NOTICES.md)
[![Price: Free](https://img.shields.io/badge/price-100%25%20free-brightgreen.svg)](./THIRD_PARTY_NOTICES.md#10-赞助说明--sponsorship)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)](#安装与使用)

> **零侵入 · 全窗沉浸 · 昼夜双模式 · 一键熔断** —— 为 **DeepSeek Harness（DSH）** 桌面端打造的社区外部外观美化插件。

> ### ⚠️ 许可须知（先读这一句）
> **代码可以商用，插画不行。** 插件源码为 **MIT**（可自由使用、修改、再分发、商用）；但 **5 位吉祥物形象为 [CC BY-NC-SA 4.0](./THIRD_PARTY_NOTICES.md#3-5-位-ai-娘像素吉祥物cc-by-nc-sa-40)**，**禁止任何形式的商业使用**（含付费软件、带广告发行、商业定制、付费素材包）。20 张场景背景图为 CC BY 4.0，可商用，署名即可。字体内含 OFL 1.1。分层细则见 [LICENSE](./LICENSE)。

基于官方 `@deepseek-ai/cordis` 插件契约开发，**不修改 DSH 安装目录下的任何官方程序文件**。完整提供 5 套主题、昼夜双模式、4 套全窗沉浸画风、侧边栏形状与磨砂质感自由组合、6 种自适应列宽的「对话背景」、**「画境 / 原版」** 对话排版切换，以及可收放的像素风伴随吉祥物与全场景快捷浮层。

![五套主题实机截图](./docs/screenshots/themes-grid.webp)

> **五套主题实机截图**（海屿 / 晨曦 / 青釉 / 星穹 / 云穹）。每套主题搭配的画风**各不相同**——这是按实际观感挑出来的组合，并非统一画风下的横向对照。截图截自桌面端真实运行界面。

---

## 核心特性（v1.1.0）

### 1. 五套高定主题 × 昼夜双模式
每套主题均严格成对提供 `{ light, dark }` 官方 `--dsw-*` 设计令牌与场景变量，搭配左侧当前会话专属内联呼吸/粒子动效：

| 主题代号 | 主题名称 | 视觉基调（日间 / 夜间） | 左侧选中动效 |
| :--- | :--- | :--- | :--- |
| `deepseek` | **海屿** | 深海蔚蓝与阳光海岸 / 静夜海湾 | 碧海三层浪（`海浪`） |
| `claude` | **晨曦** | 象牙白玉与黄金晨曦 / 星火圣殿 | 晨曦圣光耀（`晨光`） |
| `gpt` | **云穹** | 冰玉银白与冷铂金龙穹 / 月蚀穹顶 | 双轨银龙尾（`银纹`） |
| `qwen` | **青釉** | 宣纸暖白与青花鎏金 / 金灯画舫 | 青花立体折扇（`折扇`） |
| `gemini` | **星穹** | 幻紫极光与紫樱浮岛 / 双子星海 | 幻彩流星雨（`流星`） |

![青釉昼夜双模式](./docs/screenshots/qingyou-daynight.webp)

> 同一主题、同一画风下的**昼夜双模式**：点一下切换，背景插画、界面令牌与吉祥物同步换装（左夜 / 右昼）。

### 2. 四套全窗穿透画风 × 界面精调
7 层沉浸背景直接铺满整窗（顶栏拖拽区、左侧会话栏、右侧主画布一体贯通）：
- **极简**：全窗流光画布穿透（天空渐变 + 呼吸极光 + 细腻纸纹铺满整窗，彻底无边界切口）；
- **几何**：主题专属矢量线条插画与轻量动态粒子，16:9／16:10 横屏保留灯饰、折扇和星盘的完整高度；
- **插画**：3840×2160 二次元主题背景插画（视觉无损 WebP，单张 0.3–0.7MB）+ 柔和光晕；
- **像素**：3840×2160 像素风日/夜双场景插画（视觉无损 WebP，单张 0.3–0.6MB）；
- 支持 **界面圆角**（`0.60x`–`2.20x`）、**边角柔和度**（`1.00`–`2.00`）与 **背景浓度**（`25%`–`100%`，默认 `100%`）实时调节。

插画与像素以 16:9 为基准；16:10 等比例铺满时会裁掉少量左右边缘，例如青釉插画的窗框与灯笼。为保持 20 张素材，本版本不另增专用画幅。

![主题背景素材一览](./docs/screenshots/themes-showcase.jpg)

> **素材原图**（20 张中的 10 张，日 / 夜各半）。这一张展示的是背景插画本身，不是界面效果——界面效果见上方实机截图。

### 3. 侧边栏样式 × 侧边栏磨砂质感（正交双分组）
完美兼容 Windows 侧边栏原生收起与左上角展开交互（折叠后展开按钮始终可见可点）：
- **侧边栏样式（二选一）**：`悬浮卡`（四周留白超椭圆浮卡） | `贴边栏`（紧贴左缘通栏形态）；
- **侧边栏磨砂质感（四档预设 + 双精细滑杆）**：
  - `全透明`（`0% / 0px`）：彻底隐藏侧栏磨砂层、边框、阴影与贴边竖线，实现纯粹无界全透明；
  - `水晶清透`（`18% / 6px`） | `轻雾磨砂`（`48% / 16px`） | `浓雾专注`（`72% / 26px`）；
  - 在「设置 → 画境」还可通过 **玻璃浓度**（`0%–85%`）与 **磨砂模糊**（`0px–32px`）自由微调。

### 4. 「对话背景」6 种清晰度增强方案（100% 适配可调阅读列宽）
全部仅在已进入的对话页生效，**新会话首页保持 100% 纯净原图赏图**：
- **原生**：100% 原图裸字，完全不处理；
- **轻纱**：对话区整面均匀柔光薄纱，适配任意阅读列宽与宽表格；
- **景深**：对话背景大光圈光学虚化，保留饱满色彩同时柔化繁杂线条；
- **柔雾**：轻微景深虚化 + 轻薄柔纱组合；
- **描边**：不动背景一像素，仅在正文文字周围叠加细腻日/夜柔光托底（自动排除代码块与按钮）；
- **气泡**：仅对 Agent 正文回答套用与 5 套主题日/夜搭配的微润釉色斜向渐变磨砂气泡（严格过滤折叠空框并适配宽表格，完全独立于下方的「对话排版」开关）。

### 5. 「对话排版」二选一（默认「画境」，一键切回「原版」）
- **画境**：拉丁与数字采用正版 SIL OFL 1.1 可变衬线字体 `Noto Serif`、界面控件采用 `Inter`、代码块采用 `JetBrains Mono`（保底舒适字号），中文自动由系统高分屏无锯齿现代黑体接管；搭配低饱和主题用户气泡与半透明磨砂思考/步骤过程卡；
- **原版**：保留当前主题色与背景画风，一键切回 100% DSH 系统默认字体与排版。

### 6. 零遮挡底栏防漏字 × 可收放吉祥物 × 一键熔断
- **纯 CSS 硬件物理隔离**：零 JS 损耗将聊天滚动区物理底边精确收敛至输入卡顶边，彻底消除输入框下方漏字、状态栏叠字与快速滚轮闪动，同时底部背景插画 100% 裸透不加任何遮挡色块；
- **首页可收放像素吉祥物 & 全场景快捷微标**：首页输入卡右上角展示像素风吉祥物（左键切静/动、右键开浮层、悬停 `−` 收起释放内存）；对话页与收起态常驻克制的 `24×24` 主题快捷微标，随时打开快捷控制浮层；
- **一键熔断零残留**：所有样式、令牌与 DOM 托管于 `ctx.effect()`，点击「暂停美化」或在插件管理器禁用/卸载即刻 100% 干净还原 DSH 原版界面。

![五位 AI 娘像素吉祥物](./docs/screenshots/mascots-showcase.png)

> 吉祥物角色设定衍生自社区创作者的 AI 娘系列（ZipZipPipe / 上善无形 / lmy414），依上游授权为 **CC BY-NC-SA 4.0**，**禁止商用**。详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

---

## 安装与使用

### 安装插件

**方式 A（推荐）：一行命令，从 npm 安装**

```bash
dsh plugin --profile desktop add dsh-painted-realm
```

> Web 版把 `desktop` 换成 `web`。安装后重启 DSH 即可生效。

**方式 B：从 GitHub Release 下载安装包**

到 [Releases](https://github.com/maqianyuezzz/dsh-painted-realm/releases) 下载 `dsh-painted-realm-1.1.0.tgz`，然后：

```bash
dsh plugin --profile desktop add ./dsh-painted-realm-1.1.0.tgz
```

**方式 C：从源码构建**

```bash
# 1. 克隆并构建打包
git clone https://github.com/maqianyuezzz/dsh-painted-realm.git
cd dsh-painted-realm/plugin
npm install && npm run pack

# 2. 使用 DSH CLI 安装到本地 profile（以 desktop 为例）
dsh plugin --profile desktop add ./dist/dsh-painted-realm-1.1.0.tgz
```

安装完成后重启 DSH 桌面端即可生效。

### 快捷操作
- **「设置 → 画境」**：查看并细调全部主题、画风、侧边栏样式与磨砂滑杆、界面精调、对话背景、对话排版、选中动效与首页吉祥物开关；
- **首页交互**：左键点击吉祥物切换静态 `.webp` / 动态眨眼 `.gif`；右键打开快捷浮层；悬停右上角点击 `−` 收起吉祥物；
- **对话页 / 收起态交互**：对话页左键或右键点击输入卡右侧 `24×24` 主题微标打开快捷浮层（含主题、昼夜、画风、侧边栏样式、侧边栏磨砂质感、对话背景、对话排版、动效与「暂停美化」）；首页吉祥物收起后，左键微标召回吉祥物、右键打开快捷浮层。

### 卸载与恢复原版
在快捷浮层或设置页点击 **「暂停美化」** 即可瞬间切换回原版界面；或通过 CLI 卸载：
```powershell
dsh plugin --profile desktop remove dsh-painted-realm
```

### 配置与隐私
- 用户配置持久化保存于 `$DSH_HOME/dsh-painted-realm/config.json`；
- 所有字体、背景图、吉祥物与脚本全部随包本地运行，**插件自身不发起任何第三方网络请求或遥测上报**；
- 设置页「支持作者」中的爱发电链接仅在你主动点击时由系统浏览器打开，插件不会自动访问、不会回传任何数据。

---

## 支持作者（完全自愿）

本项目**100% 免费开源**，没有付费版、没有功能阉割、没有广告、没有遥测。

如果你觉得这个插件让你的 DSH 好看了那么一点点，可以请作者喝杯茶：[爱发电主页](https://ifdian.net/a/2002ZZZ)。

- 赞助**不会**解锁任何功能或素材，不赞助也**不会**影响任何功能；
- 赞助**不构成**任何商业授权或服务合同；
- 完全自愿，用得开心就是最好的回报。

---

## 项目结构

```text
.
├── README.md                 # 开源说明文档
├── LICENSE                   # MIT License（附分层许可范围说明）
├── THIRD_PARTY_NOTICES.md    # 许可分层总览、字体/吉祥物/背景图溯源、借鉴声明与商标免责
├── BACKGROUND_COPYRIGHT.md   # 20 张现役背景图 AI 原创版权溯源、完整提示词与 SHA256 存证
├── CHANGELOG.md              # 版本更新日志（v1.1.0）
├── CONTRIBUTING.md           # 贡献指南
├── CODE_OF_CONDUCT.md        # 社区行为准则
├── SECURITY.md               # 安全策略与漏洞上报方式
├── docs/
│   ├── screenshots/          # README 预览图
│   └── mascot-provenance/    # 5 位吉祥物全链路创作档案（模型参数、中英 Prompt、实际输入图）
├── mascots-final/            # 5 位 AI 娘像素吉祥物 1024×1024 定稿原图
└── plugin/                   # DSH 外部原生插件源码工程（可独立构建打包）
    ├── package.json          # 插件清单与 dsh.bundle / dsh.client 入口声明
    ├── LICENSE               # 随包许可证副本
    ├── README.md             # 插件随包说明
    ├── THIRD_PARTY_NOTICES.md # 随包第三方声明副本
    ├── CHANGELOG.md          # 随包更新日志
    ├── cordis.patch.yml      # Cordis 自动挂载配置
    ├── scripts/
    │   ├── sync-themes.mjs   # 同步 themes-source.mjs -> lib/theme-data.json
    │   └── build-client.mjs  # 打包单文件前端注入产物 lib/client.js
    ├── src/
    │   ├── themes-source.mjs # 5 套主题配色、图标 SVG、几何画布与特效数据源
    │   └── client.js         # 浏览器端核心源码
    ├── lib/
    │   ├── index.js          # 服务端静态资源与配置持久化路由
    │   ├── theme-data.json   # 构建生成的主题令牌与场景数据
    │   └── client.js         # 构建生成的单文件客户端产物
    └── assets/               # 随包背景图、吉祥物静/动图与 SIL OFL 1.1 字体
```

常用开发命令（Windows PowerShell 下请使用 `npm.cmd`）：
```powershell
cd plugin
npm.cmd run sync   # 从 src/themes-source.mjs 同步主题数据到 lib/theme-data.json
npm.cmd run build  # 同步主题数据并构建单文件客户端 lib/client.js
npm.cmd run pack   # 构建并打包生成 dist/dsh-painted-realm-1.1.0.tgz
```

---

## 版权、许可与致谢

本项目**代码与素材分层授权**，不是单一协议。下表是最简版，完整说明见 **[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)**。

| 内容 | 许可 | 可否商用 |
| :--- | :--- | :--- |
| 插件源码、主题令牌、几何场景、界面样式 | **MIT** | ✅ |
| 20 张场景背景图、全部文档 | **CC BY 4.0** | ✅（署名） |
| 5 位 AI 娘像素吉祥物 | **CC BY-NC-SA 4.0** | ❌ **禁止商用** |
| 随包字体（Noto Serif / Inter / JetBrains Mono） | **SIL OFL 1.1** | ✅ 随软件分发 |

- **插件代码（MIT）**：全部源码基于 [MIT License](./LICENSE) 开源，可自由使用、修改、再分发与商用。
- **随包字体（SIL OFL 1.1）**：`NotoSerifVariable.woff2`（Noto Project Authors）、`InterVariable.woff2`（The Inter Project Authors）与 `JetBrainsMonoVariable.woff2`（JetBrains s.r.o.）均直接取自官方开源上游 [`@fontsource-variable/*`](https://github.com/fontsource/font-files)，原样内嵌未做字形修改，文件内版权与许可字段完整保留。三款字体均未声明 Reserved Font Name，子集化分发无需改名；但不得单独售卖字体文件。协议全文见 [plugin/assets/fonts/OFL.txt](./plugin/assets/fonts/OFL.txt)。
- **5 位吉祥物（CC BY-NC-SA 4.0）**：
  - 角色设定源自社区创作者 **[ZipZipPipe](https://space.bilibili.com/4168597)**（B 站 UID `4168597` · Pixiv UID `18604994`）的 AI 娘化系列；
  - DeepSeek 鲸鱼娘原始 OC「溟月」著作权归 **上善无形**，ZipZipPipe 在其基础上融入 DeepSeek 元素衍生；
  - 生图所用的三视图设定图由 **[lmy414](https://github.com/lmy414/ai-girl-stickers)** 基于上述原设拆解、补全并 1:1 拼版，该仓库明确声明图片著作权归原作者、不适用 MIT；
  - 本项目以三视图正面裁切为唯一输入，用图像模型重绘为像素 Q 版。依上游授权要求，成品统一遵循 **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)**：须署名、**禁止商用**、衍生须同协议共享；
  - 完整创作链路（模型参数、中英文 Prompt、实际输入图）留档于 [`docs/mascot-provenance/`](./docs/mascot-provenance/)。
- **20 张场景背景图（CC BY 4.0）**：均由本项目独立构思与撰写提示词、零第三方垫图生成，仅基于自身初代原图完成 4K 扩图与修边。本项目**不主张排他性著作权**，以 CC BY 4.0 释出，署名即可自由使用。完整提示词与 SHA256 存证见 [BACKGROUND_COPYRIGHT.md](./BACKGROUND_COPYRIGHT.md)。
- **排版与设计借鉴（诚实声明）**：
  - 「画境」排版沿用 **Anthropic Claude** 桌面端 *“Serif for voice, Sans for tools”* 的公开设计哲学——借鉴的是**抽象排版观念**，未使用其任何专有字体、代码或图像；
  - 中英混排「拉丁衬线 + 中文黑体回退」策略参考了 **[`dsh-claude-style`](https://github.com/Nwflower/dsh-claude-style)**（作者 Nwflower）——借鉴的是**思路**，全部代码、样式与字体均独立实现，字体取自 Fontsource 官方上游而非该项目；
  - 除上述两处思路借鉴外，5 套主题视觉、4 套画风、侧边栏磨砂系统、6 种对话背景与交互设计均为原创。
- **商标与非官方免责**：本项目为独立社区开源外观插件，与 DeepSeek、Anthropic、OpenAI、阿里云（千问）、Google 等任何官方组织均无隶属、赞助或背书关系，相关产品名称与商标权归各自所有者所有。
- **自愿赞助**：设置页「支持作者」指向[爱发电](https://ifdian.net/a/2002ZZZ)，**完全自愿**，不影响任何功能、不解锁任何内容、不构成商业授权。插件不会自动打开该链接，也不回传任何数据。
- **社区致谢**：感谢 **ZipZipPipe**、**上善无形**、**lmy414** 的角色创作与整理，感谢 **Nwflower** 的混排探索，感谢 **DeepSeek Harness** 开放的插件契约与 `--dsw-*` 设计令牌体系。

---

## 贡献与安全

- 欢迎提交 Issue 与 PR，请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md) 与 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)；
- 发现安全问题请按 [SECURITY.md](./SECURITY.md) 私下上报，不要直接开公开 Issue；
- 本项目完全免费，无付费版本、无功能阉割、无遥测。
