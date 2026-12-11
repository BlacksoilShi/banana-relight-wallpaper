# banana-relight-wallpaper

[English](./README.md) · **简体中文**

**单张 `2×2` G-Buffer 原图 → 裸眼 3D 物理打光全屏屏保 & iOS 级景深时钟动态锁屏壁纸引擎（`<relight-wallpaper>`）+ Agent Skill**

用 **Gemini Nano Banana 3** 一键生成像素对齐的 `2×2` G-Buffer（手绘原画 / 深度图 / 3D 法线 / 主体遮罩），配合零引擎依赖 WebGL 组件 `<relight-wallpaper>`，打造**2.5 头身 Q 版手绘风 AI 模型娘（DeepSeek 娘 · Claude 娘 · GPT 娘 · Gemini 娘）**全屏交互屏保与手机锁屏壁纸。支持**电脑 `16:9` 与手机 `9:16` 真双画幅自动切换**、**呆毛/猫耳/龙角压住 `09:41` 锁屏时钟的景深遮挡**、**24 小时昼夜光照**、**手机陀螺仪视差**与**单文件离线 HTML 导出**。

![AI 模型娘裸眼 3D 手绘屏保总览](./assets/cover-16x9.jpg)

- **在线实时体验馆**：https://potebo.com/skills/banana-relight-wallpaper/ （全屏独立版：https://potebo.com/play/banana-relight-wallpaper/ ）
- **Agent Skill 入口**：[`SKILL.md`](./SKILL.md)

---

## 核心特性

1. **拒绝竖图硬裁横屏：原生 `16:9` × `9:16` 真双画幅协同**  
   每位模型娘均单独绘制一套 **桌面宽屏 `16:9`（`1920×1080`）** 与一套 **手机锁屏 `9:16`（`1080×1920`，顶部预留 28% 干净星空区给锁屏时钟）**。<relight-wallpaper> 同时支持 `src`（横屏）与 `src-portrait`（竖屏），横竖屏或窗口比例变化时自动热切换对应原图，不拉伸、不裁切头顶或道具。
2. **Q 版手绘水彩质感着色器（`style-mode="illustrated"`）**  
   专门针对日系 2.5 头身手绘水彩/彩铅画风调校：人物面部保持温润哑光纸雕质感与细腻纸纹微粒（**彻底告别 3D 塑料反光脸油光**），仅对周边星空、边框与漂浮小物施加亚克力斜扫反光与星尘碎闪。
3. **iOS 级锁屏景深时钟遮挡（`clock-mode="depth"`）**  
   将实时系统时间与日期光栅化至 WebGL 独立纹理通道，并依据深度图 + 主体遮罩进行羽化遮挡：**DeepSeek 娘的鲸鱼尾发箍呆毛、Claude 娘的金色日冕皇冠、GPT 娘的银白龙角、Gemini 娘的猫耳**直接自然压在锁屏大时钟前面。
4. **一键导出跨平台离线 HTML 屏保**  
   内置单文件离线导出器（支持**单端导出**与**电脑+手机双端自适应导出**）及 Wallpaper Engine 所需的 `project.json`。无需联网、无需 Three.js，本地双击或导入系统屏保即可 60FPS 丝滑运行。

---

## 内置四大 Q 版手绘 AI 模型娘

每位角色均包含经过边缘防撕裂平滑与极性校准的 `desktop/gbuffer_2x2.png`（16:9 横屏）与 `mobile/gbuffer_2x2.png`（9:16 竖屏）：

| 模型娘 | 称号 | 专属Q版手绘设定与前景元素 | 预设全息 / 光效 |
| --- | --- | --- | --- |
| **DeepSeek 娘** | 蓝鲸干饭娘 | 蓝发呆毛与鲸鱼尾发箍、抱超大热腾腾白米饭碗+筷子、飘浮微笑小蓝鲸与气泡 | 星尘碎闪 `cosmos` · 沧渊湛蓝 |
| **Claude 娘** | 傲娇书卷小姐 | 暖橙波浪卷发+圆框眼镜、微红脸颊傲娇神情、手捧厚书与漂浮金色太阳星芒吊坠 | 鎏金浮雕 `gold` · 琥珀暖光 |
| **GPT 娘** | 银发白龙大姐 | 银白长发小龙角与迷你皇冠、优雅小茶杯、薄荷翠绿几何魔方、星空云朵软垫 | 幻彩全息 `prism` · 翡翠光晕 |
| **Gemini 娘** | 异色瞳星猫娘 | 蓝紫渐变双马尾+猫耳、蓝金异色大眼、怀抱发光四芒星抱枕与星空阁楼拍立得 | 幻彩全息 `prism` · 星穹紫蓝 |

---

## 10 秒快速嵌入 `<relight-wallpaper>`

将 [`src/relight-wallpaper.js`](./src/relight-wallpaper.js) 引入任意网页，零打包工具、零外部依赖：

```html
<script type="module" src="./src/relight-wallpaper.js"></script>

<relight-wallpaper
  src="./assets/deepseek/desktop/gbuffer_2x2.png"
  src-portrait="./assets/deepseek/mobile/gbuffer_2x2.png"
  style-mode="illustrated"
  fit="cover"
  overscan="1.06"
  depth="0.048"
  normal-scale="0.52"
  light-intensity="1.05"
  light-color="#f2f9ff"
  rim-color="#5cd6ff"
  metallic="0.24"
  shadow="0.42"
  foil="0.56"
  foil-mode="cosmos"
  motion-mode="cruise"
  quality="balanced"
  clock-mode="auto"
  clock-layout="auto"
  gyro
  style="width: 100vw; height: 100vh;"
></relight-wallpaper>
```

> **免脚本快速直投**：直接加载未经脚本处理的 AI 生成 2×2 原图时，只需加上 `auto-smooth` 属性（`<relight-wallpaper src="./raw_2x2.jpg" auto-smooth>`），浏览器端会自动完成深度平滑与防撕裂羽化。

---

## 本地运行 & 导出做成系统屏保/手机壁纸

```bash
python3 -m http.server 5180
# 浏览器打开 http://127.0.0.1:5180/
```

点击右上角 **「⬇ 导出屏保」** → 推荐选择 **「下载电脑+手机双端自适应 HTML」**：

- **Windows（Wallpaper Engine / Lively Wallpaper）**：点击 **「下载 Wallpaper Engine `project.json`」**，把导出的 HTML 重命名为 `index.html` 与 `project.json` 放在同一文件夹，直接拖入 Wallpaper Engine（网页类型）或 Lively Wallpaper（支持设为系统屏保）。
- **macOS（桌面壁纸 & 屏保）**：桌面动态壁纸用免费工具 **Plash** 直接打开导出的 HTML；系统屏保安装开源 **WebViewScreenSaver**，填入该本地 HTML 文件路径即可。
- **iOS 桌搭充电时钟 / 待机屏保**：手机 Safari 打开导出的 HTML（或在线链接 https://potebo.com/play/banana-relight-wallpaper/ ）→ 点击分享 → **「添加到主屏幕」**，横竖屏均自动适配。
- **Android 手机**：全屏浏览器直接响应陀螺仪，或用 `WallpaperService` 加载 WebView 作为动态锁屏壁纸。

---

## 自制新模型娘（CLI 校准脚本）

需 Node.js 20+ 与 `sharp`：

```bash
npm install
# 手绘卡通人物推荐搭配 --detail 0.03：保留发丝眼镜与道具轮廓，同时让脸部凹凸丝滑无斑驳
node scripts/process-gbuffer.mjs ./raw_2x2.jpg ./assets/my-girl/desktop --detail 0.03
```

脚本支持任意长宽比（`16:9`、`9:16`、`2:3`），内置 `outerThresh` 安全裁边、Edge-NCC 四象限对齐、深度极性自动纠偏（防黑白反转）与按斜对角分辨率归一化的防边缘撕裂平滑。

---

## 作为 Agent Skill 安装

```bash
git clone https://github.com/BlacksoilShi/banana-relight-wallpaper.git .agents/skills/banana-relight-wallpaper
```

目录结构：
- [`SKILL.md`](./SKILL.md) — Agent Skill 自动化工作流说明
- [`references/model-girls-prompts.md`](./references/model-girls-prompts.md) — `16:9` / `9:16` Q 版手绘 2×2 咒语模板（含 Qwen / Kimi / Grok 娘扩展配方）
- [`scripts/process-gbuffer.mjs`](./scripts/process-gbuffer.mjs) — 任意比例 G-Buffer 切割、对齐、防撕裂平滑工具
- [`src/relight-wallpaper.js`](./src/relight-wallpaper.js) — 零依赖 WebGL `<relight-wallpaper>` 全屏组件

---

## 开源协议

MIT — 详见 [`LICENSE`](./LICENSE)。
