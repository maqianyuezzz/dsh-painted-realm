/*
 * DSH 画境 / Painted Realm (dsh-painted-realm)
 * Copyright (c) 2026 DSH 画境 Contributors
 * SPDX-License-Identifier: MIT
 */
/* 5 套「画境」主题原始配色、图标 SVG、矢量几何画布与特效数据源（独立 ESM 模块，零外部依赖） */

// 主画布在原有 1440×900 构图两侧各留 80 单位，适配 16:9，同时保留 16:10 的完整高度。
// 海面、地面和星河延伸至 -160 / 1600，覆盖扩展边缘与原有轻微动效位移。

// ============== 统一现代极简双色主题图标 ==============
  const THEME_ICONS = {
    deepseek: (sz = 18) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none"><path d="M4 13.5C4 8.8 7.8 5.5 12.4 5.5c3 0 5.1 1.6 6 3.7.7 1.6 2 2 3.1 1.3-.3 1.8-1.6 2.9-3.2 2.9-.7 3.2-3.5 5.1-7.2 5.1-3.9 0-7.1-2.1-7.1-5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 17.6c3.2-2 5.7-4.5 7.4-8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8.5" cy="11.5" r="1.1" fill="currentColor"/></svg>`,
    claude: (sz = 18) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.7"/><g stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M18.7 5.3l-1.9 1.9M7.2 16.8l-1.9 1.9"/></g></svg>`,
    gpt: (sz = 18) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none"><path d="M12 3.2 19.6 7.6v8.8L12 20.8 4.4 16.4V7.6L12 3.2z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M12 7.2 15.8 12 12 16.8 8.2 12 12 7.2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>`,
    qwen: (sz = 18) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none"><path d="M2.35 10.5A12.6 12.6 0 0 1 21.65 10.5L16.29 15A5.6 5.6 0 0 0 7.71 15Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M12 18.6L7.71 15M12 18.6L16.29 15" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/><path d="M12 18.6V6.4M12 18.6L6.84 7.55M12 18.6L17.16 7.55" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-opacity="0.88"/><circle cx="12" cy="18.6" r="1.45" fill="currentColor"/></svg>`,
    gemini: (sz = 18) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none"><path d="M12 2.8c1 5.6 3.6 8.2 9.2 9.2-5.6 1-8.2 3.6-9.2 9.2-1-5.6-3.6-8.2-9.2-9.2 5.6-1 8.2-3.6 9.2-9.2z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="18.2" cy="5.8" r="1.2" fill="currentColor"/></svg>`
  };

  const UI_ICONS = {
    spark: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"><path d="M12 3c.8 4.8 3.2 7.2 8 8-4.8.8-7.2 3.2-8 8-.8-4.8-3.2-7.2-8-8 4.8-.8 7.2-3.2 8-8z"/></svg>`,
    chat: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"><path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 4V6z"/></svg>`,
    sliders: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M4 7h16M4 17h16M9 4v6M15 14v6"/></svg>`,
    wand: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="m4 20 11-11M14 5l1.5 3.5L19 10l-3.5 1.5L14 15l-1.5-3.5L9 10l3.5-1.5z"/></svg>`
  };

  const ORIGINAL_PALETTE = {
    label: '原版 DSH 基准',
    '--dsw-alias-bg-base': '#FFFFFF',
    '--dsw-specific-sidebar-fill': '#F7F8FA',
    '--dsw-alias-bg-layer-1': '#FFFFFF',
    '--dsw-alias-bg-layer-2': '#FFFFFF',
    '--dsw-alias-bg-layer-3': '#FFFFFF',
    '--dsw-alias-bg-module-platform': '#F3F5F8',
    '--dsw-alias-card-fill-hover': '#F0F1F4',
    '--dsw-menu-surface-fill': '#FFFFFF',
    '--dsw-alias-border-l1': 'rgba(0, 0, 0, 0.05)',
    '--dsw-alias-border-l2': 'rgba(0, 0, 0, 0.11)',
    '--dsw-alias-border-selected': 'rgba(0, 0, 0, 0.18)',
    '--dsw-alias-label-primary': '#111827',
    '--dsw-alias-label-primary-foreground': '#FFFFFF',
    '--dsw-alias-label-secondary': '#4B5563',
    '--dsw-alias-label-tertiary': '#9CA3AF',
    '--dsw-alias-brand-primary': '#000000',
    '--dsw-alias-brand-text': '#000000',
    '--dsw-alias-button-primary-fill': '#000000',
    '--dsw-alias-button-primary-hover': '#374151',
    '--dsw-alias-state-business-primary': 'rgb(65, 118, 230)',
    '--dsw-alias-state-business-tertiary': 'rgb(228, 237, 253)',
    '--dsw-alias-state-done-primary': '#7C3AED',
    '--dsw-alias-state-success-primary': 'rgb(34, 197, 94)',
    '--dsw-alias-state-success-tertiary': 'rgb(230, 250, 237)',
    '--dsw-alias-scrollbar-bg-l1': 'rgb(220, 220, 220)',
    '--dsw-alias-scrollbar-hover-l1': 'rgb(195, 195, 195)',
    '--scene-stars-opacity': '0'
  };

  function resolveThemePalettes(themeObj) {
    return themeObj ? themeObj.palettes : null;
  }

  const COMPANION_STATES = {
    idle: {
      badge: '待机中',
      getMsg: (t) => t.copy.bubble
    },
    thinking: {
      badge: '思考中',
      getMsg: (t) => `${t.shortName.replace('主题', '')} · 正在推演架构方案…`
    },
    coding: {
      badge: '写代码',
      getMsg: () => '正在为你落盘样式与交互动效，请稍候…'
    },
    done: {
      badge: '已完成',
      getMsg: () => '方案已就绪！点击切换不同流派慢慢挑选吧'
    }
  };

  function buildAnimeOverlay(themeId, palette, isRightbar) {
    const isDark = palette === 'dark';
    const uid = `anm-${themeId}-${isDark ? 'd' : 'l'}-${isRightbar ? 'rb' : 'hd'}`;
    if (isRightbar) {
      const rayColor = isDark
        ? ({ deepseek: '#64c6ff', claude: '#ffcf76', gpt: '#9ad0ff', qwen: '#ffcf86', gemini: '#f094d8' }[themeId] || '#ffffff')
        : ({ deepseek: '#ffffff', claude: '#fff2cc', gpt: '#e8f4ff', qwen: '#fff7dc', gemini: '#f7c8ec' }[themeId] || '#ffffff');
      return `
        <svg class="scenery-ambient-particles" viewBox="0 0 360 320" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="${uid}-rg" cx="55%" cy="32%" r="60%">
              <stop offset="0%" stop-color="${rayColor}" stop-opacity="${isDark ? '0.45' : '0.52'}"/>
              <stop offset="100%" stop-color="${rayColor}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse class="art-ray-breathe" cx="210" cy="110" rx="140" ry="110" fill="url(#${uid}-rg)"/>
          <g fill="${rayColor}" opacity="${isDark ? '0.82' : '0.72'}">
            <circle class="art-twinkle" cx="84" cy="186" r="1.8"/>
            <circle class="art-twinkle-alt" cx="272" cy="142" r="2.2"/>
            <circle class="art-dust-rise" cx="154" cy="248" r="1.6"/>
            <circle class="art-twinkle" cx="236" cy="264" r="1.5"/>
          </g>
        </svg>`;
    }

    if (themeId === 'deepseek') {
      return `
        <svg class="scenery-ambient-particles" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="${uid}-beam" x1="0%" y1="0%" x2="35%" y2="100%">
              <stop offset="0%" stop-color="${isDark ? '#8aefff' : '#ffffff'}" stop-opacity="${isDark ? '0.28' : '0.46'}"/>
              <stop offset="100%" stop-color="${isDark ? '#38d6ee' : '#d8f2ff'}" stop-opacity="0"/>
            </linearGradient>
            <radialGradient id="${uid}-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${isDark ? '#7cf0ff' : '#fff8e2'}" stop-opacity="${isDark ? '0.42' : '0.48'}"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </radialGradient>
          </defs>
          ${isDark ? `
            <circle class="art-ray-breathe" cx="930" cy="150" r="175" fill="url(#${uid}-halo)"/>
            <g fill="#8ef3ff">
              <circle class="art-twinkle" cx="195" cy="545" r="2.2"/>
              <circle class="art-twinkle-alt" cx="268" cy="588" r="1.6"/>
              <circle class="art-twinkle" cx="870" cy="560" r="2.4"/>
              <circle class="art-twinkle-alt" cx="980" cy="532" r="1.8"/>
              <circle class="art-twinkle" cx="1065" cy="604" r="2.1"/>
              <circle class="art-dust-rise" cx="760" cy="620" r="2"/>
            </g>
          ` : `
            <polygon class="art-ray-breathe" points="760,-20 960,-20 620,720 380,720" fill="url(#${uid}-beam)"/>
            <polygon class="art-ray-breathe" points="980,-20 1120,-20 880,720 710,720" fill="url(#${uid}-beam)"/>
            <g fill="#ffffff" opacity="0.82">
              <circle class="art-dust-rise" cx="220" cy="550" r="2.2"/>
              <circle class="art-dust-rise" cx="880" cy="585" r="2.4"/>
              <circle class="art-twinkle" cx="955" cy="540" r="2"/>
              <circle class="art-twinkle-alt" cx="1040" cy="610" r="1.8"/>
            </g>
          `}
        </svg>`;
    }

    if (themeId === 'claude') {
      return `
        <svg class="scenery-ambient-particles" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="${uid}-sunbeam" x1="15%" y1="0%" x2="55%" y2="100%">
              <stop offset="0%" stop-color="${isDark ? '#ffd07c' : '#fff2bf'}" stop-opacity="${isDark ? '0.32' : '0.48'}"/>
              <stop offset="100%" stop-color="#ffd28a" stop-opacity="0"/>
            </linearGradient>
            <radialGradient id="${uid}-torch" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffcf6e" stop-opacity="0.56"/>
              <stop offset="100%" stop-color="#ff9d42" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <polygon class="art-ray-breathe" points="160,-10 340,-10 720,720 490,720" fill="url(#${uid}-sunbeam)"/>
          <polygon class="art-ray-breathe" points="860,-10 1010,-10 1160,720 960,720" fill="url(#${uid}-sunbeam)"/>
          ${isDark ? `
            <circle class="art-ray-breathe" cx="185" cy="480" r="85" fill="url(#${uid}-torch)"/>
            <circle class="art-ray-breathe" cx="1015" cy="480" r="85" fill="url(#${uid}-torch)"/>
            <g fill="#ffe4a8">
              <circle class="art-twinkle" cx="310" cy="140" r="1.8"/>
              <circle class="art-twinkle-alt" cx="920" cy="110" r="2"/>
              <circle class="art-dust-rise" cx="240" cy="540" r="2"/>
              <circle class="art-dust-rise" cx="965" cy="550" r="2.2"/>
            </g>
          ` : `
            <g fill="#fff1c4" opacity="0.86">
              <circle class="art-dust-rise" cx="220" cy="460" r="2.2"/>
              <circle class="art-dust-rise" cx="340" cy="550" r="1.8"/>
              <circle class="art-dust-rise" cx="930" cy="520" r="2.3"/>
              <circle class="art-twinkle" cx="1020" cy="430" r="2"/>
            </g>
          `}
        </svg>`;
    }

    if (themeId === 'gpt') {
      return `
        <svg class="scenery-ambient-particles" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="${uid}-moon" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${isDark ? '#b4dcff' : '#ffffff'}" stop-opacity="${isDark ? '0.44' : '0.48'}"/>
              <stop offset="100%" stop-color="#8cc8ff" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle class="art-ray-breathe" cx="600" cy="160" r="${isDark ? '210' : '185'}" fill="url(#${uid}-moon)"/>
          <g fill="${isDark ? '#cde9ff' : '#ffffff'}" opacity="0.88">
            <path class="art-twinkle" d="M190 210 L193 219 L202 222 L193 225 L190 234 L187 225 L178 222 L187 219 Z"/>
            <path class="art-twinkle-alt" d="M1010 245 L1013 254 L1022 257 L1013 260 L1010 269 L1007 260 L998 257 L1007 254 Z"/>
            <circle class="art-dust-rise" cx="250" cy="510" r="2"/>
            <circle class="art-dust-rise" cx="940" cy="495" r="2.2"/>
            <circle class="art-twinkle" cx="840" cy="590" r="1.8"/>
            <circle class="art-twinkle-alt" cx="350" cy="585" r="1.7"/>
          </g>
        </svg>`;
    }

    if (themeId === 'qwen') {
      // 老版千问：青花鎏金轩窗与画舫夜景（轻波纹、暖灯柔晕、游船与拱桥水影）
      return `
        <svg class="scenery-ambient-particles" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="${uid}-lamp" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${isDark ? '#ffcf74' : '#fff8e2'}" stop-opacity="${isDark ? '0.56' : '0.45'}"/>
              <stop offset="100%" stop-color="#ffb85c" stop-opacity="0"/>
            </radialGradient>
          </defs>
          ${isDark ? `
            <circle class="art-lantern-sway" cx="122" cy="164" r="95" fill="url(#${uid}-lamp)"/>
            <circle class="art-lantern-sway" cx="1126" cy="245" r="92" fill="url(#${uid}-lamp)"/>
            <ellipse class="art-ray-breathe" cx="980" cy="585" rx="140" ry="68" fill="url(#${uid}-lamp)"/>
          ` : `
            <circle class="art-ray-breathe" cx="990" cy="180" r="185" fill="url(#${uid}-lamp)"/>
          `}
          <g stroke="${isDark ? '#ffe09c' : '#ffffff'}" fill="none" stroke-linecap="round" opacity="${isDark ? '0.62' : '0.68'}">
            <path class="art-wave-glide" d="M440 608 Q520 600 600 608 T760 608" stroke-width="1.6"/>
            <path class="art-wave-glide-rev" d="M680 644 Q785 636 890 644 T1060 644" stroke-width="1.5"/>
            <ellipse class="art-ripple-expand" cx="560" cy="600" rx="26" ry="7" stroke-width="1.2"/>
          </g>
          <g fill="${isDark ? '#ffe4ae' : '#ffffff'}" opacity="0.82">
            <circle class="art-dust-rise" cx="285" cy="480" r="1.9"/>
            <circle class="art-dust-rise" cx="945" cy="470" r="2.1"/>
          </g>
        </svg>`;
    }

    // gemini：星河幻梦（淡薰衣草紫 + 樱粉 + 香槟鎏金光效与镜湖微芒）
    return `
      <svg class="scenery-ambient-particles" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="${uid}-aurora" x1="0%" y1="0%" x2="100%" y2="20%">
            <stop offset="0%" stop-color="${isDark ? '#9a68ff' : '#e4c2ff'}" stop-opacity="0"/>
            <stop offset="45%" stop-color="${isDark ? '#f07cb8' : '#f7b8de'}" stop-opacity="${isDark ? '0.40' : '0.34'}"/>
            <stop offset="100%" stop-color="${isDark ? '#f5bf58' : '#f5cf7b'}" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="${uid}-gemhalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${isDark ? '#f5bf58' : '#fff0cf'}" stop-opacity="${isDark ? '0.38' : '0.46'}"/>
            <stop offset="100%" stop-color="#f07cb8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <path class="art-ray-breathe" d="M0 190 C320 90 740 270 1200 120 L1200 225 C740 365 320 185 0 285 Z" fill="url(#${uid}-aurora)"/>
        <circle class="art-ray-breathe" cx="1010" cy="140" r="170" fill="url(#${uid}-gemhalo)"/>
        <g stroke="#ffe6f4" stroke-linecap="round">
          <line class="art-meteor-shoot" x1="250" y1="84" x2="345" y2="148" stroke-width="2.1"/>
          <line class="art-meteor-long" x1="955" y1="74" x2="1068" y2="146" stroke-width="2.2"/>
        </g>
        <g fill="${isDark ? '#ffd9ec' : '#fff7eb'}">
          <path class="art-twinkle" d="M168 182 L171 191 L180 194 L171 197 L168 206 L165 197 L156 194 L165 191 Z"/>
          <path class="art-twinkle-alt" d="M1040 165 L1043 173 L1051 176 L1043 179 L1040 187 L1037 179 L1029 176 L1037 173 Z"/>
          <circle class="art-dust-rise" cx="215" cy="585" r="2.2"/>
          <circle class="art-twinkle" cx="980" cy="602" r="2.4"/>
        </g>
        <g stroke="${isDark ? '#f7c2e2' : '#ffffff'}" fill="none" stroke-linecap="round" opacity="0.56">
          <path class="art-wave-glide" d="M220 656 Q315 648 410 656 T600 656" stroke-width="1.4"/>
          <path class="art-wave-glide-rev" d="M710 672 Q805 664 900 672 T1080 672" stroke-width="1.3"/>
        </g>
      </svg>`;
  }

  const THEMES = {
    deepseek: {
      id: 'deepseek',
      name: '海屿',
      shortName: '海屿',
      pluginId: 'dsh-deepseek-chan-beach',
      mascot: './assets/deepseek-chan.webp',
      badgeGrad: 'linear-gradient(135deg, #1E6091, #5EA7DA)',
      stageGlowA: 'rgba(30, 96, 145, 0.22)',
      stageGlowB: 'rgba(94, 167, 218, 0.16)',
      lightBtn: '阳光海滩',
      darkBtn: '星夜海滩',
      brandIcon: (sz) => THEME_ICONS.deepseek(sz),
      copy: {
        greeting: '今天想去哪片海域写代码？',
        bubble: 'Master，海风与代码都准备好啦',
        easterTip: '彩蛋提示：点击空白海面，会有小鲸鱼跃出水面',
        modelChip: 'DeepSeek-V3.2',
        presetChip: '预设 · 海岸架构师',
        placeholder: '输入你的任务、拖入文件，或用 / 触发命令…',
        chatPlaceholder: '继续和 DeepSeek 娘一起微调海岸主题细节…',
        rightTabLabel: '海滩导航',
        rightState: '双模式蓝白海岸已激活',
        rightCardTitle: '蔚蓝海岸度假区说明',
        rightCardDesc: '前景卡片采用海盐磨砂玻璃，保证代码与文档高对比度可读性的同时，清晰透出碧海波光、灯塔帆船与 DeepSeek 娘。',
        chatUserMsg: '帮我把 DeepSeek Harness 改造成「DeepSeek 娘 · 蔚蓝海岸度假风」：左边选中框要有流动海浪动效，右边变成海风沙滩度假区，同时保持后续更新兼容性！',
        chatThinkTitle: '按 DSH 红线挂载三层海浪与沙滩磨砂表面',
        chatThinkBody: '配色全量走官方 <code>ctx.theme.overrideTokens</code>，海浪动效仅通过稳定选中状态属性挂在背景层，右侧沙滩风景与 DeepSeek 娘设置 <code>pointer-events: none</code>。',
        chatApplyFile: 'beach-theme.css · 蓝白海岸色板 + 三层涌浪选中带',
        chatApplyBody: '已完成「阳光白昼海滩」与「星夜月光海滩」成对官方令牌注入；现在点击左侧任意会话行，可以看到海浪平滑流过选中框。',
        quickPrompts: ['查看对话流 + 右侧沙滩工作区', '调整圆润度与海浪动效', '点击空白海面召唤跃出鲸鱼']
      },
      palettes: {
        light: {
          label: '深海浓韵白昼 · #1E6091',
          '--dsw-alias-bg-base': '#DFEBF5',
          '--dsw-specific-sidebar-fill': '#CEE0F0',
          '--dsw-alias-bg-layer-1': '#D6E6F4',
          '--dsw-alias-bg-layer-2': 'rgba(255, 255, 255, 0.90)',
          '--dsw-alias-bg-layer-3': '#FFFFFF',
          '--dsw-alias-bg-module-platform': 'rgba(202, 222, 240, 0.86)',
          '--dsw-alias-card-fill-hover': 'rgba(30, 96, 145, 0.14)',
          '--dsw-menu-surface-fill': 'rgba(252, 254, 255, 0.96)',
          '--dsw-alias-border-l1': 'rgba(30, 96, 145, 0.14)',
          '--dsw-alias-border-l2': 'rgba(30, 96, 145, 0.28)',
          '--dsw-alias-border-selected': 'rgba(30, 96, 145, 0.68)',
          '--dsw-alias-label-primary': '#0B2033',
          '--dsw-alias-label-primary-foreground': '#FFFFFF',
          '--dsw-alias-label-secondary': '#32516C',
          '--dsw-alias-label-tertiary': '#5E7C98',
          '--dsw-alias-brand-primary': '#1E6091',
          '--dsw-alias-brand-text': '#164B75',
          '--dsw-alias-button-primary-fill': '#1E6091',
          '--dsw-alias-button-primary-hover': '#164B73',
          '--dsw-alias-state-business-primary': '#1E6091',
          '--dsw-alias-state-business-tertiary': 'rgba(30, 96, 145, 0.20)',
          '--dsw-alias-state-done-primary': '#2E74AB',
          '--dsw-alias-state-success-primary': '#23827A',
          '--dsw-alias-state-success-tertiary': 'rgba(35, 130, 122, 0.16)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(30, 96, 145, 0.28)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(30, 96, 145, 0.48)',
          '--wave-box-base': 'rgba(30, 96, 145, 0.20)',
          '--wave-glow': 'rgba(30, 96, 145, 0.28)',
          '--wave-fill-back': 'rgba(46, 118, 174, 0.30)',
          '--wave-fill-front': 'rgba(30, 96, 145, 0.42)',
          '--wave-foam-stroke': 'rgba(255, 255, 255, 0.94)',
          '--scene-sky-grad': 'linear-gradient(168deg, #E2EEF8 0%, #D1E3F2 56%, #E5EFF8 100%)',
          '--scene-mesh-a': 'rgba(30, 96, 145, 0.30)',
          '--scene-mesh-b': 'rgba(56, 128, 184, 0.24)',
          '--scene-mesh-c': 'rgba(130, 178, 218, 0.26)',
          '--scene-ink-strong': 'rgba(30, 96, 145, 0.34)',
          '--scene-ink-soft': 'rgba(30, 96, 145, 0.18)',
          '--scene-ink-faint': 'rgba(30, 96, 145, 0.08)',
          '--scene-accent-line': 'rgba(30, 96, 145, 0.48)',
          '--scene-fill-glass': 'rgba(30, 96, 145, 0.12)',
          '--scene-grid-color': 'rgba(30, 96, 145, 0.08)',
          '--scene-center-veil': 'rgba(226, 238, 248, 0.34)',
          '--scene-grain-opacity': '0.032',
          '--scene-sparkle-a': '#9cd4fb',
          '--scene-sparkle-b': '#f6e7c6',
          '--scene-stars-opacity': '0',
          '--art-layer-far': 'rgba(118, 166, 206, 0.40)',
          '--art-layer-mid': 'rgba(66, 126, 176, 0.46)',
          '--art-layer-near': 'rgba(34, 100, 152, 0.50)',
          '--art-layer-front': 'rgba(22, 72, 114, 0.54)',
          '--art-rim': 'rgba(255, 255, 255, 0.92)',
          '--art-glow': 'rgba(244, 232, 206, 0.78)',
          '--art-sand': 'rgba(224, 218, 204, 0.80)'
        },
        dark: {
          label: '深海潜渊夜 · #1E6091',
          '--dsw-alias-bg-base': '#05111C',
          '--dsw-specific-sidebar-fill': '#081829',
          '--dsw-alias-bg-layer-1': '#0D2238',
          '--dsw-alias-bg-layer-2': 'rgba(13, 34, 56, 0.86)',
          '--dsw-alias-bg-layer-3': '#132F4D',
          '--dsw-alias-bg-module-platform': 'rgba(18, 42, 68, 0.86)',
          '--dsw-alias-card-fill-hover': 'rgba(79, 168, 232, 0.16)',
          '--dsw-menu-surface-fill': 'rgba(12, 32, 52, 0.96)',
          '--dsw-alias-border-l1': 'rgba(94, 174, 238, 0.13)',
          '--dsw-alias-border-l2': 'rgba(94, 174, 238, 0.26)',
          '--dsw-alias-border-selected': 'rgba(79, 168, 232, 0.64)',
          '--dsw-alias-label-primary': '#EDF6FD',
          '--dsw-alias-label-primary-foreground': '#05111C',
          '--dsw-alias-label-secondary': '#9ABBD8',
          '--dsw-alias-label-tertiary': '#5F84A6',
          '--dsw-alias-brand-primary': '#4FA8E8',
          '--dsw-alias-brand-text': '#88C8F6',
          '--dsw-alias-button-primary-fill': '#1E6091',
          '--dsw-alias-button-primary-hover': '#2B78B2',
          '--dsw-alias-state-business-primary': '#4FA8E8',
          '--dsw-alias-state-business-tertiary': 'rgba(79, 168, 232, 0.20)',
          '--dsw-alias-state-done-primary': '#6AB4F5',
          '--dsw-alias-state-success-primary': '#4CC9B8',
          '--dsw-alias-state-success-tertiary': 'rgba(76, 201, 184, 0.18)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(79, 168, 232, 0.24)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(79, 168, 232, 0.44)',
          '--wave-box-base': 'rgba(30, 96, 145, 0.38)',
          '--wave-glow': 'rgba(79, 168, 232, 0.30)',
          '--wave-fill-back': 'rgba(42, 118, 176, 0.40)',
          '--wave-fill-front': 'rgba(79, 168, 232, 0.34)',
          '--wave-foam-stroke': 'rgba(206, 238, 255, 0.82)',
          '--scene-sky-grad': 'linear-gradient(168deg, #030C15 0%, #071829 54%, #0C2540 100%)',
          '--scene-mesh-a': 'rgba(30, 96, 145, 0.36)',
          '--scene-mesh-b': 'rgba(79, 168, 232, 0.24)',
          '--scene-mesh-c': 'rgba(22, 74, 116, 0.26)',
          '--scene-ink-strong': 'rgba(96, 180, 240, 0.32)',
          '--scene-ink-soft': 'rgba(79, 168, 232, 0.18)',
          '--scene-ink-faint': 'rgba(79, 168, 232, 0.08)',
          '--scene-accent-line': 'rgba(116, 198, 250, 0.46)',
          '--scene-fill-glass': 'rgba(79, 168, 232, 0.11)',
          '--scene-grid-color': 'rgba(94, 174, 238, 0.08)',
          '--scene-center-veil': 'rgba(5, 17, 28, 0.36)',
          '--scene-grain-opacity': '0.038',
          '--scene-sparkle-a': '#9cd8ff',
          '--scene-sparkle-b': '#f4e6c8',
          '--scene-stars-opacity': '0.82',
          '--art-layer-far': 'rgba(18, 56, 90, 0.62)',
          '--art-layer-mid': 'rgba(26, 82, 130, 0.58)',
          '--art-layer-near': 'rgba(42, 114, 172, 0.52)',
          '--art-layer-front': 'rgba(12, 42, 70, 0.84)',
          '--art-rim': 'rgba(166, 220, 255, 0.76)',
          '--art-glow': 'rgba(184, 228, 255, 0.58)',
          '--art-sand': 'rgba(42, 68, 92, 0.70)'
        }
      },
      fxOptions: [
        { id: 'classic', label: '碧海三层浪' }
      ],
      buildSessionFx(variantId = 'classic') {
        const front = `<svg viewBox="0 0 240 44" preserveAspectRatio="none"><path d="M0 24 Q30 14 60 24 T120 24 T180 24 T240 24 L240 44 L0 44 Z" fill="var(--wave-fill-front)"/><path d="M0 24 Q30 14 60 24 T120 24 T180 24 T240 24" fill="none" stroke="var(--wave-foam-stroke)" stroke-width="1.6"/><circle cx="48" cy="14" r="1.4" fill="var(--wave-foam-stroke)" opacity="0.8"/><circle cx="164" cy="13" r="1.2" fill="var(--wave-foam-stroke)" opacity="0.75"/></svg>`;
        const back = `<svg viewBox="0 0 240 44" preserveAspectRatio="none"><path d="M0 20 Q30 29 60 20 T120 20 T180 20 T240 20 L240 44 L0 44 Z" fill="var(--wave-fill-back)"/></svg>`;
        return `<div class="wave-bob"><div class="wave-track back">${back}${back}</div><div class="wave-track">${front}${front}</div></div>`;
      },
      buildHeroArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, false);
        const uid = 'ds-vec';
        return `
        <svg class="scenery-art-svg" viewBox="-80 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="${uid}-wash" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="24"/></filter>
            <filter id="${uid}-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>
            <radialGradient id="${uid}-sunWash" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="var(--art-glow)" stop-opacity="0.72"/>
              <stop offset="46%" stop-color="var(--art-glow)" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="${uid}-beamGrad" x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%" stop-color="var(--art-glow)" stop-opacity="0.62"/>
              <stop offset="55%" stop-color="var(--art-glow)" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="${uid}-seaWashA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-layer-far)" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="var(--art-layer-mid)" stop-opacity="0.22"/>
            </linearGradient>
            <linearGradient id="${uid}-seaWashB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-layer-mid)" stop-opacity="0.46"/>
              <stop offset="100%" stop-color="var(--art-layer-near)" stop-opacity="0.34"/>
            </linearGradient>
            <linearGradient id="${uid}-seaWashC" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-layer-near)" stop-opacity="0.42"/>
              <stop offset="100%" stop-color="var(--art-layer-front)" stop-opacity="0.55"/>
            </linearGradient>
            <linearGradient id="${uid}-sandWash" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="var(--art-sand)" stop-opacity="0.82"/>
              <stop offset="68%" stop-color="var(--art-sand)" stop-opacity="0.56"/>
              <stop offset="100%" stop-color="var(--art-layer-far)" stop-opacity="0.18"/>
            </linearGradient>
            <linearGradient id="${uid}-whaleWash" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.52"/>
              <stop offset="45%" stop-color="var(--art-layer-near)" stop-opacity="0.62"/>
              <stop offset="100%" stop-color="var(--art-layer-front)" stop-opacity="0.72"/>
            </linearGradient>
            <linearGradient id="${uid}-lineFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--scene-accent-line)" stop-opacity="0"/>
              <stop offset="22%" stop-color="var(--scene-accent-line)" stop-opacity="0.72"/>
              <stop offset="78%" stop-color="var(--scene-accent-line)" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="var(--scene-accent-line)" stop-opacity="0"/>
            </linearGradient>
          </defs>

          <!-- 1. 柔光水彩天海晕染底（通透无硬边） -->
          <g opacity="0.86">
            <ellipse cx="1210" cy="175" rx="310" ry="210" fill="url(#${uid}-sunWash)" filter="url(#${uid}-wash)" class="art-ray-breathe"/>
            <ellipse cx="260" cy="590" rx="340" ry="110" fill="var(--art-layer-far)" opacity="0.34" filter="url(#${uid}-wash)"/>
            <ellipse cx="1090" cy="640" rx="380" ry="130" fill="var(--art-layer-mid)" opacity="0.28" filter="url(#${uid}-wash)"/>
          </g>

          <!-- 2. 左上与右上古航海星图精雕细线（高定装饰框景） -->
          <g fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.85">
            <!-- 左上细角框与经纬标尺 -->
            <path d="M44 108 V48 H126 M52 94 V56 H112" stroke="var(--scene-ink-strong)" stroke-width="0.95" opacity="0.68"/>
            <path d="M126 48 H268" stroke-dasharray="3 6" opacity="0.6"/>
            <circle cx="52" cy="56" r="2.2" fill="var(--scene-accent-line)" stroke="none"/>
            <!-- 右上太阳与精密航海罗盘刻度环 -->
            <g transform="translate(1222, 166)">
              <circle r="138" stroke="var(--scene-ink-faint)" stroke-width="0.8"/>
              <circle r="112" stroke="var(--scene-ink-soft)" stroke-width="0.85" stroke-dasharray="2 7" class="art-spin-slow"/>
              <circle r="84" stroke="var(--scene-accent-line)" stroke-width="0.95" opacity="0.65"/>
              <g class="art-spin-slow-rev" stroke="var(--scene-ink-strong)" stroke-width="0.85" opacity="0.58">
                <line x1="0" y1="-126" x2="0" y2="-92"/><line x1="0" y1="92" x2="0" y2="126"/>
                <line x1="-126" y1="0" x2="-92" y2="0"/><line x1="92" y1="0" x2="126" y2="0"/>
                <line x1="-78" y1="-78" x2="-63" y2="-63"/><line x1="63" y1="63" x2="78" y2="78"/>
                <line x1="78" y1="-78" x2="63" y2="-63"/><line x1="-63" y1="63" x2="-78" y2="78"/>
              </g>
              <circle r="44" fill="url(#${uid}-sunWash)" stroke="var(--art-rim)" stroke-width="1.15" opacity="0.92"/>
              <circle r="24" fill="var(--art-glow)" opacity="0.52"/>
              <!-- 罗盘细指针菱形 -->
              <path d="M0 -64 L5 -48 L0 -38 L-5 -48 Z" fill="var(--scene-accent-line)" stroke="none" opacity="0.72"/>
            </g>
          </g>

          <!-- 3. 远空优雅细线海鸥 -->
          <g fill="none" stroke="var(--scene-ink-strong)" stroke-width="1.15" stroke-linecap="round" opacity="0.55" class="art-drift-slow">
            <path d="M982 224 Q994 212 1006 222 Q1018 212 1030 225"/>
            <path d="M1044 256 Q1053 247 1062 254 Q1071 247 1080 256" stroke-width="0.95"/>
            <path d="M352 248 Q362 238 372 246 Q382 238 392 248" stroke-width="0.9"/>
          </g>

          <!-- 4. 远海地平线水彩层 + 精雕立体灯塔礁岛 + 双桅帆船 -->
          <g>
            <!-- 远海水平水彩面 -->
            <path d="M-160 604 Q360 590 740 602 T1600 594 L1600 920 L-160 920 Z" fill="url(#${uid}-seaWashA)"/>
            <line x1="0" y1="600" x2="1440" y2="596" stroke="url(#${uid}-lineFade)" stroke-width="0.9" opacity="0.6"/>

            <!-- 左侧远岸礁石与建筑级精雕灯塔 -->
            <g transform="translate(178, 594)">
              <!-- 礁石水彩与精雕等高线 -->
              <path d="M-92 12 C-66 -12, -26 -24, 14 -20 C52 -16, 86 -2, 118 12 Z" fill="var(--art-layer-mid)" opacity="0.55"/>
              <path d="M-92 12 C-66 -12, -26 -24, 14 -20 C52 -16, 86 -2, 118 12" fill="none" stroke="var(--scene-ink-strong)" stroke-width="1.1"/>
              <path d="M-54 6 C-34 -8, -4 -14, 24 -10 M-26 9 C-8 0, 18 -2, 46 6" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.75"/>
              <!-- 灯塔扫海暖光束（柔光水彩） -->
              <path d="M6 -112 L252 -156 L252 -74 Z" fill="url(#${uid}-beamGrad)" filter="url(#${uid}-soft)" class="art-ray-breathe"/>
              <path d="M6 -112 L210 -144 M6 -112 L210 -86" stroke="var(--art-rim)" stroke-width="0.65" stroke-dasharray="4 6" opacity="0.45"/>
              <!-- 灯塔主体（受光面 + 背光面 + 精细建筑线条） -->
              <path d="M-12 -16 L-7 -98 H15 L20 -16 Z" fill="var(--art-rim)" fill-opacity="0.46" stroke="var(--scene-ink-strong)" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M4 -16 L6 -98 H15 L20 -16 Z" fill="var(--art-layer-near)" opacity="0.34"/>
              <!-- 灯塔水平分节线、拱窗与观景栏杆 -->
              <path d="M-10 -42 H18 M-9 -68 H17 M-8 -88 H16" stroke="var(--scene-ink-strong)" stroke-width="0.85" opacity="0.75"/>
              <path d="M-13 -98 H21 V-103 H-13 Z" fill="var(--art-layer-mid)" fill-opacity="0.5" stroke="var(--scene-ink-strong)" stroke-width="1"/>
              <!-- 灯室玻璃拱格与尖顶 -->
              <rect x="-5" y="-120" width="18" height="17" rx="1" fill="var(--art-glow)" fill-opacity="0.75" stroke="var(--scene-ink-strong)" stroke-width="1"/>
              <path d="M0 -120 V-103 M8 -120 V-103" stroke="var(--scene-ink-strong)" stroke-width="0.75"/>
              <path d="M-8 -120 Q4 -134 16 -120 Z" fill="var(--art-layer-near)" fill-opacity="0.65" stroke="var(--scene-ink-strong)" stroke-width="1"/>
              <line x1="4" y1="-130" x2="4" y2="-142" stroke="var(--scene-ink-strong)" stroke-width="1.1" stroke-linecap="round"/>
              <circle cx="4" cy="-112" r="16" fill="var(--art-glow)" opacity="0.65" filter="url(#${uid}-soft)" class="art-ray-breathe"/>
              <!-- 塔身细小拱窗 -->
              <path d="M2 -54 V-60 A2.5 2.5 0 0 1 7 -60 V-54 Z M2 -28 V-34 A2.5 2.5 0 0 1 7 -34 V-28 Z" fill="var(--scene-ink-strong)" opacity="0.65"/>
              <!-- 水面灯塔微弱倒影 -->
              <g stroke="var(--scene-accent-line)" stroke-width="0.85" stroke-linecap="round" opacity="0.38">
                <line x1="-8" y1="22" x2="18" y2="22"/><line x1="-2" y1="30" x2="14" y2="30"/><line x1="1" y1="38" x2="10" y2="38"/>
              </g>
            </g>

            <!-- 中右远海精细双桅帆船（含拉索与水面波光倒影） -->
            <g transform="translate(886, 594)" opacity="0.82" class="art-drift-slow">
              <!-- 主帆与前三角帆（柔光水彩 + 细线帆骨） -->
              <path d="M0 -4 L0 -66 C18 -46, 26 -24, 24 -4 Z" fill="var(--art-rim)" fill-opacity="0.58" stroke="var(--scene-ink-strong)" stroke-width="1"/>
              <path d="M-4 -4 L-4 -52 C-16 -36, -24 -18, -26 -4 Z" fill="var(--art-layer-far)" fill-opacity="0.52" stroke="var(--scene-ink-strong)" stroke-width="0.95"/>
              <!-- 纤细桅杆与旗标 -->
              <line x1="0" y1="-72" x2="0" y2="0" stroke="var(--scene-ink-strong)" stroke-width="1.1"/>
              <path d="M0 -72 L11 -69 L0 -66" fill="var(--scene-accent-line)" opacity="0.75"/>
              <line x1="0" y1="-64" x2="-28" y2="-2" stroke="var(--scene-ink-soft)" stroke-width="0.65"/>
              <!-- 船体 -->
              <path d="M-30 -2 H34 L25 8 H-20 Z" fill="var(--art-layer-near)" fill-opacity="0.62" stroke="var(--scene-ink-strong)" stroke-width="1"/>
              <!-- 水面柔波倒影 -->
              <g stroke="var(--art-rim)" stroke-width="0.9" stroke-linecap="round" opacity="0.55">
                <line x1="-22" y1="14" x2="26" y2="14"/><line x1="-14" y1="21" x2="18" y2="21"/><line x1="-6" y1="28" x2="10" y2="28"/>
              </g>
            </g>
          </g>

          <!-- 5. 中景水彩碧海与海浪等高线稿 -->
          <g class="art-wave-glide">
            <path d="M-160 644 C190 606, 440 668, 720 634 C990 600, 1230 656, 1600 622 L1600 920 L-160 920 Z" fill="url(#${uid}-seaWashB)"/>
            <path d="M-160 644 C190 606, 440 668, 720 634 C990 600, 1230 656, 1600 622" fill="none" stroke="var(--art-rim)" stroke-width="1.3" opacity="0.76"/>
            <path d="M-160 654 C195 618, 442 676, 724 644 C994 612, 1232 664, 1600 632" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.75" stroke-dasharray="12 10" opacity="0.55"/>
            <!-- 水面粼粼纤细波纹 -->
            <g stroke="var(--art-rim)" stroke-width="1.05" stroke-linecap="round" opacity="0.58">
              <line x1="468" y1="664" x2="544" y2="664"/><line x1="564" y1="674" x2="612" y2="674"/>
              <line x1="760" y1="652" x2="824" y2="652"/><line x1="1010" y1="646" x2="1062" y2="646"/>
            </g>
          </g>

          <!-- 6. 灵魂主角：跃海蓝鲸（优雅水彩渐变 + 精密流体等高线稿 + 水花轨迹） -->
          <g class="art-whale-float">
            <!-- 鲸跃微光晕 -->
            <ellipse cx="1175" cy="616" rx="180" ry="90" fill="var(--art-glow)" opacity="0.16" filter="url(#${uid}-wash)"/>
            <!-- 巨鲸优雅流线身姿（柔光水彩 + 精雕轮廓） -->
            <path d="M948 696 C974 606, 1052 532, 1148 518 C1208 510, 1262 542, 1296 594 C1314 622, 1326 648, 1348 654 C1362 620, 1384 584, 1418 568 C1396 606, 1388 636, 1390 664 C1412 656, 1436 664, 1454 684 C1420 692, 1392 692, 1366 686 C1336 730, 1264 748, 1192 728 C1150 716, 1114 714, 1082 728 C1064 744, 1044 756, 1020 760 C1032 738, 1036 718, 1026 700 C994 706, 966 706, 948 696 Z" fill="url(#${uid}-whaleWash)" stroke="var(--scene-ink-strong)" stroke-width="1.25" stroke-linejoin="round"/>
            <!-- 鲸背高光描边 -->
            <path d="M962 674 C986 596, 1058 534, 1148 522 C1204 514, 1256 544, 1290 594" fill="none" stroke="var(--art-rim)" stroke-width="1.5" stroke-linecap="round" opacity="0.86"/>
            <!-- 鲸身内部建筑/流体精雕等高线与鲸腹褶皱 -->
            <g fill="none" stroke="var(--art-rim)" stroke-linecap="round">
              <path d="M1006 672 C1062 628, 1138 612, 1212 638 C1262 656, 1304 676, 1348 680" stroke-width="1.15" opacity="0.68"/>
              <path d="M1026 682 C1078 646, 1146 634, 1212 656 C1256 670, 1294 686, 1332 690" stroke-width="0.85" opacity="0.46"/>
              <path d="M1050 694 C1094 666, 1152 656, 1208 674" stroke-width="0.75" stroke-dasharray="6 5" opacity="0.44"/>
              <!-- 胸鳍精雕流线 -->
              <path d="M1066 644 C1084 654, 1096 670, 1100 688" stroke-width="1.1" opacity="0.58"/>
              <!-- 尾翼精致叶脉纹 -->
              <path d="M1356 664 C1372 642, 1384 614, 1404 584 M1364 674 C1388 674, 1412 676, 1436 680" stroke-width="0.85" opacity="0.55"/>
            </g>
            <!-- 跃海星图轨迹弧与水花微粒 -->
            <path d="M980 578 C1034 504, 1132 470, 1236 492 C1278 501, 1312 522, 1338 552" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.9" stroke-dasharray="4 7" opacity="0.62"/>
            <g fill="var(--art-rim)" class="art-dust-rise">
              <circle cx="1014" cy="548" r="2.5"/><circle cx="1048" cy="512" r="1.8"/><circle cx="1146" cy="486" r="2.1"/>
              <circle cx="1286" cy="534" r="2.2"/><circle cx="1328" cy="512" r="1.6"/>
              <path d="M1088 492 L1090 497 L1095 499 L1090 501 L1088 506 L1086 501 L1081 499 L1086 497 Z" opacity="0.88"/>
            </g>
          </g>

          <!-- 7. 中近海浪水彩与精细卷浪白描 -->
          <g class="art-wave-glide-rev">
            <path d="M-160 706 C210 742, 490 662, 780 706 C1030 744, 1240 680, 1600 716 L1600 920 L-160 920 Z" fill="url(#${uid}-seaWashC)"/>
            <path d="M-160 706 C210 742, 490 662, 780 706 C1030 744, 1240 680, 1600 716" fill="none" stroke="var(--art-rim)" stroke-width="1.4" opacity="0.72"/>
            <path d="M290 712 C380 698, 460 684, 548 692 M940 714 C1030 724, 1110 702, 1194 704" fill="none" stroke="var(--art-rim)" stroke-width="0.85" stroke-linecap="round" opacity="0.52"/>
          </g>

          <!-- 8. 左下温润水彩沙滩弧 + 退潮泡沫双线 + 精雕海星与贝壳 -->
          <g>
            <!-- 湿沙柔光晕带 -->
            <path d="M-160 718 C172 712, 378 754, 548 824 C638 862, 702 894, 756 920 L-160 920 Z" fill="var(--art-rim)" opacity="0.22"/>
            <!-- 暖金细沙水彩层 -->
            <path d="M-160 734 C162 728, 362 766, 524 830 C614 866, 674 894, 726 920 L-160 920 Z" fill="url(#${uid}-sandWash)"/>
            <!-- 退潮双轨泡沫精雕曲线 -->
            <path class="beach-foam-wave" d="M-30 728 C172 722, 372 762, 538 826" fill="none" stroke="var(--art-rim)" stroke-width="2.2" stroke-linecap="round" opacity="0.86"/>
            <path class="beach-foam-wave-2" d="M-30 742 C158 738, 336 778, 484 838" fill="none" stroke="var(--scene-accent-line)" stroke-width="1.05" stroke-dasharray="10 8" stroke-linecap="round" opacity="0.62"/>
            <!-- 左下精雕五角海星（双线结构 + 纹点） -->
            <g transform="translate(152, 822) rotate(-14)">
              <path d="M0 -18 L5 -6 L18 -4 L8 5 L11 18 L0 11 L-11 18 L-8 5 L-18 -4 L-5 -6 Z" fill="var(--art-glow)" fill-opacity="0.46" stroke="var(--scene-ink-strong)" stroke-width="1.1" stroke-linejoin="round"/>
              <path d="M0 -11 L0 0 M10 -2 L0 0 M7 10 L0 0 M-7 10 L0 0 M-10 -2 L0 0" stroke="var(--art-rim)" stroke-width="0.9" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="2.2" fill="var(--art-rim)"/>
            </g>
            <!-- 左下精雕扇纹贝壳 -->
            <g transform="translate(268, 856) rotate(12)">
              <path d="M-16 8 C-16 -10, 16 -10, 16 8 L8 12 H-8 Z" fill="var(--art-rim)" fill-opacity="0.52" stroke="var(--scene-ink-strong)" stroke-width="1.05" stroke-linejoin="round"/>
              <path d="M0 -5 V11 M-6 -3 L-3 11 M6 -3 L3 11 M-11 1 L-6 11 M11 1 L6 11" stroke="var(--scene-ink-strong)" stroke-width="0.75" opacity="0.72"/>
            </g>
          </g>

          <!-- 9. 右下前景深海压舱水彩波与细线波纹 -->
          <path d="M476 920 C700 812, 956 792, 1222 820 C1340 832, 1416 812, 1600 796 L1600 920 Z" fill="var(--art-layer-front)" opacity="0.64"/>
          <path d="M476 920 C700 812, 956 792, 1222 820 C1340 832, 1416 812, 1600 796" fill="none" stroke="var(--art-rim)" stroke-width="1.2" opacity="0.65"/>
        </svg>`;
      },
      buildRightbarArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, true);
        return `
        <svg class="scenery-art-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice">
          <defs>
            <radialGradient id="dsRbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="var(--art-glow)" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <!-- 右上极细航海罗盘弧 -->
          <g transform="translate(318, 72)" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.85">
            <circle r="76" stroke-dasharray="3 6" class="art-spin-slow"/>
            <circle r="52" stroke="var(--scene-accent-line)" opacity="0.55"/>
            <circle r="48" fill="url(#dsRbGlow)" stroke="none"/>
          </g>
          <!-- 远景帆船小剪影 -->
          <g transform="translate(274, 514)" opacity="0.72">
            <path d="M0 0 L0 -32 C10 -22, 14 -10, 12 0 Z" fill="var(--art-rim)" fill-opacity="0.5" stroke="var(--scene-ink-strong)" stroke-width="0.9"/>
            <path d="M-14 0 H18 L13 5 H-10 Z" fill="var(--art-layer-near)" opacity="0.6"/>
          </g>
          <!-- 水彩波浪与沙滩精雕线 -->
          <path class="art-wave-glide" d="M-20 526 C90 498, 210 550, 380 518 L380 650 L-20 650 Z" fill="var(--art-layer-mid)" opacity="0.38"/>
          <path class="art-wave-glide" d="M-20 526 C90 498, 210 550, 380 518" fill="none" stroke="var(--art-rim)" stroke-width="1.1" opacity="0.68"/>
          <path class="art-wave-glide-rev" d="M-20 564 C100 590, 230 542, 380 570 L380 650 L-20 650 Z" fill="var(--art-layer-near)" opacity="0.42"/>
          <path d="M-20 590 C85 586, 175 612, 256 650 L-20 650 Z" fill="var(--art-sand)" opacity="0.58"/>
          <path d="M-20 590 C85 586, 175 612, 256 650" fill="none" stroke="var(--art-rim)" stroke-width="1.4" opacity="0.75"/>
          <!-- 左下海滩小遮阳伞精雕细线 -->
          <g transform="translate(58, 578)" opacity="0.76">
            <line x1="0" y1="0" x2="-4" y2="48" stroke="var(--scene-ink-strong)" stroke-width="1.6" stroke-linecap="round"/>
            <path d="M-28 4 C-20 -16, 20 -16, 28 4 Z" fill="var(--art-rim)" fill-opacity="0.48" stroke="var(--scene-ink-strong)" stroke-width="1.05"/>
            <path d="M0 -11 L-12 4 M0 -11 L12 4" stroke="var(--scene-accent-line)" stroke-width="0.9"/>
          </g>
        </svg>`;
      },
      tokenEmblemSvg: `
        <svg viewBox="0 0 140 140" fill="none">
          <circle cx="70" cy="70" r="56" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2" stroke-dasharray="4 5"/>
          <circle cx="70" cy="70" r="44" stroke="var(--scene-accent-line, currentColor)" stroke-width="1.1"/>
          <path d="M70 10 L70 20 M70 120 L70 130 M10 70 L20 70 M120 70 L130 70" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2" stroke-linecap="round"/>
          <!-- 深海跃浪流线鲸尾 -->
          <path d="M58 96 C62 78, 66 64, 70 50 C58 40, 42 36, 32 46 C46 52, 54 62, 60 70 C50 80, 44 90, 42 100" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" fill-opacity="0.10"/>
          <path d="M70 50 C82 40, 98 36, 108 46 C94 52, 86 62, 80 70 C90 80, 96 90, 98 100" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" fill-opacity="0.10"/>
          <!-- 领结菱形海蓝晶钻信物 -->
          <polygon points="70,63 80,75 70,87 60,75" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
          <polygon points="70,68 75,75 70,82 65,75" fill="currentColor" fill-opacity="0.55"/>
          <path d="M34 102 Q52 94 70 102 T106 102" stroke="var(--scene-accent-line, currentColor)" stroke-width="1.3" stroke-linecap="round"/>
        </svg>`,
      spawnEasterEgg(x, y) {
        const el = document.createElement('div');
        el.className = 'easter-fx jumping-whale';
        el.style.left = x + 'px';
        el.style.top = (y + 38) + 'px';
        el.innerHTML = `<svg viewBox="0 0 80 60" width="78" height="58"><path d="M68 26c-3-5-8-6-12-4-2 1-3 2-5 4-4-10-13-17-25-17-14 0-25 10-25 22 0 5 2 10 5 14-1 3 0 6 2 8 3 1 6 0 8-3 4 2 8 2 12 2 14 0 25-9 27-20 3 2 7 2 10 0 3-2 4-5 3-6z" fill="#7fc8f0" stroke="#3b5b9e" stroke-width="2.4" stroke-linejoin="round"/><path d="M18 35c5 6 14 9 23 8 7-1 13-4 17-9-5 2-12 2-18 1-8-1-15-4-22 0z" fill="#ffffff"/><circle cx="24" cy="24" r="2.6" fill="#2b3354"/><circle cx="29" cy="12" r="2" fill="#ffffff" opacity="0.9"/><circle cx="35" cy="7" r="2.8" fill="#bfe8ff" opacity="0.9"/></svg>`;
        return el;
      }
    },

    claude: {
      id: 'claude',
      name: '晨曦',
      shortName: '晨曦',
      pluginId: 'dsh-claude-chan-sanctuary',
      mascot: './assets/claude-chan.webp',
      badgeGrad: 'linear-gradient(135deg, #b85d2e, #f2a154)',
      stageGlowA: 'rgba(217, 119, 60, 0.2)',
      stageGlowB: 'rgba(244, 179, 108, 0.14)',
      lightBtn: '晨曦金殿',
      darkBtn: '星火金殿',
      brandIcon: (sz) => THEME_ICONS.claude(sz),
      copy: {
        greeting: '晨曦耀金殿，请在此推演今日秩序。',
        bubble: '沐浴在黄金圣殿的暖阳微尘里，灵感都变温柔啦',
        easterTip: '彩蛋提示：点击空白日光处，会绽放金橙星芒菊花',
        modelChip: 'Claude-Opus-4',
        presetChip: '预设 · 金殿思辨者',
        placeholder: '写下你的设计推演、文档整理或代码重构想法…',
        chatPlaceholder: '和 Claude 娘继续推敲黄金圣殿质感…',
        rightTabLabel: '金殿导航',
        rightState: '双模式黄金圣殿已激活',
        rightCardTitle: '黄金圣殿廊台手札',
        rightCardDesc: '采用精绘象牙白玉与鎏金圣殿插画底图，搭配暖奶油护眼文字层与太阳光耀选中特效，兼顾史诗感与长阅读舒适度。',
        chatUserMsg: '我想把 Claude 娘改造成「黄金圣殿」风格：背景使用精绘的象牙白玉鎏金圣殿插画，左侧选中框保持太阳光耀特效！',
        chatThinkTitle: '融合黄金圣殿留白插画与太阳光耀动效',
        chatThinkBody: '设定低蓝光暖奶油 <code>#FBF6EE</code> 与深焙金铜 <code>#191310</code> 双模式令牌，插画细节聚焦在圣殿石阶与左右雕花金柱，中上部留白保证文字极度清晰。',
        chatApplyFile: 'golden-sanctuary.css · 黄金圣殿插画 + 太阳光耀特效',
        chatApplyBody: '已完成「晨曦黄金圣殿」与「星火黄金圣殿」双模式插画与令牌接入，点击左侧会话可预览丁达尔太阳光耀扫光。',
        quickPrompts: ['进入金殿对话 + 右侧廊台工作区', '调低氛围浓度感受纯粹奶油纸', '点击空白日光区绽放星芒菊花']
      },
      palettes: {
        light: {
          label: '晨曦黄金圣殿',
          '--dsw-alias-bg-base': '#FBF6EE',
          '--dsw-specific-sidebar-fill': '#F4EBDD',
          '--dsw-alias-bg-layer-1': '#F7F0E4',
          '--dsw-alias-bg-layer-2': 'rgba(255, 252, 246, 0.84)',
          '--dsw-alias-bg-layer-3': '#FFFDF9',
          '--dsw-alias-bg-module-platform': 'rgba(237, 224, 204, 0.78)',
          '--dsw-alias-card-fill-hover': 'rgba(217, 119, 60, 0.12)',
          '--dsw-menu-surface-fill': 'rgba(255, 252, 246, 0.94)',
          '--dsw-alias-border-l1': 'rgba(92, 60, 34, 0.09)',
          '--dsw-alias-border-l2': 'rgba(130, 82, 42, 0.18)',
          '--dsw-alias-border-selected': 'rgba(212, 109, 49, 0.50)',
          '--dsw-alias-label-primary': '#2D211A',
          '--dsw-alias-label-primary-foreground': '#FFFBF5',
          '--dsw-alias-label-secondary': '#6B5344',
          '--dsw-alias-label-tertiary': '#9D8372',
          '--dsw-alias-brand-primary': '#C8642E',
          '--dsw-alias-brand-text': '#AD4F1F',
          '--dsw-alias-button-primary-fill': '#D46D31',
          '--dsw-alias-button-primary-hover': '#BD5A22',
          '--dsw-alias-state-business-primary': '#D46D31',
          '--dsw-alias-state-business-tertiary': 'rgba(229, 138, 76, 0.18)',
          '--dsw-alias-state-done-primary': '#9B5A8E',
          '--dsw-alias-state-success-primary': '#4E8B63',
          '--dsw-alias-state-success-tertiary': 'rgba(78, 139, 99, 0.15)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(166, 102, 56, 0.24)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(166, 102, 56, 0.42)',
          '--wave-box-base': 'rgba(244, 178, 104, 0.22)',
          '--wave-glow': 'rgba(212, 109, 49, 0.22)',
          '--fx-ray-core': 'rgba(255, 198, 108, 0.36)',
          '--fx-ray-edge': 'rgba(255, 244, 206, 0.72)',
          '--scene-sky-grad': 'linear-gradient(168deg, #FDF9F2 0%, #F9EFE0 54%, #FCF6EC 100%)',
          '--scene-mesh-a': 'rgba(242, 184, 114, 0.24)',
          '--scene-mesh-b': 'rgba(252, 206, 134, 0.30)',
          '--scene-mesh-c': 'rgba(217, 134, 78, 0.16)',
          '--scene-ink-strong': 'rgba(178, 92, 38, 0.22)',
          '--scene-ink-soft': 'rgba(196, 114, 52, 0.12)',
          '--scene-ink-faint': 'rgba(196, 114, 52, 0.06)',
          '--scene-accent-line': 'rgba(218, 128, 48, 0.36)',
          '--scene-fill-glass': 'rgba(232, 168, 92, 0.09)',
          '--scene-grid-color': 'rgba(176, 108, 56, 0.055)',
          '--scene-center-veil': 'rgba(253, 249, 242, 0.56)',
          '--scene-grain-opacity': '0.028',
          '--scene-sparkle-a': '#ffd59a',
          '--scene-sparkle-b': '#ffebb8',
          '--scene-stars-opacity': '0',
          '--art-layer-far': 'rgba(244, 214, 174, 0.42)',
          '--art-layer-mid': 'rgba(232, 184, 126, 0.44)',
          '--art-layer-near': 'rgba(214, 146, 84, 0.40)',
          '--art-layer-front': 'rgba(184, 108, 52, 0.36)',
          '--art-rim': 'rgba(255, 246, 224, 0.92)',
          '--art-glow': 'rgba(255, 210, 122, 0.80)',
          '--art-sand': 'rgba(248, 232, 206, 0.78)'
        },
        dark: {
          label: '星火黄金圣殿',
          '--dsw-alias-bg-base': '#191310',
          '--dsw-specific-sidebar-fill': '#211915',
          '--dsw-alias-bg-layer-1': '#251C17',
          '--dsw-alias-bg-layer-2': 'rgba(42, 31, 25, 0.82)',
          '--dsw-alias-bg-layer-3': '#33261F',
          '--dsw-alias-bg-module-platform': 'rgba(54, 40, 32, 0.82)',
          '--dsw-alias-card-fill-hover': 'rgba(240, 152, 82, 0.12)',
          '--dsw-menu-surface-fill': 'rgba(38, 28, 22, 0.94)',
          '--dsw-alias-border-l1': 'rgba(246, 194, 142, 0.09)',
          '--dsw-alias-border-l2': 'rgba(246, 194, 142, 0.18)',
          '--dsw-alias-border-selected': 'rgba(240, 152, 82, 0.54)',
          '--dsw-alias-label-primary': '#FAF0E4',
          '--dsw-alias-label-primary-foreground': '#1D140F',
          '--dsw-alias-label-secondary': '#CBB5A1',
          '--dsw-alias-label-tertiary': '#8F7865',
          '--dsw-alias-brand-primary': '#F09A56',
          '--dsw-alias-brand-text': '#F6B67D',
          '--dsw-alias-button-primary-fill': '#EA8B44',
          '--dsw-alias-button-primary-hover': '#F69E5B',
          '--dsw-alias-state-business-primary': '#F09A56',
          '--dsw-alias-state-business-tertiary': 'rgba(240, 154, 86, 0.18)',
          '--dsw-alias-state-done-primary': '#D492C4',
          '--dsw-alias-state-success-primary': '#7CC492',
          '--dsw-alias-state-success-tertiary': 'rgba(124, 196, 146, 0.16)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(240, 154, 86, 0.24)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(240, 154, 86, 0.42)',
          '--wave-box-base': 'rgba(218, 126, 60, 0.24)',
          '--wave-glow': 'rgba(240, 154, 86, 0.26)',
          '--fx-ray-core': 'rgba(245, 165, 86, 0.30)',
          '--fx-ray-edge': 'rgba(255, 224, 166, 0.52)',
          '--scene-sky-grad': 'linear-gradient(168deg, #16100D 0%, #1F1612 54%, #281C16 100%)',
          '--scene-mesh-a': 'rgba(218, 122, 54, 0.18)',
          '--scene-mesh-b': 'rgba(248, 168, 86, 0.22)',
          '--scene-mesh-c': 'rgba(186, 108, 52, 0.16)',
          '--scene-ink-strong': 'rgba(246, 188, 118, 0.26)',
          '--scene-ink-soft': 'rgba(240, 154, 86, 0.14)',
          '--scene-ink-faint': 'rgba(240, 154, 86, 0.065)',
          '--scene-accent-line': 'rgba(255, 208, 134, 0.38)',
          '--scene-fill-glass': 'rgba(240, 154, 86, 0.075)',
          '--scene-grid-color': 'rgba(246, 194, 142, 0.055)',
          '--scene-center-veil': 'rgba(25, 19, 16, 0.50)',
          '--scene-grain-opacity': '0.036',
          '--scene-sparkle-a': '#ffcb8c',
          '--scene-sparkle-b': '#ffe4b5',
          '--scene-stars-opacity': '0.62',
          '--art-layer-far': 'rgba(72, 48, 34, 0.62)',
          '--art-layer-mid': 'rgba(104, 66, 42, 0.58)',
          '--art-layer-near': 'rgba(148, 90, 48, 0.50)',
          '--art-layer-front': 'rgba(54, 34, 24, 0.80)',
          '--art-rim': 'rgba(255, 206, 134, 0.72)',
          '--art-glow': 'rgba(255, 178, 92, 0.58)',
          '--art-sand': 'rgba(92, 62, 42, 0.68)'
        }
      },
      fxOptions: [
        { id: 'classic', label: '晨曦圣光耀' }
      ],
      buildSessionFx(variantId = 'classic') {
        return `
          <div class="fx-sunrays">
            <div class="fx-sunbeam"></div>
            <div class="fx-sunbeam sub"></div>
            <svg class="fx-sunburst-svg" viewBox="0 0 240 44" preserveAspectRatio="none">
              <g fill="var(--fx-ray-edge)" opacity="0.88">
                <path d="M206 10 L207.8 14.2 L212 16 L207.8 17.8 L206 22 L204.2 17.8 L200 16 L204.2 14.2 Z"/>
                <circle cx="48" cy="14" r="1.4"/><circle cx="96" cy="28" r="1.2"/><circle cx="152" cy="12" r="1.6"/>
              </g>
            </svg>
          </div>`;
      },
      buildHeroArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, false);
        const uid = 'cl-vec';
        return `
        <svg class="scenery-art-svg" viewBox="-80 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="${uid}-wash" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="26"/></filter>
            <filter id="${uid}-soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="11"/></filter>
            <radialGradient id="${uid}-sunOrb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.92"/>
              <stop offset="32%" stop-color="var(--art-glow)" stop-opacity="0.55"/>
              <stop offset="68%" stop-color="var(--art-glow)" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="${uid}-rayGrad" x1="1" y1="0" x2="0.12" y2="1">
              <stop offset="0%" stop-color="var(--art-glow)" stop-opacity="0.34"/>
              <stop offset="55%" stop-color="var(--art-glow)" stop-opacity="0.10"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="${uid}-pillarWash" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.48"/>
              <stop offset="55%" stop-color="var(--art-layer-mid)" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="var(--art-layer-near)" stop-opacity="0.54"/>
            </linearGradient>
            <linearGradient id="${uid}-marbleFloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-sand)" stop-opacity="0.62"/>
              <stop offset="52%" stop-color="var(--art-layer-near)" stop-opacity="0.46"/>
              <stop offset="100%" stop-color="var(--art-layer-front)" stop-opacity="0.68"/>
            </linearGradient>
          </defs>

          <!-- 1. 晨曦丁达尔水彩光束与柔光氤氲 -->
          <g class="art-ray-breathe">
            <polygon points="1140,-20 1340,-20 650,900 370,900" fill="url(#${uid}-rayGrad)" filter="url(#${uid}-soft)"/>
            <polygon points="990,-20 1090,-20 260,900 90,900" fill="url(#${uid}-rayGrad)" opacity="0.55" filter="url(#${uid}-soft)"/>
            <polygon points="1330,-20 1470,-20 1020,900 840,900" fill="url(#${uid}-rayGrad)" opacity="0.62" filter="url(#${uid}-soft)"/>
          </g>
          <ellipse cx="1210" cy="160" rx="340" ry="230" fill="url(#${uid}-sunOrb)" filter="url(#${uid}-wash)"/>
          <ellipse cx="720" cy="830" rx="540" ry="120" fill="var(--art-glow)" opacity="0.16" filter="url(#${uid}-wash)"/>

          <!-- 2. 古典建筑四隅细金双框装饰 -->
          <g fill="none" stroke="var(--scene-accent-line)" stroke-width="0.9" opacity="0.56">
            <path d="M40 120 V42 H148 M50 106 V52 H134"/>
            <path d="M1400 120 V42 H1292 M1390 106 V52 H1306"/>
            <polygon points="50,52 56,58 50,64 44,58" fill="var(--scene-accent-line)" stroke="none" opacity="0.6"/>
            <polygon points="1390,52 1396,58 1390,64 1384,58" fill="var(--scene-accent-line)" stroke="none" opacity="0.6"/>
          </g>

          <!-- 3. 右上灵魂核心：精密黄金分割太阳星盘 + 十二晨曦圣芒 -->
          <g transform="translate(1208, 168)">
            <circle r="192" fill="url(#${uid}-sunOrb)"/>
            <circle r="158" fill="none" stroke="var(--scene-ink-faint)" stroke-width="0.85"/>
            <circle r="134" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.9" stroke-dasharray="2 7" class="art-spin-slow"/>
            <circle r="106" fill="none" stroke="var(--scene-accent-line)" stroke-width="1.05" opacity="0.78"/>
            <!-- 慢转外层太阳细光芒 -->
            <g class="art-spin-slow" stroke="var(--scene-accent-line)" stroke-linecap="round" opacity="0.72">
              <path d="M0 -148 V-114 M0 114 V148 M-148 0 H-114 M114 0 H148" stroke-width="1.2"/>
              <path d="M-104 -104 L-81 -81 M81 81 L104 104 M104 -104 L81 -81 M-81 81 L-104 104" stroke-width="1.05"/>
              <path d="M-56 -136 L-44 -106 M56 136 L44 106 M136 -56 L106 -44 M-136 56 L-106 44 M56 -136 L44 -106 M-56 136 L-44 106 M136 56 L106 44 M-136 -56 L-106 -44" stroke-width="0.75" opacity="0.65"/>
            </g>
            <!-- 内层反向旋转八芒晨曦星轮 -->
            <g class="art-spin-slow-rev" fill="none" stroke="var(--art-rim)" stroke-width="0.95" opacity="0.82">
              <polygon points="0,-90 22,-22 90,0 22,22 0,90 -22,22 -90,0 -22,-22"/>
              <circle r="68" stroke-dasharray="6 5"/>
            </g>
            <circle r="44" fill="var(--art-glow)" opacity="0.72" filter="url(#${uid}-soft)"/>
            <circle r="30" fill="var(--art-rim)" opacity="0.82" stroke="var(--scene-accent-line)" stroke-width="1.1"/>
          </g>

          <!-- 4. 远景水彩圣殿大穹顶与回廊剪影（远景空气虚化） -->
          <g opacity="0.58">
            <path d="M180 760 V616 A126 126 0 0 1 432 616 V760 Z" fill="var(--art-layer-far)" opacity="0.45"/>
            <path d="M180 616 A126 126 0 0 1 432 616" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.95"/>
            <path d="M220 616 A86 86 0 0 1 392 616" fill="none" stroke="var(--scene-ink-faint)" stroke-width="0.8" stroke-dasharray="4 5"/>
            <path d="M1008 760 V616 A126 126 0 0 1 1260 616 V760 Z" fill="var(--art-layer-far)" opacity="0.45"/>
            <path d="M1008 616 A126 126 0 0 1 1260 616" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.95"/>
            <path d="M1048 616 A86 86 0 0 1 1220 616" fill="none" stroke="var(--scene-ink-faint)" stroke-width="0.8" stroke-dasharray="4 5"/>
          </g>

          <!-- 5. 左右对称黄金圣殿古典精雕翼廊（中央完全净空） -->
          <g stroke="var(--scene-ink-strong)" stroke-linejoin="round">
            <!-- 左侧黄金圣殿拱廊与三角山花 -->
            <g>
              <polygon points="16,522 158,448 300,522" fill="var(--art-sand)" fill-opacity="0.42" stroke-width="1.15"/>
              <polygon points="38,515 158,458 278,515" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.85"/>
              <!-- 山花中央太阳徽记 -->
              <circle cx="158" cy="492" r="11" fill="var(--art-glow)" fill-opacity="0.55" stroke="var(--scene-accent-line)" stroke-width="0.95"/>
              <rect x="20" y="522" width="276" height="16" fill="var(--art-layer-mid)" fill-opacity="0.38" stroke-width="1"/>
              <line x1="20" y1="530" x2="296" y2="530" stroke="var(--art-rim)" stroke-width="0.8" opacity="0.72"/>
              <!-- 左侧双半圆雕花拱门 -->
              <path d="M36 806 V538 H282 V806 H244 V634 A36 36 0 0 0 172 634 V806 H144 V624 A44 44 0 0 0 56 624 V806 Z" fill="var(--art-layer-mid)" fill-opacity="0.28" stroke-width="1.05"/>
              <!-- 拱券放射楔石线与内圈金线 -->
              <path d="M48 624 A52 52 0 0 1 152 624 M164 634 A44 44 0 0 1 252 634" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.85" opacity="0.72"/>
              <path d="M100 572 V582 M64 588 L71 595 M136 588 L129 595" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.8" opacity="0.65"/>
            </g>

            <!-- 右侧黄金圣殿拱廊与三角山花 -->
            <g>
              <polygon points="1140,514 1282,440 1424,514" fill="var(--art-sand)" fill-opacity="0.42" stroke-width="1.15"/>
              <polygon points="1162,507 1282,450 1402,507" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.85"/>
              <circle cx="1282" cy="484" r="11" fill="var(--art-glow)" fill-opacity="0.55" stroke="var(--scene-accent-line)" stroke-width="0.95"/>
              <rect x="1144" y="514" width="276" height="16" fill="var(--art-layer-mid)" fill-opacity="0.38" stroke-width="1"/>
              <line x1="1144" y1="522" x2="1420" y2="522" stroke="var(--art-rim)" stroke-width="0.8" opacity="0.72"/>
              <path d="M1158 806 V530 H1404 V806 H1384 V624 A44 44 0 0 0 1296 624 V806 H1268 V634 A36 36 0 0 0 1196 634 V806 Z" fill="var(--art-layer-mid)" fill-opacity="0.28" stroke-width="1.05"/>
              <path d="M1188 634 A44 44 0 0 1 1276 634 M1288 624 A52 52 0 0 1 1392 624" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.85" opacity="0.72"/>
              <path d="M1340 572 V582 M1304 588 L1311 595 M1376 588 L1369 595" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.8" opacity="0.65"/>
            </g>

            <!-- 近景左右高耸爱奥尼克白玉石柱（精细竖向柱槽 + 卷涡柱头） -->
            <g>
              <!-- 左前景立柱 -->
              <rect x="60" y="388" width="42" height="422" fill="url(#${uid}-pillarWash)" stroke-width="1.15"/>
              <path d="M70 392 V806 M78 392 V806 M86 392 V806 M94 392 V806" stroke="var(--scene-ink-soft)" stroke-width="0.75"/>
              <path d="M48 378 H114 V390 H48 Z" fill="var(--art-sand)" fill-opacity="0.62" stroke-width="1.05"/>
              <circle cx="52" cy="390" r="7" fill="var(--art-rim)" fill-opacity="0.45" stroke-width="1"/>
              <circle cx="110" cy="390" r="7" fill="var(--art-rim)" fill-opacity="0.45" stroke-width="1"/>
              <rect x="48" y="798" width="66" height="12" fill="var(--art-sand)" fill-opacity="0.58" stroke-width="1"/>
              <!-- 右前景立柱 -->
              <rect x="1338" y="380" width="42" height="430" fill="url(#${uid}-pillarWash)" stroke-width="1.15"/>
              <path d="M1348 384 V806 M1356 384 V806 M1364 384 V806 M1372 384 V806" stroke="var(--scene-ink-soft)" stroke-width="0.75"/>
              <path d="M1326 370 H1392 V382 H1326 Z" fill="var(--art-sand)" fill-opacity="0.62" stroke-width="1.05"/>
              <circle cx="1330" cy="382" r="7" fill="var(--art-rim)" fill-opacity="0.45" stroke-width="1"/>
              <circle cx="1388" cy="382" r="7" fill="var(--art-rim)" fill-opacity="0.45" stroke-width="1"/>
              <rect x="1326" y="798" width="66" height="12" fill="var(--art-sand)" fill-opacity="0.58" stroke-width="1"/>
            </g>

            <!-- 6. 圣殿底部白玉阶梯、鎏金雕花回廊与火盆微光 -->
            <g>
              <path d="M-160 806 H1600 V920 H-160 Z" fill="url(#${uid}-marbleFloor)" stroke="none"/>
              <line x1="-160" y1="806" x2="1600" y2="806" stroke="var(--art-rim)" stroke-width="1.4" opacity="0.82"/>
              <line x1="-160" y1="836" x2="1600" y2="836" stroke="var(--scene-accent-line)" stroke-width="1" opacity="0.68"/>
              <line x1="-160" y1="870" x2="1600" y2="870" stroke="var(--scene-ink-soft)" stroke-width="0.9" opacity="0.58"/>
              <!-- 白玉殿道透视线 -->
              <g stroke="var(--scene-ink-faint)" stroke-width="0.85">
                <line x1="560" y1="806" x2="430" y2="920"/><line x1="640" y1="806" x2="575" y2="920"/>
                <line x1="720" y1="806" x2="720" y2="920"/><line x1="800" y1="806" x2="865" y2="920"/>
                <line x1="880" y1="806" x2="1010" y2="920"/>
              </g>
              <!-- 两侧圣殿暖光铜火盆 -->
              <g transform="translate(332, 782)">
                <path d="M-16 0 Q0 14 16 0 L10 24 H-10 Z" fill="var(--art-layer-near)" fill-opacity="0.55" stroke-width="1"/>
                <circle cx="0" cy="-10" r="18" fill="var(--art-glow)" opacity="0.6" filter="url(#${uid}-soft)" class="art-ray-breathe"/>
                <path d="M0 -18 Q5 -10 0 -4 Q-5 -10 0 -18 Z" fill="var(--art-rim)" stroke="none" opacity="0.9"/>
              </g>
              <g transform="translate(1108, 782)">
                <path d="M-16 0 Q0 14 16 0 L10 24 H-10 Z" fill="var(--art-layer-near)" fill-opacity="0.55" stroke-width="1"/>
                <circle cx="0" cy="-10" r="18" fill="var(--art-glow)" opacity="0.6" filter="url(#${uid}-soft)" class="art-ray-breathe"/>
                <path d="M0 -18 Q5 -10 0 -4 Q-5 -10 0 -18 Z" fill="var(--art-rim)" stroke="none" opacity="0.9"/>
              </g>
              <!-- 中央神殿日徽拱顶线 -->
              <path d="M686 806 Q720 778 754 806" fill="none" stroke="var(--scene-accent-line)" stroke-width="1.25"/>
              <path d="M720 784 L723 792 L731 795 L723 798 L720 806 L717 798 L709 795 L717 792 Z" fill="var(--art-rim)" stroke="none" opacity="0.88"/>
            </g>
          </g>

          <!-- 7. 光柱中缓缓升腾的晨曦星芒与浮金微尘 -->
          <g fill="var(--art-rim)" class="art-dust-rise">
            <path d="M294 432 L296.5 438.5 L303 441 L296.5 443.5 L294 450 L291.5 443.5 L285 441 L291.5 438.5 Z" opacity="0.85"/>
            <path d="M1076 376 L1078 381 L1083 383 L1078 385 L1076 390 L1074 385 L1069 383 L1074 381 Z" opacity="0.78"/>
            <circle cx="348" cy="512" r="2"/><circle cx="412" cy="462" r="1.5"/>
            <circle cx="1018" cy="440" r="1.8"/><circle cx="1138" cy="316" r="1.6"/>
          </g>
        </svg>`;
      },
      buildRightbarArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, true);
        return `
        <svg class="scenery-art-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice">
          <defs>
            <radialGradient id="clRbSun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="var(--art-glow)" stop-opacity="0.62"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <!-- 右上晨曦太阳星盘残环 -->
          <g transform="translate(316, 76)">
            <circle r="92" fill="url(#clRbSun)"/>
            <circle r="68" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.9" stroke-dasharray="3 6" class="art-spin-slow"/>
            <circle r="44" fill="none" stroke="var(--art-rim)" stroke-width="0.95" opacity="0.72"/>
          </g>
          <!-- 精雕单拱黄金柱廊 -->
          <g stroke="var(--scene-ink-strong)" stroke-width="1" fill="none">
            <path d="M214 640 V500 A64 64 0 0 1 342 500 V640" fill="var(--art-layer-mid)" fill-opacity="0.28"/>
            <path d="M226 500 A52 52 0 0 1 330 500" stroke="var(--scene-accent-line)" stroke-width="0.85" stroke-dasharray="4 4"/>
            <rect x="206" y="492" width="18" height="148" fill="var(--art-sand)" fill-opacity="0.34"/>
            <line x1="212" y1="494" x2="212" y2="638" stroke="var(--scene-ink-soft)" stroke-width="0.7"/>
            <line x1="218" y1="494" x2="218" y2="638" stroke="var(--scene-ink-soft)" stroke-width="0.7"/>
          </g>
          <rect x="0" y="588" width="360" height="58" fill="var(--art-sand)" opacity="0.46"/>
          <line x1="0" y1="588" x2="360" y2="588" stroke="var(--art-rim)" stroke-width="1.2" opacity="0.75"/>
          <line x1="0" y1="610" x2="360" y2="610" stroke="var(--scene-accent-line)" stroke-width="0.85" opacity="0.58"/>
        </svg>`;
      },
      tokenEmblemSvg: `
        <svg viewBox="0 0 140 140" fill="none">
          <circle cx="70" cy="70" r="56" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
          <circle cx="70" cy="70" r="46" stroke="var(--scene-accent-line, currentColor)" stroke-width="1" stroke-dasharray="2 6"/>
          <!-- 12 瓣晨曦鎏金太阳菊 -->
          <g transform="translate(70,64)" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
            <g fill="currentColor" fill-opacity="0.16">
              <ellipse cx="0" cy="-24" rx="5" ry="13"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(30)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(60)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(90)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(120)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(150)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(180)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(210)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(240)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(270)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(300)"/>
              <ellipse cx="0" cy="-24" rx="5" ry="13" transform="rotate(330)"/>
            </g>
            <circle cx="0" cy="0" r="10.5" fill="var(--dsw-alias-bg-layer-3, #fff)" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="0" cy="0" r="4.5" fill="currentColor" fill-opacity="0.45" stroke="none"/>
          </g>
          <!-- 圣殿流苏珠链 -->
          <line x1="70" y1="76" x2="70" y2="112" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 3"/>
          <polygon points="70,112 75,123 65,123" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.3"/>
        </svg>`,
      spawnEasterEgg(x, y) {
        const el = document.createElement('div');
        el.className = 'easter-fx claude-bloom';
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        el.innerHTML = `<svg viewBox="0 0 84 84" width="84" height="84"><g transform="translate(42,42)" stroke="#e8873c" stroke-width="5.2" stroke-linecap="round"><line x1="0" y1="-30" x2="0" y2="30"/><line x1="-30" y1="0" x2="30" y2="0"/><line x1="-21" y1="-21" x2="21" y2="21"/><line x1="21" y1="-21" x2="-21" y2="21"/><line x1="-11" y1="-28" x2="11" y2="28"/><line x1="28" y1="-11" x2="-28" y2="11"/></g><circle cx="42" cy="42" r="9.5" fill="#fff7eb" stroke="#b85d2e" stroke-width="2.5"/></svg>`;
        return el;
      }
    },

    gpt: {
      id: 'gpt',
      name: '云穹',
      shortName: '云穹',
      pluginId: 'dsh-gpt-chan-sanctuary',
      mascot: './assets/gpt-chan.webp',
      badgeGrad: 'linear-gradient(135deg, #71839c, #e5edf8)',
      stageGlowA: 'rgba(182, 200, 226, 0.18)',
      stageGlowB: 'rgba(226, 236, 250, 0.14)',
      lightBtn: '银白圣殿',
      darkBtn: '月蚀龙穹',
      brandIcon: (sz) => THEME_ICONS.gpt(sz),
      copy: {
        greeting: '银白龙穹已启，请推演今日的系统秩序。',
        bubble: '白龙之翼与云巅冷月都已就位，随时响应指令',
        easterTip: '彩蛋提示：点击空白云海，会展开银丝六瓣龙徽与盘旋龙尾光环',
        modelChip: 'GPT-5.4',
        presetChip: '预设 · 圣殿统筹官',
        placeholder: '输入系统规划、复杂排障或跨模块设计…',
        chatPlaceholder: '和 GPT 娘继续雕琢银白龙穹细节…',
        rightTabLabel: '圣殿导航',
        rightState: '纯银白冷铂金已激活',
        rightCardTitle: '银白龙穹圣殿说明',
        rightCardDesc: '彻底去除紫调，改用冰玉银白 × 冷铂金灰 × 银丝龙鳞水印，搭配左侧白龙尾双轨缠绕动效，与哈吉米完美区隔。',
        chatUserMsg: '把 GPT 白龙主题做成纯粹高贵的银白与冷铂金质感，不要和哈吉米撞紫色，增加白龙鳞纹与圣殿拱门装饰，左侧激活要有白龙尾缠绕特效！',
        chatThinkTitle: '重构纯银白冷铂金色阶与白龙尾盘绕曲线',
        chatThinkBody: '亮色采用冰玉银白 <code>#F9FBFD</code> 与冷铂金锚点 <code>#526784</code>，暗色采用黑曜石深空 <code>#0D1017</code> 配月光纯银 <code>#DCE6F5</code>；在主画布加入银丝龙鳞纹、哥特尖拱与盘旋龙尾剪影。',
        chatApplyFile: 'silver-dragon.css · 银白龙鳞饰纹 + 龙尾缠绕特效',
        chatApplyBody: '已完成「云巅银白圣殿」与「月蚀银龙龙穹」双模式重绘，点击左侧会话行即可看到双轨银白龙尾流畅缠绕游动。',
        quickPrompts: ['查看圣殿对话 + 右侧龙穹工作区', '调节超椭圆曲率体验白玉质感', '点击空白云海展开银丝龙徽']
      },
      palettes: {
        light: {
          label: '云巅银白圣殿',
          '--dsw-alias-bg-base': '#F9FBFD',
          '--dsw-specific-sidebar-fill': '#EEF2F7',
          '--dsw-alias-bg-layer-1': '#F3F6FA',
          '--dsw-alias-bg-layer-2': 'rgba(255, 255, 255, 0.86)',
          '--dsw-alias-bg-layer-3': '#FFFFFF',
          '--dsw-alias-bg-module-platform': 'rgba(229, 235, 244, 0.82)',
          '--dsw-alias-card-fill-hover': 'rgba(92, 114, 144, 0.11)',
          '--dsw-menu-surface-fill': 'rgba(255, 255, 255, 0.95)',
          '--dsw-alias-border-l1': 'rgba(71, 85, 105, 0.08)',
          '--dsw-alias-border-l2': 'rgba(100, 116, 139, 0.20)',
          '--dsw-alias-border-selected': 'rgba(96, 118, 148, 0.52)',
          '--dsw-alias-label-primary': '#18202C',
          '--dsw-alias-label-primary-foreground': '#FFFFFF',
          '--dsw-alias-label-secondary': '#4C5B70',
          '--dsw-alias-label-tertiary': '#8494AB',
          '--dsw-alias-brand-primary': '#4E5866',
          '--dsw-alias-brand-text': '#3A4350',
          '--dsw-alias-button-primary-fill': '#4A5462',
          '--dsw-alias-button-primary-hover': '#38414E',
          '--dsw-alias-state-business-primary': '#4E5866',
          '--dsw-alias-state-business-tertiary': 'rgba(148, 168, 198, 0.20)',
          '--dsw-alias-state-done-primary': '#6F84A3',
          '--dsw-alias-state-success-primary': '#3B8E85',
          '--dsw-alias-state-success-tertiary': 'rgba(59, 142, 133, 0.14)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(100, 118, 145, 0.22)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(100, 118, 145, 0.40)',
          '--wave-box-base': 'rgba(205, 217, 234, 0.34)',
          '--wave-glow': 'rgba(120, 142, 174, 0.22)',
          '--fx-dragon-glow': 'rgba(255, 255, 255, 0.65)',
          '--fx-dragon-tail-a': 'rgba(106, 128, 158, 0.50)',
          '--fx-dragon-tail-b': 'rgba(255, 255, 255, 0.92)',
          '--scene-sky-grad': 'linear-gradient(168deg, #FFFFFF 0%, #F2F5FA 54%, #F9FBFE 100%)',
          '--scene-mesh-a': 'rgba(202, 214, 232, 0.34)',
          '--scene-mesh-b': 'rgba(226, 236, 250, 0.42)',
          '--scene-mesh-c': 'rgba(182, 198, 222, 0.24)',
          '--scene-ink-strong': 'rgba(72, 90, 118, 0.22)',
          '--scene-ink-soft': 'rgba(100, 118, 145, 0.13)',
          '--scene-ink-faint': 'rgba(100, 118, 145, 0.06)',
          '--scene-accent-line': 'rgba(82, 103, 132, 0.34)',
          '--scene-fill-glass': 'rgba(180, 196, 220, 0.10)',
          '--scene-grid-color': 'rgba(82, 103, 132, 0.055)',
          '--scene-center-veil': 'rgba(255, 255, 255, 0.62)',
          '--scene-grain-opacity': '0.024',
          '--scene-sparkle-a': '#e8effa',
          '--scene-sparkle-b': '#ffffff',
          '--scene-stars-opacity': '0.16',
          '--art-layer-far': 'rgba(204, 216, 234, 0.42)',
          '--art-layer-mid': 'rgba(174, 192, 218, 0.44)',
          '--art-layer-near': 'rgba(138, 160, 192, 0.42)',
          '--art-layer-front': 'rgba(104, 126, 158, 0.44)',
          '--art-rim': 'rgba(255, 255, 255, 0.94)',
          '--art-glow': 'rgba(232, 240, 252, 0.86)',
          '--art-sand': 'rgba(242, 246, 252, 0.84)'
        },
        dark: {
          label: '月蚀银龙龙穹',
          '--dsw-alias-bg-base': '#0D0F13',
          '--dsw-specific-sidebar-fill': '#12151B',
          '--dsw-alias-bg-layer-1': '#161A22',
          '--dsw-alias-bg-layer-2': 'rgba(25, 29, 38, 0.82)',
          '--dsw-alias-bg-layer-3': '#212734',
          '--dsw-alias-bg-module-platform': 'rgba(34, 42, 60, 0.84)',
          '--dsw-alias-card-fill-hover': 'rgba(216, 228, 246, 0.11)',
          '--dsw-menu-surface-fill': 'rgba(23, 29, 42, 0.95)',
          '--dsw-alias-border-l1': 'rgba(218, 228, 244, 0.09)',
          '--dsw-alias-border-l2': 'rgba(218, 228, 244, 0.20)',
          '--dsw-alias-border-selected': 'rgba(216, 228, 246, 0.56)',
          '--dsw-alias-label-primary': '#F3F6FC',
          '--dsw-alias-label-primary-foreground': '#0E131D',
          '--dsw-alias-label-secondary': '#B6C2D4',
          '--dsw-alias-label-tertiary': '#77869E',
          '--dsw-alias-brand-primary': '#DCE6F5',
          '--dsw-alias-brand-text': '#EBF2FC',
          '--dsw-alias-button-primary-fill': '#CFDCEF',
          '--dsw-alias-button-primary-hover': '#E3EDF9',
          '--dsw-alias-state-business-primary': '#DCE6F5',
          '--dsw-alias-state-business-tertiary': 'rgba(208, 222, 242, 0.16)',
          '--dsw-alias-state-done-primary': '#A8BDD9',
          '--dsw-alias-state-success-primary': '#6BC7BA',
          '--dsw-alias-state-success-tertiary': 'rgba(107, 199, 186, 0.16)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(208, 222, 242, 0.24)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(208, 222, 242, 0.42)',
          '--wave-box-base': 'rgba(182, 200, 228, 0.20)',
          '--wave-glow': 'rgba(218, 230, 248, 0.26)',
          '--fx-dragon-glow': 'rgba(222, 235, 252, 0.34)',
          '--fx-dragon-tail-a': 'rgba(176, 196, 224, 0.44)',
          '--fx-dragon-tail-b': 'rgba(246, 250, 255, 0.88)',
          '--scene-sky-grad': 'linear-gradient(168deg, #0A0D14 0%, #101521 54%, #151C2B 100%)',
          '--scene-mesh-a': 'rgba(148, 172, 206, 0.14)',
          '--scene-mesh-b': 'rgba(218, 230, 248, 0.14)',
          '--scene-mesh-c': 'rgba(98, 118, 152, 0.16)',
          '--scene-ink-strong': 'rgba(220, 232, 248, 0.26)',
          '--scene-ink-soft': 'rgba(202, 216, 238, 0.14)',
          '--scene-ink-faint': 'rgba(202, 216, 238, 0.065)',
          '--scene-accent-line': 'rgba(240, 246, 255, 0.40)',
          '--scene-fill-glass': 'rgba(182, 200, 228, 0.07)',
          '--scene-grid-color': 'rgba(218, 228, 244, 0.055)',
          '--scene-center-veil': 'rgba(13, 16, 23, 0.50)',
          '--scene-grain-opacity': '0.036',
          '--scene-sparkle-a': '#dfe8f5',
          '--scene-sparkle-b': '#ffffff',
          '--scene-stars-opacity': '0.78',
          '--art-layer-far': 'rgba(34, 44, 66, 0.62)',
          '--art-layer-mid': 'rgba(56, 70, 102, 0.58)',
          '--art-layer-near': 'rgba(98, 118, 152, 0.50)',
          '--art-layer-front': 'rgba(24, 30, 44, 0.84)',
          '--art-rim': 'rgba(232, 240, 252, 0.78)',
          '--art-glow': 'rgba(220, 234, 252, 0.58)',
          '--art-sand': 'rgba(196, 212, 236, 0.24)'
        }
      },
      fxOptions: [
        { id: 'classic', label: '原版·龙尾' }
      ],
      buildSessionFx(variantId = 'classic') {
        const tailA = `<svg viewBox="0 0 240 44" preserveAspectRatio="none"><path d="M0 28 C40 6, 80 38, 120 20 C160 4, 200 38, 240 28" fill="none" stroke="var(--fx-dragon-tail-a)" stroke-width="6.5" stroke-linecap="round"/><path d="M0 28 C40 6, 80 38, 120 20 C160 4, 200 38, 240 28" fill="none" stroke="var(--fx-dragon-tail-b)" stroke-width="1.8" stroke-linecap="round"/><polygon points="118,16 122,20 118,24 114,20" fill="var(--fx-dragon-tail-b)"/><polygon points="236,24 240,28 236,32 232,28" fill="var(--fx-dragon-tail-b)"/></svg>`;
        const tailB = `<svg viewBox="0 0 240 44" preserveAspectRatio="none"><path d="M0 14 C40 36, 80 6, 120 24 C160 40, 200 6, 240 14" fill="none" stroke="var(--fx-dragon-tail-b)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="14 6 4 6"/></svg>`;
        return `<div class="fx-dragon-aura"></div><div class="fx-dragon-svg rev">${tailB}${tailB}</div><div class="fx-dragon-svg">${tailA}${tailA}</div>`;
      },
      buildHeroArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, false);
        const uid = 'gp-vec';
        return `
        <svg class="scenery-art-svg" viewBox="-80 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="${uid}-wash" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="26"/></filter>
            <filter id="${uid}-soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="10"/></filter>
            <radialGradient id="${uid}-moonWash" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.92"/>
              <stop offset="36%" stop-color="var(--art-glow)" stop-opacity="0.44"/>
              <stop offset="72%" stop-color="var(--art-layer-far)" stop-opacity="0.14"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="${uid}-cloudWashA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-layer-far)" stop-opacity="0.54"/>
              <stop offset="100%" stop-color="var(--art-layer-mid)" stop-opacity="0.28"/>
            </linearGradient>
            <linearGradient id="${uid}-cloudWashB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-layer-mid)" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="var(--art-layer-near)" stop-opacity="0.48"/>
            </linearGradient>
            <linearGradient id="${uid}-tailGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.12"/>
              <stop offset="35%" stop-color="var(--art-rim)" stop-opacity="0.88"/>
              <stop offset="72%" stop-color="var(--scene-accent-line)" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="var(--art-rim)" stop-opacity="0.16"/>
            </linearGradient>
            <!-- 边缘渐隐银丝龙鳞暗纹 -->
            <pattern id="${uid}-scalePat" width="32" height="24" patternUnits="userSpaceOnUse">
              <path d="M0 24 Q8 10 16 24 Q24 10 32 24 M-8 12 Q0 -2 8 12 Q16 -2 24 12 Q32 -2 40 12" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.75"/>
            </pattern>
            <radialGradient id="${uid}-scaleFadeR" cx="1" cy="0" r="1">
              <stop offset="0%" stop-color="#fff" stop-opacity="0.85"/>
              <stop offset="62%" stop-color="#fff" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="${uid}-scaleFadeL" cx="0" cy="0" r="1">
              <stop offset="0%" stop-color="#fff" stop-opacity="0.65"/>
              <stop offset="56%" stop-color="#fff" stop-opacity="0"/>
            </radialGradient>
            <mask id="${uid}-maskR"><rect x="940" y="0" width="500" height="420" fill="url(#${uid}-scaleFadeR)"/></mask>
            <mask id="${uid}-maskL"><rect x="0" y="0" width="460" height="360" fill="url(#${uid}-scaleFadeL)"/></mask>
          </defs>

          <!-- 1. 柔光冷银月雾水彩底（严格 0 紫色） -->
          <ellipse cx="1195" cy="175" rx="340" ry="230" fill="url(#${uid}-moonWash)" filter="url(#${uid}-wash)" class="art-ray-breathe"/>
          <ellipse cx="260" cy="670" rx="360" ry="130" fill="var(--art-layer-far)" opacity="0.32" filter="url(#${uid}-wash)"/>
          <ellipse cx="1120" cy="690" rx="390" ry="140" fill="var(--art-layer-mid)" opacity="0.28" filter="url(#${uid}-wash)"/>

          <!-- 2. 顶部双角渐隐银丝龙鳞暗纹（极克制，中央完全留白） -->
          <rect x="940" y="0" width="500" height="420" fill="url(#${uid}-scalePat)" mask="url(#${uid}-maskR)" opacity="0.78"/>
          <rect x="0" y="0" width="460" height="360" fill="url(#${uid}-scalePat)" mask="url(#${uid}-maskL)" opacity="0.64"/>

          <!-- 3. 右上灵魂核心：冷铂金月神银月蚀环 + 对称舒展精雕银翼 + 垂坠菱星链 -->
          <g transform="translate(1196, 174)">
            <circle r="184" fill="url(#${uid}-moonWash)"/>
            <circle r="144" fill="none" stroke="var(--scene-ink-faint)" stroke-width="0.8"/>
            <circle r="118" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.85" stroke-dasharray="6 5" class="art-spin-slow"/>
            <!-- 几何菱星外框 -->
            <polygon points="0,-102 82,0 0,102 -82,0" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.9" opacity="0.58" class="art-spin-slow-rev"/>
            <!-- 四向微缩月相小银徽与精细十字星标（纯净圣洁） -->
            <g fill="var(--art-rim)" stroke="var(--scene-ink-strong)" stroke-width="0.85">
              <circle cx="-118" cy="0" r="3.4" fill-opacity="0.72"/>
              <circle cx="118" cy="0" r="3.4" fill="none"/>
              <circle cx="0" cy="-118" r="3.2" fill-opacity="0.52"/>
              <path d="M0 -84 L3 -76 L11 -73 L3 -70 L0 -62 L-3 -70 L-11 -73 L-3 -76 Z" fill="var(--art-rim)" stroke="none" opacity="0.78"/>
              <path d="M-84 0 L-76 -2.5 L-73 -10 L-70 -2.5 L-62 0 L-70 2.5 L-73 10 L-76 2.5 Z" fill="var(--art-rim)" stroke="none" opacity="0.62"/>
              <path d="M84 0 L76 -2.5 L73 -10 L70 -2.5 L62 0 L70 2.5 L73 10 L76 2.5 Z" fill="var(--art-rim)" stroke="none" opacity="0.62"/>
            </g>
            <!-- 银白新月与内月蚀光轮 -->
            <circle r="54" fill="var(--art-glow)" opacity="0.46" filter="url(#${uid}-soft)"/>
            <path d="M16 -46 A48 48 0 1 0 16 46 A38 38 0 1 1 16 -46 Z" fill="var(--art-rim)" fill-opacity="0.78" stroke="var(--scene-ink-strong)" stroke-width="1.05"/>
            <circle cx="14" cy="0" r="24" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.85" stroke-dasharray="2 4" opacity="0.7"/>
            <!-- 悬垂银链与菱晶坠 -->
            <line x1="0" y1="62" x2="0" y2="128" stroke="var(--scene-accent-line)" stroke-width="0.85" stroke-dasharray="2 4" opacity="0.7"/>
            <polygon points="0,128 5,138 0,148 -5,138" fill="var(--art-rim)" fill-opacity="0.72" stroke="var(--scene-ink-strong)" stroke-width="0.9"/>
          </g>

          <!-- 4. 远景月亮神宫殿高耸哥特尖塔天际线（空气水彩透视） -->
          <g fill="var(--art-layer-far)" fill-opacity="0.34" stroke="var(--scene-ink-soft)" stroke-width="0.9" stroke-linejoin="round">
            <path d="M52 740 V506 L82 372 L112 506 V564 H146 V478 L174 348 L202 478 V740 Z"/>
            <path d="M214 740 V556 L236 456 L258 556 V740 Z"/>
            <line x1="82" y1="340" x2="82" y2="372" stroke="var(--scene-accent-line)"/>
            <line x1="174" y1="312" x2="174" y2="348" stroke="var(--scene-accent-line)"/>
            <!-- 右远景月宫尖塔群 -->
            <path d="M1194 740 V540 L1218 432 L1242 540 V582 H1276 V472 L1306 342 L1336 472 V554 H1378 V740 Z"/>
            <line x1="1306" y1="306" x2="1306" y2="342" stroke="var(--scene-accent-line)"/>
          </g>

          <!-- 5. 左右对称近景月亮神宫哥特尖拱与精密玫瑰花窗线稿 -->
          <g stroke="var(--scene-ink-strong)" stroke-linejoin="round">
            <!-- 左侧月神殿尖拱大厅 -->
            <g>
              <path d="M-10 830 V574 L58 432 L126 574 V610 H248 V528 L286 444 L324 528 V830 Z" fill="var(--art-layer-mid)" fill-opacity="0.26" stroke-width="1.1"/>
              <!-- 哥特尖拱肋线与精细玫瑰花窗 -->
              <path d="M142 780 V622 Q188 554 234 622 V780" fill="var(--art-layer-far)" fill-opacity="0.28" stroke-width="1.05"/>
              <path d="M154 780 V626 Q188 570 222 626 V780" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.8" opacity="0.72"/>
              <g transform="translate(188, 624)" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.8" opacity="0.78">
                <circle r="19"/><circle r="10" stroke-dasharray="2 3"/>
                <line x1="0" y1="-19" x2="0" y2="19"/><line x1="-19" y1="0" x2="19" y2="0"/>
                <line x1="-13.5" y1="-13.5" x2="13.5" y2="13.5"/><line x1="13.5" y1="-13.5" x2="-13.5" y2="13.5"/>
              </g>
              <!-- 左塔楼细长尖拱窗 -->
              <path d="M44 680 V582 Q58 556 72 582 V680 Z" fill="var(--art-rim)" fill-opacity="0.24" stroke-width="0.9"/>
              <line x1="58" y1="566" x2="58" y2="680" stroke="var(--scene-ink-soft)" stroke-width="0.75"/>
              <!-- 悬空云桥引道细线 -->
              <path d="M324 664 Q420 638 510 718" fill="none" stroke="var(--scene-accent-line)" stroke-width="1.05" opacity="0.65"/>
              <path d="M324 674 Q414 650 494 722" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.75" stroke-dasharray="5 5"/>
            </g>

            <!-- 右侧月神殿尖拱大厅 -->
            <g>
              <path d="M1116 830 V528 L1154 444 L1192 528 V610 H1314 V574 L1382 432 L1450 574 V830 Z" fill="var(--art-layer-mid)" fill-opacity="0.26" stroke-width="1.1"/>
              <path d="M1206 780 V622 Q1252 554 1298 622 V780" fill="var(--art-layer-far)" fill-opacity="0.28" stroke-width="1.05"/>
              <path d="M1218 780 V626 Q1252 570 1286 626 V780" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.8" opacity="0.72"/>
              <g transform="translate(1252, 624)" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.8" opacity="0.78">
                <circle r="19"/><circle r="10" stroke-dasharray="2 3"/>
                <line x1="0" y1="-19" x2="0" y2="19"/><line x1="-19" y1="0" x2="19" y2="0"/>
                <line x1="-13.5" y1="-13.5" x2="13.5" y2="13.5"/><line x1="13.5" y1="-13.5" x2="-13.5" y2="13.5"/>
              </g>
              <path d="M1368 680 V582 Q1382 556 1396 582 V680 Z" fill="var(--art-rim)" fill-opacity="0.24" stroke-width="0.9"/>
              <line x1="1382" y1="566" x2="1382" y2="680" stroke="var(--scene-ink-soft)" stroke-width="0.75"/>
            </g>
          </g>

          <!-- 6. 盘绕月宫云海的白龙尾流光双轨丝带（写意神韵，高贵不臃肿） -->
          <g class="art-silk-drift" fill="none">
            <path d="M-30 742 C180 650, 390 788, 660 704 C920 622, 1140 762, 1470 676" stroke="url(#${uid}-tailGrad)" stroke-width="4.5" stroke-linecap="round" opacity="0.45" filter="url(#${uid}-soft)"/>
            <path d="M-30 742 C180 650, 390 788, 660 704 C920 622, 1140 762, 1470 676" stroke="var(--art-rim)" stroke-width="1.45" stroke-linecap="round" opacity="0.85"/>
            <path d="M-30 754 C188 666, 398 796, 668 716 C926 636, 1146 772, 1470 688" stroke="var(--scene-accent-line)" stroke-width="0.85" stroke-dasharray="10 7" stroke-linecap="round" opacity="0.65"/>
          </g>

          <!-- 7. 多层柔光银白云海 + 悬浮切面棱镜冰晶 -->
          <g class="art-wave-glide">
            <path d="M-160 728 Q80 678 210 720 Q340 670 480 726 Q620 684 760 730 Q910 678 1060 722 Q1210 674 1350 718 Q1420 698 1600 716 L1600 920 L-160 920 Z" fill="url(#${uid}-cloudWashA)"/>
            <path d="M-160 728 Q80 678 210 720 Q340 670 480 726 Q620 684 760 730 Q910 678 1060 722 Q1210 674 1350 718 Q1420 698 1600 716" fill="none" stroke="var(--art-rim)" stroke-width="1.25" opacity="0.76"/>
          </g>
          <g class="art-wave-glide-rev">
            <path d="M-160 784 Q120 734 270 778 Q420 732 580 786 Q740 740 900 788 Q1060 736 1220 782 Q1350 744 1600 776 L1600 920 L-160 920 Z" fill="url(#${uid}-cloudWashB)"/>
            <path d="M-160 784 Q120 734 270 778 Q420 732 580 786 Q740 740 900 788 Q1060 736 1220 782 Q1350 744 1600 776" fill="none" stroke="var(--art-rim)" stroke-width="1.35" opacity="0.82"/>
          </g>
          <path d="M-160 842 Q220 804 490 844 Q790 802 1090 846 Q1310 812 1600 842 L1600 920 L-160 920 Z" fill="var(--art-layer-front)" opacity="0.62"/>

          <!-- 悬浮多切面棱镜冰晶（有受光/背光面分线） -->
          <g class="scene-float-slow" stroke="var(--scene-ink-strong)" stroke-width="0.95" stroke-linejoin="round">
            <g transform="translate(362, 566)">
              <polygon points="0,-24 13,0 0,24 -13,0" fill="var(--art-rim)" fill-opacity="0.46"/>
              <polygon points="0,-24 13,0 0,24" fill="var(--art-layer-near)" fill-opacity="0.34" stroke="none"/>
              <line x1="0" y1="-24" x2="0" y2="24" stroke="var(--art-rim)" stroke-width="0.9"/>
              <line x1="-13" y1="0" x2="13" y2="0" stroke="var(--scene-accent-line)" stroke-width="0.75"/>
            </g>
            <g transform="translate(1074, 524) scale(0.88)">
              <polygon points="0,-24 13,0 0,24 -13,0" fill="var(--art-rim)" fill-opacity="0.46"/>
              <polygon points="0,-24 13,0 0,24" fill="var(--art-layer-near)" fill-opacity="0.34" stroke="none"/>
              <line x1="0" y1="-24" x2="0" y2="24" stroke="var(--art-rim)" stroke-width="0.9"/>
              <line x1="-13" y1="0" x2="13" y2="0" stroke="var(--scene-accent-line)" stroke-width="0.75"/>
            </g>
            <g transform="translate(1018, 636) scale(0.55)" opacity="0.82">
              <polygon points="0,-24 13,0 0,24 -13,0" fill="var(--art-rim)" fill-opacity="0.52"/>
              <line x1="0" y1="-24" x2="0" y2="24" stroke="var(--art-rim)"/>
            </g>
          </g>
        </svg>`;
      },
      buildRightbarArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, true);
        return `
        <svg class="scenery-art-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice">
          <!-- 右上月蚀细环 -->
          <g transform="translate(306, 86)" fill="none">
            <circle r="66" stroke="var(--scene-ink-soft)" stroke-width="0.85" stroke-dasharray="5 5" class="art-spin-slow"/>
            <path d="M8 -24 A26 26 0 1 0 8 24 A20 20 0 1 1 8 -24 Z" fill="var(--art-rim)" fill-opacity="0.65" stroke="var(--scene-ink-strong)" stroke-width="0.9"/>
          </g>
          <!-- 哥特单尖拱与玫瑰花窗细线 -->
          <g stroke="var(--scene-ink-strong)" stroke-width="0.95" fill="none">
            <path d="M236 640 V506 Q286 436 336 506 V640" fill="var(--art-layer-far)" fill-opacity="0.30"/>
            <path d="M248 640 V510 Q286 452 324 510 V640" stroke="var(--scene-accent-line)" stroke-width="0.75" opacity="0.68"/>
            <circle cx="286" cy="508" r="14" stroke="var(--scene-accent-line)" stroke-width="0.8"/>
            <path d="M286 494 V522 M272 508 H300" stroke="var(--scene-accent-line)" stroke-width="0.7"/>
          </g>
          <!-- 云海与白龙尾细线 -->
          <path class="art-wave-glide" d="M-20 554 Q70 520 165 554 Q265 516 380 556 L380 650 L-20 650 Z" fill="var(--art-layer-mid)" opacity="0.42"/>
          <path class="art-wave-glide" d="M-20 554 Q70 520 165 554 Q265 516 380 556" fill="none" stroke="var(--art-rim)" stroke-width="1.1" opacity="0.75"/>
          <path class="art-silk-drift" d="M-10 594 C85 558, 175 618, 285 576 C322 562, 352 574, 376 582" fill="none" stroke="var(--art-rim)" stroke-width="1.2" opacity="0.76"/>
          <path d="M-20 598 Q120 568 260 600 Q320 588 380 600 L380 650 L-20 650 Z" fill="var(--art-layer-near)" opacity="0.46"/>
        </svg>`;
      },
      tokenEmblemSvg: `
        <svg viewBox="0 0 140 140" fill="none">
          <circle cx="70" cy="70" r="56" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.1"/>
          <polygon points="70,16 116,43 116,97 70,124 24,97 24,43" stroke="var(--scene-accent-line, currentColor)" stroke-width="1" stroke-dasharray="6 4"/>
          <!-- 对称银白龙翼轮廓 -->
          <path d="M54 74 C36 68, 22 52, 20 34 C34 40, 44 48, 52 58 C46 46, 46 34, 52 24 C58 36, 62 48, 62 60" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" fill-opacity="0.10"/>
          <path d="M86 74 C104 68, 118 52, 120 34 C106 40, 96 48, 88 58 C94 46, 94 34, 88 24 C82 36, 78 48, 78 60" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" fill-opacity="0.10"/>
          <!-- 银丝盘结发饰信物 -->
          <g stroke="currentColor" stroke-width="1.7" fill="currentColor" fill-opacity="0.12">
            <circle cx="70" cy="62" r="8"/>
            <circle cx="79" cy="69" r="8"/>
            <circle cx="75.5" cy="80" r="8"/>
            <circle cx="64.5" cy="80" r="8"/>
            <circle cx="61" cy="69" r="8"/>
          </g>
          <polygon points="70,96 76,106 70,116 64,106" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.4"/>
        </svg>`,
      spawnEasterEgg(x, y) {
        const el = document.createElement('div');
        el.className = 'easter-fx gpt-sigil';
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        el.innerHTML = `<svg viewBox="0 0 102 102" width="102" height="102"><circle cx="51" cy="51" r="42" fill="none" stroke="#9ab0cf" stroke-width="1.4" stroke-dasharray="8 4"/><path d="M16 51 C26 24, 76 24, 86 51 C76 78, 26 78, 16 51 Z" fill="none" stroke="#dce6f5" stroke-width="1.6" opacity="0.72"/><g stroke="#ffffff" stroke-width="1.9" fill="none" opacity="0.92"><circle cx="51" cy="39" r="12.5"/><circle cx="62" cy="47" r="12.5"/><circle cx="57.8" cy="60" r="12.5"/><circle cx="44.2" cy="60" r="12.5"/><circle cx="40" cy="47" r="12.5"/></g><polygon points="51,14 54,21 51,28 48,21" fill="#ffffff"/></svg>`;
        return el;
      }
    },

    qwen: {
      id: 'qwen',
      name: '青釉',
      shortName: '青釉',
      pluginId: 'dsh-qwen-chan-porcelain',
      mascot: './assets/qwen-chan.webp',
      badgeGrad: 'linear-gradient(135deg, #163172, #D4A146)',
      stageGlowA: 'rgba(22, 49, 114, 0.22)',
      stageGlowB: 'rgba(212, 161, 70, 0.20)',
      lightBtn: '烟雨青花',
      darkBtn: '金灯画舫',
      brandIcon: (sz) => THEME_ICONS.qwen(sz),
      copy: {
        greeting: '烟雨润青花，执扇入轩听墨声。',
        bubble: '宣纸墨韵正浓，展开青花折扇赏一局山水吧',
        easterTip: '彩蛋提示：点击空白水墨山水，会展开青花鎏金折扇',
        modelChip: 'Qwen3-Max',
        presetChip: '预设 · 青花文墨客',
        placeholder: '吟诗、写架构文档、推演中文长文本或代码生成…',
        chatPlaceholder: '和千问娘继续润色青花轩窗细节…',
        rightTabLabel: '轩窗导航',
        rightState: '青花鎏金国风已激活',
        rightCardTitle: '青花折扇轩窗说明',
        rightCardDesc: '用温润宣纸米白与景德镇青花靛蓝定调，左侧激活框内置立体折扇扇折与鎏金扇骨光影呼吸，展现东方雅韵。',
        chatUserMsg: '千问娘要更有中国风！给我把界面做成宣纸青花鎏金风格，尤其是左侧会话激活框，要做出中国风折扇扇折的那种立体折痕特效！',
        chatThinkTitle: '构建宣纸青花双模式与立体折扇扇折（Pleats）光影',
        chatThinkBody: '白昼采宣纸暖白 <code>#FAF8F2</code> 配青花靛蓝 <code>#3457B2</code> 与鎏金 <code>#C99A49</code>；激活框以扇钉为锚点绘制放射状明暗扇折面与鎏金骨线，叠加游走高光。',
        chatApplyFile: 'porcelain-fan.css · 宣纸青花 + 立体折扇扇折特效',
        chatApplyBody: '已完成「烟雨青花书轩」与「夜泊金灯画舫」双模式注入，点击左侧会话框可看到青花纸扇扇折呼吸与金光拂面。',
        quickPrompts: ['查看画舫对话 + 右侧青花轩窗', '调整圆润度打造月洞窗格感', '点击空白山水展开青花折扇']
      },
      palettes: {
        light: {
          label: '皇家蓝宝石鎏金 · 白昼',
          '--dsw-alias-bg-base': '#0F2250',
          '--dsw-specific-sidebar-fill': '#112659',
          '--dsw-alias-bg-layer-1': '#142C66',
          '--dsw-alias-bg-layer-2': 'rgba(16, 36, 88, 0.78)',
          '--dsw-alias-bg-layer-3': '#1C3D8C',
          '--dsw-alias-bg-module-platform': 'rgba(21, 46, 108, 0.80)',
          '--dsw-alias-card-fill-hover': 'rgba(238, 196, 98, 0.16)',
          '--dsw-menu-surface-fill': 'rgba(14, 32, 78, 0.96)',
          '--dsw-alias-border-l1': 'rgba(226, 184, 88, 0.22)',
          '--dsw-alias-border-l2': 'rgba(226, 184, 88, 0.54)',
          '--dsw-alias-border-selected': 'rgba(244, 206, 110, 0.90)',
          '--dsw-alias-label-primary': '#FAF8F2',
          '--dsw-alias-label-primary-foreground': '#0C2056',
          '--dsw-alias-label-secondary': '#C4D6F7',
          '--dsw-alias-label-tertiary': '#8CA8DF',
          '--dsw-alias-brand-primary': '#EAC05E',
          '--dsw-alias-brand-text': '#F6D686',
          '--dsw-alias-button-primary-fill': '#E2B44E',
          '--dsw-alias-button-primary-hover': '#F0C666',
          '--dsw-alias-state-business-primary': '#EAC05E',
          '--dsw-alias-state-business-tertiary': 'rgba(234, 192, 94, 0.22)',
          '--dsw-alias-state-done-primary': '#82B4FF',
          '--dsw-alias-state-success-primary': '#6CD0D8',
          '--dsw-alias-state-success-tertiary': 'rgba(108, 208, 216, 0.18)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(234, 192, 94, 0.30)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(244, 206, 110, 0.58)',
          '--wave-box-base': 'rgba(34, 77, 178, 0.56)',
          '--wave-glow': 'rgba(234, 192, 94, 0.38)',
          '--fx-fan-pleat-a': 'rgba(42, 92, 204, 0.62)',
          '--fx-fan-pleat-b': 'rgba(16, 40, 102, 0.84)',
          '--fx-fan-rib': 'rgba(244, 206, 110, 0.96)',
          '--fx-fan-glow': 'rgba(250, 216, 126, 0.48)',
          '--scene-sky-grad': 'linear-gradient(164deg, #0D1C42 0%, #152D66 52%, #1E408C 100%)',
          '--scene-mesh-a': 'rgba(68, 122, 224, 0.34)',
          '--scene-mesh-b': 'rgba(228, 184, 96, 0.19)',
          '--scene-mesh-c': 'rgba(42, 86, 178, 0.32)',
          '--scene-ink-strong': 'rgba(168, 202, 255, 0.34)',
          '--scene-ink-soft': 'rgba(138, 178, 248, 0.20)',
          '--scene-ink-faint': 'rgba(138, 178, 248, 0.09)',
          '--scene-accent-line': 'rgba(244, 206, 110, 0.68)',
          '--scene-fill-glass': 'rgba(46, 98, 212, 0.16)',
          '--scene-grid-color': 'rgba(234, 192, 94, 0.08)',
          '--scene-center-veil': 'rgba(11, 24, 58, 0.34)',
          '--scene-grain-opacity': '0.044',
          '--scene-sparkle-a': '#b8cbf4',
          '--scene-sparkle-b': '#f4cf7a',
          '--scene-stars-opacity': '0',
          '--art-layer-far': 'rgba(116, 142, 198, 0.38)',
          '--art-layer-mid': 'rgba(64, 96, 166, 0.44)',
          '--art-layer-near': 'rgba(28, 60, 132, 0.48)',
          '--art-layer-front': 'rgba(18, 42, 98, 0.54)',
          '--art-rim': 'rgba(212, 160, 68, 0.92)',
          '--art-glow': 'rgba(246, 206, 118, 0.76)',
          '--art-sand': 'rgba(222, 228, 242, 0.76)'
        },
        lightPaper: {
          label: '宣纸青花鎏金 · 画境白昼',
          '--dsw-alias-bg-base': '#F4F1E8',
          '--dsw-specific-sidebar-fill': '#ECE8DC',
          '--dsw-alias-bg-layer-1': '#F0ECE2',
          '--dsw-alias-bg-layer-2': 'rgba(252, 250, 245, 0.86)',
          '--dsw-alias-bg-layer-3': '#FDFBF7',
          '--dsw-alias-bg-module-platform': 'rgba(232, 236, 243, 0.84)',
          '--dsw-alias-card-fill-hover': 'rgba(49, 74, 107, 0.11)',
          '--dsw-menu-surface-fill': 'rgba(252, 250, 246, 0.96)',
          '--dsw-alias-border-l1': 'rgba(29, 53, 94, 0.10)',
          '--dsw-alias-border-l2': 'rgba(29, 53, 94, 0.22)',
          '--dsw-alias-border-selected': 'rgba(184, 142, 68, 0.72)',
          '--dsw-alias-label-primary': '#162B52',
          '--dsw-alias-label-primary-foreground': '#FAF8F2',
          '--dsw-alias-label-secondary': '#3B5175',
          '--dsw-alias-label-tertiary': '#637899',
          '--dsw-alias-brand-primary': '#26467A',
          '--dsw-alias-brand-text': '#1C3866',
          '--dsw-alias-button-primary-fill': '#28456E',
          '--dsw-alias-button-primary-hover': '#1E3658',
          '--dsw-alias-state-business-primary': '#26467A',
          '--dsw-alias-state-business-tertiary': 'rgba(38, 70, 122, 0.14)',
          '--dsw-alias-state-done-primary': '#3B649E',
          '--dsw-alias-state-success-primary': '#237A74',
          '--dsw-alias-state-success-tertiary': 'rgba(35, 122, 116, 0.14)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(49, 74, 107, 0.26)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(49, 74, 107, 0.46)',
          '--wave-box-base': 'rgba(49, 74, 107, 0.14)',
          '--wave-glow': 'rgba(184, 142, 68, 0.24)',
          '--fx-fan-pleat-a': 'rgba(72, 104, 148, 0.16)',
          '--fx-fan-pleat-b': 'rgba(38, 70, 122, 0.26)',
          '--fx-fan-rib': 'rgba(184, 142, 68, 0.80)',
          '--fx-fan-glow': 'rgba(222, 184, 102, 0.36)',
          '--scene-sky-grad': 'linear-gradient(164deg, #F5F2E8 0%, #EFECE1 52%, #E8EEF5 100%)',
          '--scene-mesh-a': 'rgba(92, 128, 178, 0.18)',
          '--scene-mesh-b': 'rgba(208, 172, 104, 0.16)',
          '--scene-mesh-c': 'rgba(68, 102, 148, 0.14)',
          '--scene-ink-strong': 'rgba(38, 70, 122, 0.30)',
          '--scene-ink-soft': 'rgba(49, 74, 107, 0.18)',
          '--scene-ink-faint': 'rgba(49, 74, 107, 0.08)',
          '--scene-accent-line': 'rgba(184, 142, 68, 0.56)',
          '--scene-fill-glass': 'rgba(49, 74, 107, 0.10)',
          '--scene-grid-color': 'rgba(38, 70, 122, 0.06)',
          '--scene-center-veil': 'rgba(250, 247, 240, 0.42)',
          '--scene-grain-opacity': '0.026',
          '--scene-sparkle-a': '#b8cbf4',
          '--scene-sparkle-b': '#e8c474',
          '--scene-stars-opacity': '0',
          '--art-layer-far': 'rgba(116, 142, 198, 0.38)',
          '--art-layer-mid': 'rgba(64, 96, 166, 0.44)',
          '--art-layer-near': 'rgba(28, 60, 132, 0.48)',
          '--art-layer-front': 'rgba(18, 42, 98, 0.54)',
          '--art-rim': 'rgba(196, 152, 72, 0.88)',
          '--art-glow': 'rgba(242, 206, 128, 0.72)',
          '--art-sand': 'rgba(244, 241, 232, 0.80)'
        },
        dark: {
          label: '皇家深靛鎏金 · 暗夜',
          '--dsw-alias-bg-base': '#060D21',
          '--dsw-specific-sidebar-fill': '#0A1534',
          '--dsw-alias-bg-layer-1': '#0F1E46',
          '--dsw-alias-bg-layer-2': 'rgba(15, 30, 68, 0.88)',
          '--dsw-alias-bg-layer-3': '#152A5E',
          '--dsw-alias-bg-module-platform': 'rgba(20, 38, 86, 0.86)',
          '--dsw-alias-card-fill-hover': 'rgba(235, 193, 98, 0.16)',
          '--dsw-menu-surface-fill': 'rgba(12, 26, 60, 0.96)',
          '--dsw-alias-border-l1': 'rgba(235, 193, 98, 0.16)',
          '--dsw-alias-border-l2': 'rgba(235, 193, 98, 0.36)',
          '--dsw-alias-border-selected': 'rgba(235, 193, 98, 0.72)',
          '--dsw-alias-label-primary': '#F6F5EE',
          '--dsw-alias-label-primary-foreground': '#060D21',
          '--dsw-alias-label-secondary': '#B4C4E6',
          '--dsw-alias-label-tertiary': '#7084B4',
          '--dsw-alias-brand-primary': '#EBC162',
          '--dsw-alias-brand-text': '#F6D88C',
          '--dsw-alias-button-primary-fill': '#1E4296',
          '--dsw-alias-button-primary-hover': '#2A54B5',
          '--dsw-alias-state-business-primary': '#EBC162',
          '--dsw-alias-state-business-tertiary': 'rgba(235, 193, 98, 0.20)',
          '--dsw-alias-state-done-primary': '#6D9EF0',
          '--dsw-alias-state-success-primary': '#62C8D8',
          '--dsw-alias-state-success-tertiary': 'rgba(98, 200, 216, 0.18)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(235, 193, 98, 0.26)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(235, 193, 98, 0.48)',
          '--wave-box-base': 'rgba(22, 49, 114, 0.56)',
          '--wave-glow': 'rgba(235, 193, 98, 0.34)',
          '--fx-fan-pleat-a': 'rgba(30, 66, 150, 0.56)',
          '--fx-fan-pleat-b': 'rgba(12, 26, 62, 0.82)',
          '--fx-fan-rib': 'rgba(238, 196, 102, 0.92)',
          '--fx-fan-glow': 'rgba(246, 206, 114, 0.44)',
          '--scene-sky-grad': 'linear-gradient(168deg, #040917 0%, #091430 54%, #10204C 100%)',
          '--scene-mesh-a': 'rgba(30, 66, 150, 0.32)',
          '--scene-mesh-b': 'rgba(235, 193, 98, 0.22)',
          '--scene-mesh-c': 'rgba(22, 49, 114, 0.26)',
          '--scene-ink-strong': 'rgba(138, 180, 246, 0.32)',
          '--scene-ink-soft': 'rgba(109, 158, 240, 0.18)',
          '--scene-ink-faint': 'rgba(109, 158, 240, 0.08)',
          '--scene-accent-line': 'rgba(244, 204, 110, 0.58)',
          '--scene-fill-glass': 'rgba(42, 84, 168, 0.12)',
          '--scene-grid-color': 'rgba(235, 193, 98, 0.07)',
          '--scene-center-veil': 'rgba(6, 13, 33, 0.42)',
          '--scene-grain-opacity': '0.036',
          '--scene-sparkle-a': '#a8c8fa',
          '--scene-sparkle-b': '#f6d488',
          '--scene-stars-opacity': '0.76',
          '--art-layer-far': 'rgba(18, 38, 86, 0.66)',
          '--art-layer-mid': 'rgba(28, 60, 128, 0.58)',
          '--art-layer-near': 'rgba(46, 86, 170, 0.52)',
          '--art-layer-front': 'rgba(10, 22, 54, 0.86)',
          '--art-rim': 'rgba(244, 204, 110, 0.88)',
          '--art-glow': 'rgba(248, 210, 118, 0.62)',
          '--art-sand': 'rgba(26, 48, 96, 0.72)'
        }
      },
      fxOptions: [
        { id: 'classic', label: '原版·扇折' }
      ],
      buildSessionFx(variantId = 'classic') {
        // 以右侧为扇骨交汇点，绘制 10 片立体明暗交替的中式折扇扇折 + 鎏金扇骨线
        return `
          <div class="fx-fan-wrap">
            <svg class="fx-fan-svg" viewBox="0 0 240 44" preserveAspectRatio="none">
              <g>
                <polygon points="224,48 0,0 26,0" fill="var(--fx-fan-pleat-a)"/>
                <polygon points="224,48 26,0 52,0" fill="var(--fx-fan-pleat-b)"/>
                <polygon points="224,48 52,0 78,0" fill="var(--fx-fan-pleat-a)"/>
                <polygon points="224,48 78,0 104,0" fill="var(--fx-fan-pleat-b)"/>
                <polygon points="224,48 104,0 130,0" fill="var(--fx-fan-pleat-a)"/>
                <polygon points="224,48 130,0 156,0" fill="var(--fx-fan-pleat-b)"/>
                <polygon points="224,48 156,0 182,0" fill="var(--fx-fan-pleat-a)"/>
                <polygon points="224,48 182,0 208,0" fill="var(--fx-fan-pleat-b)"/>
                <polygon points="224,48 208,0 240,0" fill="var(--fx-fan-pleat-a)"/>
              </g>
              <g stroke="var(--fx-fan-rib)" stroke-width="0.95">
                <line x1="224" y1="48" x2="26" y2="0"/><line x1="224" y1="48" x2="52" y2="0"/>
                <line x1="224" y1="48" x2="78" y2="0"/><line x1="224" y1="48" x2="104" y2="0"/>
                <line x1="224" y1="48" x2="130" y2="0"/><line x1="224" y1="48" x2="156" y2="0"/>
                <line x1="224" y1="48" x2="182" y2="0"/><line x1="224" y1="48" x2="208" y2="0"/>
              </g>
              <path d="M0 10 Q112 28 240 12" fill="none" stroke="var(--fx-fan-rib)" stroke-width="1.2" opacity="0.78"/>
            </svg>
            <div class="fx-fan-sheen"></div>
          </div>`;
      },
      buildHeroArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, false);
        const uid = 'qw-vec';
        return `
        <svg class="scenery-art-svg" viewBox="-80 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="${uid}-wash" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="24"/></filter>
            <filter id="${uid}-soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="9"/></filter>
            <linearGradient id="${uid}-mtWashA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-layer-far)" stop-opacity="0.58"/>
              <stop offset="100%" stop-color="var(--art-layer-far)" stop-opacity="0.06"/>
            </linearGradient>
            <linearGradient id="${uid}-mtWashB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-layer-mid)" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="var(--art-layer-mid)" stop-opacity="0.14"/>
            </linearGradient>
            <linearGradient id="${uid}-lakeWash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--art-layer-near)" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="var(--art-layer-front)" stop-opacity="0.58"/>
            </linearGradient>
            <linearGradient id="${uid}-silkWash" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0"/>
              <stop offset="28%" stop-color="var(--art-sand)" stop-opacity="0.58"/>
              <stop offset="68%" stop-color="var(--art-rim)" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="var(--art-rim)" stop-opacity="0"/>
            </linearGradient>
            <radialGradient id="${uid}-lanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.88"/>
              <stop offset="55%" stop-color="var(--art-glow)" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </radialGradient>
          </defs>

          <!-- 1. 宣纸水彩青绿/青花烟雨云岚底 -->
          <ellipse cx="320" cy="600" rx="380" ry="110" fill="var(--art-layer-far)" opacity="0.32" filter="url(#${uid}-wash)"/>
          <ellipse cx="1140" cy="560" rx="340" ry="120" fill="var(--art-sand)" opacity="0.28" filter="url(#${uid}-wash)"/>

          <!-- 2. 四角精雕苏式双线回纹框景 -->
          <g fill="none" stroke="var(--scene-accent-line)" stroke-width="0.95" opacity="0.56">
            <path d="M36 112 V38 H118 M46 98 V48 H104 M56 84 V58 H90"/>
            <path d="M1404 112 V38 H1322 M1394 98 V48 H1336 M1384 84 V58 H1350"/>
          </g>

          <!-- 3. 左侧苏州园林景墙：精雕月洞门 + 海棠花窗棂 + 垂悬鎏金六角宫灯 + 几枝墨竹 -->
          <g stroke="var(--scene-ink-strong)" fill="none">
            <!-- 园林月洞门双环与细冰裂纹花窗 -->
            <g transform="translate(154, 494)">
              <circle r="134" stroke="var(--scene-ink-soft)" stroke-width="0.9" stroke-dasharray="6 5"/>
              <circle r="118" fill="var(--art-sand)" fill-opacity="0.16" stroke="var(--scene-ink-strong)" stroke-width="1.15"/>
              <circle r="106" stroke="var(--scene-accent-line)" stroke-width="0.8" opacity="0.65"/>
              <!-- 局部雅致冰裂纹/万字窗棂线稿（仅左半圆，保留通透留白） -->
              <g stroke="var(--scene-ink-soft)" stroke-width="0.72" opacity="0.62">
                <path d="M-104 -18 L-68 -36 L-44 -78 M-96 34 L-62 12 L-68 -36 M-76 74 L-48 44 L-62 12"/>
                <path d="M-62 12 L-24 26 M-68 -36 L-36 -28"/>
              </g>
              <!-- 洞门畔数竿清雅细线翠竹 -->
              <g stroke="var(--scene-ink-strong)" stroke-linecap="round" opacity="0.68">
                <path d="M-92 108 Q-84 36 -74 -58" stroke-width="1.2"/>
                <path d="M-76 106 Q-64 46 -48 -24" stroke-width="0.95"/>
                <path d="M-76 -16 Q-58 -26 -42 -18 Q-58 -12 -76 -16 Z" fill="var(--art-layer-mid)" fill-opacity="0.48" stroke-width="0.7"/>
                <path d="M-78 -36 Q-98 -48 -112 -38 Q-96 -30 -78 -36 Z" fill="var(--art-layer-mid)" fill-opacity="0.42" stroke-width="0.7"/>
                <path d="M-56 16 Q-36 6 -22 14 Q-38 20 -56 16 Z" fill="var(--art-layer-mid)" fill-opacity="0.42" stroke-width="0.7"/>
              </g>
            </g>

            <!-- 左上轩窗悬垂精雕六角鎏金宫灯（微风轻摆 + 暖光灯芯） -->
            <g transform="translate(232, 36)">
              <g class="art-lantern-sway">
                <line x1="0" y1="0" x2="0" y2="112" stroke="var(--scene-accent-line)" stroke-width="1.15"/>
                <circle cx="0" cy="144" r="36" fill="url(#${uid}-lanternGlow)" stroke="none" filter="url(#${uid}-soft)" class="art-ray-breathe"/>
                <!-- 宫灯翘角檐顶 -->
                <path d="M-24 122 Q0 110 24 122 L18 128 H-18 Z" fill="var(--art-layer-near)" fill-opacity="0.52" stroke-width="1"/>
                <!-- 宫灯六角纱面与木格 -->
                <path d="M-18 128 H18 L22 158 L16 168 H-16 L-22 158 Z" fill="var(--art-sand)" fill-opacity="0.46" stroke="var(--scene-accent-line)" stroke-width="1.1"/>
                <path d="M-8 128 L-10 168 M8 128 L10 168 M-20 144 H20" stroke="var(--scene-accent-line)" stroke-width="0.75" opacity="0.78"/>
                <circle cx="0" cy="146" r="6" fill="var(--art-rim)" stroke="none" opacity="0.82"/>
                <!-- 宫灯底托与丝穗流苏 -->
                <path d="M-16 168 H16 L10 174 H-10 Z" fill="var(--art-layer-near)" fill-opacity="0.5" stroke-width="0.9"/>
                <line x1="0" y1="174" x2="0" y2="210" stroke="var(--scene-accent-line)" stroke-width="1.2" stroke-linecap="round"/>
                <line x1="-4" y1="184" x2="-7" y2="206" stroke="var(--scene-accent-line)" stroke-width="0.75" opacity="0.72"/>
                <line x1="4" y1="184" x2="7" y2="206" stroke="var(--scene-accent-line)" stroke-width="0.75" opacity="0.72"/>
              </g>
            </g>
          </g>

          <!-- 4. 右上灵魂器物：工笔青花瓷鎏金半开折扇（镂空扇骨 + 缠枝青花云纹 + 玉佩流苏） -->
          <g transform="translate(1214, 192) rotate(-16)">
            <circle cx="0" cy="-16" r="158" fill="none" stroke="var(--scene-ink-faint)" stroke-width="0.85"/>
            <circle cx="0" cy="-16" r="144" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.8" stroke-dasharray="3 6"/>
            <!-- 扇面宣纸水彩底 -->
            <path d="M-134 -78 A155 155 0 0 1 134 -78 L48 16 A54 54 0 0 1 -48 16 Z" fill="var(--art-sand)" fill-opacity="0.46" stroke="var(--scene-ink-strong)" stroke-width="1.2" stroke-linejoin="round"/>
            <!-- 扇面青花釉彩柔晕 -->
            <path d="M-112 -64 A130 130 0 0 1 112 -64 L78 -24 A88 88 0 0 0 -78 -24 Z" fill="var(--art-layer-mid)" fill-opacity="0.28"/>
            <!-- 扇面鎏金边线与工笔青花缠枝祥云细纹 -->
            <path d="M-118 -68 A136 136 0 0 1 118 -68" fill="none" stroke="var(--scene-accent-line)" stroke-width="1.25"/>
            <path d="M-92 -52 A106 106 0 0 1 92 -52" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.85" stroke-dasharray="4 4"/>
            <path d="M-64 -92 Q-46 -112 -28 -96 Q-14 -84 4 -100 Q22 -116 44 -98 Q62 -86 78 -98" fill="none" stroke="var(--scene-ink-strong)" stroke-width="0.95" opacity="0.62"/>
            <!-- 11 根精致放射鎏金扇骨 -->
            <g stroke="var(--scene-accent-line)" stroke-width="0.9" opacity="0.78">
              <line x1="0" y1="20" x2="0" y2="-150"/>
              <line x1="-5" y1="19" x2="-30" y2="-147"/><line x1="5" y1="19" x2="30" y2="-147"/>
              <line x1="-11" y1="18" x2="-60" y2="-138"/><line x1="11" y1="18" x2="60" y2="-138"/>
              <line x1="-17" y1="16" x2="-88" y2="-122"/><line x1="17" y1="16" x2="88" y2="-122"/>
              <line x1="-24" y1="14" x2="-112" y2="-102"/><line x1="24" y1="14" x2="112" y2="-102"/>
            </g>
            <!-- 扇钉青花玉佩与飘逸流苏 -->
            <polygon points="0,20 7,28 0,36 -7,28" fill="var(--art-rim)" fill-opacity="0.72" stroke="var(--scene-accent-line)" stroke-width="1"/>
            <path d="M0 36 Q4 62 10 88 M-3 42 Q-2 64 2 82 M3 42 Q7 62 14 82" fill="none" stroke="var(--scene-accent-line)" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
          </g>

          <!-- 5. 宋代青绿/青花水墨四层叠嶂远山 + 缥缈云岚 -->
          <g>
            <path d="M-160 608 C140 520, 310 598, 510 546 C690 500, 860 612, 1060 558 C1220 514, 1340 554, 1600 596 L1600 920 L-160 920 Z" fill="url(#${uid}-mtWashA)"/>
            <path d="M-160 608 C140 520, 310 598, 510 546 C690 500, 860 612, 1060 558 C1220 514, 1340 554, 1600 596" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.95"/>
            <!-- 山脊水墨皴法细线 -->
            <path d="M110 554 C146 568, 178 586, 206 602 M664 532 C704 548, 738 570, 768 594 M1174 538 C1210 554, 1244 576, 1270 596" fill="none" stroke="var(--scene-ink-faint)" stroke-width="0.85"/>
            <!-- 中景青黛峰峦 -->
            <path d="M-160 672 C190 606, 390 684, 630 638 C850 596, 1060 676, 1600 628 L1600 920 L-160 920 Z" fill="url(#${uid}-mtWashB)"/>
            <path d="M-160 672 C190 606, 390 684, 630 638 C850 596, 1060 676, 1600 628" fill="none" stroke="var(--art-rim)" stroke-width="1.15" opacity="0.72"/>
          </g>

          <!-- 6. 飘逸国风丝绸飘带（柔和透明渐变 + 鎏金细边双轨） -->
          <g class="art-silk-drift">
            <path d="M-160 688 C220 632, 460 726, 760 666 C1020 614, 1240 694, 1600 648 L1600 674 C1240 718, 1020 642, 760 692 C460 752, 220 658, -160 712 Z" fill="url(#${uid}-silkWash)" opacity="0.62"/>
            <path d="M-160 688 C220 632, 460 726, 760 666 C1020 614, 1240 694, 1600 648" fill="none" stroke="var(--scene-accent-line)" stroke-width="1.05" opacity="0.68"/>
            <path d="M-160 712 C220 658, 460 752, 760 692 C1020 642, 1240 718, 1600 674" fill="none" stroke="var(--art-rim)" stroke-width="0.85" stroke-dasharray="8 6" opacity="0.58"/>
          </g>

          <!-- 7. 右下苏州园林建筑：精雕飞檐亭阁 + 江南单孔拱桥 + 左下青花瓷梅瓶细线 -->
          <g stroke="var(--scene-ink-strong)" stroke-linejoin="round">
            <!-- 左下雅致青花瓷梅瓶（精雕青花缠枝莲与蕉叶纹细线） -->
            <g transform="translate(118, 704)">
              <path d="M-16 -64 H16 L11 -46 C36 -32, 42 4, 34 50 L26 88 H-26 L-34 50 C-42 4, -36 -32, -11 -46 Z" fill="var(--art-sand)" fill-opacity="0.38" stroke-width="1.15"/>
              <path d="M-28 -18 Q0 -6 28 -18 M-34 8 Q0 22 34 8 M-31 36 Q0 48 31 36" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.95"/>
              <circle cx="0" cy="-2" r="10" fill="none" stroke="var(--scene-ink-strong)" stroke-width="0.85" stroke-dasharray="2 2"/>
              <circle cx="0" cy="-2" r="4.5" fill="var(--art-layer-mid)" fill-opacity="0.55" stroke-width="0.7"/>
              <path d="M-22 62 L-14 48 L-6 62 L2 48 L10 62 L18 48 L24 62" fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.75"/>
            </g>

            <!-- 右下苏州园林飞檐翘角水榭亭阁 -->
            <g>
              <!-- 双层精雕翘角飞檐 -->
              <path d="M1196 626 Q1272 602 1334 548 Q1384 598 1468 622 L1462 634 H1210 Z" fill="var(--art-layer-near)" fill-opacity="0.44" stroke-width="1.15"/>
              <path d="M1226 588 Q1286 570 1334 528 Q1378 568 1442 586" fill="none" stroke="var(--scene-accent-line)" stroke-width="1"/>
              <!-- 屋脊宝顶与细腻瓦楞线 -->
              <line x1="1334" y1="514" x2="1334" y2="548" stroke="var(--scene-accent-line)" stroke-width="1.2"/>
              <circle cx="1334" cy="512" r="3" fill="var(--art-rim)" stroke="var(--scene-accent-line)" stroke-width="0.9"/>
              <path d="M1256 634 V776 M1264 634 V776 M1396 634 V776 M1404 634 V776" stroke-width="1"/>
              <!-- 亭阁美人靠雕花栏杆 -->
              <path d="M1264 716 H1396 M1264 736 H1396" stroke="var(--scene-accent-line)" stroke-width="0.9"/>
              <path d="M1292 716 V736 M1320 716 V736 M1348 716 V736 M1376 716 V736" stroke="var(--scene-ink-soft)" stroke-width="0.75"/>
            </g>

            <!-- 江南精雕单孔石拱桥（拱石细线 + 雕花望柱） -->
            <g>
              <path d="M842 778 C918 716, 1020 694, 1112 708 C1188 720, 1252 750, 1304 778 L1304 798 H1198 A86 86 0 0 0 1026 798 H842 Z" fill="var(--art-layer-mid)" fill-opacity="0.46" stroke-width="1.15"/>
              <path d="M856 756 C930 700, 1028 680, 1116 694 C1188 706, 1248 734, 1296 760" fill="none" stroke="var(--scene-accent-line)" stroke-width="1.1"/>
              <path d="M1018 798 A94 94 0 0 1 1206 798" fill="none" stroke="var(--art-rim)" stroke-width="0.95" stroke-dasharray="6 4" opacity="0.75"/>
              <!-- 桥栏小望柱 -->
              <g stroke="var(--scene-accent-line)" stroke-width="0.95" opacity="0.75">
                <line x1="944" y1="704" x2="944" y2="720"/><line x1="1028" y1="686" x2="1028" y2="702"/>
                <line x1="1114" y1="690" x2="1114" y2="706"/><line x1="1198" y1="712" x2="1198" y2="728"/>
              </g>
            </g>
          </g>

          <!-- 8. 江南静水水彩湖面 + 桥洞倒影 + 鎏金扩散水波纹 -->
          <path d="M-160 784 Q380 768 780 788 T1600 782 L1600 920 L-160 920 Z" fill="url(#${uid}-lakeWash)"/>
          <path d="M-160 784 Q380 768 780 788 T1600 782" fill="none" stroke="var(--art-rim)" stroke-width="1.15" opacity="0.74"/>
          <!-- 桥拱半圆水上倒影 -->
          <path d="M1026 798 A86 42 0 0 0 1198 798" fill="none" stroke="var(--scene-accent-line)" stroke-width="0.9" stroke-dasharray="5 5" opacity="0.48"/>
          <g fill="none" stroke="var(--art-rim)" stroke-width="1.05">
            <ellipse class="art-ripple-expand" cx="1112" cy="834" rx="68" ry="13" opacity="0.62"/>
            <ellipse class="art-ripple-expand" style="animation-delay: 2.2s;" cx="1112" cy="834" rx="50" ry="9" opacity="0.46"/>
            <ellipse class="art-ripple-expand" style="animation-delay: 1.1s;" cx="426" cy="846" rx="58" ry="11" opacity="0.48"/>
          </g>
          <g stroke="var(--scene-accent-line)" stroke-width="0.95" stroke-linecap="round" opacity="0.52">
            <line x1="920" y1="854" x2="1032" y2="854"/><line x1="234" y1="830" x2="322" y2="830"/><line x1="628" y1="862" x2="724" y2="862"/>
          </g>
        </svg>`;
      },
      buildRightbarArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, true);
        return `
        <svg class="scenery-art-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice">
          <!-- 右上精致苏式海棠花窗与小宫灯 -->
          <g transform="translate(306, 20)" fill="none" stroke="var(--scene-accent-line)">
            <g class="art-lantern-sway">
              <line x1="0" y1="0" x2="0" y2="54" stroke-width="1"/>
              <path d="M-12 54 H12 L14 78 L9 84 H-9 L-14 78 Z" fill="var(--art-sand)" fill-opacity="0.42" stroke-width="1"/>
              <line x1="0" y1="84" x2="0" y2="104" stroke-width="1" stroke-linecap="round"/>
            </g>
          </g>
          <!-- 淡墨远山与水彩丝绸 -->
          <path d="M-20 544 C90 508, 195 562, 380 526 L380 650 L-20 650 Z" fill="var(--art-layer-mid)" opacity="0.34"/>
          <path d="M-20 544 C90 508, 195 562, 380 526" fill="none" stroke="var(--scene-ink-strong)" stroke-width="0.95"/>
          <path class="art-silk-drift" d="M-10 572 C95 544, 210 598, 370 558" fill="none" stroke="var(--scene-accent-line)" stroke-width="1" opacity="0.66"/>
          <path d="M-20 596 Q180 580 380 598 L380 650 L-20 650 Z" fill="var(--art-layer-front)" opacity="0.46"/>
          <!-- 左下清雅水波微涟漪（替代小折扇） -->
          <g fill="none" stroke="var(--art-rim)">
            <ellipse class="art-ripple-expand" cx="92" cy="616" rx="36" ry="7" stroke-width="0.9" opacity="0.52"/>
            <ellipse class="art-ripple-expand" style="animation-delay: 1.8s;" cx="92" cy="616" rx="22" ry="4.5" stroke-width="0.8" opacity="0.44"/>
          </g>
        </svg>`;
      },
      tokenEmblemSvg: `
        <svg viewBox="0 0 140 140" fill="none">
          <circle cx="70" cy="70" r="55" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
          <circle cx="70" cy="70" r="46" stroke="var(--scene-accent-line, currentColor)" stroke-width="1" stroke-dasharray="5 4"/>
          <!-- 展开的青花鎏金折扇 -->
          <g transform="translate(70,84)">
            <path d="M-42 -22 A48 48 0 0 1 42 -22 L15 5 A17 17 0 0 1 -15 5 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M-32 -16 A37 37 0 0 1 32 -16" stroke="var(--scene-accent-line, currentColor)" stroke-width="1.4"/>
            <g stroke="var(--scene-accent-line, currentColor)" stroke-width="1.15" opacity="0.85">
              <line x1="0" y1="6" x2="0" y2="-48"/>
              <line x1="-5" y1="5" x2="-22" y2="-42"/>
              <line x1="5" y1="5" x2="22" y2="-42"/>
              <line x1="-10" y1="4" x2="-36" y2="-30"/>
              <line x1="10" y1="4" x2="36" y2="-30"/>
            </g>
            <!-- 扇钉玉佩与云纹流苏 -->
            <polygon points="0,12 6,19 0,26 -6,19" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.4"/>
            <line x1="0" y1="26" x2="0" y2="39" stroke="var(--scene-accent-line, currentColor)" stroke-width="1.6" stroke-linecap="round"/>
            <line x1="-3" y1="29" x2="-5" y2="38" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round"/>
            <line x1="3" y1="29" x2="5" y2="38" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round"/>
          </g>
        </svg>`,
      spawnEasterEgg(x, y) {
        const el = document.createElement('div');
        el.className = 'easter-fx qwen-fan-ripple';
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        el.innerHTML = `<svg viewBox="0 0 100 100" width="100" height="100"><circle cx="50" cy="60" r="35" fill="none" stroke="#4f74d4" stroke-width="1.5" opacity="0.45"/><circle cx="50" cy="60" r="24" fill="none" stroke="#c99a49" stroke-width="1.4" opacity="0.68"/><g transform="translate(50,66)"><path d="M-35 -16 A39 39 0 0 1 35 -16 L12 4 A14 14 0 0 1 -12 4 Z" fill="#4f74d4" fill-opacity="0.26" stroke="#2e4ea8" stroke-width="2"/><path d="M-25 -12 A29 29 0 0 1 25 -12" fill="none" stroke="#d9b26a" stroke-width="2"/><line x1="0" y1="4" x2="0" y2="-40" stroke="#c99a49" stroke-width="1.5"/><line x1="-6" y1="3" x2="-21" y2="-28" stroke="#c99a49" stroke-width="1.3"/><line x1="6" y1="3" x2="21" y2="-28" stroke="#c99a49" stroke-width="1.3"/></g></svg>`;
        return el;
      }
    },

    gemini: {
      id: 'gemini',
      name: '星穹',
      shortName: '星穹',
      pluginId: 'dsh-gemini-chan-starlight',
      mascot: './assets/gemini-chan.webp',
      badgeGrad: 'linear-gradient(135deg, #6b72ec, #c875f5)',
      stageGlowA: 'rgba(136, 108, 244, 0.22)',
      stageGlowB: 'rgba(240, 180, 74, 0.14)',
      lightBtn: '星云猫咖',
      darkBtn: '双子星海',
      brandIcon: (sz) => THEME_ICONS.gemini(sz),
      copy: {
        greeting: '喵呜，准备好跃迁到哪颗星辰了？',
        bubble: '哈吉米发现新线索！紫金异色瞳锁定目标中',
        easterTip: '彩蛋提示：点击空白星海，会蹦出异色猫爪印与 Gemini 四角星芒',
        modelChip: 'Gemini-3-Pro',
        presetChip: '预设 · 星穹探索喵',
        placeholder: '抛给哈吉米一个多模态脑洞、长上下文排查或前端创意…',
        chatPlaceholder: '继续和哈吉米一起调校幻紫星穹…',
        rightTabLabel: '星穹导航',
        rightState: '双模式幻紫星穹已激活',
        rightCardTitle: '双子星海猫窝说明',
        rightCardDesc: '保留哈吉米梦幻蓝紫星云与紫金异色瞳点缀，左侧激活框升级为多层次星河流转光带与闪烁四角星芒。',
        chatUserMsg: '哈吉米我很满意这个幻紫基调，帮我把细节拉满，尤其是左侧会话激活框改成星河流转的那种梦幻动效！',
        chatThinkTitle: '升级双子星盘背景与星河流转激活光带',
        chatThinkBody: '在保留蓝紫粉极光与琥珀金/玫粉异色瞳点缀的前提下，为左侧激活框植入流动银河星云带与双层视差星尘，并在主画布增加双子星盘刻度与星座连线。',
        chatApplyFile: 'starlight-theme.css · 双子星盘 + 星河流转特效',
        chatApplyBody: '已完成「晨光星云猫咖」与「霓虹双子星海」精细升级，点击左侧会话即可预览微缩银河星河流转。',
        quickPrompts: ['切换双子星海对话 + 右侧星穹栏', '调整圆角感受猫咖软萌感', '点击空白区召唤猫爪星芒']
      },
      palettes: {
        light: {
          label: '晨光星云猫咖',
          '--dsw-alias-bg-base': '#F8F6FF',
          '--dsw-specific-sidebar-fill': '#F1ECFD',
          '--dsw-alias-bg-layer-1': '#F4F0FE',
          '--dsw-alias-bg-layer-2': 'rgba(255, 253, 255, 0.84)',
          '--dsw-alias-bg-layer-3': '#FFFFFF',
          '--dsw-alias-bg-module-platform': 'rgba(232, 224, 252, 0.80)',
          '--dsw-alias-card-fill-hover': 'rgba(139, 98, 240, 0.12)',
          '--dsw-menu-surface-fill': 'rgba(255, 253, 255, 0.94)',
          '--dsw-alias-border-l1': 'rgba(92, 68, 168, 0.08)',
          '--dsw-alias-border-l2': 'rgba(128, 92, 224, 0.18)',
          '--dsw-alias-border-selected': 'rgba(139, 98, 240, 0.48)',
          '--dsw-alias-label-primary': '#261D42',
          '--dsw-alias-label-primary-foreground': '#FFFFFF',
          '--dsw-alias-label-secondary': '#5C4F85',
          '--dsw-alias-label-tertiary': '#8F82B8',
          '--dsw-alias-brand-primary': '#7C5CE6',
          '--dsw-alias-brand-text': '#6847D4',
          '--dsw-alias-button-primary-fill': '#845EF2',
          '--dsw-alias-button-primary-hover': '#7049E0',
          '--dsw-alias-state-business-primary': '#845EF2',
          '--dsw-alias-state-business-tertiary': 'rgba(164, 128, 248, 0.20)',
          '--dsw-alias-state-done-primary': '#D88D26',
          '--dsw-alias-state-success-primary': '#CC5A9E',
          '--dsw-alias-state-success-tertiary': 'rgba(224, 108, 168, 0.16)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(132, 94, 242, 0.22)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(132, 94, 242, 0.40)',
          '--wave-box-base': 'rgba(168, 134, 250, 0.22)',
          '--wave-glow': 'rgba(146, 98, 242, 0.24)',
          '--wave-foam-stroke': 'rgba(246, 198, 96, 0.92)',
          '--scene-sky-grad': 'linear-gradient(168deg, #FAF7FF 0%, #F1EBFE 54%, #FAF5FF 100%)',
          '--scene-mesh-a': 'rgba(164, 132, 248, 0.24)',
          '--scene-mesh-b': 'rgba(242, 166, 214, 0.20)',
          '--scene-mesh-c': 'rgba(248, 200, 112, 0.18)',
          '--scene-ink-strong': 'rgba(118, 86, 218, 0.22)',
          '--scene-ink-soft': 'rgba(132, 94, 242, 0.12)',
          '--scene-ink-faint': 'rgba(132, 94, 242, 0.06)',
          '--scene-accent-line': 'rgba(218, 146, 38, 0.42)',
          '--scene-accent-alt': 'rgba(224, 108, 168, 0.42)',
          '--scene-fill-glass': 'rgba(156, 122, 246, 0.09)',
          '--scene-grid-color': 'rgba(124, 92, 230, 0.055)',
          '--scene-center-veil': 'rgba(250, 247, 255, 0.56)',
          '--scene-grain-opacity': '0.026',
          '--scene-sparkle-a': '#e8b6ff',
          '--scene-sparkle-b': '#ffd87a',
          '--scene-stars-opacity': '0.32',
          '--art-layer-far': 'rgba(176, 152, 246, 0.34)',
          '--art-layer-mid': 'rgba(148, 114, 240, 0.36)',
          '--art-layer-near': 'rgba(116, 82, 212, 0.36)',
          '--art-layer-front': 'rgba(84, 56, 174, 0.38)',
          '--art-rim': 'rgba(246, 194, 88, 0.88)',
          '--art-glow': 'rgba(232, 134, 198, 0.56)',
          '--art-sand': 'rgba(228, 214, 252, 0.72)'
        },
        dark: {
          label: '霓虹双子星海',
          '--dsw-alias-bg-base': '#120E24',
          '--dsw-specific-sidebar-fill': '#17122E',
          '--dsw-alias-bg-layer-1': '#1B1636',
          '--dsw-alias-bg-layer-2': 'rgba(32, 24, 62, 0.80)',
          '--dsw-alias-bg-layer-3': '#2B2152',
          '--dsw-alias-bg-module-platform': 'rgba(44, 34, 80, 0.82)',
          '--dsw-alias-card-fill-hover': 'rgba(181, 122, 248, 0.14)',
          '--dsw-menu-surface-fill': 'rgba(30, 22, 58, 0.94)',
          '--dsw-alias-border-l1': 'rgba(202, 168, 255, 0.10)',
          '--dsw-alias-border-l2': 'rgba(202, 168, 255, 0.20)',
          '--dsw-alias-border-selected': 'rgba(196, 138, 255, 0.54)',
          '--dsw-alias-label-primary': '#F5EEFF',
          '--dsw-alias-label-primary-foreground': '#130D24',
          '--dsw-alias-label-secondary': '#C2B2E6',
          '--dsw-alias-label-tertiary': '#8574B5',
          '--dsw-alias-brand-primary': '#B57AF8',
          '--dsw-alias-brand-text': '#D3AEFF',
          '--dsw-alias-button-primary-fill': '#A96DF4',
          '--dsw-alias-button-primary-hover': '#BF8DF8',
          '--dsw-alias-state-business-primary': '#C08BFF',
          '--dsw-alias-state-business-tertiary': 'rgba(181, 122, 248, 0.20)',
          '--dsw-alias-state-done-primary': '#F5BF58',
          '--dsw-alias-state-success-primary': '#F07CB8',
          '--dsw-alias-state-success-tertiary': 'rgba(240, 124, 184, 0.16)',
          '--dsw-alias-scrollbar-bg-l1': 'rgba(181, 122, 248, 0.26)',
          '--dsw-alias-scrollbar-hover-l1': 'rgba(181, 122, 248, 0.44)',
          '--wave-box-base': 'rgba(126, 86, 226, 0.24)',
          '--wave-glow': 'rgba(192, 126, 248, 0.28)',
          '--wave-foam-stroke': 'rgba(248, 204, 108, 0.86)',
          '--scene-sky-grad': 'linear-gradient(168deg, #0D091B 0%, #15102C 54%, #1D153D 100%)',
          '--scene-mesh-a': 'rgba(148, 98, 244, 0.22)',
          '--scene-mesh-b': 'rgba(240, 124, 184, 0.16)',
          '--scene-mesh-c': 'rgba(245, 191, 88, 0.12)',
          '--scene-ink-strong': 'rgba(202, 168, 255, 0.28)',
          '--scene-ink-soft': 'rgba(181, 122, 248, 0.15)',
          '--scene-ink-faint': 'rgba(181, 122, 248, 0.07)',
          '--scene-accent-line': 'rgba(245, 191, 88, 0.48)',
          '--scene-accent-alt': 'rgba(240, 124, 184, 0.48)',
          '--scene-fill-glass': 'rgba(176, 126, 250, 0.085)',
          '--scene-grid-color': 'rgba(202, 168, 255, 0.055)',
          '--scene-center-veil': 'rgba(18, 14, 36, 0.50)',
          '--scene-grain-opacity': '0.036',
          '--scene-sparkle-a': '#e8b6ff',
          '--scene-sparkle-b': '#ffd87a',
          '--scene-stars-opacity': '0.84',
          '--art-layer-far': 'rgba(48, 32, 98, 0.60)',
          '--art-layer-mid': 'rgba(72, 46, 144, 0.54)',
          '--art-layer-near': 'rgba(116, 72, 206, 0.44)',
          '--art-layer-front': 'rgba(22, 15, 48, 0.86)',
          '--art-rim': 'rgba(245, 191, 88, 0.86)',
          '--art-glow': 'rgba(240, 124, 184, 0.62)',
          '--art-sand': 'rgba(62, 42, 122, 0.68)'
        }
      },
      fxOptions: [
        { id: 'meteor_prism', label: '幻彩流星雨' }
      ],
      buildSessionFx(variantId = 'meteor_prism') {
        return `
          <div class="fx-warp-aurora" style="opacity:0.78;"></div>
          <svg class="fx-mshower-svg" viewBox="0 0 240 44" preserveAspectRatio="none">
            <g stroke-linecap="round">
              <g class="fx-mini-meteor"><line x1="168" y1="18" x2="210" y2="4" stroke="#7dd8ff" stroke-width="1.9"/><circle cx="168" cy="18" r="2.1" fill="#ffffff"/></g>
              <g class="fx-mini-meteor" style="animation-delay: 0.7s;"><line x1="88" y1="26" x2="126" y2="12" stroke="#ff72ba" stroke-width="1.8"/><circle cx="88" cy="26" r="2" fill="#ffe6f5"/></g>
              <g class="fx-mini-meteor" style="animation-delay: 1.4s;"><line x1="204" y1="32" x2="238" y2="18" stroke="#ffd166" stroke-width="1.8"/><circle cx="204" cy="32" r="2" fill="#fff7d6"/></g>
              <g class="fx-mini-meteor" style="animation-delay: 2.0s;"><line x1="128" y1="14" x2="164" y2="2" stroke="#b884ff" stroke-width="1.6"/><circle cx="128" cy="14" r="1.8" fill="#ffffff"/></g>
              <g class="fx-mini-meteor" style="animation-delay: 2.6s;"><line x1="48" y1="22" x2="86" y2="8" stroke="#46e5f5" stroke-width="1.7"/><circle cx="48" cy="22" r="1.8" fill="#ffffff"/></g>
            </g>
          </svg>`;
      },
      buildHeroArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, false);
        const uid = 'gm-vec';
        return `
        <svg class="scenery-art-svg" viewBox="-80 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="${uid}-wash" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="28"/></filter>
            <filter id="${uid}-soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="10"/></filter>
            <linearGradient id="${uid}-milkyWayA" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--art-layer-near)" stop-opacity="0"/>
              <stop offset="22%" stop-color="var(--art-layer-near)" stop-opacity="0.46"/>
              <stop offset="50%" stop-color="var(--art-glow)" stop-opacity="0.42"/>
              <stop offset="78%" stop-color="var(--art-rim)" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="var(--art-layer-near)" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="${uid}-milkyWayB" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--art-glow)" stop-opacity="0"/>
              <stop offset="45%" stop-color="var(--art-rim)" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="var(--art-layer-near)" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="${uid}-meteorGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.98"/>
              <stop offset="32%" stop-color="var(--art-glow)" stop-opacity="0.65"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </linearGradient>
            <radialGradient id="${uid}-starCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.88"/>
              <stop offset="45%" stop-color="var(--art-glow)" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="${uid}-riverA" x1="0" y1="0.8" x2="1" y2="0.2">
              <stop offset="0%" stop-color="#6384ff" stop-opacity="0.06"/>
              <stop offset="28%" stop-color="#b474ff" stop-opacity="0.46"/>
              <stop offset="62%" stop-color="#f288c4" stop-opacity="0.42"/>
              <stop offset="86%" stop-color="#f8ca68" stop-opacity="0.36"/>
              <stop offset="100%" stop-color="#6384ff" stop-opacity="0.05"/>
            </linearGradient>
            <linearGradient id="${uid}-riverB" x1="0" y1="0.6" x2="1" y2="0.4">
              <stop offset="0%" stop-color="#68d8ff" stop-opacity="0.08"/>
              <stop offset="36%" stop-color="#a972f8" stop-opacity="0.40"/>
              <stop offset="72%" stop-color="#fce09a" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="#a972f8" stop-opacity="0.04"/>
            </linearGradient>
          </defs>

          <!-- 1. 斜贯天穹的多层柔光水彩银河星云带 -->
          <g class="art-ray-breathe">
            <path d="M-160 710 C280 518, 700 318, 1600 90 L1600 286 C740 492, 320 690, -160 860 Z" fill="url(#${uid}-milkyWayA)" filter="url(#${uid}-wash)"/>
            <path d="M-160 760 C320 580, 740 390, 1600 170 L1600 236 C740 450, 320 640, -160 818 Z" fill="url(#${uid}-milkyWayB)" filter="url(#${uid}-soft)"/>
          </g>
          <ellipse cx="1205" cy="188" rx="280" ry="200" fill="url(#${uid}-starCore)" opacity="0.52" filter="url(#${uid}-wash)"/>
          <ellipse cx="220" cy="700" rx="310" ry="130" fill="var(--art-layer-near)" opacity="0.24" filter="url(#${uid}-wash)"/>

          <!-- 2. 左上精密天文经纬标尺与双子星图坐标 -->
          <g fill="none" stroke="var(--scene-ink-soft)" stroke-width="0.9">
            <path d="M44 120 V48 H156 M52 108 V56 H142" stroke="var(--scene-ink-strong)" stroke-width="0.95" opacity="0.62"/>
            <path d="M156 48 H312" stroke-dasharray="2 6" opacity="0.58"/>
            <!-- 左上对称星图连线（卡斯托耳 & 波吕克斯双子星群写意） -->
            <path d="M104 166 L176 124 L244 156 L298 106 M176 124 L212 204 L148 242" stroke="var(--scene-accent-line)" stroke-width="0.85" stroke-dasharray="4 5" opacity="0.66"/>
            <circle cx="104" cy="166" r="2.8" fill="var(--art-glow)" stroke="none"/>
            <circle cx="176" cy="124" r="3.6" fill="var(--art-rim)" stroke="none"/>
            <circle cx="244" cy="156" r="2.6" fill="var(--art-glow)" stroke="none"/>
            <circle cx="298" cy="106" r="2.4" fill="var(--art-rim)" stroke="none"/>
            <circle cx="212" cy="204" r="2.8" fill="var(--art-glow)" stroke="none"/>
            <circle cx="148" cy="242" r="2.2" fill="var(--art-rim)" stroke="none"/>
          </g>

          <!-- 3. 右上灵魂核心：黄铜精密双子天文星盘（双环正反慢转 + 异色双子星） -->
          <g transform="translate(1208, 186)" fill="none">
            <circle r="168" stroke="var(--scene-ink-faint)" stroke-width="0.85"/>
            <circle r="144" stroke="var(--scene-ink-soft)" stroke-width="0.9" stroke-dasharray="2 6" class="art-spin-slow"/>
            <circle r="118" stroke="var(--scene-accent-line)" stroke-width="1.05" opacity="0.72"/>
            <!-- 外圈细刻度线 -->
            <g class="art-spin-slow" stroke="var(--scene-accent-line)" stroke-width="0.9" opacity="0.65">
              <line x1="0" y1="-156" x2="0" y2="-130"/><line x1="0" y1="130" x2="0" y2="156"/>
              <line x1="-156" y1="0" x2="-130" y2="0"/><line x1="130" y1="0" x2="156" y2="0"/>
              <line x1="-108" y1="-108" x2="-92" y2="-92"/><line x1="92" y1="92" x2="108" y2="108"/>
              <line x1="108" y1="-108" x2="92" y2="-92"/><line x1="-92" y1="92" x2="-108" y2="108"/>
            </g>
            <!-- 交织双子椭圆轨道（反向慢转） -->
            <g class="art-spin-slow-rev">
              <ellipse rx="134" ry="52" transform="rotate(-28)" stroke="var(--art-rim)" stroke-width="1.05" opacity="0.78"/>
              <ellipse rx="134" ry="52" transform="rotate(28)" stroke="var(--scene-accent-line)" stroke-width="0.95" stroke-dasharray="6 5" opacity="0.74"/>
              <circle cx="88" cy="-48" r="5" fill="var(--art-rim)" stroke="none"/>
              <circle cx="-88" cy="48" r="5" fill="var(--art-glow)" stroke="none"/>
            </g>
            <!-- 星盘中心异色双子星芒 -->
            <circle r="34" fill="url(#${uid}-starCore)" stroke="none"/>
            <path d="M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6 Z" fill="var(--art-rim)" fill-opacity="0.72" stroke="var(--scene-accent-line)" stroke-width="0.9"/>
            <circle r="6" fill="var(--art-glow)" stroke="none" opacity="0.88"/>
          </g>

          <!-- 4. 银河斜带中闪烁的漫天星辰与四角棱晶亮星 -->
          <g>
            <g fill="var(--art-rim)" class="art-twinkle">
              <circle cx="116" cy="412" r="1.7"/><circle cx="192" cy="524" r="2.2"/><circle cx="294" cy="608" r="1.5"/>
              <circle cx="426" cy="562" r="1.4"/><circle cx="968" cy="112" r="1.6"/><circle cx="1062" cy="168" r="2.1"/>
              <circle cx="1322" cy="322" r="1.8"/><circle cx="1264" cy="448" r="2.1"/><circle cx="1366" cy="492" r="1.5"/>
            </g>
            <g fill="var(--art-glow)" class="art-twinkle-alt">
              <circle cx="144" cy="318" r="1.6"/><circle cx="256" cy="472" r="2.0"/><circle cx="364" cy="648" r="1.7"/>
              <circle cx="1028" cy="316" r="1.5"/><circle cx="1146" cy="396" r="2.0"/><circle cx="1352" cy="242" r="1.7"/>
              <circle cx="886" cy="206" r="1.4"/><circle cx="1178" cy="528" r="1.6"/>
            </g>
            <!-- 四角棱晶大星芒（避开中央对话框） -->
            <g class="scene-float-slow">
              <path d="M1044 268 L1048.5 282 L1062.5 286.5 L1048.5 291 L1044 305 L1039.5 291 L1025.5 286.5 L1039.5 282 Z" fill="var(--art-rim)" opacity="0.92"/>
              <path d="M214 348 L218 360 L230 364 L218 368 L214 380 L210 368 L198 364 L210 360 Z" fill="var(--art-glow)" opacity="0.88"/>
              <path d="M1292 406 L1295 415 L1304 418 L1295 421 L1292 430 L1289 421 L1280 418 L1289 415 Z" fill="var(--art-rim)" opacity="0.85"/>
              <path d="M138 566 L141 574 L149 577 L141 580 L138 588 L135 580 L127 577 L135 574 Z" fill="var(--art-glow)" opacity="0.84"/>
            </g>
          </g>

          <!-- 5. 灵魂动效：多道划破天际的优雅长尾流星雨 -->
          <g stroke-linecap="round">
            <g class="art-meteor-long">
              <line x1="1264" y1="112" x2="1386" y2="40" stroke="url(#${uid}-meteorGrad)" stroke-width="2.2"/>
              <circle cx="1264" cy="112" r="2.8" fill="var(--art-rim)"/>
            </g>
            <g class="art-meteor-long" style="animation-delay: 2.1s;">
              <line x1="398" y1="124" x2="502" y2="64" stroke="url(#${uid}-meteorGrad)" stroke-width="1.8"/>
              <circle cx="398" cy="124" r="2.2" fill="var(--art-rim)"/>
            </g>
            <g class="art-meteor-long" style="animation-delay: 4.3s;">
              <line x1="1142" y1="248" x2="1240" y2="190" stroke="url(#${uid}-meteorGrad)" stroke-width="1.6"/>
              <circle cx="1142" cy="248" r="2.0" fill="var(--art-glow)"/>
            </g>
            <g class="art-meteor-long" style="animation-delay: 6.2s;">
              <line x1="252" y1="286" x2="342" y2="234" stroke="url(#${uid}-meteorGrad)" stroke-width="1.45"/>
              <circle cx="252" cy="286" r="1.8" fill="var(--art-rim)"/>
            </g>
          </g>

          <!-- 6. 底部流线型星河（轻盈丝绸银河丝带 + 交织星流轨线 + 璀璨星尘链） -->
          <g>
            <!-- 三条交织 S 型柔光水彩星河丝带（彻底通透轻盈，无厚重紫块） -->
            <path d="M-160 864 C220 716, 480 838, 760 762 C1020 692, 1240 784, 1600 618 L1600 718 C1240 866, 1020 778, 760 848 C480 924, 220 806, -160 936 Z" fill="url(#${uid}-riverA)" filter="url(#${uid}-wash)" opacity="0.86"/>
            <path d="M-160 892 C260 772, 520 868, 820 786 C1060 720, 1280 796, 1600 658 L1600 706 C1280 834, 1060 766, 820 832 C520 912, 260 820, -160 932 Z" fill="url(#${uid}-riverB)" filter="url(#${uid}-soft)" opacity="0.72"/>
            <path d="M-160 822 C240 742, 460 792, 740 744 C980 702, 1220 748, 1600 598 L1600 626 C1220 774, 980 732, 740 774 C460 822, 240 772, -160 852 Z" fill="url(#${uid}-riverA)" filter="url(#${uid}-soft)" opacity="0.46"/>

            <!-- 7 条疏密交错的流线星河纤细轨线（引导流动动势） -->
            <g fill="none" stroke-linecap="round" class="art-silk-drift">
              <path d="M-160 872 C220 736, 480 848, 760 774 C1020 704, 1240 792, 1600 634" stroke="var(--art-rim)" stroke-width="1.3" opacity="0.76"/>
              <path d="M-160 890 C240 762, 500 864, 790 790 C1050 724, 1260 804, 1600 656" stroke="var(--art-glow)" stroke-width="0.95" opacity="0.68"/>
              <path d="M-160 854 C210 718, 470 832, 750 756 C1010 688, 1230 776, 1600 616" stroke="var(--scene-accent-line)" stroke-width="0.85" stroke-dasharray="10 7" opacity="0.66"/>
              <path d="M-160 836 C250 748, 490 804, 770 742 C1020 686, 1250 752, 1600 604" stroke="#7dd8ff" stroke-width="0.8" stroke-dasharray="3 8" opacity="0.64"/>
            </g>
            <g fill="none" stroke-linecap="round" class="art-wave-glide">
              <path d="M-160 906 C260 788, 520 882, 820 804 C1080 736, 1280 818, 1600 676" stroke="var(--art-rim)" stroke-width="0.9" stroke-dasharray="14 9" opacity="0.58"/>
              <path d="M-160 812 C230 728, 460 788, 740 736 C990 690, 1210 738, 1600 588" stroke="var(--scene-ink-soft)" stroke-width="0.75" opacity="0.65"/>
              <path d="M80 912 C340 816, 610 892, 920 818 C1150 762, 1340 822, 1600 704" stroke="var(--art-glow)" stroke-width="0.85" stroke-dasharray="2 7" opacity="0.68"/>
            </g>

            <!-- 顺流铺洒的五彩星河璀璨星尘链 -->
            <g class="art-twinkle">
              <circle cx="64" cy="836" r="2.1" fill="#7dd8ff"/><circle cx="148" cy="798" r="1.4" fill="#ffffff"/>
              <circle cx="242" cy="776" r="2.4" fill="var(--art-rim)"/><circle cx="356" cy="792" r="1.5" fill="#f082c8"/>
              <circle cx="478" cy="816" r="2.2" fill="#b884ff"/><circle cx="598" cy="806" r="1.4" fill="#ffffff"/>
              <circle cx="716" cy="778" r="2.5" fill="var(--art-rim)"/><circle cx="834" cy="756" r="1.6" fill="#7dd8ff"/>
              <circle cx="952" cy="738" r="2.2" fill="#f082c8"/><circle cx="1076" cy="744" r="1.5" fill="#ffffff"/>
              <circle cx="1194" cy="746" r="2.4" fill="var(--art-rim)"/><circle cx="1312" cy="722" r="1.6" fill="#b884ff"/>
              <circle cx="1418" cy="672" r="2.1" fill="#7dd8ff"/>
            </g>
            <g class="art-twinkle-alt">
              <circle cx="106" cy="856" r="1.4" fill="#f082c8"/><circle cx="198" cy="812" r="1.8" fill="var(--art-glow)"/>
              <circle cx="308" cy="788" r="2.0" fill="#ffffff"/><circle cx="424" cy="828" r="1.5" fill="#7dd8ff"/>
              <circle cx="542" cy="832" r="2.1" fill="var(--art-rim)"/><circle cx="662" cy="798" r="1.6" fill="#f082c8"/>
              <circle cx="776" cy="768" r="1.9" fill="#ffffff"/><circle cx="894" cy="746" r="2.3" fill="var(--art-glow)"/>
              <circle cx="1014" cy="758" r="1.4" fill="#7dd8ff"/><circle cx="1136" cy="762" r="2.0" fill="#b884ff"/>
              <circle cx="1256" cy="740" r="1.6" fill="#ffffff"/><circle cx="1368" cy="698" r="2.2" fill="var(--art-rim)"/>
            </g>
            <!-- 沿星河脉络点缀的 6 颗四角棱晶亮星 -->
            <g class="scene-float-slow">
              <path d="M188 796 L191.5 806 L201.5 809.5 L191.5 813 L188 823 L184.5 813 L174.5 809.5 L184.5 806 Z" fill="var(--art-rim)" opacity="0.92"/>
              <path d="M498 812 L500.5 819 L507.5 821.5 L500.5 824 L498 831 L495.5 824 L488.5 821.5 L495.5 819 Z" fill="#7dd8ff" opacity="0.88"/>
              <path d="M748 764 L751 773 L760 776 L751 779 L748 788 L745 779 L736 776 L745 773 Z" fill="var(--art-glow)" opacity="0.90"/>
              <path d="M994 734 L996.5 741 L1003.5 743.5 L996.5 746 L994 753 L991.5 746 L984.5 743.5 L991.5 741 Z" fill="#ffffff" opacity="0.88"/>
              <path d="M1238 728 L1241.5 738 L1251.5 741.5 L1241.5 745 L1238 755 L1234.5 745 L1224.5 741.5 L1234.5 738 Z" fill="var(--art-rim)" opacity="0.92"/>
              <path d="M1396 654 L1398.5 661 L1405.5 663.5 L1398.5 666 L1396 673 L1393.5 666 L1386.5 663.5 L1393.5 661 Z" fill="#f082c8" opacity="0.86"/>
            </g>
          </g>
        </svg>`;
      },
      buildRightbarArt(style, palette = 'light') {
        if (style === 'anime') return buildAnimeOverlay(this.id, palette, true);
        return `
        <svg class="scenery-art-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="gmRbMeteor" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--art-rim)" stop-opacity="0.92"/>
              <stop offset="100%" stop-color="var(--art-glow)" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="gmRbRiver" x1="0" y1="0.8" x2="1" y2="0.2">
              <stop offset="0%" stop-color="#6384ff" stop-opacity="0.08"/>
              <stop offset="42%" stop-color="#b474ff" stop-opacity="0.40"/>
              <stop offset="78%" stop-color="#f288c4" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#f8ca68" stop-opacity="0.16"/>
            </linearGradient>
          </defs>
          <!-- 右上细线双子星轨环与亮星 -->
          <g transform="translate(292, 92)" fill="none">
            <ellipse rx="62" ry="26" transform="rotate(-26)" stroke="var(--scene-accent-line)" stroke-width="0.9" opacity="0.65" class="art-spin-slow"/>
            <ellipse rx="62" ry="26" transform="rotate(26)" stroke="var(--scene-ink-soft)" stroke-width="0.8" stroke-dasharray="4 4" class="art-spin-slow-rev"/>
            <path d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z" fill="var(--art-rim)" stroke="none" opacity="0.85"/>
          </g>
          <!-- 一道轻盈迷你流星 -->
          <line class="art-meteor-shoot" x1="210" y1="192" x2="278" y2="152" stroke="url(#gmRbMeteor)" stroke-width="1.6" stroke-linecap="round"/>
          <!-- 底部轻盈流线型星河丝带 + 细星轨 + 闪烁星尘 -->
          <path d="M-20 604 C80 544, 190 598, 380 524 L380 572 C190 640, 80 588, -20 644 Z" fill="url(#gmRbRiver)" opacity="0.72"/>
          <g fill="none" stroke-linecap="round" class="art-silk-drift">
            <path d="M-20 612 C80 554, 190 608, 380 536" stroke="var(--art-rim)" stroke-width="1.1" opacity="0.72"/>
            <path d="M-20 626 C85 570, 195 620, 380 552" stroke="var(--scene-accent-line)" stroke-width="0.8" stroke-dasharray="7 5" opacity="0.64"/>
          </g>
          <g class="art-twinkle">
            <circle cx="114" cy="574" r="1.8" fill="#7dd8ff"/><circle cx="186" cy="590" r="1.5" fill="#ffffff"/>
            <circle cx="256" cy="574" r="2.0" fill="var(--art-rim)"/><circle cx="324" cy="552" r="1.6" fill="#f082c8"/>
          </g>
          <g transform="translate(64, 596) rotate(-14)" fill="var(--art-rim)" fill-opacity="0.34" stroke="var(--scene-accent-line)" stroke-width="0.85">
            <ellipse cx="0" cy="7" rx="11" ry="8.5"/>
            <circle cx="-11" cy="-5" r="3.8"/><circle cx="-4" cy="-10" r="3.8"/><circle cx="4" cy="-10" r="3.8"/><circle cx="11" cy="-5" r="3.8"/>
          </g>
        </svg>`;
      },
      tokenEmblemSvg: `
        <svg viewBox="0 0 140 140" fill="none">
          <!-- 双子交织星轨 -->
          <ellipse cx="70" cy="70" rx="54" ry="26" transform="rotate(-24 70 70)" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.2"/>
          <ellipse cx="70" cy="70" rx="54" ry="26" transform="rotate(24 70 70)" stroke="var(--scene-accent-line, currentColor)" stroke-width="1.2" stroke-dasharray="5 4"/>
          <!-- 灵动猫耳星冠轮廓 -->
          <path d="M40 46 L46 22 L62 38 M100 46 L94 22 L78 38" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Gemini 锐利四角棱晶星芒发饰信物 -->
          <path d="M70 38 L78 62 L102 70 L78 78 L70 102 L62 78 L38 70 L62 62 Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M70 50 L74 66 L90 70 L74 74 L70 90 L66 74 L50 70 L66 66 Z" fill="currentColor" fill-opacity="0.38"/>
          <!-- 异色瞳琥珀金 & 樱玫粉双子星点 -->
          <circle cx="30" cy="88" r="4.5" fill="var(--scene-accent-line, #f5bf58)"/>
          <circle cx="110" cy="52" r="4.5" fill="var(--scene-accent-alt, #f07cb8)"/>
        </svg>`,
      spawnEasterEgg(x, y, clickIdx) {
        const el = document.createElement('div');
        el.className = 'easter-fx gemini-paw-burst';
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        const qMark = clickIdx % 3 === 0 ? `<text x="72" y="24" font-size="22" font-weight="800" fill="#f5bf58">?</text>` : '';
        el.innerHTML = `<svg viewBox="0 0 96 96" width="96" height="96"><g transform="translate(46,54)" fill="#a96df4" stroke="#f5bf58" stroke-width="2"><ellipse cx="0" cy="8" rx="15" ry="12"/><circle cx="-15" cy="-8" r="5.5" fill="#f07cb8"/><circle cx="-5" cy="-15" r="5.5" fill="#b57af8"/><circle cx="6" cy="-15" r="5.5" fill="#f5bf58"/><circle cx="15" cy="-8" r="5.5" fill="#7c96f8"/></g><path d="M22 22 L24.5 28.5 L31 31 L24.5 33.5 L22 40 L19.5 33.5 L13 31 L19.5 28.5 Z" fill="#f5bf58"/><path d="M74 66 L76 71 L81 73 L76 75 L74 80 L72 75 L67 73 L72 71 Z" fill="#e8b6ff"/>${qMark}</svg>`;
        return el;
      }
    }
  };

  const BASE_RADII = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, panel: 28 };

export { THEME_ICONS, THEMES, BASE_RADII };
