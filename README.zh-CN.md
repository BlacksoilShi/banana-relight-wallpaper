# banana-relight-wallpaper

[English](./README.md) · **简体中文**

**单张 `2×2` G-Buffer 原图 → 裸眼 3D 物理打光全屏屏保 & iOS 级景深时钟动态锁屏壁纸引擎（`<relight-wallpaper>`）+ Agent Skill**

用 **Gemini Nano Banana 3** 一键生成像素对齐的 `2×2` G-Buffer（手绘原画 / 深度图 / 3D 法线 / 主体遮罩），配合零引擎依赖 WebGL 组件 `<relight-wallpaper>`，打造两大主题系列：
- **🔥 热门动漫 / 游戏角色系列**：**黑神话 · 天命人（悟空）**、**葬送的芙莉莲**、**初音未来**、**原神 · 雷电将军** —— 搭载全新 **「番剧原画护脸着色器（`style-mode="anime"`）」**，保护人脸柔光不油腻，同时赋予武器/铠甲/法杖/太刀锐利金属高光、边缘轮廓光与景深体积光束！
- **🤖 Q 版手绘 AI 模型娘系列**：**DeepSeek 娘**、**Claude 娘**、**GPT 娘**、**Gemini 娘** —— 延续 2.5 头身水彩彩铅手绘纸雕质感（`style-mode="illustrated"`）。

支持**电脑 `16:9` 与手机 `9:16` 真双画幅自动切换**、**前后双层 3D GPU 氛围粒子（落樱 / 金烬 / 魔法星雪 / 幻彩星光）**、**锁屏时钟字体风格切换**、**屏保自动轮播**、**24 小时昼夜光照**与**单文件离线 HTML 一键导出**。

![裸眼 3D 物理打光屏保总览](./assets/cover-16x9.jpg)

- **在线实时体验馆**：https://potebo.com/skills/banana-relight-wallpaper/ （全屏独立版：https://potebo.com/play/banana-relight-wallpaper/ ）
- **Agent Skill 入口**：[`SKILL.md`](./SKILL.md)

---

## v2.0 屏保核心升级亮点

1. **番剧原画护脸着色器（`style-mode="anime"`）**  
   针对正常比例动漫与游戏立绘专项调校：自动识别平滑肤色区域大幅收敛高光反射，彻底避免 3D 塑料反光油脸；与此同时对金箍棒、甲胄、法杖晶石、太刀刀锋保留锐利 GGX 金属反光、方向性霓虹边缘光与背后空气体积光束。
2. **3D 前后景纵深粒子氛围（`particle-mode`）**  
   纯 WebGL 1.0 实时生成远景与近景两层空间粒子：**落樱 (`sakura`)**、**金烬 (`embers`)**、**魔法星雪 (`mana`)** 与 **幻彩星光 (`prism`)**，随镜头倾角产生明显的前景景深错位飘落感，完全覆盖角色与时钟。
3. **锁屏 / 桌面时钟排版与 iOS 级景深遮挡（`clock-style` + `clock-mode="depth"`）**  
   提供 **现代圆体 (`modern`)**、**番剧衬线 (`editorial`)**、**赛博数显 (`cyber`)** 三套时钟字体，配合 `depth` 前景遮挡让**天命人凤翅翎羽、芙莉莲法杖月轮、初音双马尾、雷神头饰与模型娘呆毛/猫耳**自然压在时钟数字前面。
4. **屏保自动轮播（`15s / 30s / 60s`）& 双端离线 HTML 导出**  
   支持开启无人值守全屏自动轮播，并可将任意角色连同粒子与时钟配置一键打包为单文件离线 `.html`（含电脑 + 手机双端自适应版）。

---

## 10 秒快速嵌入 `<relight-wallpaper>`

将 [`src/relight-wallpaper.js`](./src/relight-wallpaper.js) 引入任意网页，零打包工具、零 Three.js 依赖：

```html
<script type="module" src="./src/relight-wallpaper.js"></script>

<relight-wallpaper
  src="./assets/wukong/desktop/gbuffer_2x2.png"
  src-portrait="./assets/wukong/mobile/gbuffer_2x2.png"
  style-mode="anime"
  particle-mode="embers"
  particle-density="0.90"
  fit="cover"
  overscan="1.06"
  depth="0.052"
  normal-scale="0.78"
  light-intensity="1.18"
  light-color="#fff1d6"
  rim-color="#ff9d3b"
  metallic="0.68"
  shadow="0.50"
  foil="0.56"
  foil-mode="gold"
  motion-mode="cruise"
  quality="balanced"
  clock-mode="auto"
  clock-layout="auto"
  clock-style="editorial"
  gyro
  style="width: 100vw; height: 100vh;"
></relight-wallpaper>
```

> **免脚本快速直投**：直接加载未经处理的 AI 生成 2×2 原图时，加上 `auto-smooth` 属性（`<relight-wallpaper src="./raw_2x2.jpg" auto-smooth>`）即可在浏览器端自动完成深度平滑与防撕裂羽化。

---

## 本地运行 & 导出做成系统屏保 / 手机壁纸

```bash
python3 -m http.server 5180
# 浏览器打开 http://127.0.0.1:5180/
```

点击右上角 **「⬇ 导出屏保」** → 推荐选择 **「下载电脑+手机双端自适应 HTML」**：

- **Windows（Wallpaper Engine / Lively Wallpaper）**：点击 **「下载 Wallpaper Engine `project.json`」**，把导出的 HTML 重命名为 `index.html` 与 `project.json` 放在同一文件夹，直接拖入 Wallpaper Engine（网页类型）或 Lively Wallpaper（支持设为系统屏保）。
- **macOS（桌面壁纸 & 系统屏保）**：桌面壁纸用免费工具 **Plash** 直接加载 HTML；系统屏保安装开源 **WebViewScreenSaver**，填入该本地 HTML 文件路径即可。
- **iOS 桌搭充电时钟 / 待机屏保**：手机 Safari 打开导出的 HTML（或在线链接 https://potebo.com/play/banana-relight-wallpaper/ ）→ 点击分享 → **「添加到主屏幕」**，横竖屏均自动适配。
- **Android 手机**：全屏浏览器直接响应陀螺仪，或用 `WallpaperService` 加载 WebView 作为动态锁屏壁纸。

---

## 自制新角色（CLI 校准脚本）

需 Node.js 20+ 与 `sharp`：

```bash
npm install
# 热门动漫/游戏原画推荐 --detail 0.04；Q版手绘模型娘推荐 --detail 0.03
node scripts/process-gbuffer.mjs ./raw_2x2.jpg ./assets/my-hero/desktop --detail 0.04 --no-trim
```

---

## 作为 Agent Skill 安装

```bash
git clone https://github.com/BlacksoilShi/banana-relight-wallpaper.git .agents/skills/banana-relight-wallpaper
```

核心文件：
- [`SKILL.md`](./SKILL.md) — Agent Skill 自动化工作流说明
- [`references/model-girls-prompts.md`](./references/model-girls-prompts.md) — 动漫游戏主角与 Q 版模型娘 2×2 咒语模板
- [`scripts/process-gbuffer.mjs`](./scripts/process-gbuffer.mjs) — 任意比例 G-Buffer 切割、对齐、防撕裂平滑工具
- [`src/relight-wallpaper.js`](./src/relight-wallpaper.js) — 零依赖 WebGL `<relight-wallpaper>` v2.0 组件

---

## 开源协议

MIT — 详见 [`LICENSE`](./LICENSE)。
