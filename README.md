# banana-relight-wallpaper

**English** · [简体中文](./README.zh-CN.md)

**Single-Image `2×2` G-Buffer → Naked-Eye 3D Parallax Screensaver & iOS-Style Depth Clock Live Wallpaper (`<relight-wallpaper>`) + Agent Skill**

Turn a single Gemini Nano Banana 3 `2×2` G-Buffer sheet into a fullscreen interactive 3D screensaver and mobile lockscreen wallpaper featuring two curated collections:
- **🔥 Popular Anime & Game Heroes**: **The Destined One (Black Myth: Wukong)**, **Frieren**, **Hatsune Miku**, and **Raiden Shogun** — rendered in a face-safe matte anime key-art shader (`style-mode="anime"`) with weapon/armor GGX glints & volumetric light shafts.
- **🤖 Q-Version Chibi AI Model-Girls**: **DeepSeek-chan**, **Claude-chan**, **GPT-chan**, and **Gemini-chan** — rendered in warm watercolor/colored-pencil matte paper-cut shading (`style-mode="illustrated"`).

Equipped with **native `16:9` desktop × `9:16` mobile Depth Clock pairing**, **depth-layered 3D foreground/background ambient particles** (`sakura`, `embers`, `mana`, `prism`), **custom clock typography** (`modern`, `editorial`, `cyber`), **auto-slideshow playlists**, **24h circadian lighting**, gyroscope parallax, and **1-click single-file offline `.html` export**.

![AI Wallpaper & Screensaver Overview](./assets/cover-16x9.jpg)

- **Live Preview Studio**: https://potebo.com/skills/banana-relight-wallpaper/ (Fullscreen: https://potebo.com/play/banana-relight-wallpaper/)
- **Agent Skill Entrypoint**: [`SKILL.md`](./SKILL.md)

---

## What's New in v2.0

1. **Anime Key-Art Face-Safe Shader (`style-mode="anime"`)**  
   Automatically detects skin planes and attenuates specular highlights (`specGuard`), keeping anime and hero faces clean, luminous, and matte while metals, weapons, jewels, and magic crystals shine with sharp GGX glints, directional Fresnel rim lighting, and volumetric depth light shafts.
2. **Depth-Layered 3D GPU Ambient Particles (`particle-mode`)**  
   Procedural WebGL 1.0 particle planes split behind and in front of both the subject and Depth Clock (`sakura` petals, glowing `embers`, `mana` arcane snow, or `prism` holographic stars) with camera-tilt parallax separation.
3. **Lockscreen & Screensaver Clock Typography (`clock-style`)**  
   Switch between clean `modern` sans-serif rounded numerals, `editorial` anime/movie serif numerals, or `cyber` monospace HUD numerals with readability scrims and `depth` silhouette occlusion.
4. **Screensaver Auto-Slideshow Playlist (`15s / 30s / 60s`)**  
   Turn any collection into an unattended fullscreen desktop screensaver with smooth crossfade transitions.

---

## Core Architecture

- **Strict Native Aspect-Ratio Pairing (`16:9` Desktop × `9:16` Mobile)**  
  Characters include dedicated wide `16:9` compositions (`src="..."`) with clean lower-left space for desktop clocks, paired with dedicated vertical `9:16` lockscreen compositions (`src-portrait="..."`) with clean top starry headroom for iOS-style Depth Clock occlusion.
- **Zero-Dependency WebGL 1.0 Component (`<relight-wallpaper>`)**  
  Self-contained single ES module (~1,580 lines, zero Three.js or runtime npm packages) supporting 28-step isotropic POM raymarching, relief shadows, 4 holo finishes (`prism`, `cosmos`, `gold`, `pbr`), power tiers (`high`, `balanced`, `eco`), and automatic tab visibility pause.
- **One-Click Dual-Adaptive Offline HTML Export**  
  Bundles selected character sheets + shaders into a standalone `.html` file ready for Windows Wallpaper Engine, Lively Wallpaper, macOS Plash / WebViewScreenSaver, Android Live Wallpaper, or iOS Home Screen standby clocks.

---

## Quick Start — Embed `<relight-wallpaper>` in 10 Seconds

Drop [`src/relight-wallpaper.js`](./src/relight-wallpaper.js) into any HTML page (zero bundler, zero Three.js):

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

> **Raw `2×2` Quick-Drop**: Add `auto-smooth` (`<relight-wallpaper src="./raw_2x2.jpg" auto-smooth>`) to run client-side Canvas2D anti-tear depth beveling without invoking Node.js.

---

## Run Locally & Install as a Real Screensaver

```bash
python3 -m http.server 5180
# Open http://127.0.0.1:5180/
```

Inside the studio, click **⬇ Export HTML (`⬇ 导出屏保`)**:

- **macOS Wallpaper / Screensaver**: Load the exported `.html` in **Plash** (free on Mac App Store) for live desktop wallpaper, or point **WebViewScreenSaver** (`github.com/liquidx/webviewscreensaver`) at the local `.html` file as a system screensaver.
- **Windows Desktop / Screensaver**: Click **Download `project.json`**, rename the exported HTML to `index.html` in the same folder, and drop into **Wallpaper Engine** (`type: "web"`) or **Lively Wallpaper** (choose *Set as Screensaver*).
- **iOS Desk Standby Clock**: Open in Safari → Share → **Add to Home Screen**, tap once to enable gyroscope permission, and dock upright or sideways.
- **Android**: Open fullscreen in Chrome/Edge or load inside any WebView `WallpaperService`.

---

## Calibrate Your Own `2×2` G-Buffer Sheet (CLI)

Requires Node.js 20+ and `sharp`:

```bash
npm install
# Anime / game key-art (--detail 0.04) or chibi watercolor (--detail 0.03)
node scripts/process-gbuffer.mjs ./raw_2x2.jpg ./assets/my-hero/desktop --detail 0.04 --no-trim
```

---

## Install as an Agent Skill

```bash
git clone https://github.com/BlacksoilShi/banana-relight-wallpaper.git .agents/skills/banana-relight-wallpaper
```

Key files:
- [`SKILL.md`](./SKILL.md) — End-to-end Agent Skill runbook
- [`references/model-girls-prompts.md`](./references/model-girls-prompts.md) — Prompt templates for anime/game heroes & chibi model-girls
- [`scripts/process-gbuffer.mjs`](./scripts/process-gbuffer.mjs) — Aspect-invariant slicer, Edge-NCC aligner & anti-tear smoother
- [`src/relight-wallpaper.js`](./src/relight-wallpaper.js) — Zero-dependency `<relight-wallpaper>` v2.0 Web Component

---

## License

MIT — see [`LICENSE`](./LICENSE).
