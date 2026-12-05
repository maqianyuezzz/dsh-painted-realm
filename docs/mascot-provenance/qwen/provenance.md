# 千问娘 — 原创吉祥物创作与版权留档 / Qwen-chan Mascot Provenance Record

> **档案日期 / Date**：2026-12-01  
> **当前状态 / Status**：第 1 轮待机 3 连抽候选中，待拍板定稿 / Round 1 Idle Pose Review (3 candidates ready)

---

## 1. 版权与零垫图声明 / Copyright & Zero-Third-Party-Ref Declaration

- **中文**：本轮生成**严格零第三方垫图**。模型接收的 2 张参考图均为本项目自有原创资产：图 1 为千问娘自有设定三视图裁切出的正面立绘，图 2 为已拍板定稿的自产原创 `DeepSeek 娘 09`（仅用于统一精致像素画风、紧凑小脸比例与炭灰像素描边规范）。
- **English**: All images in this round strictly used **zero third-party artist references**. Both input images are project-owned assets: Image 1 is the front crop of Qwen-chan's own character turnaround sheet, and Image 2 is the approved self-generated `DeepSeek-chan 09` (used strictly for consistent HD pixel art style, refined face proportions, and solid charcoal pixel linework).

---

## 2. 参考图与参数 / Reference Images & API Parameters

*(注：本档案绝不保存任何 API 密钥或隐私凭据。 / Note: No API keys or credentials are ever recorded.)*

- **图 1 角色设定 (`Image 1`)**：`ref-input-front-crop.png`（来自 `ref_原三视图.png`，正面像素裁切并抹白边距，`929×1536`；原图不随仓库分发）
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

CHARACTER (from Image 1 ONLY): Long wavy soft periwinkle-lavender light blue hair with ONE neat long braid draped forward over her left shoulder (viewer's right), wearing a small tilted dark indigo-blue Chinese-style beret hat trimmed with soft blush-tinted white fluff, a white geometric floral brooch and delicate blue tassel on the left side of her head (viewer's left), gentle soft violet-blue eyes, a warm ivory-white modern Chinese mandarin-collar blouse with delicate blue-and-gold frog-button embroidery, and an open dark porcelain-blue draped cloak/shawl with fine gold-patterned borders and blue tassel ribbons. Keep Image 2's soft low-saturation macaron pastel clarity.
```

#### 中文对照翻译 / Chinese Translation

> 仅取图 1 的角色设定，并仅沿用图 2 的精致像素画风、像素颗粒密度、头身比例与纤秀小脸美感，创作一张正方形 Q 版吉祥物贴纸插画（严格不串染图 2 的蓝发或女仆装，单人纯白底，无文字边框水印）。
>
> - **千问娘设定（仅取自图 1）**：柔淡长春花蓝紫波浪长发，右侧肩前垂下一根工整长麻花辫；头顶斜戴一顶缀有淡粉白毛边的深靛青中式小贝雷帽，帽侧配白色几何花朵胸针与精致蓝色流苏；温柔紫蓝眼眸；暖象牙白改良中式立领对襟衫配青蓝金线盘扣纹饰；外披敞开式青花靛蓝金边云纹大袖披肩与蓝流苏飘带。整体按图 2 的浅饱和马卡龙柔和像素质感呈现。

### 3.2 三张温和待机姿势追加段与成品 / 3 Idle Pose Variants & Outputs

1. **01 · 双手轻拢袖前** (`qwen_01_双手轻拢袖前.png`)
   - **EN**: `IDLE POSE 1: Gentle refined classical idle pose — both tiny cute hands neatly tucked/folded together in front of her chest and sleeves, calm serene gentle gaze straight at the viewer, tiny peaceful mouth.`
   - **ZH**: 温婉古典待机姿势：双手端正轻拢交叠于胸前袖口处，神情宁静温柔地平视前方。
2. **02 · 轻拈麻花辫梢** (`qwen_02_轻拈麻花辫梢.png`)
   - **EN**: `IDLE POSE 2: Quiet scholarly idle pose — tiny cute hand gently holding the soft tip of her shoulder-draped lavender-blue braid near her chest, other hand resting softly, gentle serene sleepy-cute gaze straight at the viewer.`
   - **ZH**: 恬静书卷待机姿势：一只小手轻轻拈起肩前垂落的淡蓝紫麻花辫梢，另一手安静垂落，眼神柔和微困望向镜头。
3. **03 · 轻捧青花小扇** (`qwen_03_轻捧青花小扇.png`)
   - **EN**: `IDLE POSE 3: Elegant serene idle pose — both tiny cute hands gently holding a dainty miniature porcelain-blue-and-gold folding fan low in front of her chest (held LOW below her chin, NEVER covering her face or mouth), gentle composed gaze straight at the viewer.`
   - **ZH**: 雅致端坐待机姿势：双手轻捧一把迷你青花鎏金小折扇于胸前低位（严格置于下巴以下、绝不遮挡脸部与嘴部），从容直视镜头。


---

## 4. 第 2 轮：眼神高光与温婉含笑精修 / Round 2: Luminous Eye Highlights & Gentle Smile Refinement

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`qwen_03_轻捧青花小扇.png`（第 1 轮自产原创图，零第三方垫图 / Self-generated Round 1 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 4.1 Prompt 留档（中英文对照） / Prompt Record (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Redraw the EXACT same chibi girl from Image 1 in the EXACT same polished modern 32-bit HD pixel-art style (crisp nearest-neighbor square pixel steps along 100% solid opaque dark charcoal-gray #36333A outlines, clean spotless flat cel colors, soft low-saturation macaron pastel palette, ZERO chalky dust, ZERO blurriness, ZERO chunky 8-bit blocks), strictly preserving her EXACT hair, ornaments, outfit, pose, framing, and pure solid #FFFFFF white background — ONLY upgrading her eyes, facial expression, and subtle chin/face poise as specified below:

UNIVERSAL EYE & EXPRESSION FIX (CRITICAL — NO MORE BLANK SLEEPY STARE):
- REMOVE the blank, dull, sleepy half-lidded expression and REMOVE the blank open "o" mouth from Image 1.
- Give her expressive, lively, crystal-clear anime chibi eyes with CRISP, BRIGHT WHITE PIXEL EYE HIGHLIGHTS (a clean bright upper-left highlight dot + a tiny secondary sparkle + luminous lower iris glow) so her gaze feels alive, intelligent, and full of personality.
- Keep NO nose, keep soft pink blush slashes, pure spotless #FFFFFF white background, ONE single character ONLY, NO text, NO border frame, NO watermark.

QWEN GENTLE LUMINOUS GAZE UPGRADE: Keep Image 1's exact wonderful pose (both hands gently holding the miniature porcelain-blue-and-gold folding fan low below her chin), tilted indigo beret with blush-white fluff, floral brooch & tassel, shoulder-draped lavender-blue braid, and Chinese mandarin-collar cloak. Replace the blank sleepy expression with warm, intelligent, classical scholar-lady elegance: clearer, gently opened bright violet-blue eyes filled with crisp luminous white pixel highlights (clear, warm, and lively — NOT drowsy or empty), paired with a soft, serene, sweet gentle closed-lip smile.
```

#### 中文对照翻译 / Chinese Translation

> 以完全相同的 32-bit 现代高清精致像素画风重绘图 1，严格保留原本极佳的双手低捧青花小扇姿势、白毛边靛蓝小贝雷帽、花朵胸针流苏、肩前麻花辫与中式青花披肩，仅升级眼眸高光与神态：
> - **去呆滞高光修复**：去掉空白微困眼与“o”嘴，改为清澈传神、带有明亮白色像素高光的双眸。
> - **千问明眸温婉含笑精修**：呈现温润灵秀的古典闺秀神韵——略微睁大的明亮紫蓝双眸里洋溢着通透白色星光高光（温暖而有神采），搭配温柔甜美的浅浅抿唇含笑。

### 4.2 成图文件 / Output Asset
- `cand_r2_03_明眸温婉含笑版.png`


---

## 5. 第 3 轮：单点克制高光 + 粗炭灰动漫线条回归 / Round 3: Restrained Single Highlight & Bold Anime Pixel Linework

> **日期 / Date**：2026-12-01  
> **参考图来源 / Sole Input Images**：均为自有原创资产，零第三方垫图（Zero third-party references）  
> - **图 1 角色神态基线 (`Image 1`)**：`cand_r2_03_明眸温婉含笑版.png`  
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

CHARACTER LOCK (QWEN): Keep Image 1's exact gentle classical scholar-lady expression, sweet warm closed-lip smile, wonderful pose holding the miniature porcelain-blue-and-gold folding fan low below her chin, tilted indigo beret with blush-white fluff, floral brooch & tassel, shoulder-draped lavender-blue braid, and Chinese mandarin-collar cloak. Eyes: clean flat 2-tone violet-blue iris + ONLY ONE crisp small white highlight dot per eye (remove all multi-dot sparkles and glossy glow). Strong bold dark charcoal pixel outlines and crisp flat anime cel blocks matching Image 2.
```

#### 中文对照翻译 / Chinese Translation

> 100% 保留图 1 的古典温婉神态、甜美含笑、低捧青花小折扇姿势与全部中式青花披肩/贝雷帽/麻花辫设定，仅从图 2 迁移粗重深炭灰（`#36333A`）像素粗轮廓与硬边纯平动漫赛璐璐质感：
> - **修复 1（克制单高光）**：移除多余繁星高光与亮面晕染，转为干净紫蓝二段纯平虹膜 + 左上方干脆小白点高光。
> - **修复 2（回归强动漫线条感）**：加强外剪影粗描边与内部发丝/衣褶深色动漫墨线，纯平色块硬朗利落。

### 5.2 成图文件 / Output Asset
- `cand_r3_03_动漫粗线单高光.png`


---

## 6. 第 4 轮：轻盈细眉与纯净单高光精修 / Round 4: Delicate Eyebrows & Clean Single Highlight

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`cand_r3_03_动漫粗线单高光.png`（第 3 轮自产原创图，零第三方垫图 / Self-generated Round 3 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 6.1 Prompt 留档（中英文对照） / Prompt Record (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Make a subtle, precision refinement of the EXACT same chibi girl illustration from Image 1, keeping 100% of her exact bold dark charcoal-gray (#36333A) 32-bit HD pixel-art outer outlines, crisp flat 2-tone anime cel coloring, pose, outfit, accessories, face shape, mouth expression, and pure solid #FFFFFF white background — ONLY applying the targeted refinements below:

UNIVERSAL REFINEMENTS (ALL CHARACTERS):
- LIGHTER, SLIMMER EYEBROWS (CRITICAL): The eyebrows in Image 1 are too thick, heavy, and dark. Redraw her eyebrows noticeably THINNER, DELICATE, and SOFTER in tone (fine dainty strokes lightly tinted to match her hair color rather than heavy thick dark charcoal bars) so her upper face looks gentle, airy, and refined.
- BALANCED SYMMETRICAL EYES & CLEAN SINGLE HIGHLIGHT: Ensure both eyes are strictly equal in size, height, and proportion (zero mismatched eye sizes), rendered in clean flat 2-tone anime cel color blocks with ONLY ONE crisp small solid white circular highlight dot in the upper-left of each eye (no extra dots, no stars, no glowing gradients).
- STRICTLY PRESERVE Image 1's bold thick dark charcoal pixel outer silhouette, crisp anime inner ink lines, clean spotless flat cel shading, and pure solid #FFFFFF white background. ONE single character ONLY, NO text, NO border frame, NO watermark.

QWEN SPECIFIC: Keep Image 1's exact sweet gentle smile, pose holding the miniature porcelain-blue-and-gold folding fan, tilted indigo beret with blush-white fluff, lavender-blue braid, Chinese mandarin-collar cloak, and bold dark charcoal pixel outlines. Make her eyebrows much thinner, delicate, and softly tinted muted slate-lavender (NOT heavy dark strokes), keep both violet-blue eyes strictly equal in size, and cleanly keep ONLY ONE single small crisp white circular highlight dot per eye (remove any tiny secondary lower white dot).
```

#### 中文对照翻译 / Chinese Translation

> 对图 1 进行高精度细微精修，100% 保留甜美含笑、低捧青花小扇姿势、贝雷帽麻花辫服饰与粗炭灰像素外轮廓，仅应用以下调整：
> - **柔和灰紫细眉**：将原本偏重深色粗眉改为柔和纤细的淡灰紫细眉；
> - **均等双眸与单颗小白点**：去掉下眼睑多余极小光点，每只紫蓝眼眸严格均等且仅保留左上 1 颗清爽小白点高光。

### 6.2 成图文件 / Output Asset
- `cand_r4_03_细眉精修版.png`


---

## 7. 第 5 轮：小脸与淡眼线精修 / Round 5: Slightly Smaller Face & Lighter Eyeliner

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`cand_r4_03_细眉精修版.png`（第 4 轮自产原创图，零第三方垫图 / Self-generated Round 4 asset, zero third-party references）  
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

QWEN LOCK: Keep her exact sweet gentle smile, pose holding the miniature porcelain-blue-and-gold folding fan low below her chin, tilted indigo beret with blush-white fluff, lavender-blue braid, Chinese mandarin-collar cloak, dainty slate-lavender eyebrows, and bold dark charcoal pixel outer silhouette. Gently make her face ~8-10% smaller/slimmer and lighten/thin her heavy dark upper eyeliner into delicate, softer muted indigo-charcoal fine lash lines.
```

#### 中文对照翻译 / Chinese Translation

> 100% 保留温婉含笑、低捧青花小扇姿势、青花贝雷帽麻花辫、淡灰紫细眉与外部粗炭灰像素描边，仅做两项调整：脸型再收小约 8%~10%；上眼线改为柔细清淡的靛灰细睫毛线，双眸对称单白点高光。

### 7.2 成图文件 / Output Asset
- `cand_r5_03_小脸淡眼线版.png`


---

## 8. 最终拍板定稿记录 / Final Approval Record

- **拍板时间 / Approved Date**：2026-12-01
- **选定版本 / Selected Variant**：第 5 轮 `r5_03_小脸淡眼线版`（低捧青花小扇温婉含笑 + 淡灰紫细眉 + 单白点高光 + 清淡细眼线小脸）
- **档案定稿文件 / Archived Final Asset**：[qwen.png](../../../mascots-final/qwen.png)
- **交付出口文件 / Delivery Asset**：[qwen.png](../../../mascots-final/qwen.png)
- **归档清理说明 / Cleanup Note**：为保持仓库整洁，第 1~5 轮淘汰过程候选图片已清理；本档案完整保留全部历史轮次的**中英文 Prompt 原文与译文**及生成参数。原始三视图与实际裁切输入图按上游授权要求**仅本地留档、不随本仓库分发**，其尺寸与裁切参数已在上文记录。
