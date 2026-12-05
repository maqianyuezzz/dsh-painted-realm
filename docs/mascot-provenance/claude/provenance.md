# Claude 娘 — 原创吉祥物创作与版权留档 / Claude-chan Mascot Provenance Record

> **档案日期 / Date**：2026-12-01  
> **当前状态 / Status**：第 1 轮待机 3 连抽候选中，待拍板定稿 / Round 1 Idle Pose Review (3 candidates ready)

---

## 1. 版权与零垫图声明 / Copyright & Zero-Third-Party-Ref Declaration

- **中文**：本轮生成**严格零第三方垫图**。模型接收的 2 张参考图均为本项目自有原创资产：图 1 为 Claude 娘自有设定三视图裁切出的正面立绘，图 2 为已拍板定稿的自产原创 `DeepSeek 娘 09`（仅用于统一精致像素画风、紧凑小脸比例与炭灰像素描边规范）。
- **English**: All images in this round strictly used **zero third-party artist references**. Both input images are project-owned assets: Image 1 is the front crop of Claude-chan's own character turnaround sheet, and Image 2 is the approved self-generated `DeepSeek-chan 09` (used strictly for consistent HD pixel art style, refined face proportions, and solid charcoal pixel linework).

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

CHARACTER (from Image 1 ONLY): Warm caramel-amber orange long wavy hair, a dainty burnt-orange sunburst daisy/starburst flower ornament with a small black ribbon bow and cream gold-tasseled ribbons on the right side of her head, warm amber-golden brown eyes, ivory cream-white Victorian high-collar ruffled blouse, a black ribbon bow at the collar with a small orange sunburst brooch in the center, and an ivory-white shoulder capelet with delicate burnt-orange starburst emblems. Render her colors in Image 2's soft muted low-saturation macaron pastel harmony (soft apricot-caramel orange hair, creamy blush-tinted ivory white lace).
```

#### 中文对照翻译 / Chinese Translation

> 仅取图 1 的角色设定，并仅沿用图 2 的精致像素画风、像素颗粒密度、头身比例与纤秀小脸美感，创作一张正方形 Q 版吉祥物贴纸插画：
> - **严格分工**：图 1 仅提供发色、发型、耳/角/翼、头饰、瞳色与上半身服饰；图 2 仅提供 32-bit 现代高清像素风（100% 实心深炭灰 `#36333A` 像素阶梯轮廓、干净纯平赛璐璐色块、柔和浅饱和马卡龙粉彩色调、零粉笔灰、零模糊、零粗糙 8-bit 方块）、微侧瘦削小巧脸型、约 2.5 头身紧凑胸像（占画布 82%~88%）以及温和松弛的桌宠待机神态。严禁把图 2 的蓝发、鲸鱼耳或女仆装串染到本角色上。
> - **温和待机规范**：安静从容的桌面助手待机姿势，柔和注视前方；紧凑胸像构图；无鼻简笔萌脸、半眯双色眼、斜短线腮红与柔和“o”小嘴；纯白 `#FFFFFF` 底，单人无文字边框水印。
> - **Claude 娘设定（仅取自图 1）**：暖焦糖琥珀橘波浪长发；头部右侧戴一朵焦橘色太阳菊/星芒花饰配黑色小蝴蝶结及米白金色流苏飘带；暖琥珀金棕眼眸；象牙奶白维多利亚高领荷叶边衬衫；领口黑蝴蝶结中心嵌橘色太阳芒胸针；象牙白小披肩饰焦橘星芒纹。整体按图 2 的浅饱和马卡龙柔和色调协调呈现。

### 3.2 三张温和待机姿势追加段与成品 / 3 Idle Pose Variants & Outputs

1. **01 · 双手轻握胸前** (`claude_01_双手轻握胸前.png`)
   - **EN**: `IDLE POSE 1: Calm graceful idle pose — both tiny cute hands gently folded/clasped together near her chest below the black ribbon bow, serene gentle relaxed gaze straight at the viewer, tiny calm soft mouth.`
   - **ZH**: 端庄优雅待机姿势：双手轻柔交握于胸前黑领结下方，神态宁静柔和地直视镜头。
2. **02 · 单手轻托腮** (`claude_02_单手轻托腮.png`)
   - **EN**: `IDLE POSE 2: Quiet thoughtful idle pose — gently resting one cheek against one tiny cute hand while her other tiny hand rests softly near her collar, calm warm sleepy-gentle gaze straight at the viewer.`
   - **ZH**: 安静思考待机姿势：单只小手轻托一侧脸颊，另一只小手轻靠领口旁，温柔微困地注视前方。
3. **03 · 轻触星芒领结** (`claude_03_轻触星芒领结.png`)
   - **EN**: `IDLE POSE 3: Delicate shy idle pose — one tiny hand gently raised to lightly touch the black sunburst collar bow, the other hand tucked softly near her chest, serene composed gaze straight at the viewer.`
   - **ZH**: 娴静微怯待机姿势：一只小手轻抬轻触领口黑星芒蝴蝶结，另一只小手轻放胸前，从容望向镜头。


---

## 4. 第 2 轮：眼神高光与“公主霸气”神态精修 / Round 2: Eye Highlights & Regal Princess Expression Refinement

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`claude_03_轻触星芒领结.png`（第 1 轮自产原创图，零第三方垫图 / Self-generated Round 1 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 4.1 Prompt 留档（中英文对照） / Prompt Record (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Redraw the EXACT same chibi girl from Image 1 in the EXACT same polished modern 32-bit HD pixel-art style (crisp nearest-neighbor square pixel steps along 100% solid opaque dark charcoal-gray #36333A outlines, clean spotless flat cel colors, soft low-saturation macaron pastel palette, ZERO chalky dust, ZERO blurriness, ZERO chunky 8-bit blocks), strictly preserving her EXACT hair, ornaments, outfit, pose, framing, and pure solid #FFFFFF white background — ONLY upgrading her eyes, facial expression, and subtle chin/face poise as specified below:

UNIVERSAL EYE & EXPRESSION FIX (CRITICAL — NO MORE BLANK SLEEPY STARE):
- REMOVE the blank, dull, sleepy half-lidded expression and REMOVE the blank open "o" mouth from Image 1.
- Give her expressive, lively, crystal-clear anime chibi eyes with CRISP, BRIGHT WHITE PIXEL EYE HIGHLIGHTS (a clean bright upper-left highlight dot + a tiny secondary sparkle + luminous lower iris glow) so her gaze feels alive, intelligent, and full of personality.
- Keep NO nose, keep soft pink blush slashes, pure spotless #FFFFFF white background, ONE single character ONLY, NO text, NO border frame, NO watermark.

CLAUDE PRINCESS POISE UPGRADE: Keep Image 1's exact pose (one hand lightly touching her black sunburst collar bow, other hand tucked softly), warm caramel-orange wavy hair, sunburst daisy flower with black ribbon & tassels, and ivory Victorian capelet. Refine her chibi face shape into a slightly sharper, more confident dignified little royal princess silhouette (dainty neat tapered chin held ever-so-slightly up with graceful regal poise — cute yet subtly commanding and aristocratic, NOT meek or puffy). Give her bright, sharp, confident amber-golden brown eyes with crisp sparkling pixel highlights and poised confident eyebrows, plus a calm, confident, gracefully curved royal princess smile (closed or softly curved knowing smile — poised and commanding, never blank).
```

#### 中文对照翻译 / Chinese Translation

> 以完全相同的 32-bit 现代高清精致像素画风、实心深炭灰描边、干净平涂与浅饱和马卡龙色调重绘图 1，严格保留原本发型、饰品、服饰、轻触星芒领结姿势与纯白底，仅升级眼眸高光、神态与下颌气场：
> - **去呆滞高光修复**：去掉原本空白微困的半眯眼与呆萌“o”嘴，改为清澈灵动、带有锐利明亮白色像素高光（主高光点 + 次级星芒光 + 下虹膜通透亮光）的传神动漫 Q 版双眸；无鼻、柔粉斜腮红、纯白底无字无框。
> - **Claude 公主气场精修**：保持单手轻触黑星芒领结的姿势与维多利亚象牙白服饰；将脸型微调为略利落、带一点自信端庄皇家小公主气场的精致收尖小下巴与微微昂扬神态；琥珀金棕眼眸闪烁锐利高光与从容眉形，配以沉静自信的优雅公主弧度微笑。

### 4.2 成图文件 / Output Asset
- `cand_r2_03_公主霸气高光版.png`


---

## 5. 第 3 轮：单点克制高光 + 粗炭灰动漫线条回归 / Round 3: Restrained Single Highlight & Bold Anime Pixel Linework

> **日期 / Date**：2026-12-01  
> **参考图来源 / Sole Input Images**：均为自有原创资产，零第三方垫图（Zero third-party references）  
> - **图 1 角色神态基线 (`Image 1`)**：`cand_r2_03_公主霸气高光版.png`  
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

CHARACTER LOCK (CLAUDE): Keep Image 1's exact regal little princess chin poise, confident poised eyebrows, graceful confident royal princess closed-lip smile, pose touching the black sunburst collar bow, warm caramel-orange hair, sunburst daisy ornament with black ribbon & gold tassels, and ivory Victorian capelet. Eyes: clean flat 2-tone warm amber-brown iris + ONLY ONE crisp small white highlight dot per eye (remove the diamond sparkle and extra dots). Strong bold dark charcoal pixel outlines matching Image 2.
```

#### 中文对照翻译 / Chinese Translation

> 100% 保留图 1 的角色造型、姿势、服饰、脸型与自信公主神态，仅从图 2 迁移粗重图形化的动漫线条力度、利落纯平赛璐璐上色与深炭灰（`#36333A`）像素粗轮廓：
> - **修复 1（克制单高光）**：去掉眼内过多星芒、碎钻、多层渐变与发光，改为干净的二段纯平动漫虹膜色块 + 每只眼左上方仅保留 **1 颗** 干脆的实心小白点高光。
> - **修复 2（回归强动漫线条感）**：全面加粗外轮廓至与图 2 一致的实心像素粗线，发丝、刘海、衣褶、领口、手部与饰品全恢复清晰深炭灰墨线（禁止淡彩细线或柔光过渡），纯平硬边赛璐璐填色。
> - **Claude 专属锁定**：保留小公主微扬下巴气场、自信眉形与优雅微笑、轻触星芒领结姿势及全部服饰细节。

### 5.2 成图文件 / Output Asset
- `cand_r3_03_动漫粗线单高光.png`


---

## 6. 第 4 轮：轻盈细眉精修 / Round 4: Delicate Slimmer Eyebrows Refinement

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

CLAUDE SPECIFIC: Keep Image 1's exact regal princess smile, pose touching the black sunburst collar bow, caramel-orange hair, sunburst daisy ornament, and ivory capelet. Only make her eyebrows much thinner, daintier, and softly tinted warm caramel-brown (NOT heavy dark black), and ensure both warm amber-brown eyes are evenly sized and balanced with 1 crisp small white highlight dot each.
```

#### 中文对照翻译 / Chinese Translation

> 对图 1 进行高精度细微精修，100% 保留原本粗重深炭灰像素轮廓、干净二段动漫平涂、姿势、服饰、小公主微笑与纯白底，仅应用以下精准调整：
> - **纤细柔和细眉**：将原本偏粗重深黑的眉毛重绘为明显更细、更精巧、带暖焦糖棕色微调的柔美细眉；
> - **均等双眸与单高光**：确保琥珀金棕双眸大小高度完全均等，每只眼仅留 1 颗干脆纯白小圆点高光。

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

CLAUDE LOCK: Keep her exact regal princess gentle smile, pose touching the black sunburst collar bow, caramel-orange hair, sunburst daisy ornament, ivory capelet, and dainty warm caramel eyebrows. Gently make her face ~8-10% smaller/slimmer and lighten/thin her heavy dark upper eyeliner into soft, dainty warm dark-brown fine lash lines.
```

#### 中文对照翻译 / Chinese Translation

> 对图 1 进行干净精准的微调，100% 保留发色、发饰、服饰、姿势、公主微笑、细眉、二段纯平虹膜与单颗小白点高光，仅做两项调整：
> 1. **脸型再小巧约 8%~10%**：温和收窄两颊与下颌线，比例更轻盈灵秀；
> 2. **清淡柔和细眼线**：将偏重偏黑的上眼线/睫毛线条改细、调淡为柔和暖深棕细眼线（严格锁定不削弱外部粗炭灰像素轮廓）。

### 7.2 成图文件 / Output Asset
- `cand_r5_03_小脸淡眼线版.png`


---

## 8. 最终拍板定稿记录 / Final Approval Record

- **拍板时间 / Approved Date**：2026-12-01
- **选定版本 / Selected Variant**：第 5 轮 `r5_03_小脸淡眼线版`（在 R3/R4 粗炭灰像素动漫线条与轻盈细眉基础上，微收小脸约 8%~10% 并改为清淡柔和细眼线）
- **档案定稿文件 / Archived Final Asset**：[claude.png](../../../mascots-final/claude.png)
- **交付出口文件 / Delivery Asset**：[claude.png](../../../mascots-final/claude.png)
- **归档清理说明 / Cleanup Note**：为保持仓库整洁，第 1~5 轮淘汰过程候选图片已清理；本档案完整保留全部历史轮次的**中英文 Prompt 原文与译文**及生成参数。原始三视图与实际裁切输入图按上游授权要求**仅本地留档、不随本仓库分发**，其尺寸与裁切参数已在上文记录。
