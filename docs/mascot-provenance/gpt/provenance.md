# GPT 娘 — 原创吉祥物创作与版权留档 / GPT-chan Mascot Provenance Record

> **档案日期 / Date**：2026-12-01  
> **当前状态 / Status**：第 1 轮待机 3 连抽候选中，待拍板定稿 / Round 1 Idle Pose Review (3 candidates ready)

---

## 1. 版权与零垫图声明 / Copyright & Zero-Third-Party-Ref Declaration

- **中文**：本轮生成**严格零第三方垫图**。模型接收的 2 张参考图均为本项目自有原创资产：图 1 为 GPT 娘自有设定三视图裁切出的正面立绘，图 2 为已拍板定稿的自产原创 `DeepSeek 娘 09`（仅用于统一精致像素画风、紧凑小脸比例与炭灰像素描边规范）。
- **English**: All images in this round strictly used **zero third-party artist references**. Both input images are project-owned assets: Image 1 is the front crop of GPT-chan's own character turnaround sheet, and Image 2 is the approved self-generated `DeepSeek-chan 09` (used strictly for consistent HD pixel art style, refined face proportions, and solid charcoal pixel linework).

---

## 2. 参考图与参数 / Reference Images & API Parameters

*(注：本档案绝不保存任何 API 密钥或隐私凭据。 / Note: No API keys or credentials are ever recorded.)*

- **图 1 角色设定 (`Image 1`)**：`ref-input-front-crop.png`（来自 `ref_原三视图.png`，正面完整裁切含龙角龙翼，`788×1123`；原图不随仓库分发）
- **图 2 画风基准 (`Image 2`)**：[deepseek.png](../../../mascots-final/deepseek.png)
- **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]` × 2, `size=1024x1024`, `n=1`)

---

## 3. 完整 Prompt 留档（中英文对照） / Complete Prompts (Bilingual)

### 3.1 统一画风模板 + 角色设定（3 张共用） / Shared Style & Character Prompt

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Create a single square chibi mascot sticker illustration by combining ONLY the character design from Image 1 with ONLY the exact art style, pixel density, head proportion, and refined slim face aesthetic of Image 2.

STRICT ROLE SEPARATION (CRITICAL):
- Image 1 is the CHARACTER DESIGN ONLY: accurately extract the character's exact hair color, hairstyle, ears/horns/wings, hair ornaments, eye color(s), and upper-body outfit from Image 1.
- Image 2 is the ART STYLE & PROPORTION REFERENCE ONLY: strictly match Image 2's polished modern 32-bit HD pixel-art style (crisp nearest-neighbor square pixel steps along 100% solid opaque dark charcoal-gray #36333A outlines, clean spotless flat cel colors, soft low-saturation macaron pastel tone, subtle delicate blush-pink tint on white lace/inner ears where appropriate, ZERO chalky dust, ZERO blurriness, ZERO chunky 8-bit blocks), its slightly slimmer refined tapered face shape (slight natural ~10-12° micro-angle or dainty narrow chin, NOT oversized puffy round head), its compact ~2.5-head bust-up framing filling ~82-88% of the square canvas, and its calm, relaxed, slightly sleepy/gentle desktop-mascot idle charm.
- DO NOT copy Image 2's blue hair, whale-fin ears, maid headband, blue bows, or navy maid uniform onto this character!

IDLE MASCOT RULES:
- Calm, gentle, cozy desktop-assistant IDLE pose (serene, composed, softly looking straight forward at the viewer — NOT energetic jumping, NOT exaggerated action, NOT winking wildly).
- Tight bust-up close-up framing (head, hair, accessories, upper chest/shoulders, and tiny simplified cute hands; omit lower skirt, legs, and lower tails).
- Simple adorable chibi face matching Image 2's style: NO nose at all, sleepy/gentle half-lidded two-tone eyes (with the exact eye color(s) from Image 1), soft diagonal pink blush slashes (//), small soft cute mouth (tiny gentle "o" or tiny calm soft smile fitting the character).
- Pure spotless flat #FFFFFF white background, ONE single character ONLY, NO three-view turnaround, NO text, NO labels, NO border frame, NO watermark.

CHARACTER (from Image 1 ONLY): Long flowing pure silver-white wavy hair with subtle pale lavender-silver shading and soft pale-lavender cloud highlights, a pair of elegant pale pearl-lavender curved dragon horns rising from her head, dainty pointed elf-like ears, a small white braided-knot hair ornament with hanging tassels on the right side of her head, soft pale violet-lavender eyes, a graceful white sleeveless halter-neck dragon-maiden dress collar with delicate silver diamond filigree, flowing white draped sleeves, and a pair of pale pearl-white / soft lavender dragon wings resting calmly behind her shoulders (partially visible framing her upper silhouette). Keep Image 2's soft low-saturation macaron pastel clarity with gentle blush-ivory warmth so the white hair/dress stay distinct against the #FFFFFF background.
```

#### 中文对照翻译 / Chinese Translation

> 仅取图 1 的角色设定，并仅沿用图 2 的精致像素画风、像素颗粒密度、头身比例与纤秀小脸美感，创作一张正方形 Q 版吉祥物贴纸插画（严格不串染图 2 的蓝发或女仆装，单人纯白底，无文字边框水印）。
>
> - **GPT 娘设定（仅取自图 1）**：飘逸纯银白波浪长发配浅淡薰衣草银灰阴影与柔淡紫云朵高光；头顶一对优雅的浅珠光淡紫弯曲龙角；精致小尖耳；右侧发间戴白色盘结发饰与流苏；温柔淡紫罗兰瞳色；优雅白色挂脖龙女礼服领口饰银色菱形细纹与飘逸白披袖；肩后舒展着一对宁静垂落的浅珠白/淡紫龙翼。在图 2 柔和低饱和马卡龙像素质感下保持适当粉象牙暖白层次，使白发与白裙在 `#FFFFFF` 背景上清晰分明。

### 3.2 三张温和待机姿势追加段与成品 / 3 Idle Pose Variants & Outputs

1. **01 · 双手轻捧胸前** (`gpt_01_双手轻捧胸前.png`)
   - **EN**: `IDLE POSE 1: Serene noble idle pose — both tiny cute hands gently brought together / softly cupped in front of her chest, dragon wings calmly folded/resting behind shoulders, tranquil sleepy-cool lavender gaze straight at the viewer, tiny calm mouth.`
   - **ZH**: 圣洁端庄待机姿势：双手轻轻合拢微捧于胸前，龙翼安静收拢在肩后，清冷微困的淡紫眼眸温柔直视镜头。
2. **02 · 轻理银白发缕** (`gpt_02_轻理银白发缕.png`)
   - **EN**: `IDLE POSE 2: Graceful composed idle pose — one tiny cute hand gently cradling/resting against a lock of her flowing silver-white hair near her shoulder, the other tiny hand resting quietly near her chest, calm serene gaze straight at the viewer.`
   - **ZH**: 优雅从容待机姿势：一只小手轻捧肩侧一缕银白长发，另一只小手安静垂靠胸前，神情宁静地望向前方。
3. **03 · 单手轻托下巴** (`gpt_03_单手轻托下巴.png`)
   - **EN**: `IDLE POSE 3: Relaxed quiet idle pose — gently resting her chin/cheek on one tiny cute hand while her other tiny hand stays softly tucked near her collar, dragon wings resting peacefully behind her, calm composed gaze straight at the viewer.`
   - **ZH**: 松弛安静待机姿势：单手轻轻托住下巴/脸颊，另一只小手轻靠领口，龙翼平展在身后，从容淡定地注视镜头。


---

## 4. 第 2 轮：眼神高光与“龙族高贵傲气轻笑”精修 / Round 2: Eye Highlights & Noble Dragon Smirk Refinement

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`gpt_02_轻理银白发缕.png`（第 1 轮自产原创图，零第三方垫图 / Self-generated Round 1 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 4.1 Prompt 留档（中英文对照） / Prompt Record (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Redraw the EXACT same chibi girl from Image 1 in the EXACT same polished modern 32-bit HD pixel-art style (crisp nearest-neighbor square pixel steps along 100% solid opaque dark charcoal-gray #36333A outlines, clean spotless flat cel colors, soft low-saturation macaron pastel palette, ZERO chalky dust, ZERO blurriness, ZERO chunky 8-bit blocks), strictly preserving her EXACT hair, ornaments, outfit, pose, framing, and pure solid #FFFFFF white background — ONLY upgrading her eyes, facial expression, and subtle chin/face poise as specified below:

UNIVERSAL EYE & EXPRESSION FIX (CRITICAL — NO MORE BLANK SLEEPY STARE):
- REMOVE the blank, dull, sleepy half-lidded expression and REMOVE the blank open "o" mouth from Image 1.
- Give her expressive, lively, crystal-clear anime chibi eyes with CRISP, BRIGHT WHITE PIXEL EYE HIGHLIGHTS (a clean bright upper-left highlight dot + a tiny secondary sparkle + luminous lower iris glow) so her gaze feels alive, intelligent, and full of personality.
- Keep NO nose, keep soft pink blush slashes, pure spotless #FFFFFF white background, ONE single character ONLY, NO text, NO border frame, NO watermark.

GPT NOBLE DRAGON SMIRK UPGRADE: Keep Image 1's exact pose (one hand gently resting against her flowing silver-white hair lock, other hand tucked near chest), pearl-lavender dragon horns, elf ears, white braided-knot tassel ornament, silver-white dress, and pale lavender dragon wings. Upgrade her face from blank sleepy to noble, refined dragon-maiden haughtiness and quiet elegance: slightly more alert, poised cool violet-lavender eyes with crisp bright jewel-like pixel highlights and a subtle dignified glance, paired with a soft, graceful, slightly proud noble smirk / light amused closed-lip smile — radiating serene high-born dragon pride and charm.
```

#### 中文对照翻译 / Chinese Translation

> 以完全相同的 32-bit 现代高清精致像素画风重绘图 1，严格保留原本轻理银白发缕姿势、珠光淡紫龙角、精灵尖耳、盘结流苏发饰、白裙与淡紫龙翼，以及纯白底，仅升级眼眸高光与龙族神态：
> - **去呆滞高光修复**：去掉空白微困眼与发呆“o”嘴，转为清澈灵动、带明亮白色像素高光与虹膜通透星芒的传神双眸。
> - **GPT 龙族高贵傲气轻笑精修**：将神态从慵懒发呆升级为优雅矜贵的龙女气度——淡紫罗兰眼眸清亮锐利、带宝石般像素高光与一丝从容俯视般的矜持目光，配以嘴角一抹轻柔、微带得意傲气的优雅轻笑。

### 4.2 成图文件 / Output Asset
- `cand_r2_02_龙族傲气轻笑版.png`


---

## 5. 第 3 轮：单点克制高光 + 粗炭灰动漫线条回归 / Round 3: Restrained Single Highlight & Bold Anime Pixel Linework

> **日期 / Date**：2026-12-01  
> **参考图来源 / Sole Input Images**：均为自有原创资产，零第三方垫图（Zero third-party references）  
> - **图 1 角色神态基线 (`Image 1`)**：`cand_r2_02_龙族傲气轻笑版.png`  
> - **图 2 粗线条基准 (`Image 2`)**：[deepseek.png](../../../mascots-final/deepseek.png)  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]` × 2, `size=1024x1024`, `n=1`)

### 5.1 Prompt 留档（中英文对照） / Prompt Record (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Redraw the EXACT same character, pose, outfit, face shape, and lively facial expression from Image 1, while strictly transferring ONLY the bold graphic anime linework weight, crisp flat cel-shading simplicity, and thick dark charcoal pixel-art outlines from Image 2.

CRITICAL ROLE SEPARATION:
- Keep 100% of Image 1's character design, hair, ornaments, outfit, pose, smiling/expressive mouth, and lively personality — DO NOT copy Image 2's blue hair, whale ears, maid headband, sleepy half-lidded eyes, or open "o" mouth!
- Use Image 2 STRICTLY as the technical benchmark for bold thick dark charcoal-gray (#36333A) pixel-stepped outlines, crisp flat 2-tone anime cel coloring, and clean graphic sticker punch.

FIX 1 — SIMPLIFY & RESTRAIN EYE HIGHLIGHTS (NO MORE OVER-SPARKLY JEWEL EYES):
- REMOVE all excessive star-shaped glints, multi-dot glitter, diamond sparkles, soft glowing gradients, and dreamy watercolor shading inside the eyes of Image 1.
- Render each iris as clean, bold, flat 2-tone anime cel color blocks (solid darker upper iris + solid lighter lower iris with a sharp clean divider) + ONLY ONE single small, crisp, solid white circular highlight dot in the upper-left of each eye (just ONE clean anime highlight dot per eye — lively and expressive, NEVER cluttered or overly glittery).

FIX 2 — RESTORE STRONG ANIME STYLE & BOLD DARK PIXEL LINEWORK:
- Make ALL outer silhouette outlines noticeably THICKER, BOLDER, and 100% SOLID OPAQUE warm dark charcoal-gray (#36333A) with crisp nearest-neighbor 32-bit pixel steps matching Image 2's strong graphic outline weight.
- Restore crisp, clear, dark charcoal anime ink lines on hair locks, bangs, clothing folds, collars, hands, and ornaments — NO faint pale colored thin lines, NO soft painterly edges, NO glowing airbrush gradients.
- Strictly clean, flat, hard-edged anime cel color blocks in Image 1's exact soft low-saturation macaron pastel palette.
- Pure spotless solid #FFFFFF white background, ONE single character ONLY, NO text, NO border frame, NO watermark.

CHARACTER LOCK (GPT): Keep Image 1's exact noble dragon-maiden poise, proud amused gentle closed-lip smirk, pose gently cradling her silver-white hair lock, pearl-lavender dragon horns, elf ears, braided-knot tassel ornament, silver-white dress, and pale lavender dragon wings. Especially make the dark charcoal (#36333A) pixel outlines BOLD, THICK, and CRISP around her silver-white hair, horns, wings, and dress folds so she has strong anime graphic punch matching Image 2 (never faint pale lines). Eyes: clean flat 2-tone cool violet-lavender iris + ONLY ONE crisp small white highlight dot per eye (remove all star sparkles and misty glow).
```

#### 中文对照翻译 / Chinese Translation

> 100% 保留图 1 的龙女高贵气度、傲气轻笑、轻理银白发缕姿势、龙角精灵耳与龙翼白裙设定，仅从图 2 迁移粗重图形化的动漫线条力度、利落纯平赛璐璐上色与深炭灰（`#36333A`）像素粗轮廓：
> - **修复 1（克制单高光）**：去掉眼内星芒与薄雾辉光，改为干净的冷淡紫二段纯平虹膜 + 每只眼左上方仅 **1 颗** 干脆小白点高光。
> - **修复 2（回归强动漫线条感）**：特别加强银白长发、龙角、龙翼与白裙褶皱周围的深炭灰像素粗轮廓（绝不留虚淡细线），使白底上的图形轮廓力度与图 2 完全看齐。

### 5.2 成图文件 / Output Asset
- `cand_r3_02_动漫粗线单高光.png`


---

## 6. 第 4 轮：轻盈细眉精修 / Round 4: Delicate Slimmer Eyebrows Refinement

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`cand_r3_02_动漫粗线单高光.png`（第 3 轮自产原创图，零第三方垫图 / Self-generated Round 3 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 6.1 Prompt 留档（中英文对照） / Prompt Record (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Make a subtle, precision refinement of the EXACT same chibi girl illustration from Image 1, keeping 100% of her exact bold dark charcoal-gray (#36333A) 32-bit HD pixel-art outer outlines, crisp flat 2-tone anime cel coloring, pose, outfit, accessories, face shape, mouth expression, and pure solid #FFFFFF white background — ONLY applying the targeted refinements below:

UNIVERSAL REFINEMENTS (ALL CHARACTERS):
- LIGHTER, SLIMMER EYEBROWS (CRITICAL): The eyebrows in Image 1 are too thick, heavy, and dark. Redraw her eyebrows noticeably THINNER, DELICATE, and SOFTER in tone (fine dainty strokes lightly tinted to match her hair color rather than heavy thick dark charcoal bars) so her upper face looks gentle, airy, and refined.
- BALANCED SYMMETRICAL EYES & CLEAN SINGLE HIGHLIGHT: Ensure both eyes are strictly equal in size, height, and proportion (zero mismatched eye sizes), rendered in clean flat 2-tone anime cel color blocks with ONLY ONE crisp small solid white circular highlight dot in the upper-left of each eye (no extra dots, no stars, no glowing gradients).
- STRICTLY PRESERVE Image 1's bold thick dark charcoal pixel outer silhouette, crisp anime inner ink lines, clean spotless flat cel shading, and pure solid #FFFFFF white background. ONE single character ONLY, NO text, NO border frame, NO watermark.

GPT SPECIFIC: Keep Image 1's exact noble dragon-maiden proud gentle smirk, pose holding her silver-white hair lock, pearl-lavender dragon horns, elf ears, braided-knot ornament, silver-white dress, dragon wings, and strong bold dark charcoal pixel outlines. Only make her eyebrows much thinner, lighter, and softly tinted pale silver-lavender gray (NOT heavy thick dark bars), and ensure both cool violet-lavender eyes are strictly equal and balanced with 1 crisp small white highlight dot each.
```

#### 中文对照翻译 / Chinese Translation

> 对图 1 进行高精度细微精修，100% 保留龙女高贵轻笑、轻理银发姿势、龙角龙翼、粗炭灰像素外轮廓与纯白底，仅应用以下调整：
> - **浅灰紫纤细眉毛**：将原本偏粗深的眉毛重绘为轻盈纤细、浅银灰紫调的细腻眉形；
> - **均等双眸与单高光**：确保冷淡紫双眸大小严格对称均等，每只眼仅留 1 颗干脆小白点高光。

### 6.2 成图文件 / Output Asset
- `cand_r4_02_细眉精修版.png`


---

## 7. 第 5 轮：小脸与淡眼线精修 / Round 5: Slightly Smaller Face & Lighter Eyeliner

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`cand_r4_02_细眉精修版.png`（第 4 轮自产原创图，零第三方垫图 / Self-generated Round 4 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 7.1 Prompt 留档（中英文对照） / Prompt Record (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Make a clean, subtle precision refinement of the EXACT same chibi girl illustration from Image 1, keeping 100% of her exact hair colors, hair ornaments, outfit, pose, expression, mouth smile, delicate slim eyebrows, clean flat 2-tone anime iris colors with ONLY ONE single small crisp white highlight dot per eye, and pure solid #FFFFFF white background — ONLY applying these TWO targeted improvements:

1. SLIGHTLY SMALLER, MORE PETITE FACE SHAPE (~8-10% SLIMMER & SMALLER):
- Gently refine her face to be slightly smaller, slimmer, and more petite than in Image 1 (~8-10% reduced cheek width and slightly more compact, dainty jawline/chin), giving a lighter, airier, more graceful anime chibi proportion (slightly less wide/big face while keeping her super cute and balanced).

2. LIGHTER, THINNER, SOFTER EYELINER (CRITICAL — REMOVE HEAVY THICK BLACK LASH LINES):
- In Image 1, the upper eyeliner / upper eyelashes are too thick, heavy, and jet-dark.
- Redraw her upper eyeliner noticeably THINNER, LIGHTER, and SOFTER — use dainty, delicate, medium-dark muted charcoal/brown-tinted fine eyelash lines instead of heavy thick black eyeliner bars and thick wing flicks, making her eyes look clearer, gentler, and naturally airy.
- Keep BOTH eyes strictly symmetrical and equal in size, with clean flat 2-tone anime cel irises + ONLY ONE small crisp solid white highlight dot in the upper-left of each eye.

OUTLINE SEPARATION LOCK (IMPORTANT):
- ONLY lighten/thin the eyeliner and eyebrows inside the face — DO NOT weaken or thin the outer silhouette! Strictly KEEP Image 1's bold, thick, 100% solid opaque dark charcoal-gray (#36333A) 32-bit HD pixel-art outer silhouette outlines and crisp anime flat cel shading across hair and clothing.
- Pure spotless solid #FFFFFF white background, ONE single character ONLY, NO text, NO border frame, NO watermark.

GPT LOCK: Keep her exact noble dragon-maiden proud gentle smirk, pose holding her silver-white hair lock, pearl-lavender dragon horns, elf ears, braided-knot ornament, silver-white dress, pale lavender wings, dainty silver-lavender eyebrows, and bold dark charcoal pixel outer silhouette. Gently make her face ~8-10% smaller/slimmer and lighten/thin her heavy dark upper eyeliner into delicate, softer muted charcoal-violet fine lash lines.
```

#### 中文对照翻译 / Chinese Translation

> 100% 保留龙女轻笑、轻理银发姿势、龙角龙翼、银白细眉与外部粗炭灰像素描边，仅做两项调整：脸型再收小约 8%~10%；上眼线改为柔和纤细的浅炭紫细眼线，双眸对称单白点高光。

### 7.2 成图文件 / Output Asset
- `cand_r5_02_小脸淡眼线版.png`


---

## 8. 最终拍板定稿记录 / Final Approval Record

- **拍板时间 / Approved Date**：2026-12-01
- **选定版本 / Selected Variant**：第 5 轮 `r5_02_小脸淡眼线版`（龙族傲气轻笑 + 粗炭灰像素描边 + 浅银灰紫细眉 + 清淡细眼线小脸）
- **档案定稿文件 / Archived Final Asset**：[gpt.png](../../../mascots-final/gpt.png)
- **交付出口文件 / Delivery Asset**：[gpt.png](../../../mascots-final/gpt.png)
- **归档清理说明 / Cleanup Note**：为保持仓库整洁，第 1~5 轮淘汰过程候选图片已清理；本档案完整保留全部历史轮次的**中英文 Prompt 原文与译文**及生成参数。原始三视图与实际裁切输入图按上游授权要求**仅本地留档、不随本仓库分发**，其尺寸与裁切参数已在上文记录。
