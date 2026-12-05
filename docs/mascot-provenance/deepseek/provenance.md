# DeepSeek 娘 — 原创吉祥物创作与版权留档 / DeepSeek-chan Mascot Provenance Record

> **档案日期 / Date**：2026-12-01  
> **当前状态 / Status**：第 1 轮候选挑选中（用户偏好卡 2，待去除橡皮擦/粉笔灰模糊感并精修细节） / Round 1 Review (User prefers Card 2; pending refinement for crisp lines & clear details)

---

## 1. 版权与零垫图声明 / Copyright & Zero-Third-Party-Ref Declaration

- **中文**：本轮所有生成图片均**严格零垫图**——未向模型传入任何第三方画师作品、旧版参考样例或他人成图。模型接收的唯一图像输入为本项目自备三视图裁切出的正面立绘单图，所有画风特征均通过纯英文文本 Prompt 独立描述生成。
- **English**: All images generated in this round strictly used **zero third-party artist references**. No external illustrator works or legacy sample files were passed to the model. The sole image input was the front-view crop of the project-owned turnaround sheet, with all art style attributes controlled solely through English text prompts.

---

## 2. 参考图留档 / Reference Images Archived

| 文件名 / File | 用途 / Role | 规格与处理方式 / Specs & Preprocessing |
| :--- | :--- | :--- |
| `ref_原三视图.jpg` | 原始角色设定图（用户上传）<br>Original Character Sheet | 尺寸 `1024×634`，包含正面/左侧/背面三视图及标签文字。 |
| `ref-input-front-crop.png`（原图不随仓库分发） | **实际传入模型的唯一参考图 (`Image 1`)**<br>Actual Sole Image Input (`Image 1`) | 从原三视图按像素框 `box=(18, 71, 323, 583)` 裁切出正面单角色，输出 `305×512` PNG；并将顶部 `4px` 与右侧 `6px` 极边缘残线涂白（`#FFFFFF`），避免原图“正面”文字与分隔线干扰模型。 |

---

## 3. 模型与调用参数 / Model & API Parameters

*(注：为保障安全，本档案仅记录技术参数，绝不保存任何 API 密钥或服务凭据。 / Note: No API keys or credentials are ever recorded here.)*

- **生成模型 / Model**：内部图像模型
- **接口形式 / Endpoint**：内部图像编辑接口（多部分表单单图字段 `image[]`）
- **输出尺寸 / Size**：`1024x1024`
- **单次数量 / Batch (`n`)**：`1`（3 张卡分 3 路并发独立请求）
- **输入图像数量 / Input Images**：`1`（仅 `ref-input-front-crop.png`）

---

## 4. 完整 Prompt 留档（中英文对照） / Complete Prompts (Bilingual)

### 4.1 公共基础段（3 张卡共用） / Shared Base Prompt (Used for All 3 Cards)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Create a single square chibi mascot sticker illustration using ONLY the character design from Image 1, rendered in the exact art style described below.

CHARACTER DESIGN (from Image 1 ONLY):
- Blue whale-maid girl with long wavy dusty slate-periwinkle blue hair and lighter sky-blue inner hair streaks, one single curved ahoge curling up from the top of her head, a white ruffled maid headband with small sky-blue ribbon bow accent, drooping dark-blue-outside and white-inside whale-fin ears on the sides of her head, a white pin-tuck maid blouse front with tiny dark buttons, a dark navy collar ribbon bow with a small sky-blue diamond gem in the center, ruffled white shoulder frills, and dark navy sleeves with white ruffled cuffs and subtle gold trim.
- Tight bust-up close-up framing: omit lower skirt, apron, legs, and whale tail.

CORE ART STYLE (FOLLOW EXACTLY):
- Extreme super-deformed 2-head-tall Japanese yuru-kawa chibi sticker bust-up close-up, head and upper shoulders filling ~85-90% of the square 1:1 canvas.
- Thick, rough, slightly jagged, crunchy un-antialiased hand-drawn outer contour outlines (like a coarse hard crayon / rough oekaki pixel marker brush on textured paper) in warm dark charcoal-gray (#38343A) — NOT smooth vector lines, NOT thin lines, NOT pure jet black. Much thinner dark lines for inner facial details and blouse stripes.
- Strictly flat matte cel coloring (fill-bucket flat color blocks), soft muted dusty low-saturation pastel palette (matte faded sticker aesthetic): main hair muted dusty slate-periwinkle (#7680B2), inner hair streaks soft muted icy sky-blue (#9BC2E3), lace and blouse warm cream-white (#FAF8F4). Minimal 1-step flat shadow blocks only, NO gradients, NO soft airbrushing, NO glossy anime shading. Hair highlights MUST be 3-4 cute blobby cloud-shaped pale-periwinkle flat spots (NO realistic shiny hair strands).
- Super simplified cute face: NO nose at all (not even a tiny dot); large slightly flat-topped round eyes with a thick straight dark horizontal upper eyelid line for a gentle sleepy/drowsy relaxed gaze, simple two-tone iris (muted dark slate upper half, soft muted sky-blue lower half, minimal or zero extra white sparkle dots); tiny round open "o" mouth filled with soft muted pink; two short parallel diagonal light-pink blush slashes (//) on each cheek; short simple eyebrows.
- Tiny simplified round chubby mitten/paw hands (no detailed five fingers, just 1-2 tiny curved lines hinting finger folds).
- Pure flat solid #FFFFFF white background, ONE single front-facing character ONLY, strictly head upright and looking straight forward at the viewer. NO three-view turnaround, NO multiple views, NO text, NO labels, NO border frame, NO watermark.
```

#### 中文对照翻译 / Chinese Translation

> 仅使用图 1 的角色设定，按以下描述的画风绘制一张正方形 Q 版吉祥物贴纸插画：
>
> **角色设定（仅取自图 1）：**
> - 蓝发鲸鱼女仆少女：灰雾长春花蓝色波浪长发配浅天蓝色内侧挑染；头顶一根弯曲呆毛；白色荷叶边女仆发箍配小天蓝色蝴蝶结；头部两侧下垂着外深蓝内白色的鲸鱼鳍耳朵；白色风琴褶女仆衬衫前襟配深色小纽扣；领口有深藏青蝴蝶结（中心嵌一枚天蓝色小菱形宝石）；肩部白色荷叶边；深藏青长袖配白色荷叶边袖口与细微金边。
> - 构图裁切为紧凑胸像特写：省略下半身裙摆、围裙、双腿与鲸鱼尾。
>
> **核心画风（严格遵循）：**
> - 极度 Q 版的 2 头身日系“松弛可爱（yuru-kawa）”胸像贴纸特写，头部与上肩占据 1:1 正方形画布的约 85%~90%。
> - 粗重、略带毛糙锯齿、无平滑抗锯齿感的手绘外轮廓线（类似粗糙硬蜡笔或涂鸦板像素马克笔在纹理纸上的笔触），线色为暖深炭灰（`#38343A`）——不要光滑矢量线、不要细线、不要纯死黑；五官内线与衬衫竖条纹则使用明显更细的深色线条。
> - 严格采用纯平涂赛璐璐色块（油漆桶实心填充），柔和低饱和灰雾粉彩配色（哑光复古贴纸质感）：主发色为雾霾灰蓝紫（`#7680B2`），内侧挑染为柔冰天蓝（`#9BC2E3`），蕾丝与衬衫为暖米白（`#FAF8F4`）。仅允许极简的一层平涂阴影块，禁止渐变、禁止喷枪柔化、禁止亮面日系厚涂反光；头发高光必须表现为 3~4 块圆润云朵状浅灰蓝平涂色斑（不要写实发丝高光）。
> - 极简可爱五官：完全不要鼻子（连小圆点都不要）；大而略呈平顶的圆眼，顶部由一条粗直深色水平上眼睑横切以呈现温柔微困的松弛眼神，双色分层简笔虹膜（上半暗灰蓝、下半柔天蓝，尽量不加或极少加白色大高光点）；小小圆圆的张开“o”形嘴（填充柔粉色）；双颊各画两道斜短线腮红（`//`）；极简短眉毛。
> - 极简圆润小馒头/肉垫手（不画五根手指，仅用 1~2 道小弧线示意指缝）。
> - 纯平实心 `#FFFFFF` 白底，画面仅限 1 位严格正对前方、头部端正注视镜头的单人角色；严禁三视图、严禁多视角、严禁文字、标签、边框或水印。

---

### 4.2 各候选卡差异追加段 / Card-Specific Additions

#### 卡 1 · 标准贴纸 (`cand_卡1_标准贴纸.png`)
- **English Verbatim**：
  ```text
  POSE & TARGET STYLE BENCHMARK: Standard tight chibi sticker bust-up pose: both tiny chubby round mitten fists gently held up in front of her chest, head upright facing straight forward with the signature sleepy-cute relaxed half-lidded expression and tiny round pink 'o' mouth. Focus on maximum fidelity to cozy Japanese LINE sticker / yuru-kawa doodle charm.
  ```
- **中文对照**：
  > 姿态与目标画风基准：标准紧凑 Q 版胸像贴纸姿势——双只圆润小馒头拳头轻轻举在胸前，头部端正正对前方，呈现标志性的微困呆萌半眯眼与小小粉色“o”嘴，着重还原温馨日系聊天贴纸的松弛涂鸦魅力。

#### 卡 2 · 粗蜡笔雾面 (`cand_卡2_粗蜡笔雾面.png`)
- **English Verbatim**：
  ```text
  POSE & HAND-DRAWN TEXTURE EMPHASIS: Emphasize extra-thick, visibly crunchy, raw hand-drawn jagged pixel-crayon / oekaki brush outer outlines (zero vector smoothness, authentic handmade doodle roughness) and an extra-soft muted dusty pastel matte finish with very low contrast and gentle chalky warmth. Pose: tiny chubby round hands resting softly near her collar/chest, upright front-facing sleepy-cute gaze.
  ```
- **中文对照**：
  > 姿态与手绘质感强化：强调加粗、带有明显手工颗粒感与粗糙锯齿的像素蜡笔/涂鸦笔刷外轮廓（零矢量光滑感），并搭配极柔和低饱和灰雾粉彩哑光质感、极低对比度与轻柔粉笔暖意；姿态为圆润小手轻靠领口/胸前，头部端正前视、眼神微困可爱。

#### 卡 3 · 托腮互动 (`cand_卡3_托腮互动.png`)
- **English Verbatim**：
  ```text
  ORIGINAL INTERACTIVE POSE: Same thick rough hand-drawn charcoal outlines and muted matte flat pastel chibi sticker style, with an original cute interactive pose: gently resting her chubby cheeks/chin on both tiny round mitten hands (soft double chin-rest pose), head upright looking straight forward at the viewer with a cozy, sleepy-cute, slightly curious gaze and tiny soft pink 'o' mouth.
  ```
- **中文对照**：
  > 原创互动姿态：沿用同样的手绘粗炭灰毛边轮廓与哑光低饱和平涂贴纸画风，改为原创可爱互动姿势——将圆嘟嘟的脸颊/下巴轻轻枕在两只小馒头手上（柔和双托腮姿势），头部端正正视前方，带有舒适、微困又略带好奇的呆萌神情与小小柔粉“o”嘴。

---

## 5. 第 1 轮候选结果与评审记录 / Round 1 Outputs & Review Notes

| 候选文件 / Candidate | 输出规格 / Size | 评审观察与用户反馈 / Review Notes & User Feedback |
| :--- | :--- | :--- |
| `cand_卡1_标准贴纸.png` | `1024×1024` | 线条较稳、工整平衡；保留双侧小蓝蝴蝶结，双手在胸前轻触挑染发梢。 |
| `cand_卡2_粗蜡笔雾面.png` | `1024×1024` | **用户最喜欢这版的头身比、造型和整体感觉**；但受 `chalky / faded / crayon / very low contrast` 提示词叠加影响，出现“像被橡皮擦擦过”的半透明干刷飞白感，且蕾丝、宝石、纽扣、眼睑边缘等局部细节较模糊虚散，需要下一步针对性清晰化精修。 |
| `cand_卡3_托腮互动.png` | `1024×1024` | 原创双托腮姿势自然，画风稳定；可作为后续扩展多表情/多动作贴纸时的参考姿势。 |


---

## 6. 第 2 轮：基于卡 2 的去噪清晰化精修 / Round 2: Clarity & Linework Refinement (Based on Card 2)

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`cand_卡2_粗蜡笔雾面.png`（第 1 轮自产原创图，零第三方垫图 / Self-generated Round 1 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 6.1 精修共用基础 Prompt（中英文对照） / Shared Refinement Prompt (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Clean up and redraw the EXACT same chibi girl illustration from Image 1, strictly preserving her exact composition, 2-head-tall big-head proportions, facial expression, pose, single curved ahoge, single light-blue bow on the right side of the headband, drooping whale-fin ears, waving hair silhouette, and soft pastel color hues — while COMPLETELY REMOVING all chalky dust, crayon grain, dry-brush white speckles, erased/faded patchy strokes, paper texture, and blurry mushy edges.

CRITICAL CLEANUP & CLARITY FIXES:
- ZERO chalky texture, ZERO dry-brush gaps, ZERO white speckles inside dark outlines, ZERO paper noise, ZERO smudged or erased-looking areas, ZERO blurriness.
- Replace all fuzzy/grainy strokes with 100% SOLID, OPAQUE, FULLY FILLED dark charcoal-gray ink outlines (#36333A), completely crisp and continuous from edge to edge.
- Replace all patchy/grainy colors with 100% CLEAN, SPOTLESS, SOLID OPAQUE FLAT CEL COLOR FILLS (paint-bucket clean uniformity, zero texture noise, zero watercolor blotches), while keeping the exact same gentle muted soft pastel hues: dusty periwinkle-blue main hair (#7882B4), soft sky-blue inner hair streaks (#9DC4E6), clean warm milk-white (#FBF9F5) lace and blouse, clean pale-periwinkle cloud-shaped hair highlight blobs (#A6B6E2), and crisp two-tone sleepy half-lidded eyes (dark slate upper iris + bright soft sky-blue lower iris crescent).
- SHARPEN ALL LOCAL DETAILS cleanly and crisply: well-defined white maid headband ruffle scallops and neat fold lines; crisp symmetrical dark-navy collar ribbon bow with a sharply drawn bright sky-blue diamond gem in the center; neat crisp vertical pinstripes and clean round dark buttons on the white blouse; clean white ruffled cuffs and neat subtle gold trim lines on the navy sleeves; crisp cute rounded mitten hands; crisp diagonal pink blush slashes (//) and neat round pink "o" mouth.
- Pure spotless solid #FFFFFF white background, ONE single front-facing character ONLY, NO text, NO border frame, NO watermark.
```

#### 中文对照翻译 / Chinese Translation

> 清理并重绘与图 1 完全相同的 Q 版少女插画：严格保留她原本的构图、2 头身大头比例、面部神态、姿势、单根弯曲呆毛、发箍右侧单只浅蓝蝴蝶结、下垂鲸鱼鳍耳朵、波浪发丝轮廓以及柔和粉彩色调；同时**彻底消除**所有粉笔灰感、蜡笔颗粒、干刷白色飞白斑点、被橡皮擦抹过般的斑驳断线、纸面噪点以及模糊发虚的边缘。
>
> **关键清理与清晰度修复要求：**
> - 零粉笔质感、零干刷空洞、深色描边内部零白色飞白噪点、零纸纹杂色、零涂抹擦痕感、零模糊。
> - 将所有发虚带颗粒的线条替换为 **100% 实心、不透明、完全填满的深炭灰墨线（`#36333A`）**，从头到尾干净连贯。
> - 将所有斑驳带颗粒的颜色替换为 **100% 干净无瑕的纯平实心赛璐璐色块**（油漆桶般均匀干净，零纹理噪点、零水彩斑块），同时保持原本温柔柔和的低饱和粉彩色调：雾霾长春花蓝主发色（`#7882B4`）、柔天蓝内侧挑染（`#9DC4E6`）、干净暖奶白（`#FBF9F5`）蕾丝与衬衫、浅灰蓝云朵高光斑（`#A6B6E2`），以及边界锐利的双色微困半眯眼（暗灰蓝上半虹膜 + 柔天蓝下半弯月虹膜）。
> - **锐化并理清所有局部细节**：清晰规整的白色女仆发箍荷叶边波浪与折痕线；干净对称的深藏青领结与中心锐利明亮的天蓝菱形宝石；白色衬衫上工整清晰的竖暗纹与圆润深色小纽扣；干净的白色荷叶边袖口与深蓝袖口上的细腻金边；干净圆润的小馒头手；清晰斜短线腮红（`//`）与规整的粉色“o”嘴。
> - 纯净无瑕的实心 `#FFFFFF` 白底，仅限 1 位正对前方的单人角色，严禁文字、边框或水印。

### 6.2 第 2 轮三张精修变体追加段与成图 / Round 2 Variants & Outputs

#### 精修 1 · 硬边像素粗线 (`cand_r2_卡2精修1_硬边像素粗线.png`)
- **English Verbatim**：
  ```text
  LINEWORK VARIANT 1 (SOLID ALIASED PIXEL-INK): Render the thick outer contour as a 100% solid, fully opaque, crisp hard-edged pixel-stepped / un-antialiased coarse round ink brush line (like classic Japanese oekaki / MS-Paint solid marker sticker lineart — organic slightly jagged hard pixel edges with ZERO softness, ZERO chalky holes, and ZERO semi-transparent fuzz), paired with crisp thinner solid inner lines.
  ```
- **中文对照**：线稿变体 1（实心硬边像素墨线）：将粗外轮廓绘制为 100% 实心、完全不透明、带有硬边像素阶梯感与极轻微手绘不规则感（零柔边、零粉笔空洞、零半透明毛虚）的粗圆墨笔线，搭配干净更细的实心内线。
- **成图文件**：`cand_r2_卡2精修1_硬边像素粗线.png`

#### 精修 2 · 实心粗笔贴纸 (`cand_r2_卡2精修2_实心粗笔贴纸.png`)
- **English Verbatim**：
  ```text
  LINEWORK VARIANT 2 (CLEAN BOLD SOLID MARKER STICKER): Render the thick outer contour as a 100% solid, opaque, bold round ink marker line with subtle cozy hand-drawn warmth and crisp clean edges (no chalky roughness, no grainy speckles, no blur), paired with clean delicate thin inner lines — looking like a sharp high-resolution official Japanese acrylic charm / LINE sticker print.
  ```
- **中文对照**：线稿变体 2（干净实心粗马克笔贴纸）：将粗外轮廓绘制为 100% 实心不透明、线条饱满温暖且边缘极其利落干净的粗圆头墨水马克笔线（无粉笔粗糙感、无颗粒噪点、无模糊），搭配精致细腻的细内线，呈现高清官方日系亚克力挂件/聊天贴纸印刷质感。
- **成图文件**：`cand_r2_卡2精修2_实心粗笔贴纸.png`

#### 精修 3 · 超清锐利细节 (`cand_r2_卡2精修3_超清锐利细节.png`)
- **English Verbatim**：
  ```text
  LINEWORK VARIANT 3 (ULTRA-CRISP HIGH-DEFINITION CHIBI): Maximize sharpness and structural clarity on every detail while strictly keeping Image 1's exact cute sleepy face, proportions, and soft pastel palette. Use a bold, thick, 100% solid opaque outer silhouette outline contrasted with ultra-crisp, fine, precise dark inner lines so the ruffled maid headband, diamond bow gem, blouse pinstripes, buttons, gold cuff trim, hair locks, and eyes are razor-sharp and crystal clear.
  ```
- **中文对照**：线稿变体 3（超清高锐度 Q 版细节）：在严格保留图 1 可爱微困脸型、比例与柔和粉彩配色的前提下，最大化所有结构细节的锐度与清晰度；用粗实饱满的 100% 不透明外剪影线，对比极精细、精准锐利的深色内线，使女仆发箍荷叶边、领结菱形宝石、衬衫竖条纹、纽扣、袖口金边、发缕与双眸晶莹清晰。
- **成图文件**：`cand_r2_卡2精修3_超清锐利细节.png`


---

## 7. 第 3 轮：卡 1 与卡 2 新版（三处白里带淡粉 + 略深马卡龙浅饱和发色） / Round 3: Card 1 & Card 2 New Versions (Blush-Pink Accents & Macaron Hair)

> **日期 / Date**：2026-12-01  
> **参考图来源 / Sole Input Images**：均为自产原创图，零第三方垫图（Zero third-party references）  
> - **卡 1 新版唯一输入 (`Image 1`)**：`cand_卡1_标准贴纸.png`  
> - **卡 2 新版唯一输入 (`Image 1`)**：`cand_r2_卡2精修1_硬边像素粗线.png`  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 7.1 卡 2 新版 Prompt（中英文对照） / Card 2 New Version Prompt (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Slightly recolor the EXACT same chibi girl illustration from Image 1, keeping 100% of her exact face, proportions, pose, crisp solid dark charcoal-gray (#36333A) bold outlines, clean details, ahoge, single light-blue bow on the right, and pure solid #FFFFFF white background — ONLY applying these two subtle color adjustments:

1. DELICATE BLUSH-PINK TINTED WHITE ON THREE SPECIFIC AREAS:
- Recolor the entire ruffled maid headband on top of her head from plain white to a very delicate, subtle blush-pink tinted off-white (#FCEEF2 — mostly creamy white with a gentle soft pale sakura-pink tint, NOT heavy pink and NOT cold pure white), with soft dusty rose-gray (#D4C0C8) ruffle fold lines.
- Recolor the inner underside of BOTH her left and right drooping whale-fin ears from plain white to the EXACT same very delicate pale blush-pink tinted white (#FCEEF2), subtle and soft.
- Keep her front blouse and sleeve cuffs clean warm milk-white (#FBF9F5).

2. SLIGHTLY DEEPER MACARON PASTEL HAIR COLOR (STILL LOW-SATURATION):
- Make her blue wavy hair slightly deeper and richer in tone with a cozy macaron pastel feel — still soft, dusty, and low-saturation (never vivid or neon): shift main hair from pale periwinkle to a slightly richer muted macaron periwinkle-indigo (#616EA8), deeper shaded back hair (#4E5A90), soft muted macaron sky-blue inner hair streaks (#8DBCE2), and soft pale lavender-blue cloud-shaped flat highlight blobs (#9AAAD8).

STRICT CONSISTENCY LOCK:
- Keep 100% clean, spotless, solid opaque flat cel fills and crisp solid opaque dark charcoal outlines (ZERO chalky texture, ZERO crayon grain, ZERO blurriness).
- Pure spotless flat #FFFFFF white background, ONE single front-facing character ONLY, NO text, NO border frame, NO watermark.
```

#### 中文对照翻译 / Chinese Translation

> 对图 1 的 Q 版少女插画进行轻微调色，100% 保留她原本的脸型、比例、姿势、干净实心的深炭灰（`#36333A`）粗轮廓、清晰细节、呆毛、右侧单只浅蓝蝴蝶结以及纯白 `#FFFFFF` 背景——仅应用以下两处微妙色彩调整：
>
> **1. 三处指定区域调整为“白里带点淡粉”：**
> - 将头顶整个荷叶边女仆发箍由纯白改为非常细腻柔和的淡樱花粉白（`#FCEEF2`——以奶白为主、透出温柔淡樱花粉，不要浓粉也不要冷白），荷叶边折痕线使用柔和淡粉灰（`#D4C0C8`）。
> - 将左右两侧下垂鲸鱼鳍耳内侧由纯白改为完全一致的细腻白里带淡粉（`#FCEEF2`），自然柔和。
> - 前胸衬衫与袖口仍保持干净的暖奶白色（`#FBF9F5`）。
>
> **2. 发色调整为略深一档的柔和马卡龙粉彩（仍保持浅饱和度）：**
> - 让蓝色波浪长发色调略微加深、更有马卡龙柔和醇厚感——依然保持柔雾、浅饱和度（绝不鲜艳刺眼）：主发色由浅灰蓝调至略深一档的柔和马卡龙蓝紫（`#616EA8`），后发阴影为 `#4E5A90`，内侧挑染为柔马卡龙天蓝（`#8DBCE2`），头发云朵高光斑为柔浅薰衣草蓝（`#9AAAD8`）。
>
> **一致性锁定**：保持 100% 干净无瑕的实心平涂赛璐璐色块与锐利实心深炭灰轮廓（零粉笔灰质感、零蜡笔颗粒、零模糊）；纯平 `#FFFFFF` 白底，仅 1 位正对前方单人角色，无文字、边框或水印。

- **成图文件**：`cand_r3_卡2_新版_淡粉马卡龙.png`

### 7.2 卡 1 新版 Prompt（中英文对照） / Card 1 New Version Prompt (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Clean up, sharpen, and slightly recolor the EXACT same chibi girl illustration from Image 1, strictly preserving her exact cute face shape, wide round cheeks, sleepy half-lidded eyes, tiny round pink "o" mouth, double small sky-blue bows on both sides of the headband, curved ahoge, waving hair silhouette, and exact pose holding her tiny chubby hands up near her chest — while completely removing all chalky crayon grain and blurriness, and applying the exact clean crisp style and subtle color upgrades below:

1. COMPLETE CLEANUP & SOLID CRISP PIXEL-INK LINEWORK:
- ZERO chalky dust, ZERO crayon grain, ZERO dry-brush white speckles, ZERO paper texture, ZERO erased/faded patches, ZERO blurriness.
- Replace all fuzzy grainy strokes with 100% SOLID, OPAQUE, FULLY FILLED dark charcoal-gray ink outlines (#36333A): bold thick crisp solid outer contour with subtle organic hand-drawn pixel-ink charm (zero chalky holes, zero softness), paired with crisp thinner solid inner lines.
- Replace all patchy colors with 100% clean, spotless, solid opaque flat cel color fills; sharpen all local details cleanly (maid headband ruffles, both sky-blue bows, symmetrical dark-navy collar bow with sharp bright sky-blue diamond gem, neat blouse pinstripes and round buttons, ruffled cuffs with subtle gold trim, crisp two-tone eyes and pink blush lines).

2. DELICATE BLUSH-PINK TINTED WHITE ON THREE SPECIFIC AREAS:
- Color the entire ruffled maid headband on top of her head in a very delicate, subtle blush-pink tinted off-white (#FCEEF2 — mostly creamy white with a gentle soft pale sakura-pink tint, NOT heavy pink and NOT cold pure white), with soft dusty rose-gray (#D4C0C8) ruffle fold lines.
- Color the inner underside of BOTH her left and right drooping whale-fin ears in the EXACT same very delicate pale blush-pink tinted white (#FCEEF2), subtle and soft.
- Keep her front blouse and sleeve cuffs clean warm milk-white (#FBF9F5).

3. SLIGHTLY DEEPER MACARON PASTEL HAIR COLOR (STILL LOW-SATURATION):
- Make her blue wavy hair slightly deeper and richer in tone with a cozy macaron pastel feel — still soft, dusty, and low-saturation (never vivid or neon): muted macaron periwinkle-indigo main hair (#616EA8), deeper shaded back hair (#4E5A90), soft muted macaron sky-blue inner hair streaks (#8DBCE2), and clean pale lavender-blue cloud-shaped flat highlight blobs (#9AAAD8).

- Pure spotless solid #FFFFFF white background, ONE single front-facing character ONLY, NO text, NO border frame, NO watermark.
```

#### 中文对照翻译 / Chinese Translation

> 对图 1（第 1 轮卡 1）的 Q 版少女插画进行清理去噪、细节锐化与轻微调色：严格保留她原本可爱的脸型、圆润饱满的双颊、微困半眯眼、小小粉色“o”嘴、发箍双侧的小天蓝蝴蝶结、弯曲呆毛、波浪发丝轮廓以及双手举在胸前的原姿态——同时彻底消除所有蜡笔颗粒与模糊感，并应用以下清晰画风与细微配色升级：
>
> **1. 彻底清理与实心锐利像素墨线：**
> - 零粉笔灰、零蜡笔颗粒、零干刷白噪点、零纸纹、零擦痕斑驳、零模糊。
> - 将所有发虚颗粒线条替换为 100% 实心不透明的深炭灰墨线（`#36333A`）：粗实饱满且带一丝自然手作像素墨线感的外轮廓（零粉笔空洞、零虚边），搭配干净更细的实心内线。
> - 将斑驳色块替换为 100% 干净均匀的实心平涂赛璐璐色块，全面锐化局部细节（女仆发箍荷叶边、双侧天蓝蝴蝶结、对称深蓝领结与天蓝菱形宝石、工整衬衫竖纹与圆纽扣、带细腻金边的荷叶袖口、清晰双色眼眸与斜短线腮红）。
>
> **2. 三处指定区域“白里带点淡粉”**：头顶荷叶边发箍与左右两侧鲸鱼鳍耳内侧均采用 `#FCEEF2` 细腻淡樱花粉白（折痕 `#D4C0C8`）；前胸衬衫与袖口保持干净暖奶白（`#FBF9F5`）。
>
> **3. 略深一档的柔和马卡龙浅饱和发色**：主发色为柔和马卡龙蓝紫 `#616EA8`，阴影 `#4E5A90`，内侧挑染柔天蓝 `#8DBCE2`，云朵高光斑 `#9AAAD8`。纯平 `#FFFFFF` 白底，单人正对镜头，无文字、边框或水印。

- **成图文件**：`cand_r3_卡1_新版_淡粉马卡龙.png`


---

## 8. 第 4 轮：卡 1 微像素风梯度探索（不过度块化） / Round 4: Card 1 Subtle Pixel-Art Variants

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`cand_r3_卡1_新版_淡粉马卡龙.png`（第 3 轮自产原创图，零第三方垫图 / Self-generated Round 3 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`)

### 8.1 共用基础 Prompt（中英文对照） / Shared Base Prompt (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Redraw the EXACT same chibi girl illustration from Image 1, strictly preserving 100% of her exact cute round face shape, sleepy half-lidded eyes, tiny pink "o" mouth, curved ahoge, double sky-blue bows on both sides of the headband, pose holding her tiny chubby fists up near her chest/hair locks, AND strictly preserving the EXACT same colors: delicate pale blush-pink tinted white (#FCEEF2) ruffled maid headband and inner underside of both whale-fin ears, richer low-saturation macaron periwinkle-indigo hair (#616EA8) with soft sky-blue inner streaks (#8DBCE2) and cloud-shaped highlights, clean warm milk-white blouse/cuffs, dark navy collar bow with sharp sky-blue diamond gem, and pure solid #FFFFFF white background.

CRITICAL PIXEL-STYLE BOUNDARIES (KEEP IT CUTE, CRISP, NOT OVERDONE):
- Add a tasteful, crisp pixel-art / un-antialiased aliased edge feel WITHOUT becoming chunky, blocky, or blurry low-res 8-bit retro graphics.
- Keep ALL facial features, eyes, blush lines, bow gem, buttons, and ruffled headband details clearly legible, clean, and super cute.
- 100% SOLID, OPAQUE flat colors and 100% SOLID, OPAQUE dark charcoal-gray (#36333A) outlines — ZERO chalky grain, ZERO crayon dust, ZERO paper noise, ZERO messy checkerboard dithering, ZERO blurry anti-aliasing glow.
- Pure spotless flat #FFFFFF white background, ONE single front-facing character ONLY, NO text, NO border frame, NO watermark.
```

#### 中文对照翻译 / Chinese Translation

> 重绘与图 1（第 3 轮卡 1 新版）完全相同的 Q 版少女插画：100% 保留她原本可爱的圆润脸型、微困半眯眼、小小粉色“o”嘴、弯曲呆毛、发箍双侧小天蓝蝴蝶结、双手轻拎挑染发梢的可爱姿势，并严格锁定完全一致的配色——淡樱花粉白（`#FCEEF2`）荷叶边发箍与左右鲸鱼鳍耳内侧、柔和低饱和马卡龙蓝紫发色（`#616EA8`）配柔天蓝挑染（`#8DBCE2`）与云朵高光、干净暖奶白衬衫/袖口、深蓝领结配天蓝菱形宝石、纯白 `#FFFFFF` 背景。
>
> **像素风分寸感约束（保持可爱、清晰、绝不过度）：**
> - 增添有分寸感、锐利的像素风/无抗锯齿硬边质感，**不要**变成粗糙块状、大马赛克或模糊的低分辨率 8-bit 复古风。
> - 保持五官、眼睛、腮红、宝石、纽扣和发箍荷叶边细节清晰可辨、干净可爱。
> - 100% 实心不透明纯平填色与深炭灰（`#36333A`）描边——零粉笔颗粒、零蜡笔灰、零纸纹、零杂乱棋盘抖动网点、零柔光模糊。纯白底、单人正视图、无文字边框水印。

### 8.2 第 4 轮两张浓度变体追加段与成图 / Round 4 Intensity Variants & Outputs

#### 微像素 1 · 轻度硬边 (`cand_r4_卡1_微像素1_轻度硬边.png`)
- **English Verbatim**：
  ```text
  PIXEL INTENSITY 1 (SUBTLE FINE ALIASED PIXEL TOUCH ~30%): Keep high resolution and nearly all smooth cute shapes of Image 1, adding only a subtle, crisp, un-antialiased fine pixel-stepped hard edge along the thick dark charcoal outlines and color boundaries (like classic Japanese high-res oekaki / MS-Paint binary-pen sticker art cleanly scaled up with crisp pixel stairs on curves — clearly visible charming fine pixel crispness without breaking any curves into coarse blocks).
  ```
- **中文对照**：像素浓度 1（约 30% 轻度细微硬边像素感）：保持高解析度与图 1 绝大多数圆润可爱造型，仅在粗炭灰外轮廓与色块边界加入细腻、锐利、无抗锯齿的微像素阶梯硬边（类似经典高分辨率涂鸦板/二值笔贴纸，放大后曲线上带有恰到好处的微像素阶梯感而不断裂成粗方块）。
- **成图文件**：`cand_r4_卡1_微像素1_轻度硬边.png`

#### 微像素 2 · 精致像素 (`cand_r4_卡1_微像素2_精致像素.png`)
- **English Verbatim**：
  ```text
  PIXEL INTENSITY 2 (BALANCED MODERN HD PIXEL ART ~55%): Render in a polished modern high-definition pixel-art illustration style (resembling crisp 32-bit / modern indie-game HD desktop mascot pixel art at roughly a 200-240px effective pixel grid cleanly upscaled with razor-sharp nearest-neighbor square pixel steps). Every thick charcoal outline, cloud hair highlight, headband scallop, diamond bow gem, and eye edge has intentional, tidy, unmistakable crisp pixel-art clusters — noticeably pixel-styled yet refined, clean, and never overly blocky or messy.
  ```
- **中文对照**：像素浓度 2（约 55% 均衡现代高清像素风）：采用精致的现代高清像素插画风格（近似约 200~240px 有效像素网格、按最邻近方块像素锐利放大的 32-bit / 独立游戏高清桌宠像素质感）；每段粗炭灰轮廓、头发云朵高光、发箍荷叶边、领结菱形宝石与眼眸边缘都带有工整、明确、克制不过火的清晰像素颗粒阶梯。
- **成图文件**：`cand_r4_卡1_微像素2_精致像素.png`


---

## 9. 第 5 轮：精致像素风 · 10 种瘦脸/头身比变体抽卡 / Round 5: 10 Slimmer Face-Shape & Head-Proportion Variants (HD Pixel Style)

> **日期 / Date**：2026-12-01  
> **参考图 / Sole Input Image (`Image 1`)**：`cand_r4_卡1_微像素2_精致像素.png`（第 4 轮自产原创图，零第三方垫图 / Self-generated Round 4 asset, zero third-party references）  
> **模型与参数 / Model & Params**：内部图像模型 · 内部图像编辑接口 (`image[]`, `size=1024x1024`, `n=1`, 5 并发 / max 5 concurrent)

### 9.1 共用基础 Prompt（中英文对照） / Shared Base Prompt (Bilingual)

#### English Verbatim（实际调用原文 / Sent to Model）

```text
Redraw the EXACT same blue whale-maid chibi girl from Image 1 in the EXACT same polished modern HD pixel-art style (crisp 32-bit nearest-neighbor square pixel steps along solid opaque dark charcoal #36333A outlines, clean spotless flat cel colors, ZERO chalky dust, ZERO blurriness, ZERO chunky 8-bit blockiness), strictly keeping her EXACT colors and outfit details: delicate pale blush-pink tinted white (#FCEEF2) ruffled maid headband and inner underside of both drooping whale-fin ears, richer low-saturation macaron periwinkle-indigo wavy hair (#616EA8) with soft sky-blue inner streaks (#8DBCE2) and cloud highlights, curved ahoge, double sky-blue bows on both sides of the headband, white pin-tuck blouse with dark buttons, dark navy collar bow with sharp sky-blue diamond gem, navy sleeves with white ruffled cuffs and gold trim, cute tiny hands raised gently near her chest/hair locks, sleepy half-lidded two-tone blue eyes, pink diagonal blush lines, tiny pink "o" mouth, and pure spotless solid #FFFFFF white background.

CRITICAL CHANGE — REDESIGN ONLY HER FACE SHAPE & HEAD PROPORTION (LESS HUGE, LESS ROUND):
- In Image 1, her head is too oversized and her cheeks are too wide and puffy-round.
- Make her face noticeably slimmer, smaller, and more refined according to the specific face-shape variant below, while keeping her super cute, recognizable, and in the EXACT same crisp HD pixel-art style.
- ONE single character ONLY, pure solid #FFFFFF white background, NO text, NO labels, NO border frame, NO watermark.
```

#### 中文对照翻译 / Chinese Translation

> 以完全一致的现代高清精致像素画风（沿实心不透明深炭灰 `#36333A` 轮廓呈现锐利 32-bit 阶梯像素感，干净无瑕平涂赛璐璐色块，零粉笔灰、零模糊、零粗糙 8-bit 大方块）重绘图 1 的蓝发鲸鱼女仆 Q 版少女；严格保留完全相同的配色与服饰细节：淡樱花粉白（`#FCEEF2`）荷叶边发箍与左右鲸鱼鳍耳内侧、柔和低饱和马卡龙蓝紫波浪长发（`#616EA8`）配柔天蓝挑染（`#8DBCE2`）与云朵高光、弯曲呆毛、发箍双侧小天蓝蝴蝶结、白色风琴褶衬衫与深色纽扣、深蓝领结配天蓝菱形宝石、白荷叶袖口与金边、胸前轻拎发梢小手、微困半眯双色蓝眸、粉色斜腮红与小“o”嘴、纯白 `#FFFFFF` 背景。
>
> **关键修改——仅重塑脸型与头身比例（不再过大、不再过于圆胖）：**
> - 原图 1 头部偏大、双颊过宽偏圆润。
> - 依据以下具体脸型指令让她的脸庞明显更纤秀、小巧且精致，同时保留可爱辨识度与完全一致的精致像素画风。单人纯白底，无文字标签、边框或水印。

### 9.2 十种脸型变体 Prompt（中英文对照）与归档清单 / 10 Face Variants (Bilingual) & Outputs

1. **01 · 轻巧瓜子萌脸** (`r5_脸型10连抽/01_轻巧瓜子萌脸.png`)  
   - **EN**: `FACE SHAPE 01 (SOFT TAPERED MELON-SEED FACE): Slim down the wide puffy cheeks and give her a delicate, gently tapered melon-seed anime face with a neat soft-pointed chin. Slightly reduce overall head size (~10% smaller head) so her face looks petite, refined, and graceful instead of overly round.`
   - **ZH**: 柔和收瘦瓜子萌脸：削减宽圆鼓腮，塑成细腻柔和收尖的二次元瓜子脸与秀气微尖下巴，头部整体略缩小约 10%，显得小巧秀气而非过圆。
   - **文件**: `01_轻巧瓜子萌脸.png`

2. **02 · 微尖鹅蛋清秀脸** (`r5_脸型10连抽/02_微尖鹅蛋清秀脸.png`)  
   - **EN**: `FACE SHAPE 02 (DELICATE SLIM OVAL FACE): Reshape her face into a graceful, slightly elongated slim oval with smooth inward-curving jawline and a subtle narrow chin. Slightly smaller head proportion with clean balanced spacing around her sleepy eyes, giving a gentle, elegant, tidy cute look.`
   - **ZH**: 细腻微尖鹅蛋清秀脸：重塑为修长优雅的纤细鹅蛋脸，下颌线顺滑内收并带微窄小下巴，头比例略收小，眼周留白更均衡清秀。
   - **文件**: `02_微尖鹅蛋清秀脸.png`

3. **03 · 精致V尖小下巴** (`r5_脸型10连抽/03_精致V尖小下巴.png`)  
   - **EN**: `FACE SHAPE 03 (PETITE POINTED V-CHIN ANIME CHIBI): Give her a crisp, petite V-shaped anime jawline and dainty pointed chin (inspired by modern anime mobile-game chibi sprites), removing chubby cheek fullness completely so she looks stylish, slender-faced, and refined.`
   - **ZH**: 精致 V 尖小下巴：塑造干净利落的二次元 V 形小下颌与小巧尖下巴（近似现代二次元手游 Q 版立绘），完全去掉脸颊婴儿肥。
   - **文件**: `03_精致V尖小下巴.png`

4. **04 · 2.5头身轻盈小头** (`r5_脸型10连抽/04_2.5头身轻盈小头.png`)  
   - **EN**: `FACE SHAPE 04 (SLIMMER 2.5-HEAD BALANCED PROPORTION): Shrink overall head scale by ~15% into a lighter 2.5-head-tall chibi proportion, showing slightly more slender neck, shoulders, and maid blouse collar. Give her a neat, small, slim tapered face so the silhouette feels airy and balanced rather than top-heavy.`
   - **ZH**: 2.5 头身轻盈小头比例：头部整体缩小约 15% 至更轻盈均衡的 2.5 头身，稍多露出纤细脖颈与肩领，配小巧微收脸型，消除头重脚轻感。
   - **文件**: `04_2.5头身轻盈小头.png`

5. **05 · 3头身半Q精致少女** (`r5_脸型10连抽/05_3头身半Q精致少女.png`)  
   - **EN**: `FACE SHAPE 05 (SEMI-CHIBI 3-HEAD DELICATE GIRL FACE): Shift toward a refined 3-head-tall semi-chibi HD pixel-art RPG portrait proportion with a noticeably smaller, slender, youthful anime girl face, delicate tapered chin, slightly slimmer eyes, and graceful neck/shoulders — far less bulbous and much more polished.`
   - **ZH**: 3 头身半 Q 精致少女比例：向 3 头身半 Q 版高清像素 RPG 头像比例靠拢，脸型明显小巧修长、微尖下巴、眼型略秀长并呈现优雅肩颈。
   - **文件**: `05_3头身半Q精致少女.png`

6. **06 · 甜美小心形脸** (`r5_脸型10连抽/06_甜美小心形脸.png`)  
   - **EN**: `FACE SHAPE 06 (CUTE HEART-SHAPED PETITE FACE): Sculpt a charming petite heart-shaped face — gentle soft upper cheek curve tapering cleanly into a dainty small pointed chin, narrow jawline, and slightly reduced head width for a sweet, lively, non-puffy silhouette.`
   - **ZH**: 甜美小心形脸：上颊保留轻微柔和弧度并俐落收束成小巧尖下巴，收窄下颌线与头宽，轮廓甜美灵动而不显肿。
   - **文件**: `06_甜美小心形脸.png`

7. **07 · 清瘦窄脸贴颊版** (`r5_脸型10连抽/07_清瘦窄脸贴颊版.png`)  
   - **EN**: `FACE SHAPE 07 (SLENDER NARROW FACE FRAMED BY HAIR): Narrow the horizontal width of her face by ~20% into a slender, delicate narrow face, with her wavy blue side hair locks naturally hugging closer along her slim cheeks and narrow chin for a noticeably petite, dainty, slightly shy aesthetic.`
   - **ZH**: 清瘦窄脸贴颊版：脸部横向收窄约 20%，两侧蓝发自然贴近纤瘦脸颊与窄下巴修饰轮廓，气质更为文静纤细。
   - **文件**: `07_清瘦窄脸贴颊版.png`

8. **08 · 微收婴儿肥自然版** (`r5_脸型10连抽/08_微收婴儿肥自然版.png`)  
   - **EN**: `FACE SHAPE 08 (GENTLY SLIMMED NATURAL CHIN): Keep a subtle hint of softness while trimming away excess round chubbiness from both lower cheeks and defining a neat, tidy, gently rounded small chin (a natural middle-ground slimming — clearly less round and slightly smaller head than Image 1 without becoming sharp).`
   - **ZH**: 微收婴儿肥自然版：保留一丝柔和胶原感，温和削薄两颊下方多余圆鼓感并收出规整小下巴（居中自然瘦脸，不显尖锐）。
   - **文件**: `08_微收婴儿肥自然版.png`

9. **09 · 微侧显瘦灵动版** (`r5_脸型10连抽/09_微侧显瘦灵动版.png`)  
   - **EN**: `FACE SHAPE 09 (SUBTLE 3/4 SLIGHT-ANGLE SLIM FACE): Turn her head very slightly (~12 degrees three-quarter angle) while her eyes still look directly forward at the viewer, revealing a slender, neatly tapered anime cheek contour and dainty small chin with a slightly smaller head scale — naturally slimming and lively.`
   - **ZH**: 微侧显瘦灵动版：头部极轻微转动约 12°（目光依然正视前方），自然勾勒出纤秀收尖的侧腮与小下巴轮廓，头身略收小显灵动。
   - **文件**: `09_微侧显瘦灵动版.png`

10. **10 · 精致尖下巴酷萌版** (`r5_脸型10连抽/10_精致尖下巴酷萌版.png`)  
    - **EN**: `FACE SHAPE 10 (NEAT SHARP CHIN COOL-CUTE CHIBI): Give her a clean, crisp, dainty pointed anime chin, sleek slim jawline, slightly more compact head proportion, and slightly sleeker half-lidded eyes for a cool-cute, refined, composed maid-girl charm completely free of round puffiness.`
    - **ZH**: 精致尖下巴酷萌版：干净利落的二次元小尖下巴与修长下颌线，头部更紧致小巧、上眼睑略微修长，呈现清冷乖巧的酷萌质感。
    - **文件**: `10_精致尖下巴酷萌版.png`


---

## 10. 最终拍板定稿记录 / Final Approval Record

- **拍板时间 / Approved Date**：2026-12-01
- **选定版本 / Selected Variant**：第 5 轮 `09_微侧显瘦灵动版.png`
- **最终定稿文件 / Final Approved Asset**：[deepseek.png](../../../mascots-final/deepseek.png)
- **定稿用途 / Usage**：作为 **DeepSeek 娘** 最终吉祥物形象，并作为其余 4 位 AI 娘（Claude、GPT、千问、哈吉米/Gemini）生成时的**唯一样式/画风/比例参考图 (`Image 2`)**，确保五位角色画风 100% 统一且全链路自有原创零垫图。
