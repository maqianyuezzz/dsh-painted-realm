/*
 * DSH 画境 / Painted Realm (dsh-painted-realm)
 * Copyright (c) 2026 DSH 画境 Contributors
 * SPDX-License-Identifier: MIT
 */
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { THEME_ICONS, THEMES, BASE_RADII } from '../src/themes-source.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(__dirname, '../lib/theme-data.json');

const extracted = {
  THEME_ICONS: Object.fromEntries(Object.entries(THEME_ICONS).map(([k, fn]) => [k, fn(24)])),
  THEMES_LIST: Object.values(THEMES),
  BASE_RADII,
};

function parseHexRgb(hexStr) {
  const m = String(hexStr || '').trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function toHexByte(n) {
  return Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0').toUpperCase();
}

function flattenRgbaToOpaqueHex(colorStr, bgHex) {
  const raw = String(colorStr || '').trim();
  const hex = parseHexRgb(raw);
  if (hex) return `#${toHexByte(hex[0])}${toHexByte(hex[1])}${toHexByte(hex[2])}`;

  const m = raw.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  if (!m) return raw;
  const r = Number(m[1]);
  const g = Number(m[2]);
  const b = Number(m[3]);
  const a = m[4] !== undefined ? Math.max(0, Math.min(1, Number(m[4]))) : 1;
  const bg = parseHexRgb(bgHex) || [255, 255, 255];
  return `#${toHexByte(r * a + bg[0] * (1 - a))}${toHexByte(g * a + bg[1] * (1 - a))}${toHexByte(b * a + bg[2] * (1 - a))}`;
}

function mixHex(colorA, colorB, ratio, fallbackBg = '#FFFFFF') {
  const hexA = flattenRgbaToOpaqueHex(colorA, fallbackBg);
  const hexB = flattenRgbaToOpaqueHex(colorB, fallbackBg);
  const a = parseHexRgb(hexA);
  const b = parseHexRgb(hexB);
  if (!a || !b) return hexA || hexB;
  const t = Math.max(0, Math.min(1, Number(ratio) || 0));
  return `#${toHexByte(a[0] * (1 - t) + b[0] * t)}${toHexByte(a[1] * (1 - t) + b[1] * t)}${toHexByte(a[2] * (1 - t) + b[2] * t)}`;
}

// 5 套主题 Claude 式低饱和纯净气泡色表（日间纸感 / 夜间柔亮琉璃，成对提供 light/dark）
const BUBBLE_PALETTES = {
  deepseek: {
    light: { bubble: '#E8F2FA', highlight: '#D7E8F7', border: 'rgba(30, 96, 145, 0.16)' },
    dark: { bubble: '#122B44', highlight: '#1B3C5E', border: 'rgba(116, 192, 248, 0.20)' },
  },
  claude: {
    light: { bubble: '#F3ECE2', highlight: '#E9DEC9', border: 'rgba(176, 118, 48, 0.17)' },
    dark: { bubble: '#2C2117', highlight: '#3D2E20', border: 'rgba(232, 178, 108, 0.22)' },
  },
  gpt: {
    light: { bubble: '#EEF1F6', highlight: '#DFE5F0', border: 'rgba(82, 98, 128, 0.16)' },
    dark: { bubble: '#232936', highlight: '#2F3748', border: 'rgba(182, 198, 224, 0.18)' },
  },
  qwen: {
    light: { bubble: '#314A6B', highlight: '#3A567C', border: 'rgba(205, 220, 238, 0.30)' },
    dark: { bubble: '#142754', highlight: '#1D3670', border: 'rgba(235, 193, 98, 0.28)' },
  },
  gemini: {
    light: { bubble: '#F1EAFA', highlight: '#E4D7F6', border: 'rgba(128, 82, 186, 0.17)' },
    dark: { bubble: '#271A3C', highlight: '#362452', border: 'rgba(196, 152, 248, 0.22)' },
  },
};

// 5 套主题 Agent 微润釉色气泡色表（日间冰玉/宣纸/汝窑微透釉色，夜间琉璃深邃质感，成对提供 light/dark）
const AGENT_BUBBLE_PALETTES = {
  deepseek: {
    light: {
      bg: 'linear-gradient(155deg, rgba(251, 254, 255, 0.88) 0%, rgba(237, 246, 253, 0.85) 100%)',
      border: 'rgba(30, 96, 145, 0.16)',
      highlight: 'rgba(255, 255, 255, 0.72)',
      shadow: 'rgba(20, 62, 102, 0.065)',
      thinkBg: 'rgba(240, 248, 255, 0.64)',
      stepBg: 'rgba(242, 249, 255, 0.68)',
    },
    dark: {
      bg: 'linear-gradient(155deg, rgba(17, 36, 56, 0.80) 0%, rgba(12, 26, 44, 0.84) 100%)',
      border: 'rgba(104, 184, 245, 0.22)',
      highlight: 'rgba(166, 218, 255, 0.12)',
      shadow: 'rgba(4, 12, 26, 0.34)',
      thinkBg: 'rgba(14, 30, 48, 0.58)',
      stepBg: 'rgba(16, 34, 54, 0.64)',
    },
  },
  claude: {
    light: {
      bg: 'linear-gradient(155deg, rgba(255, 253, 249, 0.88) 0%, rgba(249, 242, 232, 0.86) 100%)',
      border: 'rgba(176, 118, 48, 0.17)',
      highlight: 'rgba(255, 252, 245, 0.78)',
      shadow: 'rgba(92, 58, 22, 0.06)',
      thinkBg: 'rgba(251, 246, 238, 0.64)',
      stepBg: 'rgba(252, 247, 240, 0.68)',
    },
    dark: {
      bg: 'linear-gradient(155deg, rgba(39, 30, 22, 0.80) 0%, rgba(28, 21, 15, 0.84) 100%)',
      border: 'rgba(232, 178, 108, 0.22)',
      highlight: 'rgba(255, 224, 182, 0.11)',
      shadow: 'rgba(12, 8, 4, 0.36)',
      thinkBg: 'rgba(34, 26, 19, 0.58)',
      stepBg: 'rgba(38, 29, 21, 0.64)',
    },
  },
  gpt: {
    light: {
      bg: 'linear-gradient(155deg, rgba(252, 253, 255, 0.88) 0%, rgba(241, 244, 249, 0.86) 100%)',
      border: 'rgba(82, 98, 128, 0.16)',
      highlight: 'rgba(255, 255, 255, 0.78)',
      shadow: 'rgba(32, 44, 68, 0.06)',
      thinkBg: 'rgba(244, 247, 251, 0.64)',
      stepBg: 'rgba(246, 248, 252, 0.68)',
    },
    dark: {
      bg: 'linear-gradient(155deg, rgba(31, 37, 49, 0.80) 0%, rgba(22, 27, 37, 0.84) 100%)',
      border: 'rgba(182, 198, 224, 0.20)',
      highlight: 'rgba(226, 236, 252, 0.11)',
      shadow: 'rgba(6, 10, 18, 0.34)',
      thinkBg: 'rgba(26, 32, 42, 0.58)',
      stepBg: 'rgba(30, 36, 48, 0.64)',
    },
  },
  qwen: {
    light: {
      bg: 'linear-gradient(155deg, rgba(20, 48, 120, 0.86) 0%, rgba(13, 34, 88, 0.90) 100%)',
      border: 'rgba(226, 184, 88, 0.62)',
      highlight: 'rgba(248, 224, 156, 0.16)',
      shadow: 'rgba(6, 16, 48, 0.34)',
      thinkBg: 'rgba(14, 34, 86, 0.68)',
      stepBg: 'rgba(17, 40, 100, 0.74)',
    },
    lightPaper: {
      bg: 'linear-gradient(155deg, rgba(252, 251, 247, 0.88) 0%, rgba(239, 244, 250, 0.86) 100%)',
      border: 'rgba(38, 70, 122, 0.18)',
      highlight: 'rgba(255, 254, 250, 0.82)',
      shadow: 'rgba(22, 43, 82, 0.065)',
      thinkBg: 'rgba(247, 245, 239, 0.68)',
      stepBg: 'rgba(244, 246, 250, 0.72)',
    },
    dark: {
      bg: 'linear-gradient(155deg, rgba(16, 29, 64, 0.84) 0%, rgba(10, 19, 45, 0.88) 100%)',
      border: 'rgba(235, 193, 98, 0.24)',
      highlight: 'rgba(246, 224, 168, 0.11)',
      shadow: 'rgba(4, 9, 24, 0.38)',
      thinkBg: 'rgba(13, 24, 54, 0.62)',
      stepBg: 'rgba(15, 28, 62, 0.68)',
    },
  },
  gemini: {
    light: {
      bg: 'linear-gradient(155deg, rgba(253, 251, 255, 0.88) 0%, rgba(245, 239, 253, 0.86) 100%)',
      border: 'rgba(128, 82, 186, 0.17)',
      highlight: 'rgba(255, 252, 255, 0.78)',
      shadow: 'rgba(58, 30, 96, 0.065)',
      thinkBg: 'rgba(248, 243, 254, 0.64)',
      stepBg: 'rgba(249, 245, 255, 0.68)',
    },
    dark: {
      bg: 'linear-gradient(155deg, rgba(36, 25, 56, 0.80) 0%, rgba(25, 17, 42, 0.84) 100%)',
      border: 'rgba(196, 152, 248, 0.23)',
      highlight: 'rgba(224, 196, 255, 0.12)',
      shadow: 'rgba(10, 5, 22, 0.36)',
      thinkBg: 'rgba(30, 20, 48, 0.58)',
      stepBg: 'rgba(34, 23, 54, 0.64)',
    },
  },
};

const LINK_PALETTES = {
  deepseek: { light: '#155787', dark: '#72BDF2' },
  claude: { light: '#A85420', dark: '#F2AE6B' },
  gpt: { light: '#3B5B8A', dark: '#9BC0F0' },
  qwen: { light: '#F4D078', lightPaper: '#234B82', dark: '#E6C26E' },
  gemini: { light: '#6D3EC4', dark: '#C99BFF' },
};

function enrichModeTokens(themeId, mode, dswMap, sceneMap, fallbackBgHex, opts = {}) {
  const isDark = mode === 'dark';
  const isDarkSurface = typeof opts.isDarkSurface === 'boolean' ? opts.isDarkSurface : (isDark || themeId === 'qwen');
  const paletteKey = opts.paletteKey || mode;
  const rawLayer2 = dswMap['--dsw-alias-bg-layer-2'];
  if (rawLayer2) {
    sceneMap['--dsh-ag-glass-card'] = rawLayer2;
    const baseHex = parseHexRgb(dswMap['--dsw-alias-bg-base']) ? dswMap['--dsw-alias-bg-base'] : fallbackBgHex;
    dswMap['--dsw-alias-bg-layer-2'] = flattenRgbaToOpaqueHex(rawLayer2, baseHex);
  }

  const bgBase = flattenRgbaToOpaqueHex(dswMap['--dsw-alias-bg-base'] || fallbackBgHex, fallbackBgHex);
  const bgLayer1 = flattenRgbaToOpaqueHex(dswMap['--dsw-alias-bg-layer-1'] || bgBase, fallbackBgHex);
  const bgLayer2 = flattenRgbaToOpaqueHex(dswMap['--dsw-alias-bg-layer-2'] || bgLayer1, fallbackBgHex);
  const bgLayer3 = flattenRgbaToOpaqueHex(dswMap['--dsw-alias-bg-layer-3'] || bgLayer2, fallbackBgHex);
  const sidebarFill = flattenRgbaToOpaqueHex(dswMap['--dsw-specific-sidebar-fill'] || bgLayer1, fallbackBgHex);
  const brandPrimary = flattenRgbaToOpaqueHex(dswMap['--dsw-alias-brand-primary'] || (isDarkSurface ? '#70B0F0' : '#1E6091'), fallbackBgHex);
  const labelPrimary = flattenRgbaToOpaqueHex(dswMap['--dsw-alias-label-primary'] || (isDarkSurface ? '#EDF2FA' : '#1A2433'), fallbackBgHex);

  // 修复黑夜「新会话」大黑框：日间温润主题白，夜间以侧边栏为底轻提亮并融一点主题主色
  const elevatedFill = isDarkSurface
    ? mixHex(mixHex(sidebarFill, brandPrimary, 0.22, fallbackBgHex), bgLayer3, 0.35, fallbackBgHex)
    : mixHex(bgLayer2, '#FFFFFF', 0.55, '#FFFFFF');
  const floatingHover = isDarkSurface
    ? mixHex(elevatedFill, brandPrimary, 0.20, fallbackBgHex)
    : mixHex(elevatedFill, brandPrimary, 0.10, '#FFFFFF');

  // 代码块、行内代码、工具触发卡令牌：由各自主题色阶派生
  const codeBlockBg = isDarkSurface
    ? mixHex(bgBase, sidebarFill, 0.55, fallbackBgHex)
    : mixHex(bgBase, '#FFFFFF', 0.52, '#FFFFFF');
  const codeBannerBg = isDarkSurface
    ? mixHex(bgLayer1, bgLayer2, 0.50, fallbackBgHex)
    : mixHex(bgLayer1, '#FFFFFF', 0.25, '#FFFFFF');
  const inlineCodeBg = isDarkSurface
    ? mixHex(bgLayer2, brandPrimary, 0.16, fallbackBgHex)
    : mixHex(bgLayer1, brandPrimary, 0.08, '#FFFFFF');

  const bubbleSpec = BUBBLE_PALETTES[themeId]?.[paletteKey] || BUBBLE_PALETTES[themeId]?.[mode] || {
    bubble: isDarkSurface ? bgLayer3 : bgLayer1,
    highlight: isDarkSurface ? mixHex(bgLayer3, brandPrimary, 0.14, fallbackBgHex) : mixHex(bgLayer1, brandPrimary, 0.12, '#FFFFFF'),
    border: dswMap['--dsw-alias-border-l2'] || 'rgba(128, 128, 128, 0.18)',
  };

  // 超链接 & 「深度求索中」运行态色阶
  const linkColor = LINK_PALETTES[themeId]?.[paletteKey] || LINK_PALETTES[themeId]?.[mode] || brandPrimary;
  const linkRgb = parseHexRgb(linkColor);
  const brandRgb = parseHexRgb(brandPrimary);
  const deepDivingColor = isDarkSurface
    ? mixHex(brandPrimary, '#FFFFFF', 0.24, fallbackBgHex)
    : mixHex(brandPrimary, labelPrimary, 0.18, '#FFFFFF');
  const deepDivingShimmer = isDarkSurface
    ? mixHex(brandPrimary, '#FFFFFF', 0.72, fallbackBgHex)
    : mixHex(brandPrimary, '#FFFFFF', 0.62, '#FFFFFF');
  const shimmerSourceRgb = parseHexRgb(isDarkSurface ? mixHex(brandPrimary, '#FFFFFF', 0.45, fallbackBgHex) : brandPrimary);
  const labelShimmer = shimmerSourceRgb
    ? `rgba(${shimmerSourceRgb[0]}, ${shimmerSourceRgb[1]}, ${shimmerSourceRgb[2]}, ${isDarkSurface ? '0.46' : '0.34'})`
    : (isDarkSurface ? 'rgba(255, 255, 255, 0.42)' : 'rgba(15, 23, 42, 0.30)');

  sceneMap['--dsh-ag-bubble-border'] = bubbleSpec.border;
  sceneMap['--dsh-ag-reasoning-accent'] = brandPrimary;
  sceneMap['--dsh-ag-reasoning-bg'] = brandRgb
    ? `rgba(${brandRgb[0]}, ${brandRgb[1]}, ${brandRgb[2]}, ${isDarkSurface ? '0.07' : '0.045'})`
    : (isDarkSurface ? 'rgba(255, 255, 255, 0.04)' : 'rgba(15, 23, 42, 0.03)');
  sceneMap['--dsh-ag-running-pill-bg'] = brandRgb
    ? `rgba(${brandRgb[0]}, ${brandRgb[1]}, ${brandRgb[2]}, ${isDarkSurface ? '0.14' : '0.08'})`
    : (isDarkSurface ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.05)');
  sceneMap['--dsh-ag-running-pill-border'] = brandRgb
    ? `rgba(${brandRgb[0]}, ${brandRgb[1]}, ${brandRgb[2]}, ${isDarkSurface ? '0.30' : '0.22'})`
    : (isDarkSurface ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 23, 42, 0.14)');
  sceneMap['--dsh-ag-link-hover-bg'] = linkRgb
    ? `rgba(${linkRgb[0]}, ${linkRgb[1]}, ${linkRgb[2]}, ${isDarkSurface ? '0.15' : '0.09'})`
    : (isDarkSurface ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.08)');

  // 清透磨砂玻璃 Agent 分段气泡（极克制主题微润釉色 + 微渐变 + 顶部微光高光）
  const toRgba = (hexStr, alpha) => {
    const rgb = parseHexRgb(hexStr);
    if (!rgb) return isDarkSurface ? `rgba(18, 26, 40, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
  };
  const agentSpec = AGENT_BUBBLE_PALETTES[themeId]?.[paletteKey] || AGENT_BUBBLE_PALETTES[themeId]?.[mode];
  const agentBubbleHex = isDarkSurface
    ? mixHex(bgLayer2, bgLayer3, 0.30, fallbackBgHex)
    : mixHex('#FFFFFF', bgBase, 0.18, '#FFFFFF');
  const thinkBubbleHex = isDarkSurface
    ? bgLayer1
    : mixHex(bgLayer1, '#FFFFFF', 0.55, '#FFFFFF');
  const stepBubbleHex = isDarkSurface
    ? bgLayer2
    : mixHex(bgLayer1, '#FFFFFF', 0.48, '#FFFFFF');

  sceneMap['--dsh-ag-agent-bubble-bg'] = agentSpec?.bg || toRgba(agentBubbleHex, isDarkSurface ? '0.80' : '0.86');
  sceneMap['--dsh-ag-agent-bubble-border'] = agentSpec?.border || (brandRgb
    ? `rgba(${brandRgb[0]}, ${brandRgb[1]}, ${brandRgb[2]}, ${isDarkSurface ? '0.24' : '0.16'})`
    : (isDarkSurface ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.10)'));
  sceneMap['--dsh-ag-agent-bubble-highlight'] = agentSpec?.highlight
    || (isDarkSurface ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.72)');
  sceneMap['--dsh-ag-agent-bubble-shadow'] = agentSpec?.shadow
    || (isDarkSurface ? 'rgba(0, 0, 0, 0.30)' : 'rgba(15, 23, 42, 0.06)');
  sceneMap['--dsh-ag-think-bubble-bg'] = agentSpec?.thinkBg || toRgba(thinkBubbleHex, isDarkSurface ? '0.58' : '0.64');
  sceneMap['--dsh-ag-think-bubble-border'] = brandRgb
    ? `rgba(${brandRgb[0]}, ${brandRgb[1]}, ${brandRgb[2]}, ${isDarkSurface ? '0.20' : '0.14'})`
    : (isDarkSurface ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.08)');
  sceneMap['--dsh-ag-step-bubble-bg'] = agentSpec?.stepBg || toRgba(stepBubbleHex, isDarkSurface ? '0.64' : '0.68');
  sceneMap['--dsh-ag-step-bubble-border'] = brandRgb
    ? `rgba(${brandRgb[0]}, ${brandRgb[1]}, ${brandRgb[2]}, ${isDarkSurface ? '0.22' : '0.16'})`
    : (isDarkSurface ? 'rgba(255, 255, 255, 0.13)' : 'rgba(15, 23, 42, 0.09)');

  const defaults = {
    '--dsw-specific-input-major': rawLayer2 || dswMap['--dsw-alias-bg-layer-2'],
    '--dsw-specific-selector': dswMap['--dsw-alias-bg-module-platform'] || dswMap['--dsw-alias-bg-layer-1'],
    '--dsw-alias-interactive-bg-hover': dswMap['--dsw-alias-card-fill-hover'],
    '--dsw-alias-interactive-bg-hover-solid': dswMap['--dsw-alias-bg-layer-1'],
    '--dsw-alias-button-info-fill': dswMap['--dsw-alias-button-primary-fill'],
    '--dsw-alias-button-info-hover': dswMap['--dsw-alias-button-primary-hover'],
    '--dsw-focus-ring-color': dswMap['--dsw-alias-border-selected'],
    '--dsw-alias-button-elevated-fill': elevatedFill,
    '--dsw-alias-button-floating-fill': elevatedFill,
    '--dsw-alias-button-floating-hover': floatingHover,
    '--dsw-alias-border-l3': dswMap['--dsw-alias-border-l2'],
    '--dsw-specific-bubble': bubbleSpec.bubble,
    '--dsw-specific-bubble-highlight': bubbleSpec.highlight,
    '--dsw-alias-markdown-code-block': codeBlockBg,
    '--dsw-alias-markdown-code-block-banner': codeBannerBg,
    '--dsw-alias-markdown-inline-code': inlineCodeBg,
    '--dsw-alias-markdown-code-segment-selected': isDarkSurface ? bgLayer3 : bgLayer2,
    '--dsw-alias-markdown-code-segment-unselected': isDarkSurface ? bgBase : bgLayer1,
    '--dsw-alias-turn-trigger-bg': codeBannerBg,
    '--dsw-alias-markdown-citation': inlineCodeBg,
    '--dsw-alias-markdown-tag': inlineCodeBg,
    '--dsw-alias-link': linkColor,
    '--dsw-alias-label-deep-diving': deepDivingColor,
    '--dsw-alias-label-deep-diving-shimmer': deepDivingShimmer,
    '--dsw-alias-label-shimmer': labelShimmer,
  };

  for (const [key, val] of Object.entries(defaults)) {
    if (!dswMap[key] && val) {
      dswMap[key] = val;
    }
  }
}

const themes = {};
for (const t of extracted.THEMES_LIST) {
  const lightPal = t.palettes.light || {};
  const darkPal = t.palettes.dark || {};
  const lightDsw = {};
  const darkDsw = {};
  const lightScene = {};
  const darkScene = {};

  for (const [k, v] of Object.entries(lightPal)) {
    if (k.startsWith('--dsw-')) lightDsw[k] = v;
    else if (k.startsWith('--')) lightScene[k] = v;
  }
  for (const [k, v] of Object.entries(darkPal)) {
    if (k.startsWith('--dsw-')) darkDsw[k] = v;
    else if (k.startsWith('--')) darkScene[k] = v;
  }

  enrichModeTokens(t.id, 'light', lightDsw, lightScene, t.id === 'qwen' ? '#0F2250' : '#FFFFFF');
  enrichModeTokens(t.id, 'dark', darkDsw, darkScene, '#121824');

  const tokenOverrides = {};
  const allDswKeys = new Set([...Object.keys(lightDsw), ...Object.keys(darkDsw)]);
  for (const key of allDswKeys) {
    tokenOverrides[key] = {
      light: lightDsw[key] ?? darkDsw[key],
      dark: darkDsw[key] ?? lightDsw[key],
    };
  }

  let tokenOverridesPaper = null;
  let paperLightScene = null;
  if (t.palettes.lightPaper) {
    const paperPal = t.palettes.lightPaper;
    const paperLightDsw = {};
    paperLightScene = {};
    for (const [k, v] of Object.entries(paperPal)) {
      if (k.startsWith('--dsw-')) paperLightDsw[k] = v;
      else if (k.startsWith('--')) paperLightScene[k] = v;
    }
    enrichModeTokens(t.id, 'light', paperLightDsw, paperLightScene, '#F4F1E8', {
      paletteKey: 'lightPaper',
      isDarkSurface: false,
    });
    tokenOverridesPaper = {};
    const allPaperKeys = new Set([...Object.keys(paperLightDsw), ...Object.keys(darkDsw)]);
    for (const key of allPaperKeys) {
      tokenOverridesPaper[key] = {
        light: paperLightDsw[key] ?? darkDsw[key],
        dark: darkDsw[key] ?? paperLightDsw[key],
      };
    }
  }

  const art = {
    vector: {
      light: t.buildHeroArt('vector', 'light'),
      dark: t.buildHeroArt('vector', 'dark'),
    },
    anime: {
      light: t.buildHeroArt('anime', 'light'),
      dark: t.buildHeroArt('anime', 'dark'),
    },
  };

  const fxId = t.fxOptions?.[0]?.id || 'classic';
  const fxHtml = typeof t.buildSessionFx === 'function' ? t.buildSessionFx(fxId).trim() : '';
  if (!fxHtml) {
    throw new Error(`Missing fxHtml for theme: ${t.id}`);
  }

  const sceneVars = {
    light: lightScene,
    dark: darkScene,
  };
  if (paperLightScene) {
    sceneVars.lightPaper = paperLightScene;
  }

  const themeEntry = {
    id: t.id,
    name: t.name,
    shortName: t.shortName,
    pluginId: t.pluginId,
    badgeGrad: t.badgeGrad,
    lightLabel: t.lightBtn,
    darkLabel: t.darkBtn,
    fxLabel: t.fxOptions?.[0]?.label || '',
    iconSvg: extracted.THEME_ICONS[t.id],
    tokenOverrides,
    sceneVars,
    art,
    fxHtml,
  };
  if (tokenOverridesPaper) {
    themeEntry.tokenOverridesPaper = tokenOverridesPaper;
  }

  themes[t.id] = themeEntry;
}

const payload = {
  generatedAt: new Date().toISOString(),
  baseRadii: extracted.BASE_RADII,
  themes,
};

writeFileSync(outputPath, JSON.stringify(payload, null, 2), 'utf8');
console.log(`Synced ${Object.keys(themes).length} themes -> ${outputPath}`);
for (const [id, th] of Object.entries(themes)) {
  console.log(`  - ${id}: fxHtml=${th.fxHtml.length} chars`);
}
