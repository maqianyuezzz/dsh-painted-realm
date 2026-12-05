# DSH 画境 · Painted Realm（dsh-painted-realm）

> **零侵入 · 全窗沉浸 · 昼夜双模式 · 一键熔断** —— DeepSeek Harness（DSH）外部原生外观美化插件。

基于 `@deepseek-ai/cordis` 官方插件契约实现，**严禁也不修改 DSH 安装目录下的任何官方文件**。完整集成 5 套高定主题（海屿 / 晨曦 / 云穹 / 青釉 / 星穹）、昼夜双模式、4 套全窗画风、侧边栏样式与磨砂质感（含全透明无界与双精细滑杆）、6 种对话背景、「画境 / 原版」对话排版切换，以及可收放像素风吉祥物与全场景快捷浮层。

## 安装

```bash
dsh plugin --profile desktop add dsh-painted-realm
```

> Web 版把 `desktop` 换成 `web`；安装后重启 DSH 即可生效。
> 源码、完整说明与实机截图：[GitHub 仓库](https://github.com/maqianyuezzz/dsh-painted-realm)。

## 核心特性（v1.1.0）

- **五套主题 × 昼夜双模式**：成对提供 `{ light, dark }` 官方 `--dsw-*` 设计令牌与场景变量，搭配左侧选中会话专属呼吸/粒子动效。
- **四套全窗穿透画风 × 界面精调**：支持 **极简 / 几何 / 插画 / 像素** 全窗沉浸背景与 **界面圆角 / 边角柔和度 / 背景浓度** 滑杆微调。
- **侧边栏样式 × 侧边栏磨砂质感**：正交选择 `悬浮卡 / 贴边栏` 与 `全透明 / 水晶清透 / 轻雾磨砂 / 浓雾专注`（另附浓度与模糊滑杆），完全兼容 Windows 侧边栏收起与展开。
- **六种对话背景（自适应可调列宽）**：对话页支持 `原生 / 轻纱 / 景深 / 柔雾 / 描边 / 气泡（主题微润釉色）` 自由挑选，首页保持纯净原图赏图。
- **「画境 / 原版」对话排版二选一**：「画境」采用 SIL OFL 1.1 可变衬线 `Noto Serif` + `Inter` + `JetBrains Mono` 搭配系统无锯齿现代黑体及磨砂过程卡片；「原版」一键还原系统默认排版。
- **纯 CSS 硬件防漏字 & 一键熔断**：聊天滚动区与输入卡物理隔离，彻底告别底部漏字与快速滚轮闪动且零遮挡底层插画；全部资源由 `ctx.effect()` 托管，「暂停美化」或禁用/卸载即刻 100% 还原原版。

## 横屏背景适配

插画、像素共 20 张背景采用 3840×2160 视觉无损 WebP（每张 0.3–0.7MB，整包约 15MB）；几何画布为 16:9 构图，并为 16:10 保留完整高度。本轮主要适配常规横向窗口与 2K／4K 显示，插画与像素在 16:10 下会有少量左右边缘裁切（如青釉窗框与灯笼），保持 20 张素材，不另增专用画幅；超宽和竖向窗口仍可能裁切。

## 本地配置与隐私

- 设置自动保存至 `$DSH_HOME/dsh-painted-realm/config.json`。所有资源均随包本地加载运行，不发起任何第三方网络或遥测请求。

---

## 版权声明与许可分层

本项目**代码与素材分层授权**，完整说明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

| 内容 | 许可 | 可否商用 |
| :--- | :--- | :--- |
| 插件源码、主题令牌、界面样式 | **MIT** | ✅ |
| 20 张场景背景图 | **CC BY 4.0** | ✅（署名） |
| 5 位 AI 娘像素吉祥物（`assets/mascots/*`） | **CC BY-NC-SA 4.0** | ❌ **禁止商用** |
| 随包字体 | **SIL OFL 1.1** | ✅ 随软件分发 |

- **代码（MIT）**：插件全部代码基于 [MIT License](./LICENSE) 开源。
- **字体（SIL OFL 1.1）**：`NotoSerifVariable.woff2`（Noto Project Authors）、`InterVariable.woff2`（The Inter Project Authors）与 `JetBrainsMonoVariable.woff2`（JetBrains s.r.o.）均提取自官方 [`@fontsource-variable/*`](https://github.com/fontsource/font-files)，原样内嵌、未修改字形，内部版权与许可字段完整；三款字体均未声明 Reserved Font Name。详见 [assets/fonts/OFL.txt](./assets/fonts/OFL.txt)。
- **吉祥物（CC BY-NC-SA 4.0）**：`assets/mascots/*` 的角色设定源自社区画师 **[ZipZipPipe](https://space.bilibili.com/4168597)**（B 站 UID `4168597` · Pixiv UID `18604994`），其中 DeepSeek 鲸鱼娘原始 OC「溟月」著作权归 **上善无形** 所有，三视图由 **[lmy414](https://github.com/lmy414/ai-girl-stickers)** 整理。依上游授权：**须署名、禁止商用、衍生须同协议共享**。若需商业使用，请移除 `assets/mascots/` 后使用其余部分。
- **非官方免责声明**：本插件为独立社区作品，与 DeepSeek、Anthropic、OpenAI、阿里云（千问）、Google 等官方机构无任何隶属或背书关系。
- **排版借鉴**：致敬 **Anthropic Claude** 桌面端 *"Serif for voice, Sans for tools"* 的排版哲学；中英混排「拉丁衬线 + 中文黑体回退」策略参考了 [**`dsh-claude-style`**](https://github.com/Nwflower/dsh-claude-style)（作者 Nwflower）的思路，代码与字体均独立实现。
- **完全免费**：本项目无付费功能、无功能限制，赞助完全自愿且不影响任何功能。
