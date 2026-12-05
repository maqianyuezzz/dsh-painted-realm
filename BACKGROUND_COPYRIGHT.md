# 场景背景图 AI 原创创作版权留档（20 张现役背景全链路存证）

> **核心声明**：本开源项目（**DSH 画境 / `dsh-painted-realm`**）随包分发的全部 **20 张日/夜桌面场景背景图**（`plugin/assets/bg/anime/*.webp` 共 10 张 + `plugin/assets/bg/pixel/*.webp` 共 10 张），均由本项目作者独立构思构图与提示词、通过 AI 文生图从零生成，并仅基于**自身已生成的初代原图**完成 `3:2 → 16:9` 4K 扩图、局部修边与 WebP 体积优化。**全流程未采用任何第三方画师成品、网络素材或外部版权图片作为垫图/参考图**。

---

## 1. 创作工艺与版权链条说明（通俗概览）

为了让开源社区用户及版权审计方能够清晰核验每一张背景图的来龙去脉，20 张现役图的演进严格遵循以下可追溯的三步闭环：

1. **阶段一 · 从零文生图（Text-to-Image，2026-12-01 ~ 2026-12-02）**
   - 仅使用纯英文描述词（Prompt），要求画面**中心 60%–78% 保持干净透气的留白天空/渐变**，仅在底部与左右外缘点缀主题意象，**严禁出现人物、水印、边框与文字**；
   - 使用内部图像模型生成 `3:2` 横幅原图（`1536×1024`，千问插画沿用初代 `1440×960`）；
   - 这批 20 张原始图已完整固化在开源基线版本 **v1.0.0**（2026-12-03 发布）的 `plugin/assets/bg/` 中。
2. **阶段二 · 基于自身原图的 4K 16:9 扩图（Outpainting，2026-12-03）**
   - 为适配 16:9 全窗模式与 4K 显示器、防止两侧或顶部画面在全屏铺满时被过切，以上述 20 张 **v1.0.0 基线原图**作为输入，采用保守左右扩图指令扩展至 `3840×2160`（16:9）PNG；
   - 其中对构图要求极高的 `anime/qwen-dark`（窗棂贴边与中景展开）与 `pixel/deepseek-dark`（正圆月亮与静水波纹）执行了第 2 版专项修正。
3. **阶段三 · 局部修边与开源轻量封装（2026-12-03）**
   - 对 `anime/qwen-dark` 的 4K 水面倒影硬边做了局部柔和精修（2026-12-03）；
   - 将全部 20 张 `3840×2160` 4K 母图统一压缩为轻量 WebP（插画 `q=88`、像素 `q=92`，2026-12-03），成为当前现役版本 `plugin/assets/bg/*`。

---

## 2. 20 张现役背景图全链路指纹存证总表

> 表中哈希值为 SHA256 前 16 位索引；完整 64 位 SHA256 校验串见本节末尾折叠区。

| 现役文件（`plugin/assets/bg/`） | 主题 / 昼夜 | 初代文生图日期 & 批次 | 初代原图规格（v1.0.0 基线 SHA256 前 16 位） | 4K 母图大小（SHA256 前 16 位） | 现役 WebP 规格 & 大小（v1.1.0 现役 SHA256 前 16 位） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `anime/deepseek-light.webp` | 海屿 · 日间 | 2026-12-02 新版插画 | `1536×1024` / `126,510 B`（`b4b147cb3476d61a`） | `8,077,778 B`（`504c1a6250d3ca5e`） | `3840×2160` / `334,612 B`（`238030b9a5f53997`） |
| `anime/deepseek-dark.webp` | 海屿 · 夜间 | 2026-12-02 新版插画 | `1536×1024` / `221,076 B`（`d6d48ff1cdfd9c64`） | `9,955,294 B`（`9159383947d54a6c`） | `3840×2160` / `649,046 B`（`88c5d4209e7fb185`） |
| `anime/claude-light.webp` | 晨曦 · 日间 | 2026-12-02 新版插画 | `1536×1024` / `155,300 B`（`26d9270d23fd68a0`） | `8,469,778 B`（`874373f3ca380bb8`） | `3840×2160` / `475,270 B`（`85a8567a5d4def83`） |
| `anime/claude-dark.webp` | 晨曦 · 夜间 | 2026-12-02 新版插画 | `1536×1024` / `314,886 B`（`7b58fbb9f0f0be9d`） | `10,110,504 B`（`4b7ab80ea9af1dbf`） | `3840×2160` / `667,414 B`（`e88237dc1ae6e865`） |
| `anime/gpt-light.webp` | 云穹 · 日间 | 2026-12-02 新版插画 | `1536×1024` / `197,192 B`（`6c23e6df4c8a7474`） | `8,828,262 B`（`4cfcaa2d074582a0`） | `3840×2160` / `470,658 B`（`e2b7f2ef26fedf22`） |
| `anime/gpt-dark.webp` | 云穹 · 夜间 | 2026-12-02 新版插画 | `1536×1024` / `314,782 B`（`e977dbe0c6f28f59`） | `10,435,657 B`（`8798202dd9bb0ece`） | `3840×2160` / `690,680 B`（`5a64a78996deac4e`） |
| `anime/qwen-light.webp` | 青釉 · 日间 | 2026-12-01 初代插画 | `1440×960` / `151,186 B`（`b099547856353c1a`） | `8,803,181 B`（`b0a7f1c016b0ed42`） | `3840×2160` / `529,330 B`（`b20c9fdffbc9dbbf`） |
| `anime/qwen-dark.webp` | 青釉 · 夜间 | 2026-12-01 初代插画 | `1440×960` / `176,666 B`（`a7034ff061279703`） | `9,937,686 B`（`cd514decca53148a`） | `3840×2160` / `744,684 B`（`ab83f185ffb398d2`）* |
| `anime/gemini-light.webp` | 星穹 · 日间 | 2026-12-02 `v2` 定稿 | `1536×1024` / `138,220 B`（`9e27b47f017f0e2e`） | `7,368,740 B`（`f5716e507d3717f5`） | `3840×2160` / `267,388 B`（`aba1aa9d16f5d809`） |
| `anime/gemini-dark.webp` | 星穹 · 夜间 | 2026-12-02 `v2` 定稿 | `1536×1024` / `325,814 B`（`5b9eb454e1c52a4b`） | `10,133,438 B`（`aced0acb740ce079`） | `3840×2160` / `600,594 B`（`b652ab8f431e207f`） |
| `pixel/deepseek-light.webp` | 海屿 · 日间 | 2026-12-01 初代像素 | `1536×1024` / `59,040 B`（`d8d2372ed7d28d13`） | `6,044,531 B`（`76d9b114f0b37f83`） | `3840×2160` / `309,748 B`（`dd9928b7a62d6354`） |
| `pixel/deepseek-dark.webp` | 海屿 · 夜间 | 2026-12-01 初代像素 | `1536×1024` / `87,648 B`（`58de80c5c0b2d973`） | `6,703,008 B`（`45e80a13fb4bcb2f`） | `3840×2160` / `425,402 B`（`10196e90d7d62ee4`） |
| `pixel/claude-light.webp` | 晨曦 · 日间 | 2026-12-01 初代像素 | `1536×1024` / `80,960 B`（`084f488cd5b9438a`） | `7,023,468 B`（`646de1a707737d7d`） | `3840×2160` / `403,460 B`（`fa63c06fba715410`） |
| `pixel/claude-dark.webp` | 晨曦 · 夜间 | 2026-12-01 初代像素 | `1536×1024` / `63,718 B`（`93eccec8ea98df89`） | `6,494,280 B`（`d44817c5e7db746d`） | `3840×2160` / `334,078 B`（`b28be4442a2dbcd9`） |
| `pixel/gpt-light.webp` | 云穹 · 日间 | 2026-12-01 初代像素 | `1536×1024` / `74,690 B`（`850f47e0fa63b56c`） | `6,405,267 B`（`58e44abf877a7aed`） | `3840×2160` / `375,104 B`（`1f4cca62af6d7d99`） |
| `pixel/gpt-dark.webp` | 云穹 · 夜间 | 2026-12-01 初代像素 | `1536×1024` / `74,882 B`（`b35ca1a69cf3713f`） | `7,248,900 B`（`5eb56517a3b21cf2`） | `3840×2160` / `409,020 B`（`c3e4c54f11d871e9`） |
| `pixel/qwen-light.webp` | 青釉 · 日间 | 2026-12-01 初代像素 | `1536×1024` / `130,352 B`（`f6557f8a9f35897d`） | `8,431,374 B`（`1bad002363c60b24`） | `3840×2160` / `597,558 B`（`1bc8bd0282e4f6e1`） |
| `pixel/qwen-dark.webp` | 青釉 · 夜间 | 2026-12-01 初代像素 | `1536×1024` / `73,612 B`（`32a61ca958a49c67`） | `7,038,984 B`（`09d32838e9c8845c`） | `3840×2160` / `359,452 B`（`93212186f0c29bdf`） |
| `pixel/gemini-light.webp` | 星穹 · 日间 | 2026-12-01 初代像素 | `1536×1024` / `61,798 B`（`f0dd4d492799dc66`） | `6,668,053 B`（`a10853b69ce2a662`） | `3840×2160` / `300,316 B`（`1efe38505379de9c`） |
| `pixel/gemini-dark.webp` | 星穹 · 夜间 | 2026-12-01 初代像素 | `1536×1024` / `118,544 B`（`195d8461d2fb630b`） | `8,913,511 B`（`d4fa06c52fb18cdd`） | `3840×2160` / `637,174 B`（`feb278784d9d5e24`） |

> \* `anime/qwen-dark.webp` 在 4K 第 2 版扩图后，额外经历了一次局部水面倒影硬边柔化精修（2026-12-03），随后压为现役 WebP。

<details>
<summary>展开查看 20 张背景图三阶段完整 64 位 SHA256 指纹（用于程序化核验）</summary>

格式：`相对路径 | 3:2初代SHA256 | 4K_PNG_SHA256 | 现役WebP_SHA256`

```text
anime/claude-dark.webp    | 7b58fbb9f0f0be9dfe083b140ddadc3fc79e418511987786e237eb115a5dc573 | 4b7ab80ea9af1dbff871328a5a173b6457aab2220fbbb55693a1d945991ad85e | e88237dc1ae6e865c0a66c93f43c2b47782b2e04b5040063e44a0c63beeadb5a
anime/claude-light.webp   | 26d9270d23fd68a00d37c69e582bc837cb3d52510bfddc62793eba5ee360eb87 | 874373f3ca380bb88f928bfb403e6b04650362eab3cd895e456ec8d164a15035 | 85a8567a5d4def8323768d1e53c20c6345c46ea8f97ee8633d3d378d7190316a
anime/deepseek-dark.webp  | d6d48ff1cdfd9c64e660fc6f6c82ff2f4b21b235ff25eb892ee09e5a16dd95b5 | 9159383947d54a6cd5c116c5bf0a9ba4a959014965cbb60362358f984a91853d | 88c5d4209e7fb185cd307a1a77b55ccbbf8dd6a6082390cacad512f04798689c
anime/deepseek-light.webp | b4b147cb3476d61a06d9c1a7f107be5f77682afd526a9964cf6f75cb89a126a5 | 504c1a6250d3ca5e5cce88efc856fd9588d147593babc3666f0acc94ec05265b | 238030b9a5f539972df0ad4e69fbbde7fa00b81d5b39f22da571fb84136a2af3
anime/gemini-dark.webp    | 5b9eb454e1c52a4b346faffa6f0a6cd9d293f558f7e2ff0f0acbb2ece52f7ef9 | aced0acb740ce07945215e205abd2dd8114b6bdc5e7fb16b9961551f9ebf0487 | b652ab8f431e207f198de1c7b04ce797b4735ea537f5620057ff15df8a20f442
anime/gemini-light.webp   | 9e27b47f017f0e2e6e950b6a4cfba840a77b1168e790a0588304e91086340f4f | f5716e507d3717f579325c3f3d9c3971c17e2d4820ba7ac0f7b157cb364a80c5 | aba1aa9d16f5d8090ed2cbfda85caa83bad08d2e8f517cde98c12e14a2862036
anime/gpt-dark.webp       | e977dbe0c6f28f59655a29b49690f1320d12d73dab93ea8f50f02171a6ee668d | 8798202dd9bb0ece7775f0bea1d5f84c5e8168ab4cfd7abfec89b6eb4a467d16 | 5a64a78996deac4ecd27553baa5ea5b241f2d82e6e4db85e0b2500447d5dfc8c
anime/gpt-light.webp      | 6c23e6df4c8a74740f6cc0fccc1ebc43267ed52912b3606830e62ef687f28109 | 4cfcaa2d074582a0781a5381d09874209d8d4c73a8290451b8651e59bb71661a | e2b7f2ef26fedf22d2322b12a7cd92a67345f87ab206fcb2671d1090612589c0
anime/qwen-dark.webp      | a7034ff0612797032a3b078084565307337729660a8fa0324c1e677c181a431f | cd514decca53148ae4d073eb60a694b8eda31eb29284264017140de6b145b755 | ab83f185ffb398d267d718663e2f54d4276570384874ea00037aed715ecf0f69
anime/qwen-light.webp     | b099547856353c1adc619b88ab4bf88947573382a852ed00c3ac786f8d421bec | b0a7f1c016b0ed42659ae4d16704dd522772a2fe6b44ead8d3de481d39506c05 | b20c9fdffbc9dbbfb2e02b3e722a51db9f634af3a36b563b1ed564c7e91aebeb
pixel/claude-dark.webp    | 93eccec8ea98df89e730ca2d46a898ca9deff3cc30165fa5d3b1332f291495cf | d44817c5e7db746d269f6fd289b41db08ae5fce535a43aeeede461ab28ca1720 | b28be4442a2dbcd986d2ead5d5bd33a0a4846ce90960599b9f2c1a7a3cbca8d6
pixel/claude-light.webp   | 084f488cd5b9438aa7aea1511c2d5cb87d7665af0496e5bb389e55a53b192b00 | 646de1a707737d7dad456ba5878f680e4841c104cb7d5de0ea55064adaa4cce2 | fa63c06fba715410f3c653fa8653c52f609e857e183a97f5d2ad23378cedf0bb
pixel/deepseek-dark.webp  | 58de80c5c0b2d973af638dd1bf431232e03e305fe90220f560b1b48dd36a1bf6 | 45e80a13fb4bcb2f86a4c0b2022256c3766ac5032d2ebbb3f8d3c04de90a2a76 | 10196e90d7d62ee438a5666964b3a926ee6e9e3654fef75207e432f77cd11c29
pixel/deepseek-light.webp | d8d2372ed7d28d1392bc8cfb8b5bcaaf6742594134c82e4cf1cf724acad2075d | 76d9b114f0b37f83c32f2b9e839c4523e239a5933f0ce162d88d353f3f665113 | dd9928b7a62d63541114e38e309c23ce6a33c618cd70d600a0c7643aacfedccd
pixel/gemini-dark.webp    | 195d8461d2fb630b7e24bdba2827d61b30c83279ccd9eb3f536ef8d8fca328dc | d4fa06c52fb18cdd59794022ddadfc56f86733efa49e474d540bb103f9737dc4 | feb278784d9d5e242f55bd6756c9c1b330c6aa03015f83e37ae3a381f473a88b
pixel/gemini-light.webp   | f0dd4d492799dc6698b0202be98aee70033aed66e1154561872d5dc44b44fcd0 | a10853b69ce2a662080bb2be2062410a25aa31b3a3a1c797f8b89ba0fa87a6cf | 1efe38505379de9cba409f3ef44e5c344ce6d26b62311fb91e67a50309305ea9
pixel/gpt-dark.webp       | b35ca1a69cf3713f893e68b9e9a937adcf6e5a3116489ca64380b95f2cf35254 | 5eb56517a3b21cf2e0342045281001fe9d89c6ec7911aeab4a2b8751abe78c32 | c3e4c54f11d871e96cf4e857d0bcbc96a5680831dc52769a122b47152eb6ae4e
pixel/gpt-light.webp      | 850f47e0fa63b56c0580e18259ce68c6069081e20cd3c1ba8f18a5c83284bf15 | 58e44abf877a7aedf8f8313bb285f901785ad8cb44688efa9edc43733d5fd016 | 1f4cca62af6d7d99c4ee40f498043dadb12c94497869ef7773a29980d196cc38
pixel/qwen-dark.webp      | 32a61ca958a49c6757803e28eaa355c3169f8017d1f7554a73753969c5d9ccd3 | 09d32838e9c8845c9b2285845f517730df10ea7179381492053eec7494066d77 | 93212186f0c29bdf1f7914e8d033aa4f43c9425798425cbbc0015542de5ade15
pixel/qwen-light.webp     | f6557f8a9f35897d91fabce7567a0c767e156cf4301bdc83d174a816e0b10bc8 | 1bad002363c60b24645b874dc2e972568cff86bc761ec7ab19397ae96fe6367c | 1bc8bd0282e4f6e1118f3f0b42acd8d54f113716d35c5e402433c6b4ab85ed52
```

</details>

---

## 3. 第一阶段：最初文生图完整提示词档案（Text-to-Image，零垫图）

以下忠实收录生成上述 20 张 `3:2` 初代原图时，实际传入生图接口的完整英文提示词原文与核心中文画面要素。

### 3.1 二次元插画 `anime` · DeepSeek / Claude / GPT（6 张）

- **生成日期**：2026-12-02 · 模型：内部图像模型 · 输出：`1536×1024`
- **拼接公式**：`COMMON_STYLE + " " + 对应场景提示词`

#### 共用画风与留白前缀（`COMMON_STYLE`）
> 中文要素：日系赛璐璐水彩风景插画，高空气感与透明光线；中心 60% 保持开阔干净确保前景文字清晰可读；严禁两侧花框、人物与水印。

```text
Japanese anime scenic background illustration, Kyoto Animation and Makoto Shinkai atmospheric cel-shaded watercolor aesthetic, high-precision clean linework, luminous translucent sky and soft air perspective, leave the center 60% of the canvas open, airy, calm, and uncluttered for UI text readability, STRICTLY NO flowers framing the left or right sides, NO floral borders, NO characters or people, NO text or watermarks.
```

#### 分主题场景词
1. **`anime/deepseek-light.webp`（海屿 · 日间）** — 低饱和雾蓝天空之镜海平面、左远岬极简灯塔、右侧天际漂浮半透明光影天空鲸
   ```text
   Matte misty desaturated dusty slate-blue sky and calm shallow mirror-like ocean horizon (sky-mirror Salar aesthetic), soft white fluffy anime clouds reflected cleanly in crystal shallow water at the bottom, a minimalist white seaside lighthouse on a distant quiet left cape, a translucent ethereal glowing sky-whale silhouette gliding gently among distant clouds on the far right, a small matte pale oat-beige sandbar subtly curving at the bottom-left edge, serene refined low-saturation matte-blue palette.
   ```
2. **`anime/deepseek-dark.webp`（海屿 · 夜间）** — 暮夜雾蓝静海倒映繁星、左侧灯塔投射暖琥珀光柱、微弱蓝光潮汐与天际鲸影
   ```text
   Deep matte slate-blue twilight sky-mirror ocean, delicate stars reflected on still shallow glassy water at the bottom, a distant minimalist white lighthouse on the far left casting a gentle warm amber light beam across the quiet sea, subtle soft bioluminescent pale-blue tide ripples along the bottom shoreline, an ethereal luminous pale-blue sky-whale silhouette drifting across distant night clouds on the far right, tranquil refined desaturated matte night anime illustration.
   ```
3. **`anime/claude-light.webp`（晨曦 · 日间）** — 晨雾云海之上的象牙白玉与拉丝金悬浮圣殿露台、右上金色星盘日晷与丁达尔晨光
   ```text
   Ethereal anime fantasy floating marble sanctuary terrace high above a vast sea of warm sunlit morning clouds, slender ivory-white and brushed-gold arched colonnades gracefully framing only the far left and far right edges, a colossal delicate openwork golden astrolabe sundial ring faintly glowing in the upper-right bright morning sky, warm amber god-rays streaming gently across an open luminous ivory-peach center sky, polished sunlit marble steps along the bottom edge, ZERO flowers anywhere.
   ```
4. **`anime/claude-dark.webp`（晨曦 · 夜间）** — 月色云海上的暗象牙黄金圣殿露台、暖金灯笼光晕与深棕夜空金色星盘
   ```text
   Serene anime night floating golden sanctuary terrace above moonlit dusk clouds, slender dark-ivory and warm-gold arched colonnades on the far left and far right edges illuminated by floating golden ember lanterns and soft warm candlelight, a delicate luminous gold astrolabe ring in the upper-right deep warm-espresso starlit sky, warm amber reflection on dark marble steps at the bottom edge, open uncluttered center sky, ZERO flowers anywhere.
   ```
5. **`anime/gpt-light.webp`（云穹 · 日间）** — 纯净银白与冰铂金月相圣殿、底部冰镜湖倒映右上银白月环、严格禁用紫色系
   ```text
   Pure silver-white and icy-platinum anime fantasy crystalline lunar sanctuary floating above bright mist clouds, a glassy frozen mirror lake at the bottom reflecting an enormous pale silver moon-halo in the upper-right sky, slender gothic silver-white cathedral spires gracefully framing only the far left and far right edges, delicate translucent ice-crystal prisms subtly emerging near the bottom corners, strictly ZERO purple, violet, or magenta tones, ultra-clean minimalist silver-white and cool platinum aesthetic, ZERO flowers.
   ```
6. **`anime/gpt-dark.webp`（云穹 · 夜间）** — 黑曜银白月圣殿夜景、右上几何铂金环银月倒映冰镜湖面、严格禁用紫色系
   ```text
   Pure obsidian-silver and cool platinum night crystal lunar sanctuary, an immense luminous silver full moon with thin geometric platinum rings in the upper-right sky reflected in a dark frozen mirror lake below, distant gothic silver-white cathedral spires on the far left and right edges, subtle glowing cool ice crystals along the bottom edge, strictly ZERO purple, violet, or magenta tones, serene cool silver-monochrome anime night illustration, ZERO flowers.
   ```

---

### 3.2 二次元插画 `anime` · 千问 Qwen（2 张，沿用初代精绘版）

- **生成日期**：2026-12-01 · 模型：内部图像模型 · 生成原尺寸：`1440×960`
- **拼接公式**：`COMMON_RULES + "\n" + 对应场景提示词`

#### 共用画风与构图前缀（`COMMON_RULES`）
> 中文要素：专为桌面应用 UI 背景设计，上方 62% 及中心留出柔和雾面留白，景物集中于下方 32% 与左右边角，无角色、无暗角边框。

```text
Designed strictly as a clean desktop app UI background wallpaper.
COMPOSITION RULES (CRITICAL):
- The upper 62% and central canvas area MUST remain very open, airy, smooth, uncluttered soft sky or mist gradient space so foreground app text stays effortlessly readable.
- Concentrate ALL detailed scenery and architectural elements cleanly in the bottom 32% foreground and outer left/right edges.
- NO characters, NO people, NO girls, NO animals, NO creatures, NO text, NO watermark, NO logos, NO UI widgets, NO dark vignette border frame.
ART STYLE:
- High-end Japanese anime background illustration art, delicate watercolor and Makoto Shinkai / Genshin Impact lighting aesthetics, refined painterly brushwork, luminous soft atmosphere.
```

#### 分场景词
1. **`anime/qwen-light.webp`（青釉 · 日间）** — 宣纸暖底青花山水亭窗、江南雕花木窗框、金骨青花折扇与远方乌篷船
   ```text
   SCENE: Misty Blue-and-White Porcelain Courtyard Pavilion (Daylight).
   - Upper 62% open space: warm textured rice-paper cream and soft misty pale blue-gray wash (#FAF8F2).
   - Bottom 32% & edges: refined Chinese ink-and-blue-porcelain landscape, delicate carved Jiangnan lattice window frames peeking gracefully at the far left and right edges with subtle gold filigree trim, tranquil misty ink mountains across calm water, a half-open blue-and-white porcelain folding fan with gold ribs resting on the lower terrace edge, and a graceful distant wooden canopy boat in mist.
   ```
2. **`anime/qwen-dark.webp`（青釉 · 夜间）** — 深靛水乡夜色、左右木格花窗悬金色流苏灯笼、水面映暖灯涟漪与折扇剪影
   ```text
   SCENE: Night-Moored Golden-Lantern Painted Boat & Ink Courtyard (Night).
   - Upper 62% open sky: deep indigo-ink night sky (#0F1524) with faint silver clouds and delicate stars.
   - Bottom 32% & edges: poetic Chinese Jiangnan water-town night view, carved dark-indigo lattice window frames at left and right edges with warm glowing golden silk tassel lanterns hanging softly, calm dark water reflecting shimmering warm lantern ripples, distant ink mountains, and a subtle gold-ribbed blue porcelain fan silhouette.
   ```

---

### 3.3 二次元插画 `anime` · 哈吉米 Gemini（2 张，`v2` 紫樱浮岛定稿版）

- **生成日期**：2026-12-02 · 模型：内部图像模型 · 输出：`1536×1024`（完整独立提示词，无需拼接前缀）

1. **`anime/gemini-light.webp`（星穹 · 日间，定稿自 `v2`）** — 紫水晶与蔷薇石英浮空天岛、银白星瀑与淡粉紫香槟金星尘缎带
   ```text
   Dreamy luminous Japanese anime fantasy sky UI wallpaper, painterly soft brushstrokes. Floating amethyst and rose-quartz sky islands along the left and right far horizon, cascading silver-white starlight waterfalls, delicate iridescent stardust ribbons in pastel violet (#E9DCFF), blossom pink (#F8C2E4) and champagne gold (#F5D080). STRICTLY NO cold blue sky. Keep the central 60% wide, soft, bright milky-lavender sky completely uncluttered. NO flower borders on the sides, NO characters, NO text.
   ```
2. **`anime/gemini-dark.webp`（星穹 · 夜间，定稿自 `v2`）** — 深邃皇家紫罗兰天穹、左右发光紫晶浮岛与粉金双色斜掠流星雨
   ```text
   Dreamy dark fantasy anime night sky UI wallpaper, vivid cosmic light. Floating glowing amethyst sky islands on the left and right distant edges, radiant magenta-pink and warm gold shooting stars streaking diagonally across deep royal violet (#150C2B) and twilight plum (#311B5E) heavens. STRICTLY NO navy blue tone. Keep center 60% calm dark plum-violet starfield for sharp white text legibility. NO flowers framing sides, NO characters, NO text.
   ```

---

### 3.4 诗意像素 `pixel` · 全部 5 主题昼夜（10 张）

- **生成日期**：2026-12-01 · 模型：内部图像模型 · 输出：`1536×1024`
- **拼接公式**：`STYLE_BASES["pixel"] + " " + THEME_PROMPTS[主题][昼夜] + " " + NEGATIVE_AND_COMPOSITION_RULE`

#### 共用画风前缀（`STYLE_BASES["pixel"]`）
> 中文要素：32-bit 诗意现代精致像素风景画，清晰干净的像素簇，上方 78% 为柔和低对比留白渐变天空，建筑与地平线轮廓仅点缀在底部 18%。

```text
Poetic modern 32-bit fine pixel art landscape inspired by atmospheric pixel masters, crisp clean intentional pixel clusters, serene low-contrast painterly sky gradient occupying the top 78% as calm breathing space, delicate miniature architectural/natural horizon silhouette along the bottom 18% only.
```

#### 共用构图与负面后缀（`NEGATIVE_AND_COMPOSITION_RULE`）
> 中文要素：宽幅 3:2 桌面应用壁纸，中心及中上部 68%–75% 保留纯净呼吸感负空间，景物限于底边 20% 与角落；严禁人物、人脸、文字、logo、水印、边框与杂物。

```text
wide 3:2 desktop application wallpaper background, 68% to 75% calm uncluttered breathing negative space across the entire center and upper-center reserved for clean UI text and floating cards, artistic focal elements gracefully placed only along the bottom 20% edge and outer corners; strictly NO people, NO anime characters, NO faces, NO text, NO letters, NO numbers, NO logos, NO watermarks, NO borders, NO frames, NO cluttered props like umbrellas, furniture, or vases.
```

#### 10 张主题场景词（`THEME_PROMPTS`）
1. **`pixel/deepseek-light.webp`（海屿 · 日间）** — 晴蓝海雾与浪花白，底部海岸地平线、远景微缩鲸尾剪影与灯塔微光
   ```text
   Luminous sea-mist azure and crisp cloud white palette (#F2F8FF base, #7FC8F0 seafoam sky blue, #4A90D9 ocean cerulean accents). Imagery: serene coastal horizon haze, gentle ocean tide ripples, a faint poetic distant whale tail fin silhouette and tiny faraway lighthouse gleam along the lower edge.
   ```
2. **`pixel/deepseek-dark.webp`（海屿 · 夜间）** — 午夜深海蓝，底部微弱荧光蓝雾海浪与静夜水面远星倒影
   ```text
   Deep midnight sapphire ocean palette (#0D1629 base, #162B52 deep sea indigo, #7FC8F0 moonlit cyan glow). Imagery: calm moonlit deep-sea tide swells along the bottom margin, subtle bioluminescent sea mist, faint distant starlight reflections on tranquil night water.
   ```
3. **`pixel/claude-light.webp`（晨曦 · 日间）** — 暖象牙羊皮纸与杏金晨晖，外缘新古典神殿拱门剪影与柔光束
   ```text
   Warm ivory parchment and champagne apricot gold palette (#FBF6EE base, #F4E4CE alabaster warmth, #E8A862 amber sunlight, #D46D31 terracotta gold whisper). Imagery: soft dawn solar halo, whisper-quiet neoclassical temple arch silhouette and warm sunbeams along the outer edges.
   ```
4. **`pixel/claude-dark.webp`（晨曦 · 夜间）** — 深浓缩黑曜暖棕与炭火余烬金，角落列柱暗影与漂浮金星微尘
   ```text
   Deep espresso obsidian and warm burnished amber gold palette (#191310 base, #2B1E17 warm umber, #F09A56 ember gold glow). Imagery: quiet candlelit golden sanctuary dusk, subtle classical colonnade shadow along the bottom corners, warm floating ember motes in calm dark air.
   ```
5. **`pixel/gpt-light.webp`（云穹 · 日间）** — 纯净冰雪白与冷铂银，冰晶棱镜与下缘抽象白银龙翼轮廓，禁用紫系
   ```text
   Pure glacial snow-white and cool platinum silver palette (#F9FBFD base, #E8EEF6 ice mist, #B8C7DC cool steel-platinum accents). STRICTLY NO PURPLE, NO VIOLET, NO LAVENDER. Imagery: pristine cloud-top silver sanctuary, faceted ice-crystal prisms and abstract soaring white-silver dragon wing contours gracefully tucked into the lower edges.
   ```
6. **`pixel/gpt-dark.webp`（云穹 · 夜间）** — 黑曜板岩黑与冷月银，铂金月蚀光环与下角锐利银晶、飞龙翼剪影，禁用紫系
   ```text
   Obsidian slate black and crisp moonlight sterling silver palette (#0D1017 base, #1A2233 cold charcoal, #DCE6F5 pure silver-white highlights). STRICTLY NO PURPLE, NO VIOLET, NO LAVENDER. Imagery: celestial platinum eclipse halo, sharp minimalist silver prism facets and subtle soaring dragon wing silhouettes along the bottom corners.
   ```
7. **`pixel/qwen-light.webp`（青釉 · 日间）** — 宣纸白与宋瓷钴蓝、金缮微金，底部 18% 江南淡墨远山、月门与远亭剪影
   ```text
   Warm rice-paper cream and Song-dynasty Jingdezhen porcelain cobalt blue with delicate antique gold palette (#FAF8F2 rice-paper base, #3457B2 cobalt blue ink, #C99A49 subtle kintsugi gold leaf). Imagery: misty Jiangnan distant mountain ridges in pale ink wash along the bottom 18%, a whisper-thin moon-gate arc and poetic distant pavilion silhouette.
   ```
8. **`pixel/qwen-dark.webp`（青釉 · 夜间）** — 深夜墨靛与灯笼暖金，夜江远山剪影与黑水暖灯倒影
   ```text
   Deep nocturnal ink-indigo and warm lantern gold palette (#0F1524 night indigo base, #1E2C52 porcelain blue, #E5B862 warm golden lantern glow). Imagery: tranquil night river and misty Song-style mountain silhouettes along the bottom horizon, delicate golden lantern light reflections on dark water.
   ```
9. **`pixel/gemini-light.webp`（星穹 · 日间）** — 淡薰衣草白与暮紫，琥珀金与樱粉极光带绕边漂浮、微弱四角星芒
   ```text
   Airy lavender-mist white and dreamy twilight periwinkle violet palette (#F8F6FF base, #9D82F6 soft violet, subtle dual accents of #F5BF58 amber gold and #F07CB8 sakura rose aurora). Imagery: ethereal twin-star orbital aurora ribbons along the bottom and outer corners, delicate four-point stardust sparkles in a calm luminous sky.
   ```
10. **`pixel/gemini-dark.webp`（星穹 · 夜间）** — 深空靛紫星穹，双轨极光星云带沿底边舒展与点点四角星光
    ```text
    Deep cosmic indigo-violet night sky palette (#120E24 base, #22174A nebula indigo, #B57AF8 aurora violet, with delicate twin starlight accents in #F5BF58 amber gold and #F07CB8 rose pink). Imagery: sweeping twin-orbit aurora nebula ribbon along the bottom edge, crisp tiny four-point star glints.
    ```

---

## 4. 第二阶段：4K（3840×2160）16:9 扩图与精修提示词档案

- **处理日期**：2026-12-03 · **输入源**：阶段一产出的 20 张 `3:2` 自身原图 · **模型**：内部图像模型 · **输出规格**：`3840×2160` PNG（随后压为现役 WebP）。

### 4.1 插画标准保守扩图提示词（适用 `anime` 9 张基准版）
> 适用：`claude-{light,dark}`、`deepseek-{light,dark}`、`gemini-{light,dark}`、`gpt-{light,dark}`、`qwen-light`。要求仅向左右各扩出窄条自然衔接景色，中央原画占 `84.375%` 宽度、上下完全不裁切、不改动原画光影笔触。

```text
Edit the supplied original image conservatively. Expand its 3:2 canvas to 16:9 by adding a narrow strip of scenery on the LEFT and RIGHT only. Keep the complete original image centered, occupying 84.375 percent of the final width and the entire final height. Do not crop any existing content at top or bottom. Keep all original objects in exactly the same relative positions within the original area, including the horizon, buildings, moon or sun, clouds, mountains, water and reflections. Add only a natural quiet continuation of the adjacent scenery at the sides.
The original image is the final approved artwork, not a loose reference. Preserve its exact existing colors, subdued contrast, exposure, softness or crispness, lighting, mood, details and composition. Do not enhance, recolor, sharpen, increase saturation or contrast, add dramatic lighting, add new clouds or stars in the original area, enlarge subjects, move the horizon, or reinterpret any part of the original. Preserve the exact existing anime background illustration style, brushwork, linework and level of detail. Do not restyle or make it photorealistic.
This is a minimal outpainting task, not an artistic regeneration. Output 3840x2160 PNG, with faithful resolution enhancement only where necessary and no invented details inside the existing artwork. No text, watermarks, new focal objects, duplicated objects or mirrored scenery.
```

### 4.2 像素标准保守扩图提示词（适用 `pixel` 9 张基准版）
> 适用：`claude-{light,dark}`、`deepseek-light`、`gemini-{light,dark}`、`gpt-{light,dark}`、`qwen-{light,dark}`。要求严格保持像素块锐度、像素粒度与限色调色板，禁止平滑涂抹或写实化。

```text
Edit the supplied original image conservatively. Expand its 3:2 canvas to 16:9 by adding a narrow strip of scenery on the LEFT and RIGHT only. Keep the complete original image centered, occupying 84.375 percent of the final width and the entire final height. Do not crop any existing content at top or bottom. Keep all original objects in exactly the same relative positions within the original area, including the horizon, buildings, moon or sun, clouds, mountains, water and reflections. Add only a natural quiet continuation of the adjacent scenery at the sides.
The original image is the final approved artwork, not a loose reference. Preserve its exact existing colors, subdued contrast, exposure, softness or crispness, lighting, mood, details and composition. Do not enhance, recolor, sharpen, increase saturation or contrast, add dramatic lighting, add new clouds or stars in the original area, enlarge subjects, move the horizon, or reinterpret any part of the original. Preserve the exact existing pixel-art aesthetic, crisp block edges, pixel scale, dithering and limited color palette. Do not smooth it into a painting or add photorealistic detail.
This is a minimal outpainting task, not an artistic regeneration. Output 3840x2160 PNG, with faithful resolution enhancement only where necessary and no invented details inside the existing artwork. No text, watermarks, new focal objects, duplicated objects or mirrored scenery.
```

### 4.3 专项修正第 2 版：`anime/qwen-dark`（窗棂贴边与中景展开）
> 针对初代直扩后窗棂往画面内缩的问题，明确要求将左右木格花窗框锚定在画面最左/最右边缘并加宽窗内水乡湖景。

```text
Edit this existing approved Chinese waterside night illustration into a 3840x2160, 16:9 composition. Preserve its art style, subdued navy-blue palette, warm lantern light, calm lake, bridge, village, distant mountains, boat, flowers, fan and porcelain jar.

CRITICAL COMPOSITION CORRECTION: this scene is viewed FROM INSIDE a pavilion THROUGH a wide open window. The LEFT and RIGHT wooden lattice window jambs are the actual left and right boundaries of the final image. Move these two foreground framing groups outward to the outermost left and right edges as the opening becomes wider. The left curtain and left lattice touch and are partially cropped by the LEFT image edge; the right lattice touches and is partially cropped by the RIGHT image edge. Do not leave any landscape strip outside either jamb. Do not put two freestanding vertical posts inside the image. Do not extend scenery to the outside of the window frame. Widen the opening and the scenery BETWEEN the two side jambs instead.

Keep the left lantern attached near the upper-left edge and the right lantern attached near the upper-right edge, both just inside their respective jambs. Keep flower branches framing the upper corners. Keep the fan, flowers, jar and table anchored in the bottom-left foreground, and the railing along the bottom edge. Keep the lit boat in the lower-right lake. Preserve the vertical field of view, horizon height, relative object sizes and original scene identity. Extend only enough quiet landscape inside the wider window opening to reach 16:9.

No zoom, no stretched objects, no color or contrast enhancement, no new characters, no duplicated lanterns, no extra posts, no extra frames, no text or watermark. The primary change is correct edge-anchored architectural framing. Render at highest quality while staying faithful to the original image.
```

- **后续局部修边记录（2026-12-03）**：对上述 4K `anime/qwen-dark` 进行了局部水面倒影硬边柔化修补（保留原有构图与全部物体不变），随后压缩为现役 WebP。

### 4.4 专项修正第 2 版：`pixel/deepseek-dark`（正圆月亮与静水波纹）
> 修正初代直扩中右上角月亮略扁及前景白浪略杂乱的问题，约束正圆几何月盘、少量克制低浪与开阔中景暗海。

```text
Edit the supplied original pixel-art ocean night scene into a faithful 3840x2160, 16:9 background. Preserve the navy-blue night palette, broad quiet sky, cloud formations, distant coastline and the lighthouse on the left. Keep the original pixel-art style with crisp intentional pixel clusters, not smooth painting or photorealism. Widen the scenery naturally at the sides rather than stretching any object.

Two required corrections:
1. The full moon in the upper-right region MUST be a geometrically round disk: equal horizontal and vertical diameter, circular silhouette, never oval, flattened or stretched. Preserve a restrained pale warm moon color and recognizable lunar texture. Surround it with only a subtle soft glow. Keep a single moon in approximately the original relative location and scale.
2. Redesign the foreground sea to be calmer, cleaner and more beautiful. Use broad coherent horizontal layers of deep-blue water, a few gently curved low waves, sparse fine cyan pixel highlights, and a restrained vertical path of moonlight directly below the moon. Reduce the dense jagged white foam, chaotic zigzag wave patterns, and the oversized sharp foreground rocks. The water should feel peaceful and spacious, with deliberate pixel shading and clear depth. Do not turn it into a flat gradient or a perfectly still mirror; retain a few readable gentle waves. Small unobtrusive rocks near the side edges are acceptable, but leave the central foreground water open.

Keep the sea in the lower portion of the composition and preserve generous dark sky for application readability. Preserve the lighthouse, cottage, coast and clouds without redesigning them. No new buildings, boats, people, giant waves, repetitive tiled patterns, extra moon, text, watermarks or frames. Output highest rendering quality at exactly 3840x2160 PNG; preserve circular geometry and consistent pixel scale.
```

---

## 5. 开源核验命令（供第三方只读复核）

任何开发者克隆本仓库后，均可运行以下命令核对当前现役 4K WebP 背景图（`plugin/assets/bg/`）的 SHA256 指纹是否与上表完全一致：

```powershell
# 核对现役 20 张 4K WebP 的 SHA256
Get-ChildItem plugin/assets/bg -Recurse -Filter *.webp |
  Sort-Object FullName |
  ForEach-Object { Get-FileHash $_.FullName -Algorithm SHA256 }
```

> **关于初代 3:2 原图与历史提交哈希**
>
> 上表中的「初代原图 SHA256」与「4K 母图 SHA256」是对创作过程的**文件级内容存证**，与 Git 提交历史无关，任何时候都可用对应文件本身复核。
>
> 本仓库在 v1.1.0 开源发布时做了 Git 历史重建（单一初始提交），因此开发期出现过、如今已不随包分发的中间文件（初代 3:2 原图、4K PNG 母图）无法再用 `git show` 取出。表中保留它们的 SHA256，是为了让第三方能够验证「现役 WebP 确实由所述链路产出」这一事实链条，而非承诺这些中间文件仍可下载。
