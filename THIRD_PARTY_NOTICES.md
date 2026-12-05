# 版权声明、许可分层与致谢 / Copyright, Licensing & Acknowledgements

> 本文件是 **DSH 画境（`dsh-painted-realm`）** 的权威许可说明。仓库内不同类别的素材适用**不同的许可协议**，请勿把整仓库简单理解为单一协议。
>
> This document is the authoritative licensing reference for **DSH 画境 (`dsh-painted-realm`)**. Different categories of material in this repository are licensed **separately**. Do not assume the whole repository is under one single license.

---

## 0. 许可分层总览 / License Map

| 类别 / Category | 仓库路径 / Paths | 许可 / License | 可否商用 / Commercial use |
| :--- | :--- | :--- | :--- |
| **插件源码**<br>Plugin source code | `plugin/src/**`<br>`plugin/lib/*.js`<br>`plugin/scripts/**`<br>`plugin/package.json`<br>`cordis.patch.yml` | **MIT** | ✅ 可以 |
| **主题令牌、几何矢量场景、界面样式与交互逻辑**<br>Theme tokens, geometric SVG scenes, UI styles | `plugin/src/themes-source.mjs`<br>`plugin/lib/theme-data.json`<br>`plugin/src/client.js` 中的 CSS/DOM 逻辑 | **MIT**（作为源码的一部分） | ✅ 可以 |
| **20 张场景背景图**<br>20 scene background images | `plugin/assets/bg/anime/*.webp`（10 张）<br>`plugin/assets/bg/pixel/*.webp`（10 张） | **CC BY 4.0** | ✅ 可以（需署名） |
| **5 位 AI 娘像素吉祥物**<br>5 AI-girl pixel mascots | `plugin/assets/mascots/*`<br>`mascots-final/*.png`<br>`docs/mascot-provenance/**` 中的参考图与定稿图 | **CC BY-NC-SA 4.0** | ❌ **禁止商用** |
| **随包字体**<br>Bundled fonts | `plugin/assets/fonts/*.woff2` | **SIL OFL 1.1** | ✅ 可随软件商用分发<br>❌ 不可单独售卖字体 |
| **文档与创作档案**<br>Docs & provenance records | `README.md`、`CHANGELOG.md`、`THIRD_PARTY_NOTICES.md`、`BACKGROUND_COPYRIGHT.md`、`docs/**/*.md` | **CC BY 4.0** | ✅ 可以（需署名） |

> **一句话版本**：代码随便用（MIT），背景图和文档署名即可商用（CC BY 4.0），**吉祥物不能商用**（CC BY-NC-SA 4.0），字体按 OFL 随软件分发。
>
> **如果你要拿这个项目做商业产品**：请删除或替换 `plugin/assets/mascots/`、`mascots-final/`、`docs/mascot-provenance/` 下的全部角色图像，其余部分可自由商用。

---

## 1. 插件代码：MIT License

`plugin/src/**`、`plugin/lib/*.js`、`plugin/scripts/**`、`plugin/package.json`、`cordis.patch.yml`，以及 `plugin/src/themes-source.mjs` 中定义的 5 套主题配色令牌、几何矢量场景与动效参数，均以 **MIT License** 授权，全文见仓库根目录 [LICENSE](./LICENSE)。

任何人可自由使用、复制、修改、合并、发布、分发、再许可及销售本软件副本，唯一条件是保留版权声明与许可声明。

---

## 2. 随包字体：SIL Open Font License 1.1

### 2.1 三个字体文件的身份核验

`plugin/assets/fonts/` 下三个 `.woff2` 文件的内部 `name` 表经逐字节解析，版权与许可字段完整保留，未被抹除或篡改：

| 文件 | 字体家族 | 内嵌版权行（nameID 0） | 内嵌许可（nameID 14） | 字形数 |
| :--- | :--- | :--- | :--- | :--- |
| `NotoSerifVariable.woff2` | **Noto Serif** | `Copyright 2022 The Noto Project Authors (https://github.com/notofonts/latin-greek-cyrillic)` | `https://openfontlicense.org` | 281 |
| `InterVariable.woff2` | **Inter** | `Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)` | `https://openfontlicense.org` | 518 |
| `JetBrainsMonoVariable.woff2` | **JetBrains Mono** | `Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)` | `https://scripts.sil.org/OFL` | 394 |

- 三个文件均直接取自官方开源分发渠道 [`@fontsource-variable/*`](https://github.com/fontsource/font-files)，为 **Latin 字符子集的可变字重版本**，本项目**未对字形做任何二次修改**，仅原样内嵌。
- 若需上游原始全量字库，可分别从 [notofonts/latin-greek-cyrillic](https://github.com/notofonts/latin-greek-cyrillic)、[rsms/inter](https://github.com/rsms/inter)、[JetBrains/JetBrainsMono](https://github.com/JetBrains/JetBrainsMono) 获取。
- 完整协议全文见 [plugin/assets/fonts/OFL.txt](./plugin/assets/fonts/OFL.txt)。

### 2.2 关于「保留字体名（Reserved Font Name）」的核查结论

SIL OFL 1.1 第 3 条限制的是：**修改版不得继续使用版权方声明的「保留字体名」**。

经核对三款字体的上游 `OFL.txt` 与文件内嵌 `name` 表，**Noto Serif、Inter、JetBrains Mono 三者均未声明任何 Reserved Font Name**（版权声明行之后直接进入许可正文，无 RFN 段落）。因此：

- 本项目原样分发字体文件，不涉及改名义务；
- 即便使用者对字体做子集化、格式转换（OFL 定义中属于「Modified Version」），也无需改名；
- 但**不得单独售卖字体文件本身**（OFL 第 1 条），也不得把字体文件改用其它协议重新发布（OFL 第 5 条）。

### 2.3 中文字形

本项目**不随包捆绑任何中文字库**。中文正文与界面汉字统一由用户操作系统自带的现代无衬线字体（`Noto Sans SC`、`PingFang SC`、`Hiragino Sans GB`、`Microsoft YaHei` 等）自动接管，既避免中文字库的体积与授权问题，也保证高分屏下的无锯齿显示。

---

## 3. 5 位 AI 娘像素吉祥物：CC BY-NC-SA 4.0

### 3.1 权利链条与出处

本项目 5 位 AI 娘吉祥物的**角色设定**并非本项目原创，而是对社区公开 AI 娘化形象体系的**同人再创作**。权利链条如下：

| 环节 | 主体 | 贡献 | 出处 |
| :--- | :--- | :--- | :--- |
| ① 角色原设 | **ZipZipPipe** | DeepSeek 娘、Claude 娘、GPT 娘、通义千问娘、Gemini 娘的统一画风 AI 娘化系列设定与立绘 | B 站 UID [`4168597`](https://space.bilibili.com/4168597) · Pixiv UID `18604994` |
| ② DeepSeek 鲸鱼娘原始 OC | **上善无形** | 原创鲸鱼娘 OC「溟月」著作权人；ZipZipPipe 在此基础上融入 DeepSeek 元素衍生 | 由 ZipZipPipe 公开声明转述 |
| ③ 三视图整理与拼版 | **lmy414**（蓝色大肥鱼） | 将 ① 的立绘逐张拆解为「正面 / 左侧 / 背面」三视图，用图像模型补全侧面与背面，并按原始像素 1:1 拼版 | [`lmy414/ai-girl-stickers`](https://github.com/lmy414/ai-girl-stickers) |
| ④ 像素 Q 版再创作 | **本项目作者** | 以 ③ 的三视图正面裁切为唯一图像输入，通过文生图模型重绘为 1024×1024 的 Q 版像素贴纸风格，并制作逐帧眨眼动图 | 本仓库 `docs/mascot-provenance/` |

> ①②③ 的创作者均公开声明相关 AI 娘形象遵循 **CC BY-NC-SA 4.0**。`ai-girl-stickers` 仓库自身亦声明「图片著作权始终归原作者所有，收录不等于授予 MIT」，因此三视图**不适用 MIT**，本项目仅将其作为生图参考，且**不随仓库分发三视图原图**。
>
> **一手声明出处（本项目已逐条核对原文，非二手转述）**
>
> - **ZipZipPipe**（角色原设）：《有关大肥鱼玩偶的重要提醒》，2026-09-20 ——「大肥鱼是遵守 CC BY-NC-SA 4.0 协议的形象，不可以以任何形式商业化。」<https://www.bilibili.com/opus/1247156596114456581>
> - **上善无形**（鲸鱼娘原始 OC「溟月」）：《关于近期部分平台售卖"鲸鱼娘"周边的声明》，2026-09-30 ——「本人从未授权任何商业化行为……欢迎进行非商业性质的二次创作。」<https://www.bilibili.com/opus/1253873972180680713>
> - Pixiv 主页：ZipZipPipe <https://www.pixiv.net/users/18604994> · 上善无形 <https://www.pixiv.net/users/62155430>

### 3.2 本项目 5 位角色一览

| 角色 | 主题映射 | 定稿版本 | 成品文件 |
| :--- | :--- | :--- | :--- |
| DeepSeek 娘（鲸鱼娘） | 海屿 | `09_微侧显瘦灵动版` | `mascots-final/deepseek.png` |
| Claude 娘 | 晨曦 | `r5_03_小脸淡眼线版` | `mascots-final/claude.png` |
| GPT 娘（龙娘） | 云穹 | `r5_02_小脸淡眼线版` | `mascots-final/gpt.png` |
| 千问娘 | 青釉 | `r5_03_小脸淡眼线版` | `mascots-final/qwen.png` |
| 哈吉米（Gemini 娘） | 星穹 | `r5_02_小脸淡眼线版` | `mascots-final/gemini.png` |

每角色的生成模型、中英文 Prompt、实际输入图、评审与定稿过程，均完整留档于 [`docs/mascot-provenance/`](./docs/mascot-provenance/)。

### 3.3 授权条款与你的义务

`plugin/assets/mascots/*`、`mascots-final/*.png`，以及 `docs/mascot-provenance/` 下的角色参考图与定稿图，统一遵循 **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)**：

- **署名（BY）**：二次使用或再创作时，须保留 **ZipZipPipe**、**上善无形**（DeepSeek 鲸鱼娘原设）、**lmy414**（三视图）与本项目作者的署名，并附许可协议链接；
- **非商业（NC）**：**不得用于任何商业用途**。包括但不限于付费软件、带广告的发行版、商业客户定制、付费素材包；
- **相同方式共享（SA）**：若你修改了这些角色图像，你的衍生作品也必须以 CC BY-NC-SA 4.0 发布。

> ⚠️ 这三条义务**只约束吉祥物图像**，不约束插件代码。若你需要商业使用，请移除吉祥物资产后使用其余部分。

---

## 4. 20 张场景背景图：CC BY 4.0

`plugin/assets/bg/anime/*.webp`（10 张）与 `plugin/assets/bg/pixel/*.webp`（10 张），共 20 张 3840×2160 场景图，由本项目作者独立构思构图与提示词、通过 AI 文生图从零生成，并仅基于自身已生成的初代原图完成 4K 扩图、局部修边与 WebP 压缩。

- **全流程未使用任何第三方画师成品、网络素材或外部版权图片作为垫图或参考图**；
- 生成模型、完整中英文提示词、三阶段 SHA256 指纹存证见 [BACKGROUND_COPYRIGHT.md](./BACKGROUND_COPYRIGHT.md)；
- 本项目以 **CC BY 4.0** 释出这 20 张图：可自由复制、修改、商用，只需保留对本项目的署名（`DSH 画境 / dsh-painted-realm`）并附协议链接。

### 关于 AI 生成内容的版权状态（重要且诚实）

不同司法辖区对「纯 AI 生成内容是否受版权保护」的认定并不一致：

- **美国**：美国版权局认为，完全由机器生成、缺乏人类作者创造性投入的输出不受版权保护；
- **中国**：司法实践倾向于认可「有独创性投入的 AI 生成内容」可构成作品，但标准仍在演进；
- **欧盟等**：态度介于两者之间。

因此本项目的立场是：**我们不对这 20 张图主张排他性的著作权**，只主张我们在「构图构思、提示词工程、4K 扩图与局部精修」中投入的创造性劳动。以 CC BY 4.0 释出，是为了让社区能毫无顾虑地使用；若某地法律认定这些图不受版权保护，则本许可在该地不产生额外限制，你本来就可以自由使用。

---

## 5. 主题令牌、几何场景与界面样式：MIT

5 套主题（海屿 / 晨曦 / 云穹 / 青釉 / 星穹）的日/夜配色令牌、圆角与磨砂参数、几何矢量场景 SVG、粒子与呼吸动效、对话背景的 6 种方案、以及全部 CSS 布局规则，均为本项目原创设计与编码，作为源码的一部分以 **MIT** 授权。

---

## 6. 排版方案与设计灵感（借鉴声明）

本节专门说明「哪些是借鉴、借鉴到什么程度」，以避免误解。

### 6.1 排版哲学：借鉴自 Anthropic Claude 桌面端的公开设计语言

本项目「画境」排版的核心思路——**正文用衬线承载叙述，控件与代码用无衬线承载工具**——源自 **Anthropic Claude 桌面端**公开展示的 *"Serif for voice, Sans for tools"* 设计哲学。

- **借鉴的是**：一种抽象的排版观念（衬线/无衬线的功能分工）；
- **没有借鉴的是**：Claude 的任何专有字体（Styrene、Tiempos 等）、任何代码、任何样式表、任何图像资源；
- 本项目实际使用的三款字体均为开源 OFL 字体（Noto Serif / Inter / JetBrains Mono），与 Anthropic 无任何关系；
- 排版观念本身属于「思想」，不受著作权保护（思想与表达二分法）；本项目的具体实现——字号阶梯、行高、字重、颜色、间距、回退栈——均为独立编写。

### 6.2 中英混排回退方案：借鉴自 `dsh-claude-style`

本项目在解决「Windows 高分屏下中易楷体小字号锯齿」问题时，参考了 DSH 社区开源项目 **[`dsh-claude-style`](https://github.com/Nwflower/dsh-claude-style)**（作者：Nwflower）的思路：**拉丁文字使用开源可变 `Noto Serif` 衬线，中文自动回退到系统无衬线黑体**。

- **借鉴的是**：这一「拉丁衬线 + 中文黑体」的组合策略，以及 `unicode-range` 分段加载的做法；
- **没有借鉴的是**：该项目未向本项目提供任何源代码、样式表或字体文件。本项目全部插件代码、主题令牌、CSS 规则与构建脚本均独立编写，字体文件直接取自 Fontsource 官方上游，而非取自该项目；
- 该项目的许可为 MIT（其仓库内 Anthropic 专有字体仅供个人使用、不随 npm 包分发），与本项目无许可冲突。

### 6.3 其余均为原创

除上述两处**思路层面**的借鉴外，5 套主题视觉、4 套画风、侧边栏形态与磨砂系统、6 种对话背景、吉祥物微标交互、底栏物理隔离方案等，均为本项目借助 AI 工具从零设计并实现。

---

## 7. 商标与非官方免责声明 / Trademark & Non-Affiliation

- 本项目为**独立第三方社区开源外观美化插件**，与 **DeepSeek**、**Anthropic（Claude）**、**OpenAI（GPT）**、**阿里云（通义千问 / Qwen）**、**Google（Gemini）** 等任何机构或商业实体均**无任何隶属、官方合作、赞助或背书关系**。
- 主题代号 `deepseek` / `claude` / `gpt` / `qwen` / `gemini` 仅用于区分视觉风格与社区约定俗成的角色称呼，不代表任何官方授权。
- 文中提及的所有产品名称、品牌名称、徽标及相关商标，其全部权利归各自合法所有者所有。
- 本项目**不包含**任何官方应用的图标、字体、界面截图或代码；插件通过 DeepSeek Harness 官方开放的插件契约注入样式，不修改官方程序文件。

---

## 8. AI 工具使用声明

本项目的开发过程使用了 AI 辅助，特此诚实披露：

| 环节 | 使用的工具/模型 | 说明 |
| :--- | :--- | :--- |
| 20 张场景背景图 | 内部图像模型（文生图 / 图像编辑） | 提示词由本项目作者独立撰写 |
| 5 位吉祥物像素图 | 内部图像模型（图像编辑） | 唯一图像输入为自有三视图正面裁切，零第三方垫图 |
| 代码、CSS、文档撰写 | AI 编程助手协作 | 架构决策、视觉设计与最终审校由本项目作者完成 |

AI 生成图像的具体版权状态见第 4 节说明。

---

## 9. 社区致谢 / Acknowledgements

- **ZipZipPipe**：AI 娘化系列角色原设，让这 5 位角色有了可爱的灵魂；
- **上善无形**：DeepSeek 鲸鱼娘 OC「溟月」的原创者；
- **lmy414（蓝色大肥鱼）**：`ai-girl-stickers` 三视图整理，为二次创作提供了可靠的角色参考；
- **Nwflower**：[`dsh-claude-style`](https://github.com/Nwflower/dsh-claude-style) 在 Windows 高分混排上的探索；
- **Anthropic**：Claude 桌面端 *"Serif for voice, Sans for tools"* 的排版启发；
- **DeepSeek Harness 团队**：开放优雅的插件 Slot 契约与语义化 `--dsw-*` 设计令牌体系，让零侵入、可一键熔断的外部美化成为可能；
- **Google Fonts / The Inter Project / JetBrains**：三款优秀的开源字体。

---

## 10. 赞助说明 / Sponsorship

本项目**完全免费、开源、无任何付费功能或功能限制**。

设置页中的「支持作者」入口指向作者的[爱发电主页](https://ifdian.net/a/2002ZZZ)，属于**完全自愿的捐赠**：

- 赞助**不会**解锁任何额外功能、主题或素材；
- 不赞助**不会**影响任何功能的可用性、更新或支持；
- 赞助**不构成**任何商业授权、服务合同或交易对价；
- 插件不会自动打开该链接，也不会回传任何数据——只有你主动点击时，才会由系统浏览器打开。

若你愿意支持，非常感谢；若不愿意，也完全没问题，用得开心就是最好的回报。

---

## 11. 侵权处理 / Takedown

本项目无意侵犯任何人的权利。若你是权利人，认为本仓库中的某项内容侵犯了你的权益，请通过仓库 Issue 或联系维护者，并说明：

1. 涉及的具体文件路径；
2. 你主张的权利依据；
3. 期望的处理方式（署名修正 / 替换 / 移除）。

我们承诺在核实后**尽快处理**，包括但不限于补充署名、替换素材或直接移除相关内容。
