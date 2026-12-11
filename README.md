# banana-relight-wallpaper

**English** · [简体中文](./README.zh-CN.md)

**Single-Image `2×2` G-Buffer → Naked-Eye 3D Parallax Screensaver & iOS-Style Depth Clock Live Wallpaper (`<relight-wallpaper>`) + Agent Skill**

Turn a single Gemini Nano Banana 3 `2×2` G-Buffer sheet into a fullscreen interactive 3D screensaver and mobile lockscreen wallpaper featuring **2.5-head Q-version chibi hand-drawn AI Model-Girls** (**DeepSeek-chan**, **Claude-chan**, **GPT-chan**, **Gemini-chan**), complete with matte paper-cut / acrylic standee shading, **true `16:9` desktop × `9:16` mobile dual artwork pairing**, **Depth-Occluded Lockscreen Clocks**, circadian 24h lighting, gyroscope parallax, and zero-dependency single-file `.html` offline export.

![AI Model-Girls 3D Relit Screensaver Overview](./assets/cover-16x9.jpg)

- **Live Preview Studio**: https://potebo.com/skills/banana-relight-wallpaper/ (Fullscreen: https://potebo.com/play/banana-relight-wallpaper/)
- **Agent Skill Entrypoint**: [`SKILL.md`](./SKILL.md)

---

## Why This Exists

Most 3D AI wallpapers either burn heavy Three.js bundles or forcefully center-crop vertical phone illustrations onto widescreen desktop monitors (clipping heads and props). Even worse, standard metallic PBR shaders make anime skin look oily like shiny plastic.

`banana-relight-wallpaper` solves all three cleanly in a **zero-dependency WebGL 1.0 `<relight-wallpaper>` Web Component**:

1. **Strict Native Aspect-Ratio Pairing (`16:9` Desktop × `9:16` Mobile)**  
   Every character includes **two dedicated hand-drawn `2×2` G-Buffer sheets** — a wide `16:9` diorama for desktop/ultrawide screens (`src="..."`) and a composed `9:16` lockscreen with clean starry headroom for mobile (`src-portrait="..."`). The component automatically swaps assets without restarting WebGL or stretching compositions.
2. **Hand-Drawn Matte Storybook Shader (`style-mode="illustrated"`)**  
   Preserves gentle watercolor & colored-pencil warmth on chibi faces with subtle paper-tooth micro-grain and rear background stardust/acrylic diagonal glare — **zero oily plastic highlights on skin**.
3. **iOS-Style Depth Clock Occlusion (`clock-mode="depth"`)**  
   Renders a crisp real-time clock on `TEXTURE1` behind foreground silhouettes (`mask` + `hitDepth` feathering), letting **DeepSeek-chan's whale-fin headband & ahoge**, **Claude-chan's sunburst crown**, **GPT-chan's silver dragon horns**, and **Gemini-chan's cat ears** naturally overlap the `09:41` lockscreen numerals.
4. **One-Click Dual-Adaptive Offline HTML Export**  
   Exports a self-contained single `.html` file bundling both native `16:9` desktop + `9:16` mobile sheets so one file works across Windows Wallpaper Engine, Lively Wallpaper, macOS Plash / WebViewScreenSaver, Android Live Wallpaper, and iOS Home Screen Standby Docks.

---

## Included Q-Version Hand-Drawn AI Model-Girls

Each character ships with both calibrated `desktop/gbuffer_2x2.png` (`1920×1080`, `960×540` per quad) and `mobile/gbuffer_2x2.png` (`1080×1920`, `540×960` per quad):

| Character | Title | Signature Hand-Drawn Storybook Props | Foil / Lighting Rig |
| --- | --- | --- | --- |
| **DeepSeek 娘 (DeepSeek-chan)** | Blue Whale Foodie | Blue ahoge maid headband with whale fin, steaming oversized rice bowl + chopsticks, smiling blue whale plushie | `cosmos` Stardust · Astral Cyan |
| **Claude 娘 (Claude-chan)** | Tsundere Scholar | Warm amber wavy curls, round brass glasses, blushing pout, floating parchment pages, quill & sunburst badge | `gold` Liquid Gold · Amber Glow |
| **GPT 娘 (GPT-chan)** | Silver Dragon Senpai | Silver hair, white dragon horns & mini crown, ceramic teacup, emerald geometric origami, starry cloud cushion | `prism` Holo · Mint Emerald |
| **Gemini 娘 (Gemini-chan)** | Heterochromia Star-Neko | Pastel lavender-cyan twin-tails, neko ears, blue/gold heterochromia, glowing 4-point star plushie, starry attic | `prism` Holo · Cosmic Violet |

---

## Quick Start — Embed `<relight-wallpaper>` in 10 Seconds

Drop [`src/relight-wallpaper.js`](./src/relight-wallpaper.js) into any HTML page (zero bundler, zero Three.js):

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

> **Raw `2×2` Quick-Drop**: Add `auto-smooth` (`<relight-wallpaper src="./raw_2x2.jpg" auto-smooth>`) to run client-side Canvas2D anti-tear depth beveling without invoking Node.js.

---

## Run Locally & Install as a Real Screensaver

```bash
python3 -m http.server 5180
# Open http://127.0.0.1:5180/
```

Inside the studio, click **⬇ Export HTML (`⬇ 导出屏保`)** → choose **Download Dual-Adaptive HTML** (recommended):

- **macOS Wallpaper / Screensaver**: Load the exported `.html` in **Plash** (free on Mac App Store) for live desktop wallpaper, or point **WebViewScreenSaver** (`github.com/liquidx/webviewscreensaver`) at the local `.html` file as a system screensaver.
- **Windows Desktop / Screensaver**: Click **Download `project.json`**, rename the exported HTML to `index.html` in the same folder, and drop into **Wallpaper Engine** (`type: "web"`) or **Lively Wallpaper** (choose *Set as Screensaver*).
- **iOS Desk Standby Clock**: Open in Safari → Share → **Add to Home Screen**, tap once to enable gyroscope permission, and dock upright or sideways.
- **Android**: Open fullscreen in Chrome/Edge or load inside any WebView `WallpaperService`.

---

## Calibrate Your Own `2×2` G-Buffer Sheet (CLI)

Requires Node.js 20+ and `sharp`:

```bash
npm install
# Subtle --detail 0.03 keeps chibi faces silky-smooth while preserving eyes, hair & foreground props
node scripts/process-gbuffer.mjs ./raw_2x2.jpg ./assets/my-girl/desktop --detail 0.03
```

Supports arbitrary aspect ratios (`16:9`, `9:16`, `2:3`), automatic depth polarity validation (fixing white↔black inversions), Edge-NCC quadrant alignment, and scale-invariant anti-tear silhouette beveling.

---

## Install as an Agent Skill

```bash
git clone https://github.com/BlacksoilShi/banana-relight-wallpaper.git .agents/skills/banana-relight-wallpaper
```

Key files:
- [`SKILL.md`](./SKILL.md) — End-to-end Agent Skill runbook
- [`references/model-girls-prompts.md`](./references/model-girls-prompts.md) — Bilingual `16:9` & `9:16` chibi `2×2` G-Buffer prompt templates (plus Qwen / Kimi / Grok recipes)
- [`scripts/process-gbuffer.mjs`](./scripts/process-gbuffer.mjs) — Aspect-invariant slicer, Edge-NCC aligner & anti-tear depth smoother
- [`src/relight-wallpaper.js`](./src/relight-wallpaper.js) — Zero-dependency `<relight-wallpaper>` Web Component

---

## License

MIT — see [`LICENSE`](./LICENSE).
