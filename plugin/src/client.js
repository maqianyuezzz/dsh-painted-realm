/*
 * DSH 画境 / Painted Realm (dsh-painted-realm)
 * Copyright (c) 2026 DSH 画境 Contributors
 * SPDX-License-Identifier: MIT
 *
 * 本文件（代码）以 MIT 许可发布。吉祥物插画、场景背景、字体等素材适用各自
 * 独立许可，不随 MIT 一并授予，详见仓库根目录 LICENSE 与 THIRD_PARTY_NOTICES.md。
 */
/* dsh-painted-realm client source — built by scripts/build-client.mjs */
((globalObj) => {
  const loader = globalObj.__ModuleLoader__ || (typeof window !== 'undefined' && window.__ModuleLoader__);
  if (!loader || typeof loader.load !== 'function') return;

  const THEME_DATA = __THEME_DATA_PLACEHOLDER__;

  const PLUGIN_ID = 'dsh-painted-realm';
  const STORAGE_KEY = 'dsh-painted-realm:config:v1';
  const SUPPORT_URL = 'https://ifdian.net/a/2002ZZZ';
  const ASSET_VERSION = __ASSET_VERSION_PLACEHOLDER__;

  const DEFAULT_CONFIG = {
    enabled: true,
    theme: 'deepseek',
    bgStyle: 'anime',
    sidebarGlass: 'floating',
    sidebarGlassOpacity: 0.48,
    sidebarGlassBlur: 16,
    readingVeil: 'veil',
    chatStyle: 'curated',
    radiusScale: 1.55,
    cornerExp: 1.65,
    wave: 'lively',
    beachOpacity: 1.00,
    showHeroMascot: true,
  };

  function clamp(num, min, max, fallback) {
    if (typeof num !== 'number' || !Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, Math.round(num * 100) / 100));
  }

  function normalizeConfig(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const theme = THEME_DATA.themes[src.theme] ? src.theme : DEFAULT_CONFIG.theme;
    const bgStyle = ['minimal', 'vector', 'anime', 'pixel'].includes(src.bgStyle)
      ? src.bgStyle
      : DEFAULT_CONFIG.bgStyle;
    let sidebarGlass = ['floating', 'docked'].includes(src.sidebarGlass)
      ? src.sidebarGlass
      : DEFAULT_CONFIG.sidebarGlass;
    let sidebarGlassOpacity = clamp(src.sidebarGlassOpacity, 0, 0.85, DEFAULT_CONFIG.sidebarGlassOpacity);
    let sidebarGlassBlur = typeof src.sidebarGlassBlur === 'number' && Number.isFinite(src.sidebarGlassBlur)
      ? Math.min(32, Math.max(0, Math.round(src.sidebarGlassBlur)))
      : DEFAULT_CONFIG.sidebarGlassBlur;
    if (src.sidebarGlass === 'transparent') {
      sidebarGlass = 'docked';
      sidebarGlassOpacity = 0;
      sidebarGlassBlur = 0;
    }
    const rawVeil = (src.readingVeil === 'soft' || src.readingVeil === 'scroll') ? 'veil' : src.readingVeil;
    const readingVeil = ['none', 'veil', 'blur', 'mist', 'halo', 'bubble'].includes(rawVeil)
      ? rawVeil
      : DEFAULT_CONFIG.readingVeil;
    let chatStyle = DEFAULT_CONFIG.chatStyle;
    if (src.chatStyle === 'curated' || src.chatStyle === 'native') {
      chatStyle = src.chatStyle;
    } else if (src.fontStyle === 'default') {
      chatStyle = 'native';
    } else if (src.fontStyle === 'editorial') {
      chatStyle = 'curated';
    }
    const wave = ['lively', 'gentle', 'off'].includes(src.wave)
      ? src.wave
      : DEFAULT_CONFIG.wave;
    return {
      enabled: typeof src.enabled === 'boolean' ? src.enabled : DEFAULT_CONFIG.enabled,
      theme,
      bgStyle,
      sidebarGlass,
      sidebarGlassOpacity,
      sidebarGlassBlur,
      readingVeil,
      chatStyle,
      radiusScale: clamp(src.radiusScale, 0.6, 2.2, DEFAULT_CONFIG.radiusScale),
      cornerExp: clamp(src.cornerExp, 1.0, 2.0, DEFAULT_CONFIG.cornerExp),
      wave,
      beachOpacity: clamp(src.beachOpacity, 0.25, 1.0, DEFAULT_CONFIG.beachOpacity),
      showHeroMascot: typeof src.showHeroMascot === 'boolean'
        ? src.showHeroMascot
        : DEFAULT_CONFIG.showHeroMascot,
    };
  }

  // 兼容 Electron 桌面端 (dsh-app://app/)、本地 Web 与反代子路径前缀
  function apiUrl(relPath) {
    const clean = String(relPath || '').replace(/^\/+/, '');
    const rel = `api/dsh-painted-realm/${clean}`;
    try {
      if (typeof document !== 'undefined' && document.baseURI && /^(https?|dsh-app):/i.test(document.baseURI)) {
        return new URL(rel, document.baseURI).toString();
      }
      if (typeof window !== 'undefined' && window.location && /^(https?|dsh-app):/i.test(window.location.protocol)) {
        return new URL(`/${rel}`, window.location.origin).toString();
      }
    } catch {
      // fall back to root-relative path
    }
    return `/${rel}`;
  }

  function assetUrl(relPath) {
    return apiUrl(`assets/${String(relPath || '').replace(/^\/+/, '')}`);
  }

  function isHostDark() {
    if (typeof document === 'undefined' || !document.body) return false;
    return document.body.hasAttribute('data-ds-dark-theme');
  }

  function resolveBgImageUrl(cfg, dark) {
    if (cfg.bgStyle !== 'anime' && cfg.bgStyle !== 'pixel') return '';
    const pal = dark ? 'dark' : 'light';
    return `${assetUrl(`bg/${cfg.bgStyle}/${cfg.theme}-${pal}.webp`)}?v=${ASSET_VERSION}`;
  }

  function buildStaticPluginCss() {
    const serifUrl = `${assetUrl('fonts/NotoSerifVariable.woff2')}?v=${ASSET_VERSION}`;
    const interUrl = `${assetUrl('fonts/InterVariable.woff2')}?v=${ASSET_VERSION}`;
    const monoUrl = `${assetUrl('fonts/JetBrainsMonoVariable.woff2')}?v=${ASSET_VERSION}`;

    return `
/* === 开源可变字体（SIL OFL 1.1 · Fontsource 官方上游：Noto Serif / Inter / JetBrains Mono） === */
@font-face {
  font-family: "DSH AG Noto Serif";
  src: url("${serifUrl}") format("woff2");
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}
@font-face {
  font-family: "DSH AG Inter";
  src: url("${interUrl}") format("woff2");
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}
@font-face {
  font-family: "DSH AG JetBrains Mono";
  src: url("${monoUrl}") format("woff2");
  font-style: normal;
  font-weight: 100 800;
  font-display: swap;
}

/* === DSH 五位 AI 娘高定主题核心样式（全量遵守零随机哈希类名红线） === */

/* Windows 桌面端紧贴填充布局：去掉右边与底边多余缝隙，保留左上角温润大圆角与饱满铺满感 */
html[data-windows-titlebar][data-painted-realm-active="1"] :has(> * > [data-slot="main"]) {
  margin: 0 !important;
  border: none !important;
  box-shadow: none !important;
  border-radius: var(--dsw-radius-panel, 22px) 0 0 0 !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65)) !important;
  overflow: hidden !important;
}

/* 全窗画布穿透（4 套画风均铺满整窗：顶栏+左栏+主画布一体化；极简风保持纯粹全透明无界，非极简风支持悬浮磨砂 / 贴边磨砂切换） */
.dsh-ag-full-canvas-slot {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] {
  background: var(--dsw-alias-bg-base) !important;
}

/* 保持 Windows 顶部 40px 拖拽条透明可拖拽，不挡底层风景/流光 */
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]::before {
  background: transparent !important;
}

/* 常规桌面平铺态下（非抽屉弹出态）：左侧边栏与中间主画布列抬起至背景层之上 */
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) > :has(> [data-slot="sidebar"]),
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] > :has(> * > [data-slot="main"]) {
  position: relative;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) > :has(> [data-slot="sidebar"]) {
  --dsw-specific-sidebar-fill: transparent;
  background: transparent !important;
  border-right: none !important;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] > :has(> * > [data-slot="main"]) {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] [data-slot="main"] > *,
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] [data-dsh-ag-stage="1"] {
  background: transparent !important;
}

/* 全窗模式下隐藏主画布内的局部背景槽，确保全窗仅有一层连贯画布，绝不双重叠加 */
html[data-painted-realm-active="1"] .dsh-ag-backdrop-slot {
  display: none !important;
}

/* 全 4 套画风通用侧栏底座（全透明 / 悬浮磨砂 / 贴边磨砂自由切换；绝不在祖先元素上设 backdrop-filter 或 overflow: hidden，
   确保 Windows 收起侧边栏时 position: fixed 的左上角展开按钮与新会话按钮永远存活可点！） */
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) [data-slot="sidebar"] {
  width: 100%;
  height: 100%;
  min-width: 0;
  box-sizing: border-box;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) [data-slot="sidebar"] {
  position: relative;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) [data-slot="sidebar"] > * {
  background: transparent !important;
  max-width: 100% !important;
  height: 100%;
  box-sizing: border-box !important;
}

/* 磨砂材质为全透明（0% 浓度 & 0px 模糊）：彻底隐藏侧栏磨砂层、边框、阴影与贴边竖线，实现纯粹无界全透明 */
html[data-painted-realm-active="1"][data-painted-realm-glass-clear="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) [data-slot="sidebar"] {
  padding: 0;
}

html[data-painted-realm-active="1"][data-painted-realm-glass-clear="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) > :has(> [data-slot="sidebar"])::before {
  display: none !important;
}

/* 侧栏磨砂玻璃独立承载层 ::before（仅在展开态且非全透明时显示，收起成 0px 时彻底隐藏，绝不劫持内部 fixed 按钮） */
html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"]):is([data-painted-realm-sidebar="floating"], [data-painted-realm-sidebar="docked"]) [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  content: "";
  position: absolute;
  z-index: 0;
  pointer-events: none;
  transition: background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, backdrop-filter 0.22s ease;
}

/* 形状 A：悬浮卡（四周留白超椭圆浮卡） */
html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="floating"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) [data-slot="sidebar"] {
  padding: 4px 6px 10px 10px;
}

html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="floating"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  inset: 4px 6px 10px 10px;
  border-radius: var(--dsw-radius-lg, 18px);
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) var(--dsh-ag-sidebar-glass-alpha, 48%), transparent);
  backdrop-filter: blur(var(--dsh-ag-sidebar-glass-blur, 16px)) saturate(1.20);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l2) var(--dsh-ag-sidebar-glass-border-alpha, 54%), rgba(255, 255, 255, 0.36));
  box-shadow: 0 10px 28px var(--dsh-ag-sidebar-glass-shadow-light, rgba(15, 23, 42, 0.10)), inset 0 1px 0 rgba(255, 255, 255, 0.48);
}

html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="floating"] body[data-ds-dark-theme] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) var(--dsh-ag-sidebar-glass-alpha-dark, 44%), transparent);
  backdrop-filter: blur(var(--dsh-ag-sidebar-glass-blur, 16px)) saturate(1.22);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l2) var(--dsh-ag-sidebar-glass-border-alpha, 54%), rgba(255, 255, 255, 0.12));
  box-shadow: 0 12px 32px var(--dsh-ag-sidebar-glass-shadow-dark, rgba(0, 0, 0, 0.30)), inset 0 1px 0 rgba(255, 255, 255, 0.09);
}

/* 形状 B：贴边栏（紧贴左缘通栏形态） */
html[data-painted-realm-active="1"][data-painted-realm-sidebar="docked"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) [data-slot="sidebar"] {
  padding: 0;
}

html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="docked"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  inset: 0;
  border-radius: 0;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) var(--dsh-ag-sidebar-glass-alpha, 48%), transparent);
  backdrop-filter: blur(var(--dsh-ag-sidebar-glass-blur, 16px)) saturate(1.18);
  border: none;
  box-shadow: inset -1px 0 0 color-mix(in srgb, var(--dsw-alias-border-l1) var(--dsh-ag-sidebar-glass-border-alpha, 54%), rgba(255, 255, 255, 0.32));
}

html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="docked"] body[data-ds-dark-theme] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) var(--dsh-ag-sidebar-glass-alpha-dark, 44%), transparent);
  backdrop-filter: blur(var(--dsh-ag-sidebar-glass-blur, 16px)) saturate(1.20);
  box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.08);
}

/* 对话背景 6 方案（全部仅在对话态 [data-phase="active"] 生效，首页 hero 100% 保持纯净原图，绝不改动对话排版字体与用户/思考/工具规则） */
/* 方案 2（veil 轻纱）、方案 3（blur 景深）、方案 4（mist 柔雾）：整面全幅覆盖，完全自适应任意列宽与宽表格 */
html[data-painted-realm-active="1"]:is([data-painted-realm-veil="veil"], [data-painted-realm-veil="blur"], [data-painted-realm-veil="mist"]) [data-dsh-ag-stage="1"][data-phase="active"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  transition: background-color 0.22s ease, backdrop-filter 0.22s ease;
}

html[data-painted-realm-active="1"][data-painted-realm-veil="veil"] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 34%, transparent);
}
html[data-painted-realm-active="1"][data-painted-realm-veil="veil"] body[data-ds-dark-theme] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 38%, transparent);
}

html[data-painted-realm-active="1"][data-painted-realm-veil="blur"] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: transparent;
  backdrop-filter: blur(10px) saturate(1.08);
}

html[data-painted-realm-active="1"][data-painted-realm-veil="mist"] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 26%, transparent);
  backdrop-filter: blur(8px) saturate(1.06);
}
html[data-painted-realm-active="1"][data-painted-realm-veil="mist"] body[data-ds-dark-theme] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 30%, transparent);
  backdrop-filter: blur(8px) saturate(1.06);
}

/* 方案 5（halo 描边）：不动背景一像素，仅在 Agent 正文文字周围叠加细腻柔光托底（排除代码块与按钮） */
html[data-painted-realm-active="1"][data-painted-realm-veil="halo"] [data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"] {
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.92), 0 0 18px rgba(255, 255, 255, 0.72), 0 1px 3px rgba(255, 255, 255, 0.85);
}
html[data-painted-realm-active="1"][data-painted-realm-veil="halo"] body[data-ds-dark-theme] [data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"] {
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.92), 0 0 16px rgba(0, 0, 0, 0.76), 0 0 2px rgba(0, 0, 0, 0.95);
}
html[data-painted-realm-active="1"][data-painted-realm-veil="halo"] [data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"] :is(.md-code-block, .md-code-block *, pre, pre *, code, button) {
  text-shadow: none !important;
}

/* 方案 7（bubble 气泡）：仅给 Agent 正文回答套用主题微润釉色磨砂气泡，100% 适配可调列宽且不碰字体风格规则 */
html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] [data-dsh-ag-stage="1"][data-phase="active"] :is(
  [data-chat-group-part="response"]:not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)),
  [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part]):not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)):not(:has([data-variant="think"])):has(:is(p, pre, ul, ol, h1, h2, h3, blockquote, table))
) {
  background: var(--dsh-ag-agent-bubble-bg, rgba(255, 255, 255, 0.86)) !important;
  border: 1px solid var(--dsh-ag-agent-bubble-border, var(--dsw-alias-border-l2)) !important;
  border-radius: var(--dsw-radius-lg, 16px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  padding: 13px 17px !important;
  backdrop-filter: blur(14px) saturate(1.12);
  box-shadow: 0 5px 20px var(--dsh-ag-agent-bubble-shadow, rgba(15, 23, 42, 0.06)), inset 0 1px 0 var(--dsh-ag-agent-bubble-highlight, rgba(255, 255, 255, 0.72));
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] body[data-ds-dark-theme] [data-dsh-ag-stage="1"][data-phase="active"] :is(
  [data-chat-group-part="response"]:not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)),
  [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part]):not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)):not(:has([data-variant="think"])):has(:is(p, pre, ul, ol, h1, h2, h3, blockquote, table))
) {
  box-shadow: 0 7px 24px var(--dsh-ag-agent-bubble-shadow, rgba(0, 0, 0, 0.30)), inset 0 1px 0 var(--dsh-ag-agent-bubble-highlight, rgba(255, 255, 255, 0.08));
}

html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] [data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"] .md-table-wide {
  width: 100% !important;
  max-width: 100% !important;
  margin-left: 0 !important;
  padding-left: 0 !important;
  padding-right: 0 !important;
  overflow-x: auto;
}

html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] [data-dsh-ag-stage="1"][data-phase="active"] :is(
  [data-chat-group-part="response"],
  [data-chat-flow-kind="assistant-step"]
)[hidden],
html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] [data-dsh-ag-stage="1"][data-phase="active"] [hidden] :is(
  [data-chat-group-part="response"],
  [data-chat-flow-kind="assistant-step"]
) {
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
  margin: 0 !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
}

/* 对话主舞台：通过官方 conversation.hero.frame HOC + Portal 将 7 层背景挂载在 [data-dsh-ag-stage="1"] 首子节点，
   让插画完整覆盖包括顶部 40px 工具栏在内的整块主画布，彻底消灭顶栏独立色带 */
html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"] {
  position: relative;
  overflow: hidden;
  border-radius: inherit;
}

.dsh-ag-backdrop-slot {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
  overflow: hidden;
}

/* 树序在 .dsh-ag-backdrop-slot 之后的 header 与 [data-conversation-content] 保持 z-index: auto，
   按 CSS Painting Order 必定绘制在 z-index: 0 背景之上且不产生新 stacking context；显式排除 .dsh-ag-mascot-dock 避免压住其 absolute 定位 */
html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"] > :not(.dsh-ag-backdrop-slot):not(.dsh-ag-mascot-dock) {
  position: relative;
}

/* 清除对话框底栏在首页和对话页的实色渐变遮挡，使插画从顶到底连贯透出 */
html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"] [data-composer-seat] {
  background: transparent !important;
}

/* 对话页输入框与聊天滚动区硬件物理隔离（纯 CSS、零 JS、0 像素破坏底部插画、彻底终结快速滚轮闪动漏字）：
   1. 滚动容器保持 position: static 并用 margin-bottom 让出输入框实时高度（--dsh-composer-height），
      由浏览器硬件 overflow-y: auto 在输入框顶边直接硬截断聊天内容；
   2. 输入框底座用 position: absolute 逃出滚动盒裁切框，贴在外层 position: relative 的对话容器底部；
   3. 聊天视图内将局部 --dsh-composer-height 归零，使「回到底部」按钮与右侧进度条自动精准归位。 */
html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"][data-phase="active"] [data-conversation-content][data-content-phase="active"] [data-conversation-scroll]:not(:has([data-conversation-composer-overlay])) {
  position: static !important;
  margin-bottom: var(--dsh-composer-height, 152px);
}

html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"][data-phase="active"] [data-conversation-content][data-content-phase="active"] [data-conversation-scroll]:not(:has([data-conversation-composer-overlay])) > [data-composer-seat] {
  position: absolute !important;
  left: 0 !important;
  right: var(--dsh-scrollbar-width, 0px) !important;
  bottom: 0 !important;
  margin-top: 0 !important;
  background: transparent !important;
}

html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"][data-phase="active"] [data-conversation-content][data-content-phase="active"] [data-conversation-scroll]:not(:has([data-conversation-composer-overlay])) > [data-slot="conversation.session"] > * {
  --dsh-composer-height: 0px;
  padding-bottom: 8px;
}

/* 保护输入框内部编辑区与滚动区完全透明，严禁任何背景色块误染 */
html[data-painted-realm-active="1"] [data-composer-card] :where([data-input-scroll], [contenteditable]) {
  background: transparent !important;
}

/* 对话输入框采用海盐半透明磨砂玻璃（--dsh-ag-glass-card），保留 DSH 原版紧凑间距不撑散 */
html[data-painted-realm-active="1"] [data-composer-card] {
  background: var(--dsh-ag-glass-card, var(--dsw-specific-input-major)) !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  box-shadow: 0 8px 28px rgba(10, 22, 48, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
}

/* 设置弹窗强制使用 100% 不透明实色，彻底杜绝看到下一层界面文字的透视问题 */
html[data-painted-realm-active="1"] [data-shortcut-modal="settings"] {
  background: var(--dsw-alias-bg-layer-2) !important;
}

/* 左侧栏底部微弱氛围光晕（保留左侧栏自身主题填充色，不破坏原生布局与对比度） */
html[data-painted-realm-active="1"] :has(> [data-slot="sidebar"]) {
  position: relative;
}

html[data-painted-realm-active="1"] :has(> [data-slot="sidebar"])::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 120px;
  background: radial-gradient(ellipse at 50% 100%, var(--wave-box-base, transparent) 0%, transparent 72%);
  pointer-events: none;
  z-index: 0;
  opacity: 0.65;
}

/* 全窗画布模式下关闭侧边栏底部截断光晕，保持整体干净无断层 */
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) :has(> [data-slot="sidebar"])::after {
  display: none !important;
}

/* 润色滚动条 */
html[data-painted-realm-active="1"] ::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
html[data-painted-realm-active="1"] ::-webkit-scrollbar-track {
  background: transparent;
}
html[data-painted-realm-active="1"] ::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l1);
  border-radius: 999px;
}
html[data-painted-realm-active="1"] ::-webkit-scrollbar-thumb:hover {
  background: var(--dsw-alias-scrollbar-hover-l1);
}

/* ============== 1:1 复刻可视化原型的 7 层主画布氛围背景 ============== */
.dsh-ag-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
  corner-shape: inherit;
  overflow: hidden;
  opacity: var(--dsh-ag-opacity, 0.9);
  transition: opacity 0.25s ease;
}

.dsh-ag-sky {
  position: absolute;
  inset: 0;
  background: var(--scene-sky-grad);
  transition: background 0.3s ease;
}

.dsh-ag-mesh {
  position: absolute;
  inset: -8%;
  background:
    radial-gradient(ellipse 62% 52% at 14% 16%, var(--scene-mesh-a, transparent) 0%, transparent 68%),
    radial-gradient(ellipse 56% 48% at 86% 20%, var(--scene-mesh-b, transparent) 0%, transparent 66%),
    radial-gradient(ellipse 72% 46% at 54% 92%, var(--scene-mesh-c, transparent) 0%, transparent 72%);
  animation: artMeshBreathe 16s ease-in-out infinite;
  transition: opacity 0.28s ease;
}

.dsh-ag-img {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transition: opacity 0.32s ease, filter 0.32s ease;
}

.dsh-ag-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.dsh-ag-svg .scenery-art-svg,
.dsh-ag-svg .scenery-ambient-particles {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.dsh-ag-svg .scenery-ambient-particles {
  opacity: 0.65;
}

.dsh-ag-stars {
  position: absolute;
  inset: 0;
  opacity: var(--scene-stars-opacity, 0);
  background-image:
    radial-gradient(1.5px 1.5px at 14% 18%, #fff 90%, transparent),
    radial-gradient(2px 2px at 28% 12%, var(--scene-sparkle-a, #bfe5ff) 90%, transparent),
    radial-gradient(1.5px 1.5px at 48% 24%, #fff 90%, transparent),
    radial-gradient(2px 2px at 68% 14%, var(--scene-sparkle-b, #ffe9b8) 90%, transparent),
    radial-gradient(1.5px 1.5px at 84% 28%, #fff 90%, transparent),
    radial-gradient(1.2px 1.2px at 36% 32%, #fff 90%, transparent),
    radial-gradient(1.5px 1.5px at 76% 36%, var(--scene-sparkle-a, #bfe5ff) 90%, transparent);
  transition: opacity 0.25s ease;
}

.dsh-ag-grain {
  position: absolute;
  inset: 0;
  opacity: var(--scene-grain-opacity, 0.028);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}

/* 1:1 还原原型护眼柔光罩（极简/二次元 0.24，矢量 0.34，像素 0.32；对话态略增中心保护） */
.dsh-ag-veil {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 58% 52% at 50% 48%,
    var(--scene-center-veil, rgba(255, 255, 255, 0.42)) 0%,
    transparent 100%
  );
  opacity: var(--dsh-ag-veil-op, 0.24);
  transition: opacity 0.25s ease;
}

[data-phase="active"] .dsh-ag-veil,
[data-dsh-ag-full-frame="1"]:has([data-phase="active"]) .dsh-ag-veil {
  opacity: calc(var(--dsh-ag-veil-op, 0.24) + 0.16);
}

/* 背景流派差异化微调（严格遵守：极简办公下彻底无星点；全窗穿透下完整保留天空渐变/三色流光/微颗粒/柔光罩） */
html[data-painted-realm-bg="minimal"] .dsh-ag-img,
html[data-painted-realm-bg="minimal"] .dsh-ag-svg,
html[data-painted-realm-bg="minimal"] .dsh-ag-stars {
  display: none !important;
}
html[data-painted-realm-bg="minimal"] .dsh-ag-backdrop { --dsh-ag-veil-op: 0.24; }

html[data-painted-realm-bg="vector"] .dsh-ag-img { display: none !important; }
html[data-painted-realm-bg="vector"] .dsh-ag-backdrop { --dsh-ag-veil-op: 0.34; }
html[data-painted-realm-bg="vector"] .dsh-ag-svg {
  --scene-ink-strong: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, transparent);
  --scene-ink-soft: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
  --scene-ink-faint: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
}

html[data-painted-realm-bg="anime"] .dsh-ag-backdrop { --dsh-ag-veil-op: 0.24; }
html[data-painted-realm-bg="anime"] .dsh-ag-mesh { opacity: 0.32; }

html[data-painted-realm-bg="pixel"] .dsh-ag-svg { display: none !important; }
html[data-painted-realm-bg="pixel"] .dsh-ag-backdrop { --dsh-ag-veil-op: 0.32; }
html[data-painted-realm-bg="pixel"] .dsh-ag-img { image-rendering: auto; }

html[data-painted-realm-active="1"][data-painted-realm-theme="qwen"][data-painted-realm-bg="minimal"]
  body:not([data-ds-dark-theme]) g[clip-path="url(#dsh-wordmark-badge-clip)"] > path,
html[data-painted-realm-active="1"][data-painted-realm-theme="qwen"][data-painted-realm-bg="vector"]
  body:not([data-ds-dark-theme]) g[clip-path="url(#dsh-wordmark-badge-clip)"] > path {
  fill: #0C2056 !important;
}

/* 15 组背景 SVG 动态动画类（1:1 迁自可视化原型） */
.dsh-ag-backdrop .beach-foam-wave,
.dsh-ag-backdrop .scene-float-slow {
  animation: shoreRipple 5.8s ease-in-out infinite;
  transform-origin: center;
}
.dsh-ag-backdrop .beach-foam-wave-2,
.dsh-ag-backdrop .scene-float-alt {
  animation: shoreRipple 7.4s ease-in-out infinite reverse;
  transform-origin: center;
}
.dsh-ag-backdrop .art-drift-slow {
  animation: artDriftSlow 18s ease-in-out infinite;
  transform-origin: center;
}
.dsh-ag-backdrop .art-spin-slow {
  animation: artSpinSlow 96s linear infinite;
  transform-box: fill-box;
  transform-origin: center;
}
.dsh-ag-backdrop .art-spin-slow-rev {
  animation: artSpinSlow 128s linear infinite reverse;
  transform-box: fill-box;
  transform-origin: center;
}
.dsh-ag-backdrop .art-lantern-sway {
  animation: artLanternSway 6.4s ease-in-out infinite;
  transform-box: fill-box;
  transform-origin: top center;
}
.dsh-ag-backdrop .art-twinkle {
  animation: artTwinkle 4.2s ease-in-out infinite;
}
.dsh-ag-backdrop .art-twinkle-alt {
  animation: artTwinkle 5.8s ease-in-out infinite reverse;
}
.dsh-ag-backdrop .art-silk-drift {
  animation: artSilkDrift 11s ease-in-out infinite;
}
.dsh-ag-backdrop .art-wave-glide {
  animation: artWaveGlide 14s ease-in-out infinite;
}
.dsh-ag-backdrop .art-wave-glide-rev {
  animation: artWaveGlide 19s ease-in-out infinite reverse;
}
.dsh-ag-backdrop .art-ray-breathe {
  animation: artRayBreathe 7.5s ease-in-out infinite;
}
.dsh-ag-backdrop .art-whale-float {
  animation: artWhaleFloat 9s ease-in-out infinite;
  transform-origin: center;
}
.dsh-ag-backdrop .art-ripple-expand {
  animation: artRippleExpand 5.4s ease-out infinite;
  transform-box: fill-box;
  transform-origin: center;
}
.dsh-ag-backdrop .art-meteor-shoot {
  animation: artMeteorShoot 6.8s cubic-bezier(0.2, 0.7, 0.3, 1) infinite;
  opacity: 0;
}
.dsh-ag-backdrop .art-meteor-long {
  animation: artMeteorLong 8.4s cubic-bezier(0.18, 0.72, 0.28, 1) infinite;
  opacity: 0;
}
.dsh-ag-backdrop .art-dust-rise {
  animation: artDustRise 8s ease-in-out infinite;
}

/* ============== 左侧栏选中会话专属激活特效（精准锁定左侧会话树，真实内联 DOM 驱动，不碰 border-inline） ============== */
html[data-painted-realm-active="1"] [data-dsh-ag-selected-row="1"] {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--wave-box-base, rgba(130, 198, 234, 0.22)) !important;
  box-shadow:
    inset 0 0 0 1px var(--dsw-alias-border-selected),
    0 3px 14px var(--wave-glow, rgba(74, 144, 217, 0.16)),
    inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
}

html[data-painted-realm-active="1"] [data-dsh-ag-selected-row="1"] > :not(.dsh-ag-fx-layer) {
  position: relative;
  z-index: 1;
}

.dsh-ag-fx-layer {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  border-radius: inherit;
}

/* 1. DeepSeek 专属：三层海浪循环滚动 */
.dsh-ag-fx-layer .wave-bob {
  position: absolute;
  inset: 0;
  animation: fxBob var(--wave-bob-duration, 2.5s) ease-in-out infinite;
}
.dsh-ag-fx-layer .wave-track {
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 200%;
  height: 100%;
  display: flex;
  animation: fxScrollX var(--wave-duration, 4.8s) linear infinite;
  will-change: transform;
}
.dsh-ag-fx-layer .wave-track.back {
  bottom: 0;
  opacity: 0.72;
  animation: fxScrollXRev calc(var(--wave-duration, 4.8s) * 1.45) linear infinite;
}
.dsh-ag-fx-layer .wave-track svg {
  width: 50%;
  height: 100%;
  flex-shrink: 0;
}

/* 2. Claude 专属：太阳光耀扫光 + 暖金辉光粒子 */
.dsh-ag-fx-layer .fx-sunrays {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.dsh-ag-fx-layer .fx-sunbeam {
  position: absolute;
  top: -40%;
  left: -45%;
  width: 55%;
  height: 180%;
  background: linear-gradient(90deg, transparent 0%, var(--fx-ray-core, rgba(255, 190, 96, 0.34)) 45%, var(--fx-ray-edge, rgba(255, 236, 178, 0.56)) 52%, transparent 100%);
  transform: skewX(-24deg);
  animation: fxSunSweep calc(var(--wave-duration, 4.8s) * 0.92) ease-in-out infinite;
}
.dsh-ag-fx-layer .fx-sunbeam.sub {
  width: 32%;
  opacity: 0.65;
  animation-duration: calc(var(--wave-duration, 4.8s) * 1.35);
  animation-delay: -1.4s;
}
.dsh-ag-fx-layer .fx-sunburst-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: fxPulseSoft calc(var(--wave-bob-duration, 2.5s) * 1.2) ease-in-out infinite;
}

/* 3. GPT 白龙专属：银白龙尾双轨盘绕游动 */
.dsh-ag-fx-layer .fx-dragon-aura {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 75% 50%, var(--fx-dragon-glow, rgba(216, 228, 246, 0.30)), transparent 68%);
  animation: fxPulseSoft var(--wave-bob-duration, 2.5s) ease-in-out infinite;
}
.dsh-ag-fx-layer .fx-dragon-svg {
  position: absolute;
  left: 0;
  top: 0;
  width: 200%;
  height: 100%;
  display: flex;
  animation: fxScrollX calc(var(--wave-duration, 4.8s) * 1.1) linear infinite;
}
.dsh-ag-fx-layer .fx-dragon-svg.rev {
  opacity: 0.72;
  animation: fxScrollXRev calc(var(--wave-duration, 4.8s) * 1.5) linear infinite;
}
.dsh-ag-fx-layer .fx-dragon-svg svg {
  width: 50%;
  height: 100%;
  flex-shrink: 0;
}

/* 4. 千问专属：中式青花折扇扇折光泽流转 */
.dsh-ag-fx-layer .fx-fan-wrap {
  position: absolute;
  inset: 0;
}
.dsh-ag-fx-layer .fx-fan-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform-origin: 90% 110%;
  animation: fxFanBreathe calc(var(--wave-duration, 4.8s) * 1.05) ease-in-out infinite;
}
.dsh-ag-fx-layer .fx-fan-sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(108deg, transparent 22%, var(--fx-fan-glow, rgba(214, 176, 98, 0.28)) 48%, transparent 74%);
  transform: translateX(-100%);
  animation: fxFanSheen calc(var(--wave-duration, 4.8s) * 0.95) ease-in-out infinite;
}

/* 5. 哈吉米 Gemini 专属：幻彩流星雨幕 */
.dsh-ag-fx-layer .fx-warp-aurora {
  position: absolute;
  inset: -35% -55%;
  background: linear-gradient(
    118deg,
    rgba(79, 140, 255, 0.30) 0%,
    rgba(184, 107, 255, 0.36) 24%,
    rgba(255, 114, 186, 0.32) 48%,
    rgba(70, 229, 245, 0.30) 72%,
    rgba(255, 209, 102, 0.28) 92%,
    rgba(79, 140, 255, 0.30) 100%
  );
  background-size: 260% 260%;
  animation: fxGalaxyFlow calc(var(--wave-duration, 4.8s) * 0.78) linear infinite;
}
.dsh-ag-fx-layer .fx-mshower-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.dsh-ag-fx-layer .fx-mini-meteor {
  animation: fxMiniMeteor calc(var(--wave-duration, 4.8s) * 0.52) cubic-bezier(0.2, 0.7, 0.3, 1) infinite;
  opacity: 0;
}

/* 静止档位下暂停所有动效 */
html[data-painted-realm-wave="off"] .dsh-ag-mesh,
html[data-painted-realm-wave="off"] .dsh-ag-backdrop *,
html[data-painted-realm-wave="off"] .dsh-ag-fx-layer *,
html[data-painted-realm-wave="off"] .dsh-ag-hero-mascot-btn {
  animation-play-state: paused !important;
}

/* 输入框、菜单与卡片的顺滑超椭圆润色 */
html[data-painted-realm-active="1"] [data-composer-card] {
  border-radius: var(--dsw-radius-xl, 24px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  backdrop-filter: blur(16px) saturate(1.1);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

html[data-painted-realm-active="1"] :where([role="treeitem"], [role="menuitem"], [role="option"]) {
  border-radius: var(--dsw-radius-sm, 12px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
}

html[data-painted-realm-active="1"] :where(.md-code-block, [data-action-card]) {
  border-radius: var(--dsw-radius-md, 16px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
}

html[data-painted-realm-active="1"] :where([role="menu"], [role="dialog"]) {
  border-radius: var(--dsw-radius-lg, 20px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
}

/* 仅首页显示的轻巧可点吉祥物（92px 紧凑比例，随输入框右上角自适应防遮挡） */
.dsh-ag-hero-mascot-layer {
  position: absolute;
  z-index: 12;
  pointer-events: none;
  width: 92px;
  height: 92px;
  transition: opacity 0.2s ease;
}

.dsh-ag-hero-mascot-btn {
  width: 100%;
  height: 100%;
  padding: 0;
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  outline: none;
  pointer-events: auto;
  cursor: pointer;
  display: block;
  filter: drop-shadow(0 4px 10px rgba(18, 32, 68, 0.13));
  animation: dshAgMascotFloat 3.8s ease-in-out infinite;
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}

.dsh-ag-hero-mascot-btn:hover {
  transform: translateY(-3px) scale(1.05);
}

.dsh-ag-hero-mascot-btn:active {
  transform: scale(0.95);
}

.dsh-ag-hero-mascot-btn img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
  transition: filter 0.22s ease;
}

/* 夜间模式下吉祥物柔光融合：压低刺眼白昼高光，投影化作主题夜色环境光 */
body[data-ds-dark-theme] .dsh-ag-hero-mascot-btn {
  filter: drop-shadow(0 8px 18px var(--wave-glow, rgba(8, 16, 36, 0.58)));
}
body[data-ds-dark-theme] .dsh-ag-hero-mascot-btn img {
  filter: brightness(0.76) saturate(0.92) contrast(1.03);
}
body[data-ds-dark-theme] .dsh-ag-hero-mascot-btn:hover img {
  filter: brightness(0.92) saturate(0.96) contrast(1.02);
}

/* 悬停吉祥物右上角淡出的极简收起小按钮 */
.dsh-ag-mascot-hide-btn {
  position: absolute;
  top: 2px;
  right: 2px;
  z-index: 2;
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.86);
  box-shadow: 0 2px 8px rgba(10, 18, 36, 0.16);
  transition: opacity 0.16s ease, transform 0.16s ease, color 0.14s ease, border-color 0.14s ease;
}

.dsh-ag-hero-mascot-layer:hover .dsh-ag-mascot-hide-btn,
.dsh-ag-mascot-hide-btn:focus-visible {
  opacity: 0.92;
  pointer-events: auto;
  transform: scale(1);
}

.dsh-ag-mascot-hide-btn:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
}

/* 收起吉祥物及对话页常驻输入框右上角的极轻巧半透明主题微标（position: absolute !important 防止被父舞台规则顶掉） */
.dsh-ag-mascot-dock {
  position: absolute !important;
  z-index: 20;
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-brand-primary);
  display: grid;
  place-items: center;
  cursor: pointer;
  pointer-events: auto;
  opacity: 0.52;
  box-shadow: 0 2px 10px rgba(10, 18, 36, 0.14);
  transition: opacity 0.18s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s ease;
}

.dsh-ag-mascot-dock:hover,
.dsh-ag-mascot-dock:focus-visible {
  opacity: 1;
  transform: translateY(-1px) scale(1.06);
  border-color: var(--dsw-alias-border-selected);
}

.dsh-ag-mascot-dock:active {
  transform: scale(0.94);
}

/* ============== 对话风格（画境 vs 原版）严格隔离：切至「原版」时立即 100% 回归 DSH 原生字体与无框排版 ============== */
html[data-painted-realm-active="1"] {
  --dsh-ag-ui-font: "DSH AG Inter", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --dsh-ag-serif-font: "DSH AG Noto Serif", Georgia, "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --dsh-ag-mono-font: "DSH AG JetBrains Mono", "Cascadia Code", "Cascadia Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", monospace;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] {
  --dsw-font-family: var(--dsh-ag-ui-font);
  --ds-font-family-code: var(--dsh-ag-mono-font);
}

/* 在 body 上读取继承自 html 的 --dsh-code-font-size（避免 html 自引用循环），为代码块提供舒适保底字号 */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] body {
  --dsh-ag-effective-code-size: max(13px, var(--dsh-code-font-size, 11px));
  --dsh-ag-effective-code-lh: calc(var(--dsh-ag-effective-code-size) * 1.62);
  --dsh-ag-effective-code-small-size: max(12.5px, var(--dsh-code-font-size, 11px));
  --dsh-ag-effective-code-small-lh: calc(var(--dsh-ag-effective-code-small-size) * 1.54);
  --dsw-font-markdown-code-block: var(--dsh-ag-effective-code-size) / var(--dsh-ag-effective-code-lh) var(--ds-font-family-code);
  --dsw-font-markdown-code-block-font-size: var(--dsh-ag-effective-code-size);
  --dsw-font-markdown-code-block-line-height: var(--dsh-ag-effective-code-lh);
  --dsw-font-markdown-code-block-small: var(--dsh-ag-effective-code-small-size) / var(--dsh-ag-effective-code-small-lh) var(--ds-font-family-code);
  --dsw-font-markdown-code-block-small-font-size: var(--dsh-ag-effective-code-small-size);
  --dsw-font-markdown-code-block-small-line-height: var(--dsh-ag-effective-code-small-lh);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] .md-code-block {
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-border-l2) 72%, transparent);
}

/* 1. 用户聊天气泡（画境模式：干净纯粹低饱和主题纸感/夜色琉璃块） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-message-bubble] {
  background: var(--dsw-specific-bubble) !important;
  border: 1px solid var(--dsh-ag-bubble-border, var(--dsw-alias-border-l2)) !important;
  border-radius: var(--dsw-radius-lg, 16px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.045) !important;
  font-family: var(--dsh-ag-ui-font) !important;
  line-height: 1.62;
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] body[data-ds-dark-theme] [data-message-bubble] {
  box-shadow: 0 3px 14px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
}

/* 青釉日间用户气泡采用烟雨黛蓝（#314A6B）+ 暖白字，局部锁定文字令牌防止宣纸浅色模式将其染暗（仅画境排版） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"][data-painted-realm-theme="qwen"] body:not([data-ds-dark-theme]) [data-message-bubble] {
  --dsw-alias-label-primary: #F8F9FB;
  --dsw-alias-label-secondary: #D8E4F2;
  color: #F8F9FB !important;
  box-shadow: 0 4px 16px rgba(15, 28, 52, 0.22), inset 0 1px 0 rgba(205, 220, 238, 0.22) !important;
}
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"][data-painted-realm-theme="qwen"] body:not([data-ds-dark-theme]) [data-message-bubble] a[href] {
  color: #F5DCA0 !important;
  text-decoration-color: rgba(245, 220, 160, 0.55) !important;
}
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"][data-painted-realm-theme="qwen"] body:not([data-ds-dark-theme]) [data-message-bubble] code {
  background: rgba(255, 255, 255, 0.14) !important;
  color: #FFFFFF !important;
}

/* 2. Agent 思考气泡（思考一条框一条，轻雾云朵感；解除折叠态 24px size containment 防文字裁切；严格排除 [hidden]） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-variant="think"]:not([hidden]):not(:empty) {
  background: var(--dsh-ag-think-bubble-bg, rgba(242, 246, 252, 0.64)) !important;
  border: 1px solid var(--dsh-ag-think-bubble-border, var(--dsw-alias-border-l2)) !important;
  border-left: 2.5px solid color-mix(in srgb, var(--dsh-ag-reasoning-accent, var(--dsw-alias-brand-primary)) 58%, transparent) !important;
  border-radius: var(--dsw-radius-md, 13px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  padding: 5px 12px !important;
  backdrop-filter: blur(10px) saturate(1.08);
  color: var(--dsw-alias-label-secondary);
  height: auto !important;
  min-height: calc(32px + var(--dsh-content-font-delta, 0px));
  contain: layout style !important;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.035);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-variant="think"][data-expanded] [data-disclosure-header] {
  background: transparent !important;
  border-radius: var(--dsw-radius-xs, 6px);
  padding-inline: 2px;
}

/* 3. Agent 工具调用 / 执行步骤气泡（步骤一组框一条，紧凑玻璃工程卡，严格排除 [hidden] 及空壳） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] :is(
  [data-step-process]:not([hidden]):not(:empty):has(> :not([hidden]):not(:empty)),
  [data-chat-flow-kind="tool-call"]:not([data-turn-process-member]):not([hidden]):not(:empty)
) {
  background: var(--dsh-ag-step-bubble-bg, rgba(244, 248, 254, 0.68)) !important;
  border: 1px solid var(--dsh-ag-step-bubble-border, var(--dsw-alias-border-l2)) !important;
  border-radius: var(--dsw-radius-md, 13px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  padding: 7px 12px !important;
  backdrop-filter: blur(10px) saturate(1.08);
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.04);
}

/* 若思考气泡嵌套在工具步骤卡片内部，自动轻量化避免堆叠厚重感 */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-step-process] [data-variant="think"] {
  box-shadow: none;
  margin-block: 2px;
}

/* 彻底消灭 DSH hidden="until-found" 与已完成折叠组残留的扁扁空框（保留 Ctrl+F 折叠搜寻能力但将外壳背景/边框/内边距完全归零） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] :is(
  [data-step-process],
  [data-variant="think"],
  [data-chat-flow-kind="tool-call"]
)[hidden],
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [hidden] :is(
  [data-step-process],
  [data-variant="think"],
  [data-chat-flow-kind="tool-call"]
),
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-step-process][data-group-expanded-mode]:not(:has([data-step-process-content] > :not([hidden]):not(:empty))) {
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
  margin: 0 !important;
  min-height: 0 !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
}

/* 5. Claude 韵味混排字体与正文细节（仅画境风格生效：西文 Noto Serif 衬线 + 中文无锯齿现代黑体） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] {
  line-height: 1.74;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(p, li, blockquote, h1, h2, h3, h4) {
  font-family: var(--dsh-ag-serif-font) !important;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(h1, h2, h3, h4) {
  letter-spacing: -0.01em;
  color: var(--dsw-alias-label-primary);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(h1, h2, h3) {
  font-weight: 500;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-phase="hero"] :has([data-dsh-ag-hero-mark="1"]) + span > span:first-child {
  font-family: var(--dsh-ag-serif-font) !important;
  font-weight: 400;
  letter-spacing: 0.01em;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] h2 {
  padding-bottom: 4px;
  border-bottom: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 78%, transparent);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] h3 {
  color: var(--dsw-alias-brand-text, var(--dsw-alias-label-primary));
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] strong {
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] hr {
  border: none;
  height: 1px;
  margin: 14px 0;
  background: linear-gradient(90deg, transparent, var(--dsw-alias-border-l2) 18%, var(--dsw-alias-border-l2) 82%, transparent);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(ul, ol) > li::marker {
  color: color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, var(--dsw-alias-label-secondary));
  font-weight: 600;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] blockquote {
  border-left: 2.5px solid var(--dsw-alias-brand-primary);
  background: var(--dsh-ag-reasoning-bg, transparent);
  padding: 6px 12px;
  margin: 6px 0;
  border-radius: 0 var(--dsw-radius-sm, 8px) var(--dsw-radius-sm, 8px) 0;
  color: var(--dsw-alias-label-secondary);
}

/* 超链接 / 网址全面美化：主题品牌链接色 + 精致半透明细下划线 + 悬停主题柔和底衬 */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] :is([data-chat-group-part="response"], [data-chat-group-part="reasoning"], [data-message-bubble], [data-variant="think"]) a[href] {
  color: var(--dsw-alias-link) !important;
  text-decoration: underline !important;
  text-decoration-thickness: 1px !important;
  text-underline-offset: 3px !important;
  text-decoration-color: color-mix(in srgb, var(--dsw-alias-link) 38%, transparent) !important;
  border-radius: 4px;
  padding: 0 2px;
  margin: 0 -2px;
  transition: color 0.15s ease, background-color 0.15s ease, text-decoration-color 0.15s ease;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] :is([data-chat-group-part="response"], [data-chat-group-part="reasoning"], [data-message-bubble], [data-variant="think"]) a[href]:hover {
  background-color: var(--dsh-ag-link-hover-bg, rgba(30, 96, 145, 0.10));
  text-decoration-color: var(--dsw-alias-link) !important;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :not(pre) > code {
  font-family: var(--dsh-ag-mono-font) !important;
  font-size: 0.89em;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--dsw-alias-markdown-inline-code);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-border-l2) 70%, transparent);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(code, pre, kbd, samp) {
  font-family: var(--dsh-ag-mono-font) !important;
  font-variant-numeric: tabular-nums;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is([data-code-block-banner], button) {
  font-family: var(--dsh-ag-ui-font) !important;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] table {
  border-color: var(--dsw-alias-border-l2);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] th {
  background: var(--dsh-ag-reasoning-bg, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-label-primary);
}

/* 6. 「深度求索中，用时 X 秒 …」运行态胶囊重塑（画境模式为渐隐细光丝 + 主题微光胶囊；原版模式还原原生样式但保持主题色令牌） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-running] > span[aria-hidden="true"]:first-of-type {
  background: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent) 18%,
    color-mix(in srgb, var(--dsw-alias-border-l2) 55%, transparent) 60%,
    transparent 100%
  ) !important;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-running] > span:last-of-type {
  padding: 0 12px 0 9px !important;
  border-radius: 999px !important;
  background: var(--dsh-ag-running-pill-bg, rgba(30, 96, 145, 0.08)) !important;
  border: 1px solid var(--dsh-ag-running-pill-border, rgba(30, 96, 145, 0.22)) !important;
  box-shadow: 0 2px 10px var(--wave-glow, rgba(30, 96, 145, 0.08)) !important;
  backdrop-filter: blur(8px);
  font-weight: 500;
  letter-spacing: 0.01em;
}

/* 7. 工具调用与代码块栏：等宽数字对齐 + 细腻主题框线 */
html[data-painted-realm-active="1"] :is([data-turn-process], [data-turn-process-tool-calls]) {
  font-variant-numeric: tabular-nums;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-code-block-banner] {
  font-family: var(--dsh-ag-ui-font);
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}

/* ============== 右键吉祥物快捷换肤浮层 ============== */
.dsh-ag-quick-popover {
  position: fixed;
  z-index: 1200;
  width: 328px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 24px);
  overflow-y: auto;
  padding: 12px;
  border-radius: var(--dsw-radius-lg, 18px);
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-3));
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: 0 18px 42px rgba(8, 16, 40, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.08) inset;
  backdrop-filter: blur(18px) saturate(1.2);
  color: var(--dsw-alias-label-primary);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: inherit;
  animation: dshAgPopIn 0.16s cubic-bezier(0.22, 1, 0.36, 1);
}

.dsh-ag-qp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
}

.dsh-ag-qp-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 700;
  min-width: 0;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-ag-qp-head-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  flex-wrap: nowrap;
}

.dsh-ag-qp-iconbtn {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-xs, 6px);
  height: 24px;
  padding: 0 8px;
  font-size: 11px;
  font-weight: 600;
  font-family: inherit;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-ag-qp-iconbtn:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
}

.dsh-ag-qp-iconbtn.is-active {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  border-color: transparent;
}

.dsh-ag-qp-gear {
  display: inline-flex;
  align-items: center;
}

/* 快捷浮层 → 完整设置模态 */
.dsh-ag-fsm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(6, 12, 28, 0.42);
  animation: dshAgPopIn 0.16s cubic-bezier(0.22, 1, 0.36, 1);
}

.dsh-ag-fsm {
  width: min(840px, 100%);
  max-height: calc(100vh - 48px);
  display: flex;
  flex-direction: column;
  border-radius: var(--dsw-radius-lg, 18px);
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-3));
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: 0 24px 64px rgba(8, 16, 40, 0.34);
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
}

.dsh-ag-fsm-head {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}

.dsh-ag-fsm-title {
  font-size: 13px;
  font-weight: 700;
}

.dsh-ag-fsm-body {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 14px 16px 20px;
}

/* 极简日间 / 夜间双图标分段切换开关 */
.dsh-ag-mode-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  height: 24px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  flex-shrink: 0;
}

.dsh-ag-mode-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  width: 24px;
  height: 18px;
  border-radius: 999px;
  padding: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.14s ease, color 0.14s ease;
}

.dsh-ag-mode-btn:hover {
  color: var(--dsw-alias-label-primary);
}

.dsh-ag-mode-btn.is-active {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}

.dsh-ag-qp-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dsh-ag-qp-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dsh-ag-qp-themes {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 5px;
}

.dsh-ag-qp-girl {
  appearance: none;
  border: 1.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-sm, 10px);
  padding: 5px 2px 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.12s ease, border-color 0.12s ease, background 0.12s ease;
}

.dsh-ag-qp-girl:hover {
  border-color: var(--dsw-alias-border-selected);
  color: var(--dsw-alias-label-primary);
  transform: translateY(-1px);
}

.dsh-ag-qp-girl.is-active {
  border-color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-layer-2));
  color: var(--dsw-alias-label-primary);
  font-weight: 700;
}

.dsh-ag-qp-girl-av {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  padding: 2px;
  display: grid;
  place-items: center;
}

.dsh-ag-qp-girl-av img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.dsh-ag-qp-girl-name {
  font-size: 10.5px;
  line-height: 1.1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.dsh-ag-qp-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.dsh-ag-qp-chip {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-xs, 7px);
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.12s ease;
}

.dsh-ag-qp-chip:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
}

.dsh-ag-qp-chip.is-active {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  border-color: transparent;
  font-weight: 600;
}

.dsh-ag-qp-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

/* 品牌槽位图标 */
.dsh-ag-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-brand-primary);
  line-height: 0;
}

/* 设置页面板样式（全部采用 --dsw-* 原生令牌） */
.dsh-ag-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 4px 2px 24px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ag-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--dsw-radius-lg, 16px);
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-ag-banner-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.dsh-ag-banner-badge {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
}

.dsh-ag-banner-title {
  font-size: 14.5px;
  font-weight: 700;
  margin: 0;
}

.dsh-ag-banner-sub {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  margin: 2px 0 0;
}

.dsh-ag-banner-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.dsh-ag-btn {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  border-radius: var(--dsw-radius-sm, 8px);
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.dsh-ag-btn:hover {
  border-color: var(--dsw-alias-border-selected);
  background: var(--dsw-alias-card-fill-hover);
}

.dsh-ag-btn.is-primary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  border-color: transparent;
}

.dsh-ag-btn.is-primary:hover {
  background: var(--dsw-alias-button-primary-hover);
}

.dsh-ag-section {
  padding: 14px 16px;
  border-radius: var(--dsw-radius-lg, 16px);
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dsh-ag-section-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--dsw-alias-label-primary);
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dsh-ag-section-hint {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--dsw-alias-label-tertiary);
}

/* 支持作者区块：低调一行，不抢设置页其它控件 */
.dsh-ag-support-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ag-support-link {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 15px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  color: var(--dsw-alias-brand-text, var(--dsw-alias-brand-primary));
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  transition: background 0.18s ease, border-color 0.18s ease;
}

.dsh-ag-support-link:hover {
  background: var(--dsw-alias-bg-layer-3);
  border-color: var(--dsw-alias-brand-primary);
}

.dsh-ag-support-note {
  margin: 0;
  font-size: 11px;
  line-height: 1.65;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ag-theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 10px;
}

.dsh-ag-theme-card {
  appearance: none;
  text-align: left;
  padding: 10px 11px;
  border-radius: var(--dsw-radius-md, 12px);
  border: 1.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
}

.dsh-ag-theme-card:hover {
  border-color: var(--dsw-alias-border-selected);
  transform: translateY(-1px);
}

.dsh-ag-theme-card.is-active {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);
}

.dsh-ag-theme-avatar {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  padding: 3px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
}

.dsh-ag-theme-avatar img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.dsh-ag-theme-meta {
  min-width: 0;
  flex: 1;
}

.dsh-ag-theme-name {
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-ag-theme-fx {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  margin-top: 2px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.dsh-ag-seg {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-ag-chip {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-sm, 8px);
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.14s ease;
}

.dsh-ag-chip:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
}

.dsh-ag-chip.is-active {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  border-color: transparent;
  font-weight: 600;
}

.dsh-ag-sliders {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-ag-slider-row {
  display: grid;
  grid-template-columns: 92px 1fr 52px;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
}

.dsh-ag-slider-row input[type="range"] {
  width: 100%;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}

.dsh-ag-slider-val {
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-brand-text, var(--dsw-alias-brand-primary));
  font-weight: 600;
}

.dsh-ag-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-ag-switch-desc {
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  margin-top: 2px;
}

/* 动画关键帧（背景 SVG + 5 套会话激活特效 + 吉祥物） */
@keyframes dshAgMascotFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
@keyframes dshAgPopIn {
  from { opacity: 0; transform: translateY(4px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes artMeshBreathe {
  0%, 100% { transform: scale(1) translate3d(0, 0, 0); }
  50% { transform: scale(1.035) translate3d(0.8%, -0.8%, 0); }
}
@keyframes artLanternSway {
  0%, 100% { transform: rotate(-2.2deg); }
  50% { transform: rotate(2.4deg); }
}
@keyframes artTwinkle {
  0%, 100% { opacity: 0.32; }
  50% { opacity: 0.96; }
}
@keyframes artSilkDrift {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(10px, -6px, 0); }
}
@keyframes artMeteorLong {
  0% { transform: translate3d(40px, -24px, 0); opacity: 0; }
  6% { opacity: 0.95; }
  28% { transform: translate3d(-290px, 168px, 0); opacity: 0; }
  100% { transform: translate3d(-290px, 168px, 0); opacity: 0; }
}
@keyframes artDriftSlow {
  0%, 100% { transform: translateY(0px) translateX(0px); }
  50% { transform: translateY(-5px) translateX(6px); }
}
@keyframes artSpinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes artWaveGlide {
  0%, 100% { transform: translateX(0px) translateY(0px); }
  50% { transform: translateX(18px) translateY(-4px); }
}
@keyframes artRayBreathe {
  0%, 100% { opacity: 0.48; }
  50% { opacity: 0.92; }
}
@keyframes artWhaleFloat {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-9px) rotate(-0.8deg); }
}
@keyframes artRippleExpand {
  0% { transform: scale(0.45); opacity: 0.72; }
  100% { transform: scale(1.45); opacity: 0; }
}
@keyframes artMeteorShoot {
  0% { transform: translate(0px, 0px); opacity: 0; }
  8% { opacity: 0.95; }
  32% { transform: translate(-220px, 128px); opacity: 0; }
  100% { transform: translate(-220px, 128px); opacity: 0; }
}
@keyframes artDustRise {
  0%, 100% { transform: translateY(6px); opacity: 0.35; }
  50% { transform: translateY(-12px); opacity: 0.88; }
}
@keyframes shoreRipple {
  0%, 100% { transform: translateY(0px) translateX(0px); }
  50% { transform: translateY(-6px) translateX(8px); }
}

@keyframes fxScrollX {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes fxScrollXRev {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}
@keyframes fxBob {
  0%, 100% { transform: translateY(1px); }
  50% { transform: translateY(-2px); }
}
@keyframes fxSunSweep {
  0% { left: -55%; opacity: 0.35; }
  50% { opacity: 1; }
  100% { left: 118%; opacity: 0.35; }
}
@keyframes fxPulseSoft {
  0%, 100% { opacity: 0.62; }
  50% { opacity: 1; }
}
@keyframes fxFanBreathe {
  0%, 100% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(1.035) rotate(-1.6deg); }
}
@keyframes fxFanSheen {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(120%); }
}
@keyframes fxMiniMeteor {
  0% { transform: translate3d(38px, -18px, 0); opacity: 0; }
  12% { opacity: 1; }
  70% { transform: translate3d(-128px, 46px, 0); opacity: 0; }
  100% { transform: translate3d(-128px, 46px, 0); opacity: 0; }
}
@keyframes fxGalaxyFlow {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}
`;
  }

  function usesPaperLightVariant(theme, cfg) {
    return Boolean(
      theme &&
      theme.tokenOverridesPaper &&
      (cfg.bgStyle === 'anime' || cfg.bgStyle === 'pixel')
    );
  }

  function buildDynamicVarsCss(cfg, dark) {
    const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
    const mode = dark
      ? 'dark'
      : (usesPaperLightVariant(theme, cfg) && theme.sceneVars.lightPaper ? 'lightPaper' : 'light');
    const sceneVars = theme.sceneVars[mode] || {};
    const lines = [];

    for (const [k, v] of Object.entries(sceneVars)) {
      lines.push(`  ${k}: ${v};`);
    }

    for (const [k, base] of Object.entries(THEME_DATA.baseRadii)) {
      lines.push(`  --dsw-radius-${k}: ${Math.round(base * cfg.radiusScale)}px;`);
    }

    lines.push(`  --dsh-windows-content-radius: ${Math.round(14 * cfg.radiusScale)}px;`);
    lines.push(`  --dsh-ag-corner-shape: superellipse(${cfg.cornerExp.toFixed(2)});`);
    lines.push(`  --dsw-corner-shape: superellipse(${cfg.cornerExp.toFixed(2)});`);
    lines.push(`  --dsh-ag-opacity: ${cfg.beachOpacity.toFixed(2)};`);

    const glassPct = Math.round(cfg.sidebarGlassOpacity * 100);
    const glassDarkPct = Math.round(Math.max(0, cfg.sidebarGlassOpacity * 0.92) * 100);
    const glassBorderPct = Math.round(Math.min(0.85, 0.18 + cfg.sidebarGlassOpacity * 0.75) * 100);
    const glassLightShadow = (0.03 + cfg.sidebarGlassOpacity * 0.16).toFixed(3);
    const glassDarkShadow = (0.10 + cfg.sidebarGlassOpacity * 0.44).toFixed(3);
    lines.push(`  --dsh-ag-sidebar-glass-alpha: ${glassPct}%;`);
    lines.push(`  --dsh-ag-sidebar-glass-alpha-dark: ${glassDarkPct}%;`);
    lines.push(`  --dsh-ag-sidebar-glass-blur: ${cfg.sidebarGlassBlur}px;`);
    lines.push(`  --dsh-ag-sidebar-glass-border-alpha: ${glassBorderPct}%;`);
    lines.push(`  --dsh-ag-sidebar-glass-shadow-light: rgba(15, 23, 42, ${glassLightShadow});`);
    lines.push(`  --dsh-ag-sidebar-glass-shadow-dark: rgba(0, 0, 0, ${glassDarkShadow});`);

    const waveDuration = cfg.wave === 'lively' ? '4.8s' : cfg.wave === 'gentle' ? '9.2s' : '0s';
    const bobDuration = cfg.wave === 'lively' ? '2.5s' : cfg.wave === 'gentle' ? '4.5s' : '0s';
    lines.push(`  --wave-duration: ${waveDuration};`);
    lines.push(`  --wave-bob-duration: ${bobDuration};`);

    return `html[data-painted-realm-active="1"] {\n${lines.join('\n')}\n}\n`;
  }

  function createConfigStore() {
    let config = (() => {
      try {
        if (typeof localStorage !== 'undefined') {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) return normalizeConfig(JSON.parse(raw));
        }
      } catch {
        // ignore storage failure
      }
      return normalizeConfig(DEFAULT_CONFIG);
    })();

    const listeners = new Set();
    let saveTimer = null;

    function notify() {
      for (const fn of listeners) {
        try {
          fn(config);
        } catch {
          // ignore subscriber error
        }
      }
    }

    function persistLocal(next) {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        }
      } catch {
        // ignore storage quota errors
      }
    }

    function pushRemote(next) {
      if (typeof fetch !== 'function') return;
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveTimer = null;
        fetch(apiUrl('config'), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(next),
        }).catch(() => {});
      }, 220);
    }

    function setConfig(patchOrUpdater) {
      const patch = typeof patchOrUpdater === 'function' ? patchOrUpdater(config) : patchOrUpdater;
      config = normalizeConfig({ ...config, ...patch });
      persistLocal(config);
      pushRemote(config);
      notify();
      return config;
    }

    function resetConfig() {
      config = normalizeConfig(DEFAULT_CONFIG);
      persistLocal(config);
      pushRemote(config);
      notify();
      return config;
    }

    async function hydrateFromHost() {
      if (typeof fetch !== 'function') return;
      try {
        const res = await fetch(apiUrl('config'), { method: 'GET' });
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.ok && data.config) {
          config = normalizeConfig({ ...config, ...data.config });
          persistLocal(config);
          notify();
        }
      } catch {
        // host route unavailable in mock/offline tests
      }
    }

    function subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }

    function getSnapshot() {
      return config;
    }

    function dispose() {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      listeners.clear();
    }

    return { getSnapshot, setConfig, resetConfig, subscribe, hydrateFromHost, dispose };
  }

  function createThemeEmitter() {
    let dark = isHostDark();
    const listeners = new Set();

    function refresh() {
      const next = isHostDark();
      if (next !== dark) {
        dark = next;
        for (const fn of listeners) {
          try {
            fn(dark);
          } catch {
            // ignore
          }
        }
      }
    }

    function subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }

    function getSnapshot() {
      return dark;
    }

    return { getSnapshot, refresh, subscribe };
  }

  function resizeSvg(svgMarkup, size) {
    return svgMarkup.replace(/width="24"\s+height="24"/, `width="${size}" height="${size}"`);
  }

  const ART_THEME_META = {
    deepseek: { name: '海屿', note: 'DeepSeek', fxShort: '海浪' },
    claude: { name: '晨曦', note: 'Claude', fxShort: '晨光' },
    gpt: { name: '云穹', note: 'GPT', fxShort: '银纹' },
    qwen: { name: '青釉', note: '千问', fxShort: '折扇' },
    gemini: { name: '星穹', note: 'Gemini', fxShort: '流星' },
  };

  const BG_STYLE_OPTS = [
    { id: 'minimal', label: '极简' },
    { id: 'vector', label: '几何' },
    { id: 'anime', label: '插画' },
    { id: 'pixel', label: '像素' },
  ];

  const SIDEBAR_GLASS_OPTS = [
    { id: 'floating', label: '悬浮卡', hint: '四周留白圆角浮卡' },
    { id: 'docked', label: '贴边栏', hint: '紧贴左缘通栏形态' },
  ];

  const READING_VEIL_OPTS = [
    { id: 'none', label: '原生', hint: '100% 原图裸字 · 完全不处理' },
    { id: 'veil', label: '轻纱', hint: '对话区整面均匀柔光薄纱' },
    { id: 'blur', label: '景深', hint: '对话背景大光圈光学虚化' },
    { id: 'mist', label: '柔雾', hint: '轻微景深虚化 + 轻薄柔纱' },
    { id: 'halo', label: '描边', hint: '不动背景 · 纯文字柔光托底' },
    { id: 'bubble', label: '气泡', hint: '主题微润釉色 Agent 正文气泡' },
  ];

  const SIDEBAR_GLASS_PRESETS = [
    { id: 'clear', label: '全透明', opacity: 0, blur: 0, hint: '纯粹无界 · 0% 浓度 / 0px 模糊' },
    { id: 'crystal', label: '水晶清透', opacity: 0.18, blur: 6, hint: '清透看画 · 浓度 18% / 模糊 6px' },
    { id: 'balanced', label: '轻雾磨砂', opacity: 0.48, blur: 16, hint: '平衡质感 · 浓度 48% / 模糊 16px' },
    { id: 'frosted', label: '浓雾专注', opacity: 0.72, blur: 26, hint: '柔和护眼 · 浓度 72% / 模糊 26px' },
  ];

  function getActiveGlassPresetId(cfg) {
    if (cfg.sidebarGlassOpacity <= 0.001 && Math.round(cfg.sidebarGlassBlur) === 0) return 'clear';
    const hit = SIDEBAR_GLASS_PRESETS.find(
      (p) => Math.abs(cfg.sidebarGlassOpacity - p.opacity) < 0.015 && Math.round(cfg.sidebarGlassBlur) === p.blur,
    );
    return hit ? hit.id : '';
  }

  const CHAT_STYLE_OPTS = [
    { id: 'curated', label: '画境', hint: '优化字体与对话样式' },
    { id: 'native', label: '原版', hint: 'DSH 系统默认排版' },
  ];

  const SUN_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  const MOON_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function createComponents(React, ReactDOM, store, darkEmitter, onSetHostTheme) {
    const { createElement: h, Fragment, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } = React;
    const createPortal = ReactDOM && typeof ReactDOM.createPortal === 'function' ? ReactDOM.createPortal : null;

    // 齿轮图标：虚线齿圈 + 中心圆，与浮层其它图标的 1.75 描边风格保持一致
    const GEAR_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="7.6" stroke-dasharray="2.4 3.4"/></svg>';

    // 肥宅快乐水图标：吸管冷饮杯 + 碳酸气泡
    const COLA_ICON_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 2.5L12.6 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14.5 2.5L17.5 3.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6.5 7H17.5L16.1 20.2C16 21 15.3 21.5 14.5 21.5H9.5C8.7 21.5 8 21 7.9 20.2L6.5 7Z" fill="rgba(230,46,45,0.14)" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M5.5 7H18.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 12.2H16.4L15.8 17.2H8.2L7.6 12.2Z" fill="#E62E2D" opacity="0.88"/><circle cx="10.4" cy="9.8" r="0.85" fill="currentColor"/><circle cx="13.8" cy="10.2" r="0.7" fill="currentColor"/></svg>';

    function DayNightSwitch({ dark, onSetMode }) {
      return h('div', {
        className: 'dsh-ag-mode-switch',
        role: 'group',
        'aria-label': '日间 / 夜间模式切换',
      }, [
        h('button', {
          key: 'light',
          type: 'button',
          className: `dsh-ag-mode-btn ${!dark ? 'is-active' : ''}`,
          onClick: () => { if (typeof onSetMode === 'function') onSetMode('light'); },
          title: '日间模式',
          'aria-label': '日间模式',
          'aria-pressed': String(!dark),
          dangerouslySetInnerHTML: { __html: SUN_ICON_SVG },
        }),
        h('button', {
          key: 'dark',
          type: 'button',
          className: `dsh-ag-mode-btn ${dark ? 'is-active' : ''}`,
          onClick: () => { if (typeof onSetMode === 'function') onSetMode('dark'); },
          title: '夜间模式',
          'aria-label': '夜间模式',
          'aria-pressed': String(dark),
          dangerouslySetInnerHTML: { __html: MOON_ICON_SVG },
        }),
      ]);
    }

    function usePluginState() {
      const cfg = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
      const dark = useSyncExternalStore(darkEmitter.subscribe, darkEmitter.getSnapshot, darkEmitter.getSnapshot);
      return { cfg, dark };
    }

    function SidebarBrandMark({ size = 20, className = '' }) {
      const { cfg } = usePluginState();
      if (!cfg.enabled) return null;
      const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      return h('span', {
        className: `dsh-ag-brand-mark ${className}`.trim(),
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: resizeSvg(theme.iconSvg, size) },
      });
    }

    function HeroBrandMark({ size = 28, className = '' }) {
      const { cfg } = usePluginState();
      if (!cfg.enabled) return null;
      const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      return h('span', {
        className: `dsh-ag-brand-mark ${className}`.trim(),
        'data-dsh-ag-hero-mark': '1',
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: resizeSvg(theme.iconSvg, size) },
      });
    }

    function QuickSwitchPopover({ isHero, anchorPos, animated, onToggleAnimated, onClose }) {
      const { cfg, dark } = usePluginState();
      const popRef = useRef(null);
      const modalRef = useRef(null);
      const [fullSettings, setFullSettings] = useState(false);
      const activeTheme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      const activeMeta = ART_THEME_META[activeTheme.id] || { name: activeTheme.name, note: '', fxShort: activeTheme.fxLabel };
      const activeChatStyleMeta = CHAT_STYLE_OPTS.find((f) => f.id === cfg.chatStyle) || CHAT_STYLE_OPTS[0];
      const activeSidebarGlassMeta = SIDEBAR_GLASS_OPTS.find((s) => s.id === cfg.sidebarGlass) || SIDEBAR_GLASS_OPTS[0];
      const activeReadingVeilMeta = READING_VEIL_OPTS.find((v) => v.id === cfg.readingVeil) || READING_VEIL_OPTS[1];
      const activeGlassPresetId = getActiveGlassPresetId(cfg);
      const activeGlassPresetMeta = SIDEBAR_GLASS_PRESETS.find((p) => p.id === activeGlassPresetId);
      const glassHint = activeGlassPresetMeta
        ? activeGlassPresetMeta.hint
        : `自定义 · 浓度 ${Math.round(cfg.sidebarGlassOpacity * 100)}% / 模糊 ${Math.round(cfg.sidebarGlassBlur)}px`;

      const waveOpts = [
        { id: 'lively', label: '灵动' },
        { id: 'gentle', label: '轻柔' },
        { id: 'off', label: '静止' },
      ];

      useEffect(() => {
        if (typeof document === 'undefined') return undefined;
        const onPointerDown = (e) => {
          const target = e.target;
          if (!target) return;
          if (popRef.current && popRef.current.contains(target)) return;
          if (modalRef.current && modalRef.current.contains(target)) return;
          if (target.closest && (
            target.closest('[data-painted-realm-hero-mascot="true"]') ||
            target.closest('[data-painted-realm-mascot-dock="true"]')
          )) return;
          onClose();
        };
        const onKeyDown = (e) => {
          if (e.key === 'Escape') {
            if (fullSettings) setFullSettings(false);
            else onClose();
          }
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown, true);
        };
      }, [onClose, fullSettings]);

      const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
      const popW = 328;
      const popH = Math.min(500, vh - 24);
      const left = Math.max(12, Math.min(vw - popW - 12, anchorPos.left - popW + 32));
      const top = anchorPos.top > popH + 24
        ? Math.max(12, anchorPos.top - popH - 10)
        : Math.max(12, Math.min(vh - popH - 12, anchorPos.bottom + 8));

      const content = h('div', {
        ref: popRef,
        className: 'dsh-ag-quick-popover',
        'data-painted-realm-quick-popover': 'true',
        role: 'dialog',
        'aria-label': `${activeMeta.name} 主题与画风设置`,
        style: { left: `${Math.round(left)}px`, top: `${Math.round(top)}px` },
      }, [
        h('div', { key: 'head', className: 'dsh-ag-qp-head' }, [
          h('div', { key: 't', className: 'dsh-ag-qp-title' }, [
            h('span', {
              key: 'ico',
              className: 'dsh-ag-brand-mark',
              dangerouslySetInnerHTML: { __html: resizeSvg(activeTheme.iconSvg, 15) },
            }),
            h('span', { key: 'nm' }, activeMeta.name),
          ]),
          h('div', { key: 'act', className: 'dsh-ag-qp-head-actions' }, [
            h(DayNightSwitch, {
              key: 'mode',
              dark,
              onSetMode: onSetHostTheme,
            }),
            isHero && cfg.showHeroMascot
              ? h('button', {
                  key: 'gif',
                  type: 'button',
                  className: `dsh-ag-qp-iconbtn ${animated ? 'is-active' : ''}`,
                  onClick: onToggleAnimated,
                  title: '切换静态 / 动态',
                }, animated ? '动态' : '静态')
              : null,
            isHero
              ? h('button', {
                  key: 'mascot-vis',
                  type: 'button',
                  className: 'dsh-ag-qp-iconbtn',
                  onClick: () => store.setConfig({ showHeroMascot: !cfg.showHeroMascot }),
                  title: cfg.showHeroMascot ? '收起吉祥物（专注办公）' : '召回吉祥物',
                }, cfg.showHeroMascot ? '收起' : '召回')
              : null,
            h('button', {
              key: 'gear',
              type: 'button',
              className: 'dsh-ag-qp-iconbtn',
              onClick: () => setFullSettings(true),
              title: '打开完整设置',
              'aria-label': '打开完整设置',
            }, h('span', {
              className: 'dsh-ag-qp-gear',
              dangerouslySetInnerHTML: { __html: GEAR_ICON_SVG },
            })),
            h('button', {
              key: 'close',
              type: 'button',
              className: 'dsh-ag-qp-iconbtn',
              onClick: onClose,
              'aria-label': '关闭浮层',
            }, '×'),
          ]),
        ]),

        h('div', { key: 'themes', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '主题'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, activeMeta.fxShort),
          ]),
          h('div', { key: 'grid', className: 'dsh-ag-qp-themes' },
            Object.values(THEME_DATA.themes).map((t) => {
              const meta = ART_THEME_META[t.id] || { name: t.shortName || t.name, note: '' };
              return h('button', {
                key: t.id,
                type: 'button',
                className: `dsh-ag-qp-girl ${cfg.theme === t.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ theme: t.id, enabled: true }),
                title: meta.note ? `${meta.name} · ${meta.note}` : meta.name,
              }, [
                h('span', {
                  key: 'av',
                  className: 'dsh-ag-qp-girl-av',
                  style: { background: t.badgeGrad },
                }, h('img', { src: assetUrl(`mascots/${t.id}-chan.webp`), alt: meta.name })),
                h('span', { key: 'nm', className: 'dsh-ag-qp-girl-name' }, meta.name),
              ]);
            }),
          ),
        ]),

        h('div', { key: 'bg', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, '画风'),
          h('div', { key: 'chips', className: 'dsh-ag-qp-chips' },
            BG_STYLE_OPTS.map((s) =>
              h('button', {
                key: s.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.bgStyle === s.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ bgStyle: s.id, enabled: true }),
              }, s.label),
            ),
          ),
        ]),

        h('div', { key: 'sidebarGlass', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '侧边栏样式'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, activeSidebarGlassMeta.hint),
          ]),
          h('div', { key: 'chips', className: 'dsh-ag-qp-chips' },
            SIDEBAR_GLASS_OPTS.map((s) =>
              h('button', {
                key: s.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.sidebarGlass === s.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ sidebarGlass: s.id, enabled: true }),
                title: s.hint,
              }, s.label),
            ),
          ),
        ]),

        h('div', { key: 'glassPreset', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '侧边栏磨砂质感'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, glassHint),
          ]),
          h('div', { key: 'presets', className: 'dsh-ag-qp-chips' },
            SIDEBAR_GLASS_PRESETS.map((p) =>
              h('button', {
                key: p.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${activeGlassPresetId === p.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({
                  sidebarGlassOpacity: p.opacity,
                  sidebarGlassBlur: p.blur,
                  enabled: true,
                }),
                title: p.hint,
              }, p.label),
            ),
          ),
        ]),

        h('div', { key: 'readingVeil', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '对话背景'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, activeReadingVeilMeta.hint),
          ]),
          h('div', { key: 'chips', className: 'dsh-ag-qp-chips' },
            READING_VEIL_OPTS.map((v) =>
              h('button', {
                key: v.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.readingVeil === v.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ readingVeil: v.id, enabled: true }),
                title: v.hint,
              }, v.label),
            ),
          ),
        ]),

        h('div', { key: 'chatStyle', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '对话排版'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, activeChatStyleMeta.hint),
          ]),
          h('div', { key: 'chips', className: 'dsh-ag-qp-chips' },
            CHAT_STYLE_OPTS.map((f) =>
              h('button', {
                key: f.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.chatStyle === f.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ chatStyle: f.id, enabled: true }),
                title: f.hint,
              }, f.label),
            ),
          ),
        ]),

        h('div', { key: 'foot', className: 'dsh-ag-qp-foot' }, [
          h('div', { key: 'waves', className: 'dsh-ag-qp-chips' },
            waveOpts.map((w) =>
              h('button', {
                key: w.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.wave === w.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ wave: w.id }),
              }, w.label),
            ),
          ),
          h('button', {
            key: 'off',
            type: 'button',
            className: 'dsh-ag-qp-iconbtn',
            onClick: () => {
              onClose();
              store.setConfig({ enabled: false });
            },
            title: '暂停美化，瞬间恢复 DSH 原版外观',
          }, '暂停美化'),
        ]),
      ]);

      const settingsModal = fullSettings
        ? h('div', {
            key: 'full-settings',
            ref: modalRef,
            'data-painted-realm-full-settings': 'true',
            className: 'dsh-ag-fsm-backdrop',
            onClick: () => setFullSettings(false),
          }, h('div', {
            className: 'dsh-ag-fsm',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': `${activeMeta.name} · 画境完整设置`,
            onClick: (e) => e.stopPropagation(),
          }, [
            h('div', { key: 'head', className: 'dsh-ag-fsm-head' }, [
              h('span', { key: 't', className: 'dsh-ag-fsm-title' }, `${activeMeta.name} · 画境完整设置`),
              h('button', {
                key: 'x',
                type: 'button',
                className: 'dsh-ag-qp-iconbtn',
                onClick: () => setFullSettings(false),
                'aria-label': '关闭完整设置',
              }, '×'),
            ]),
            h('div', { key: 'body', className: 'dsh-ag-fsm-body' }, h(SettingsPanel)),
          ]))
        : null;

      const nodes = settingsModal ? [content, settingsModal] : content;
      return createPortal ? createPortal(nodes, document.body) : nodes;
    }

    // 纯 React 声明式首页右上角伴随吉祥物（仅在 hero=true 首页显示，进入对话或收起后自动卸载释放内存）
    function HeroMascot({ themeId, animated, onToggleAnimated, onOpenQuickMenu, onHideMascot }) {
      const wrapRef = useRef(null);
      const btnRef = useRef(null);
      const [fallbackStatic, setFallbackStatic] = useState(false);

      useEffect(() => {
        setFallbackStatic(false);
      }, [themeId, animated]);

      useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap || typeof window === 'undefined' || typeof document === 'undefined') return undefined;
        const host = wrap.closest('[data-conversation-content]') || wrap.closest('[data-phase]') || wrap.parentElement;
        if (!host) return undefined;

        function updatePosition() {
          const hostRect = host.getBoundingClientRect();
          const composer = host.querySelector('[data-composer-card]') || document.querySelector('[data-composer-card]');
          if (composer && typeof composer.getBoundingClientRect === 'function' && hostRect.width > 0) {
            const rect = composer.getBoundingClientRect();
            if (rect.width > 120 && rect.height > 20) {
              const boxSize = rect.width < 560 ? 76 : 92;
              const relLeft = Math.min(hostRect.width - boxSize - 6, Math.max(8, rect.right - hostRect.left - boxSize - 10));
              const relTop = Math.max(8, rect.top - hostRect.top - Math.round(boxSize * 0.80));
              wrap.style.width = `${boxSize}px`;
              wrap.style.height = `${boxSize}px`;
              wrap.style.left = `${Math.round(relLeft)}px`;
              wrap.style.top = `${Math.round(relTop)}px`;
              wrap.style.right = 'auto';
              wrap.style.bottom = 'auto';
              // 只裁切底边埋入输入框的重叠部分，左/上/右外扩 24px 绝不切平柔和阴影，彻底消除正方框感
              const absTop = hostRect.top + relTop;
              const overlapPx = Math.max(0, Math.min(boxSize, (absTop + boxSize) - rect.top));
              wrap.style.clipPath = overlapPx > 0 ? `inset(-24px -24px ${Math.round(overlapPx)}px -24px)` : 'none';
              return;
            }
          }
          wrap.style.width = '92px';
          wrap.style.height = '92px';
          wrap.style.clipPath = 'none';
          wrap.style.left = 'auto';
          wrap.style.top = 'auto';
          wrap.style.right = '24px';
          wrap.style.bottom = '24px';
        }

        updatePosition();

        let rafId = null;
        const schedulePos = () => {
          if (rafId !== null) return;
          rafId = typeof requestAnimationFrame === 'function'
            ? requestAnimationFrame(() => {
              rafId = null;
              updatePosition();
            })
            : setTimeout(() => {
              rafId = null;
              updatePosition();
            }, 16);
        };

        let ro = null;
        if (typeof ResizeObserver === 'function') {
          ro = new ResizeObserver(schedulePos);
          ro.observe(host);
          const composerEl = host.querySelector('[data-composer-card]');
          const seatEl = host.querySelector('[data-composer-seat]');
          if (composerEl) ro.observe(composerEl);
          if (seatEl) ro.observe(seatEl);
        }
        window.addEventListener('resize', schedulePos);
        window.addEventListener('scroll', schedulePos, true);
        document.addEventListener('transitionend', schedulePos, true);

        return () => {
          if (rafId !== null && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(rafId);
          }
          if (ro) ro.disconnect();
          window.removeEventListener('resize', schedulePos);
          window.removeEventListener('scroll', schedulePos, true);
          document.removeEventListener('transitionend', schedulePos, true);
        };
      }, [themeId]);

      const useGif = animated && !fallbackStatic;
      const src = assetUrl(useGif ? `mascots/${themeId}-chan.gif` : `mascots/${themeId}-chan.webp`);
      const themeName = ART_THEME_META[themeId]?.name || '画境';

      return h('div', {
        ref: wrapRef,
        className: 'dsh-ag-hero-mascot-layer',
        'data-painted-realm-hero-mascot': 'true',
      }, [
        h('button', {
          key: 'mascot-btn',
          ref: btnRef,
          type: 'button',
          className: 'dsh-ag-hero-mascot-btn',
          'aria-pressed': String(useGif),
          title: useGif
            ? '动态中（左键静态 · 右键画境设置）'
            : '静态中（左键动态 · 右键画境设置）',
          onClick: (e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleAnimated();
          },
          onContextMenu: (e) => {
            e.preventDefault();
            e.stopPropagation();
            const rect = btnRef.current ? btnRef.current.getBoundingClientRect() : { left: e.clientX || 800, top: e.clientY || 320, bottom: (e.clientY || 320) + 116 };
            onOpenQuickMenu({ left: rect.left, top: rect.top, bottom: rect.bottom });
          },
        }, h('img', {
          src,
          alt: `${themeName}吉祥物`,
          onError: () => {
            if (useGif) setFallbackStatic(true);
          },
        })),
        h('button', {
          key: 'hide-btn',
          type: 'button',
          className: 'dsh-ag-mascot-hide-btn',
          title: '收起吉祥物（专注办公）',
          'aria-label': '收起吉祥物',
          onClick: (e) => {
            e.preventDefault();
            e.stopPropagation();
            onHideMascot();
          },
        }, '−'),
      ]);
    }

    // 24×24 半透明主题微标（首页收起吉祥物时可左键召回/右键换肤；对话页常驻输入框右上角，随时点击快切画境）
    function HeroMascotDock({ themeId, isHero, portalContainer, onRestoreMascot, onOpenQuickMenu }) {
      const dockRef = useRef(null);
      const theme = THEME_DATA.themes[themeId] || THEME_DATA.themes.deepseek;

      useEffect(() => {
        const dock = dockRef.current;
        if (!dock || typeof window === 'undefined' || typeof document === 'undefined') return undefined;
        const host = portalContainer
          || dock.closest('[data-dsh-ag-stage="1"]')
          || dock.closest('[data-phase="hero"], [data-phase="active"], [data-phase="settling"]')
          || dock.closest('[data-conversation-content]')
          || dock.parentElement;
        if (!host) return undefined;

        function updatePosition() {
          const hostRect = host.getBoundingClientRect();
          const composer = host.querySelector('[data-composer-card]') || document.querySelector('[data-composer-card]');
          if (composer && typeof composer.getBoundingClientRect === 'function' && hostRect.width > 0) {
            const rect = composer.getBoundingClientRect();
            if (rect.width > 120 && rect.height > 20) {
              const dockSize = 24;
              if (isHero) {
                const relLeft = Math.min(hostRect.width - dockSize - 10, Math.max(8, rect.right - hostRect.left - dockSize - 12));
                const relTop = Math.max(8, rect.top - hostRect.top - dockSize - 6);
                dock.style.left = `${Math.round(relLeft)}px`;
                dock.style.top = `${Math.round(relTop)}px`;
              } else {
                // 对话页固定停靠在原生「回到底部」大圆按钮（34×34px）正右方，中间留 10px 间距并保持垂直居中对齐
                const seat = host.querySelector('[data-composer-seat]');
                const seatRect = seat && typeof seat.getBoundingClientRect === 'function' ? seat.getBoundingClientRect() : null;
                const anchorTop = seatRect && seatRect.height > 20 ? seatRect.top : rect.top;
                const toBottomSize = 34;
                const toBottomRight = rect.right - hostRect.left - 16;
                const toBottomCenterY = anchorTop - hostRect.top - 16 - toBottomSize / 2;
                const gap = 10;
                let relLeft = toBottomRight + gap;
                let relTop = toBottomCenterY - dockSize / 2;
                // 窄屏防出界兜底：若右侧空间不足，贴右侧边缘；若贴边后会侵入大圆按钮水平区域，则改放至大圆按钮正上方 8px 避免重叠
                if (relLeft + dockSize > hostRect.width - 8) {
                  relLeft = Math.max(8, hostRect.width - dockSize - 8);
                  if (relLeft < toBottomRight + 4) {
                    relLeft = Math.min(hostRect.width - dockSize - 8, Math.max(8, toBottomRight - dockSize - 2));
                    relTop = anchorTop - hostRect.top - 16 - toBottomSize - 8 - dockSize;
                  }
                }
                relTop = Math.max(8, relTop);
                dock.style.left = `${Math.round(relLeft)}px`;
                dock.style.top = `${Math.round(relTop)}px`;
              }
              dock.style.right = 'auto';
              dock.style.bottom = 'auto';
              return;
            }
          }
          dock.style.left = 'auto';
          dock.style.top = 'auto';
          dock.style.right = '24px';
          dock.style.bottom = '24px';
        }

        updatePosition();

        let rafId = null;
        const schedulePos = () => {
          if (rafId !== null) return;
          rafId = typeof requestAnimationFrame === 'function'
            ? requestAnimationFrame(() => {
              rafId = null;
              updatePosition();
            })
            : setTimeout(() => {
              rafId = null;
              updatePosition();
            }, 16);
        };

        let ro = null;
        if (typeof ResizeObserver === 'function') {
          ro = new ResizeObserver(schedulePos);
          ro.observe(host);
          const composerEl = host.querySelector('[data-composer-card]');
          const seatEl = host.querySelector('[data-composer-seat]');
          if (composerEl) ro.observe(composerEl);
          if (seatEl) ro.observe(seatEl);
        }
        window.addEventListener('resize', schedulePos);
        window.addEventListener('scroll', schedulePos, true);
        document.addEventListener('transitionend', schedulePos, true);

        return () => {
          if (rafId !== null && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(rafId);
          }
          if (ro) ro.disconnect();
          window.removeEventListener('resize', schedulePos);
          window.removeEventListener('scroll', schedulePos, true);
          document.removeEventListener('transitionend', schedulePos, true);
        };
      }, [themeId, isHero, portalContainer]);

      const openPopover = (e) => {
        const rect = dockRef.current ? dockRef.current.getBoundingClientRect() : { left: e.clientX || 800, top: e.clientY || 320, bottom: (e.clientY || 320) + 28 };
        onOpenQuickMenu({ left: rect.left, top: rect.top, bottom: rect.bottom });
      };

      const dockBtn = h('button', {
        ref: dockRef,
        type: 'button',
        className: 'dsh-ag-mascot-dock',
        'data-painted-realm-mascot-dock': 'true',
        title: isHero ? '左键召回吉祥物 · 右键画境设置' : '点击打开画境设置',
        'aria-label': isHero ? '召回吉祥物' : '打开画境设置',
        onClick: (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isHero) onRestoreMascot();
          else openPopover(e);
        },
        onContextMenu: (e) => {
          e.preventDefault();
          e.stopPropagation();
          openPopover(e);
        },
        dangerouslySetInnerHTML: { __html: resizeSvg(theme.iconSvg, 14) },
      });

      return portalContainer && createPortal ? createPortal(dockBtn, portalContainer) : dockBtn;
    }

    // 官方 conversation.hero.frame HOC：定位对话舞台供首页吉祥物与全场景微标挂载（7 层全窗画布由 full-window-canvas 统一挂在 AppFrame）
    function HeroFrameLayer({ hero, children }) {
      const { cfg } = usePluginState();
      const anchorRef = useRef(null);
      const [stageEl, setStageEl] = useState(null);
      const [animated, setAnimated] = useState(false);
      const [menuOpen, setMenuOpen] = useState(false);
      const [menuAnchorPos, setMenuAnchorPos] = useState({ left: 800, top: 320, bottom: 436 });

      useEffect(() => {
        setAnimated(false);
      }, [cfg.theme]);

      useEffect(() => {
        if (!cfg.enabled) {
          setMenuOpen((prev) => (prev ? false : prev));
        }
      }, [cfg.enabled]);

      // 精准定位外层对话舞台 [data-phase="hero"|"active"|"settling"]（绝不误命中编辑器的 data-phase="idle"）
      useLayoutEffect(() => {
        const anchorEl = anchorRef.current;
        if (!cfg.enabled || !anchorEl || typeof document === 'undefined') {
          setStageEl(null);
          return undefined;
        }
        const stage = anchorEl.closest('[data-phase="hero"], [data-phase="active"], [data-phase="settling"]');
        if (!stage) {
          setStageEl(null);
          return undefined;
        }
        stage.setAttribute('data-dsh-ag-stage', '1');
        setStageEl(stage);

        return () => {
          stage.removeAttribute('data-dsh-ag-stage');
          setStageEl((prev) => (prev === stage ? null : prev));
        };
      }, [cfg.enabled]);

      if (!cfg.enabled) {
        return children;
      }

      return h(Fragment, null, [
        h('span', { key: 'dsh-ag-anchor', ref: anchorRef, 'data-dsh-ag-anchor': '1', style: { display: 'none' }, 'aria-hidden': 'true' }),
        hero && cfg.showHeroMascot
          ? h(HeroMascot, {
              key: 'dsh-ag-mascot',
              themeId: cfg.theme,
              animated,
              onToggleAnimated: () => setAnimated((prev) => !prev),
              onHideMascot: () => store.setConfig({ showHeroMascot: false }),
              onOpenQuickMenu: (pos) => {
                setMenuAnchorPos(pos);
                setMenuOpen((prev) => !prev);
              },
            })
          : null,
        !hero || !cfg.showHeroMascot
          ? h(HeroMascotDock, {
              key: 'dsh-ag-mascot-dock',
              themeId: cfg.theme,
              isHero: Boolean(hero),
              portalContainer: stageEl,
              onRestoreMascot: () => store.setConfig({ showHeroMascot: true }),
              onOpenQuickMenu: (pos) => {
                setMenuAnchorPos(pos);
                setMenuOpen((prev) => !prev);
              },
            })
          : null,
        children,
        menuOpen
          ? h(QuickSwitchPopover, {
              key: 'dsh-ag-qp',
              isHero: Boolean(hero),
              anchorPos: menuAnchorPos,
              animated,
              onToggleAnimated: () => setAnimated((prev) => !prev),
              onClose: () => setMenuOpen(false),
            })
          : null,
      ]);
    }

    function SettingsIcon({ size = 16 }) {
      const { cfg } = usePluginState();
      const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      return h('span', {
        className: 'dsh-ag-brand-mark',
        style: { width: `${size}px`, height: `${size}px` },
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: resizeSvg(theme.iconSvg, size) },
      });
    }

    function SettingsPanel() {
      const { cfg, dark } = usePluginState();
      const activeTheme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      const activeMeta = ART_THEME_META[activeTheme.id] || { name: activeTheme.name, note: '', fxShort: activeTheme.fxLabel };

      const waveOpts = [
        { id: 'lively', label: '灵动' },
        { id: 'gentle', label: '轻柔' },
        { id: 'off', label: '静止' },
      ];

      return h('div', { className: 'dsh-ag-settings' }, [
        h('div', { key: 'banner', className: 'dsh-ag-banner' }, [
          h('div', { key: 'left', className: 'dsh-ag-banner-left' }, [
            h('div', {
              key: 'badge',
              className: 'dsh-ag-banner-badge',
              style: { background: activeTheme.badgeGrad },
              dangerouslySetInnerHTML: { __html: resizeSvg(activeTheme.iconSvg, 20) },
            }),
            h('div', { key: 'txt' }, [
              h('p', { key: 't', className: 'dsh-ag-banner-title' }, `${activeMeta.name} · 画境`),
              h('p', { key: 's', className: 'dsh-ag-banner-sub' }, cfg.enabled ? '已启用外观定制' : '已暂停，当前为原版外观'),
            ]),
          ]),
          h('div', { key: 'act', className: 'dsh-ag-banner-actions' }, [
            h(DayNightSwitch, {
              key: 'mode',
              dark,
              onSetMode: onSetHostTheme,
            }),
            h('button', {
              key: 'toggle',
              type: 'button',
              className: `dsh-ag-btn ${cfg.enabled ? 'is-primary' : ''}`,
              onClick: () => store.setConfig({ enabled: !cfg.enabled }),
            }, cfg.enabled ? '已启用' : '启用'),
            h('button', {
              key: 'reset',
              type: 'button',
              className: 'dsh-ag-btn',
              onClick: () => store.resetConfig(),
            }, '恢复默认'),
          ]),
        ]),

        h('div', { key: 'themes', className: 'dsh-ag-section' }, [
          h('h4', { key: 'th', className: 'dsh-ag-section-title' }, [
            '主题',
            h('span', { key: 'hint', className: 'dsh-ag-section-hint' }, '实时切换 · 日夜自适应'),
          ]),
          h('div', { key: 'grid', className: 'dsh-ag-theme-grid' },
            Object.values(THEME_DATA.themes).map((t) => {
              const meta = ART_THEME_META[t.id] || { name: t.name, note: '', fxShort: t.fxLabel };
              return h('button', {
                key: t.id,
                type: 'button',
                className: `dsh-ag-theme-card ${cfg.theme === t.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ theme: t.id, enabled: true }),
                title: meta.note ? `${meta.name} · ${meta.note}` : meta.name,
              }, [
                h('div', {
                  key: 'av',
                  className: 'dsh-ag-theme-avatar',
                  style: { background: t.badgeGrad },
                }, h('img', { src: assetUrl(`mascots/${t.id}-chan.webp`), alt: meta.name })),
                h('div', { key: 'meta', className: 'dsh-ag-theme-meta' }, [
                  h('div', { key: 'nm', className: 'dsh-ag-theme-name' }, meta.name),
                  h('div', { key: 'fx', className: 'dsh-ag-theme-fx' }, [
                    h('span', {
                      key: 'ico',
                      style: { display: 'inline-flex', color: 'var(--dsw-alias-brand-primary)' },
                      dangerouslySetInnerHTML: { __html: resizeSvg(t.iconSvg, 12) },
                    }),
                    meta.fxShort,
                  ]),
                ]),
              ]);
            }),
          ),
        ]),

        h('div', { key: 'bg', className: 'dsh-ag-section' }, [
          h('h4', { key: 'th', className: 'dsh-ag-section-title' }, [
            '画风',
            h('span', { key: 'hint', className: 'dsh-ag-section-hint' }, '全窗沉浸背景 · 实时无缝切换'),
          ]),
          h('div', { key: 'seg', className: 'dsh-ag-seg' },
            BG_STYLE_OPTS.map((s) =>
              h('button', {
                key: s.id,
                type: 'button',
                className: `dsh-ag-chip ${cfg.bgStyle === s.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ bgStyle: s.id, enabled: true }),
              }, s.label),
            ),
          ),
          h('div', { key: 'sidebarGlass', className: 'dsh-ag-switch-row', style: { marginTop: '12px' } }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '侧边栏样式'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, '选择左侧栏的几何形态（悬浮留白或紧贴左缘）'),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              SIDEBAR_GLASS_OPTS.map((s) =>
                h('button', {
                  key: s.id,
                  type: 'button',
                  className: `dsh-ag-chip ${cfg.sidebarGlass === s.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({ sidebarGlass: s.id, enabled: true }),
                  title: s.hint,
                }, s.label),
              ),
            ),
          ]),
          h('div', { key: 'sidebarGlassPresets', className: 'dsh-ag-switch-row', style: { marginTop: '10px' } }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '侧边栏磨砂质感'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, '选择全透明无界或三档磨砂预设，也可在下方滑杆微调'),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              SIDEBAR_GLASS_PRESETS.map((p) =>
                h('button', {
                  key: p.id,
                  type: 'button',
                  className: `dsh-ag-chip ${getActiveGlassPresetId(cfg) === p.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({
                    sidebarGlassOpacity: p.opacity,
                    sidebarGlassBlur: p.blur,
                    enabled: true,
                  }),
                  title: p.hint,
                }, p.label),
              ),
            ),
          ]),
          h('div', { key: 'glassSliders', className: 'dsh-ag-sliders', style: { marginTop: '10px' } }, [
            h('label', { key: 'gOp', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '玻璃浓度'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 0,
                max: 0.85,
                step: 0.01,
                value: cfg.sidebarGlassOpacity,
                onChange: (e) => store.setConfig({
                  sidebarGlassOpacity: parseFloat(e.target.value),
                  enabled: true,
                }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, `${Math.round(cfg.sidebarGlassOpacity * 100)}%`),
            ]),
            h('label', { key: 'gBlur', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '磨砂模糊'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 0,
                max: 32,
                step: 1,
                value: cfg.sidebarGlassBlur,
                onChange: (e) => store.setConfig({
                  sidebarGlassBlur: parseInt(e.target.value, 10),
                  enabled: true,
                }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, `${Math.round(cfg.sidebarGlassBlur)}px`),
            ]),
          ]),
        ]),

        h('div', { key: 'sliders', className: 'dsh-ag-section' }, [
          h('h4', { key: 'th', className: 'dsh-ag-section-title' }, '界面精调'),
          h('div', { key: 'list', className: 'dsh-ag-sliders' }, [
            h('label', { key: 'rad', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '界面圆角'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 0.6,
                max: 2.2,
                step: 0.05,
                value: cfg.radiusScale,
                onChange: (e) => store.setConfig({ radiusScale: parseFloat(e.target.value) }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, `${cfg.radiusScale.toFixed(2)}x`),
            ]),
            h('label', { key: 'crn', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '边角柔和度'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 1.0,
                max: 2.0,
                step: 0.05,
                value: cfg.cornerExp,
                onChange: (e) => store.setConfig({ cornerExp: parseFloat(e.target.value) }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, cfg.cornerExp.toFixed(2)),
            ]),
            h('label', { key: 'op', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '背景浓度'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 0.25,
                max: 1.0,
                step: 0.05,
                value: cfg.beachOpacity,
                onChange: (e) => store.setConfig({ beachOpacity: parseFloat(e.target.value) }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, `${Math.round(cfg.beachOpacity * 100)}%`),
            ]),
          ]),
        ]),

        h('div', { key: 'misc', className: 'dsh-ag-section' }, [
          h('div', { key: 'readingVeil', style: { display: 'flex', flexDirection: 'column', gap: '8px', paddingBottom: '12px', borderBottom: '1px solid var(--dsw-alias-border-l1)' } }, [
            h('div', { key: 'head', style: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' } }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '对话背景'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, (READING_VEIL_OPTS.find((v) => v.id === cfg.readingVeil) || READING_VEIL_OPTS[1]).hint),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              READING_VEIL_OPTS.map((v) =>
                h('button', {
                  key: v.id,
                  type: 'button',
                  className: `dsh-ag-chip ${cfg.readingVeil === v.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({ readingVeil: v.id, enabled: true }),
                  title: v.hint,
                }, v.label),
              ),
            ),
          ]),
          h('div', { key: 'chatStyle', className: 'dsh-ag-switch-row' }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '对话排版'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, '画境：优化字体与对话样式；原版：DSH 系统默认排版'),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              CHAT_STYLE_OPTS.map((f) =>
                h('button', {
                  key: f.id,
                  type: 'button',
                  className: `dsh-ag-chip ${cfg.chatStyle === f.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({ chatStyle: f.id, enabled: true }),
                  title: f.hint,
                }, f.label),
              ),
            ),
          ]),
          h('div', { key: 'wave', className: 'dsh-ag-switch-row' }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '选中动效'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, `左侧选中会话动效 · 当前：${activeMeta.fxShort}`),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              waveOpts.map((w) =>
                h('button', {
                  key: w.id,
                  type: 'button',
                  className: `dsh-ag-chip ${cfg.wave === w.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({ wave: w.id }),
                }, w.label),
              ),
            ),
          ]),
          h('div', { key: 'mascot', className: 'dsh-ag-switch-row' }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '首页吉祥物'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, '左键切换眨眼动效 · 右键打开快捷菜单'),
            ]),
            h('button', {
              key: 'btn',
              type: 'button',
              className: `dsh-ag-btn ${cfg.showHeroMascot ? 'is-primary' : ''}`,
              onClick: () => store.setConfig({ showHeroMascot: !cfg.showHeroMascot }),
            }, cfg.showHeroMascot ? '显示' : '已收起'),
          ]),
        ]),

        h('div', { key: 'support', className: 'dsh-ag-section' }, [
          h('h4', { key: 'th', className: 'dsh-ag-section-title' }, [
            h('span', { key: 't' }, '支持作者'),
            h('span', { key: 'hint', className: 'dsh-ag-section-hint' }, '纯自愿 · 不影响任何功能'),
          ]),
          h('p', { key: 'desc', className: 'dsh-ag-support-desc' },
            '如果这个插件让你的日常环境顺眼了一些，欢迎请我喝杯肥宅快乐水。'),
          h('a', {
            key: 'link',
            href: SUPPORT_URL,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'dsh-ag-support-link',
            onClick: (e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              if (typeof window !== 'undefined' && typeof window.open === 'function') {
                window.open(SUPPORT_URL, '_blank', 'noopener,noreferrer');
              }
            },
          }, [
            '前往爱发电',
            h('span', {
              key: 'ico',
              style: { display: 'inline-flex', alignItems: 'center' },
              dangerouslySetInnerHTML: { __html: COLA_ICON_SVG },
            }),
          ]),
          h('p', { key: 'note', className: 'dsh-ag-support-note' },
            '本项目角色形象遵循 CC BY-NC-SA 4.0，赞赏不构成任何商业授权或交易。'),
        ]),
      ]);
    }

    return { SidebarBrandMark, HeroBrandMark, HeroFrameLayer, SettingsIcon, SettingsPanel };
  }

  loader.load({
    id: PLUGIN_ID,
    factory: (require) => {
      const React = require('react');
      let ReactDOM = null;
      try {
        ReactDOM = require('react-dom');
      } catch {
        // optional in pure unit test environments
      }
      const exports = {};
      Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
      exports.inject = ['theme', 'slots'];

      exports.apply = function apply(ctx) {
        if (typeof document === 'undefined' || !document.documentElement) return;

        const store = createConfigStore();
        const darkEmitter = createThemeEmitter();

        function setHostTheme(mode) {
          const nextMode = mode === 'dark' || mode === 'light'
            ? mode
            : (darkEmitter.getSnapshot() ? 'light' : 'dark');
          if (ctx.theme && typeof ctx.theme.setTheme === 'function') {
            ctx.theme.setTheme(nextMode);
          } else if (typeof document !== 'undefined' && document.body) {
            if (nextMode === 'dark') document.body.setAttribute('data-ds-dark-theme', '');
            else document.body.removeAttribute('data-ds-dark-theme');
            darkEmitter.refresh();
          }
        }

        const {
          SidebarBrandMark,
          HeroBrandMark,
          HeroFrameLayer,
          SettingsIcon,
          SettingsPanel,
        } = createComponents(React, ReactDOM, store, darkEmitter, setHostTheme);

        // 1. 静态全局样式表（生命周期托管）
        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.plugin = PLUGIN_ID;
          tag.dataset.role = 'static';
          tag.textContent = buildStaticPluginCss();
          document.head.appendChild(tag);
          return () => tag.remove();
        }, `${PLUGIN_ID}:static-css`);

        // 2. 动态主题变量样式表与 HTML 状态属性（生命周期托管，关闭总开关或卸载时 100% 清理）
        ctx.effect(() => {
          const dynTag = document.createElement('style');
          dynTag.dataset.plugin = PLUGIN_ID;
          dynTag.dataset.role = 'dynamic';
          document.head.appendChild(dynTag);

          const root = document.documentElement;

          function syncVars() {
            const cfg = store.getSnapshot();
            const dark = darkEmitter.getSnapshot();
            if (!cfg.enabled) {
              root.removeAttribute('data-painted-realm-active');
              root.removeAttribute('data-painted-realm-theme');
              root.removeAttribute('data-painted-realm-bg');
              root.removeAttribute('data-painted-realm-sidebar');
              root.removeAttribute('data-painted-realm-glass-clear');
              root.removeAttribute('data-painted-realm-veil');
              root.removeAttribute('data-painted-realm-wave');
              root.removeAttribute('data-painted-realm-chat');
              dynTag.textContent = '';
              return;
            }
            const isGlassClear = cfg.sidebarGlassOpacity <= 0.001 && Math.round(cfg.sidebarGlassBlur) === 0;
            root.setAttribute('data-painted-realm-active', '1');
            root.setAttribute('data-painted-realm-theme', cfg.theme);
            root.setAttribute('data-painted-realm-bg', cfg.bgStyle);
            root.setAttribute('data-painted-realm-sidebar', cfg.sidebarGlass);
            root.setAttribute('data-painted-realm-glass-clear', isGlassClear ? '1' : '0');
            root.setAttribute('data-painted-realm-veil', cfg.readingVeil);
            root.setAttribute('data-painted-realm-wave', cfg.wave);
            root.setAttribute('data-painted-realm-chat', cfg.chatStyle);
            dynTag.textContent = buildDynamicVarsCss(cfg, dark);
          }

          syncVars();
          const unsubStore = store.subscribe(syncVars);
          const unsubDark = darkEmitter.subscribe(syncVars);

          return () => {
            unsubStore();
            unsubDark();
            dynTag.remove();
            root.removeAttribute('data-painted-realm-active');
            root.removeAttribute('data-painted-realm-theme');
            root.removeAttribute('data-painted-realm-bg');
            root.removeAttribute('data-painted-realm-sidebar');
            root.removeAttribute('data-painted-realm-glass-clear');
            root.removeAttribute('data-painted-realm-veil');
            root.removeAttribute('data-painted-realm-wave');
            root.removeAttribute('data-painted-realm-chat');
          };
        }, `${PLUGIN_ID}:dynamic-vars`);

        // 3. 左侧栏选中会话行内联激活特效同步器（精准锁定左侧会话树，绝不误伤右侧栏/顶部按钮，100% 零残留）
        ctx.effect(() => {
          const SIDEBAR_SELECTED_SELECTOR = [
            '[data-slot="sidebar"] [role="tree"] [role="treeitem"][aria-selected="true"]',
            '[data-row-key^="session:"][aria-selected="true"]',
          ].join(', ');

          let rafId = null;

          function clearFx(row) {
            row.removeAttribute('data-dsh-ag-selected-row');
            const layer = row.querySelector(':scope > [data-painted-realm-fx="1"]');
            if (layer) layer.remove();
          }

          function syncSessionFx() {
            const cfg = store.getSnapshot();
            if (!cfg.enabled) {
              for (const el of document.querySelectorAll('[data-dsh-ag-selected-row="1"]')) {
                clearFx(el);
              }
              for (const orphan of document.querySelectorAll('[data-painted-realm-fx="1"]')) {
                orphan.remove();
              }
              return;
            }

            const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
            const selectedRows = new Set(document.querySelectorAll(SIDEBAR_SELECTED_SELECTOR));

            for (const prev of document.querySelectorAll('[data-dsh-ag-selected-row="1"]')) {
              if (!selectedRows.has(prev)) clearFx(prev);
            }

            for (const row of selectedRows) {
              row.setAttribute('data-dsh-ag-selected-row', '1');
              let layer = row.querySelector(':scope > [data-painted-realm-fx="1"]');
              if (!layer) {
                layer = document.createElement('div');
                layer.className = 'dsh-ag-fx-layer';
                layer.setAttribute('data-painted-realm-fx', '1');
                layer.setAttribute('aria-hidden', 'true');
                row.prepend(layer);
              }
              if (layer.getAttribute('data-fx-theme') !== cfg.theme) {
                layer.setAttribute('data-fx-theme', cfg.theme);
                layer.innerHTML = theme.fxHtml || '';
              }
            }
          }

          const scheduleSync = () => {
            if (rafId !== null) return;
            if (typeof requestAnimationFrame === 'function') {
              rafId = requestAnimationFrame(() => {
                rafId = null;
                syncSessionFx();
              });
            } else {
              rafId = setTimeout(() => {
                rafId = null;
                syncSessionFx();
              }, 16);
            }
          };

          syncSessionFx();
          const unsubStore = store.subscribe(syncSessionFx);

          let observer = null;
          const target = document.body || document.documentElement;
          if (typeof MutationObserver === 'function' && target) {
            observer = new MutationObserver(scheduleSync);
            observer.observe(target, {
              subtree: true,
              childList: true,
              attributes: true,
              attributeFilter: ['aria-selected', 'data-row-key'],
            });
          }

          return () => {
            unsubStore();
            if (observer) observer.disconnect();
            if (rafId !== null) {
              if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
              else clearTimeout(rafId);
            }
            for (const el of document.querySelectorAll('[data-dsh-ag-selected-row="1"]')) {
              clearFx(el);
            }
            for (const orphan of document.querySelectorAll('[data-painted-realm-fx="1"]')) {
              orphan.remove();
            }
          };
        }, `${PLUGIN_ID}:session-fx`);

        // 3.5. 全窗 7 层画布穿透：将完整 7 层背景直接挂入最外层 AppFrame 首子节点，覆盖顶栏、左栏与主画布（极简风保持纯粹全透明无界，非极简风支持悬浮/贴边磨砂）
        ctx.effect(() => {
          if (typeof document === 'undefined') return undefined;

          let mountedFrame = null;
          let slotEl = null;
          let imgLayer = null;
          let svgLayer = null;
          let starsLayer = null;
          let observer = null;

          function findAppFrame() {
            const sidebarSlot = document.querySelector('[data-slot="sidebar"]');
            const mainSlot = document.querySelector('[data-slot="main"]');
            if (!sidebarSlot || !mainSlot) return null;
            let node = sidebarSlot.parentElement;
            while (node && node !== document.body && node !== document.documentElement) {
              if (node.contains(mainSlot)) return node;
              node = node.parentElement;
            }
            return null;
          }

          function teardownFullCanvas() {
            if (slotEl) {
              slotEl.remove();
              slotEl = null;
            }
            imgLayer = null;
            svgLayer = null;
            starsLayer = null;
            if (mountedFrame) {
              mountedFrame.removeAttribute('data-dsh-ag-full-frame');
              mountedFrame = null;
            }
          }

          function updateFullCanvasLayers(cfg) {
            if (!slotEl) return;
            const dark = darkEmitter.getSnapshot();
            const mode = dark ? 'dark' : 'light';
            const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;

            if (imgLayer) {
              const showImg = cfg.bgStyle === 'anime' || cfg.bgStyle === 'pixel';
              const bgUrl = showImg ? resolveBgImageUrl(cfg, dark) : '';
              if (showImg && bgUrl) {
                const targetBg = `url("${bgUrl}")`;
                if (imgLayer.style.backgroundImage !== targetBg) {
                  imgLayer.style.backgroundImage = targetBg;
                }
                imgLayer.style.display = '';
              } else {
                imgLayer.style.backgroundImage = 'none';
                imgLayer.style.display = 'none';
              }
            }

            if (svgLayer) {
              const showSvg = cfg.bgStyle === 'vector' || cfg.bgStyle === 'anime';
              if (showSvg) {
                const artKey = `${cfg.theme}:${cfg.bgStyle}:${mode}`;
                if (svgLayer.dataset.artKey !== artKey) {
                  svgLayer.dataset.artKey = artKey;
                  svgLayer.innerHTML = theme.art?.[cfg.bgStyle]?.[mode] || '';
                }
                svgLayer.style.display = '';
              } else {
                if (svgLayer.dataset.artKey) {
                  delete svgLayer.dataset.artKey;
                  svgLayer.innerHTML = '';
                }
                svgLayer.style.display = 'none';
              }
            }

            if (starsLayer) {
              starsLayer.style.display = cfg.bgStyle === 'minimal' ? 'none' : '';
            }
          }

          function ensureFullCanvas() {
            const cfg = store.getSnapshot();
            if (!cfg.enabled) {
              teardownFullCanvas();
              return;
            }
            const frame = findAppFrame();
            if (!frame) return;
            if (!(mountedFrame === frame && slotEl && slotEl.isConnected && frame.firstElementChild === slotEl)) {
              teardownFullCanvas();
              slotEl = document.createElement('div');
              slotEl.className = 'dsh-ag-full-canvas-slot';
              slotEl.setAttribute('data-dsh-ag-full-canvas-slot', 'true');
              slotEl.setAttribute('aria-hidden', 'true');

              const backdrop = document.createElement('div');
              backdrop.className = 'dsh-ag-backdrop dsh-ag-full-backdrop';
              backdrop.setAttribute('data-painted-realm-backdrop', 'true');
              backdrop.setAttribute('aria-hidden', 'true');

              const sky = document.createElement('div');
              sky.className = 'dsh-ag-sky';
              const mesh = document.createElement('div');
              mesh.className = 'dsh-ag-mesh';
              imgLayer = document.createElement('div');
              imgLayer.className = 'dsh-ag-img';
              svgLayer = document.createElement('div');
              svgLayer.className = 'dsh-ag-svg';
              starsLayer = document.createElement('div');
              starsLayer.className = 'dsh-ag-stars';
              const grain = document.createElement('div');
              grain.className = 'dsh-ag-grain';
              const veil = document.createElement('div');
              veil.className = 'dsh-ag-veil';

              backdrop.append(sky, mesh, imgLayer, svgLayer, starsLayer, grain, veil);
              slotEl.appendChild(backdrop);

              frame.setAttribute('data-dsh-ag-full-frame', '1');
              frame.prepend(slotEl);
              mountedFrame = frame;
            }
            updateFullCanvasLayers(cfg);
          }

          function syncFullCanvas() {
            const cfg = store.getSnapshot();
            if (cfg.enabled) {
              ensureFullCanvas();
              if (!observer && typeof MutationObserver === 'function' && document.body) {
                observer = new MutationObserver(() => ensureFullCanvas());
                observer.observe(document.body, { childList: true, subtree: true });
              }
            } else {
              if (observer) {
                observer.disconnect();
                observer = null;
              }
              teardownFullCanvas();
            }
          }

          syncFullCanvas();
          const unsubStore = store.subscribe(syncFullCanvas);
          const unsubDark = darkEmitter.subscribe(syncFullCanvas);
          return () => {
            unsubStore();
            unsubDark();
            if (observer) {
              observer.disconnect();
              observer = null;
            }
            teardownFullCanvas();
            for (const orphan of document.querySelectorAll('[data-dsh-ag-full-canvas-slot="true"]')) {
              orphan.remove();
            }
            for (const frame of document.querySelectorAll('[data-dsh-ag-full-frame="1"]')) {
              frame.removeAttribute('data-dsh-ag-full-frame');
            }
          };
        }, `${PLUGIN_ID}:full-window-canvas`);

        // 4. 官方主题令牌覆盖层（ctx.theme.overrideTokens，禁用/关闭总开关即刻撤回）
        ctx.effect(() => {
          const themeSvc = ctx.theme;
          if (!themeSvc || typeof themeSvc.overrideTokens !== 'function') return undefined;

          let disposeTokens = null;
          let appliedKey = null;

          function syncTokens() {
            const cfg = store.getSnapshot();
            const theme = cfg.enabled ? THEME_DATA.themes[cfg.theme] : null;
            const usePaper = usesPaperLightVariant(theme, cfg);
            const nextKey = cfg.enabled ? `${cfg.theme}:${usePaper ? 'paper' : 'base'}` : '__off__';
            if (nextKey === appliedKey) return;

            if (typeof disposeTokens === 'function') {
              disposeTokens();
              disposeTokens = null;
            }
            appliedKey = nextKey;

            if (!cfg.enabled || !theme) return;
            const overrides = usePaper ? theme.tokenOverridesPaper : theme.tokenOverrides;
            const d = themeSvc.overrideTokens(`${PLUGIN_ID}:palette`, overrides);
            if (typeof d === 'function') disposeTokens = d;
          }

          syncTokens();
          const unsub = store.subscribe(syncTokens);
          return () => {
            unsub();
            if (typeof disposeTokens === 'function') {
              disposeTokens();
              disposeTokens = null;
            }
          };
        }, `${PLUGIN_ID}:theme-tokens`);

        // 5. 监听宿主明暗模式切换（同时监听 theme/change 事件与 body[data-ds-dark-theme]）
        ctx.effect(() => {
          const onHostThemeChange = () => darkEmitter.refresh();
          const offEvent = typeof ctx.on === 'function' ? ctx.on('theme/change', onHostThemeChange) : null;

          let observer = null;
          if (typeof MutationObserver === 'function' && document.body) {
            observer = new MutationObserver(onHostThemeChange);
            observer.observe(document.body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] });
          }

          return () => {
            if (typeof offEvent === 'function') offEvent();
            if (observer) observer.disconnect();
          };
        }, `${PLUGIN_ID}:dark-observer`);

        // 6. 注册官方公开 Slot（按 slot-catalog.ts 契约严格传参：hoc 必填 id + order）
        const slots = ctx.slots;
        if (slots && typeof slots.inject === 'function' && typeof slots.register === 'function') {
          const safeInject = (slotName, registerOpts, component) => {
            try {
              return slots.inject(slotName, () => slots.register(registerOpts, component));
            } catch (err) {
              console.warn(`[${PLUGIN_ID}] failed to inject slot ${slotName}:`, err);
              return null;
            }
          };

          ctx.effect(() => {
            const disposers = [
              safeInject('conversation.hero.frame', {
                name: 'conversation.hero.frame',
                id: `${PLUGIN_ID}.hero-frame`,
                order: 0,
              }, HeroFrameLayer),
              safeInject('sidebar.brand.mark', {
                name: 'sidebar.brand.mark',
                priority: -100,
              }, SidebarBrandMark),
              safeInject('conversation.hero.brand.mark', {
                name: 'conversation.hero.brand.mark',
                priority: -100,
              }, HeroBrandMark),
              safeInject('settings.section', {
                name: 'settings.section',
                id: `${PLUGIN_ID}.settings`,
                order: 45,
                label: () => '画境',
              }, SettingsPanel),
              safeInject('settings.section.icon', {
                name: 'settings.section.icon',
                id: `${PLUGIN_ID}.settings`,
                order: 45,
                label: () => '画境',
              }, SettingsIcon),
            ];
            return () => {
              for (const d of disposers.reverse()) {
                if (typeof d === 'function') d();
              }
            };
          }, `${PLUGIN_ID}:slots`);
        }

        // 7. 拉取宿主持久化配置并绑定 store 生命周期清理
        store.hydrateFromHost();
        ctx.effect(() => () => store.dispose(), `${PLUGIN_ID}:store`);
      };

      return exports;
    },
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
