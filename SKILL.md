---
name: banana-relight-wallpaper
description: >-
  Converts single-image Gemini Nano Banana 3 2x2 G-Buffer sheets into naked-eye 3D parallax
  fullscreen screensavers and Depth-Clock mobile live wallpapers using <relight-wallpaper>.
  Ships with Q-version 2.5-head hand-drawn watercolor AI Model-Girls (DeepSeek, Claude, GPT, Gemini)
  in paired native 16:9 desktop + 9:16 mobile lockscreen sheets, matte illustrated shader mode
  (zero oily plastic skin), circadian lighting, gyroscope tilt, and standalone offline HTML export.
---

# banana-relight-wallpaper — 3D Relit Screensaver & Depth Clock Wallpaper Engine

Build responsive desktop (`16:9` / `21:9`) and mobile lockscreen (`9:16` / `9:19.5`) 3D parallax live wallpapers from single `2×2` Gemini Nano Banana 3 G-Buffer images, with zero runtime bundler or Three.js dependencies.

## Package Layout

```text
banana-relight-wallpaper/
├── SKILL.md                               # Agent Skill runbook
├── README.md                              # English documentation
├── README.zh-CN.md                        # Simplified Chinese documentation
├── index.html                             # Interactive Screensaver & Lockscreen Studio (ZH/EN)
├── assets/
│   ├── cover-16x9.jpg
│   ├── deepseek/{desktop,mobile}/gbuffer_2x2.png
│   ├── claude/{desktop,mobile}/gbuffer_2x2.png
│   ├── gpt/{desktop,mobile}/gbuffer_2x2.png
│   └── gemini/{desktop,mobile}/gbuffer_2x2.png
├── references/
│   └── model-girls-prompts.md             # 16:9 & 9:16 Q-version hand-drawn 2x2 prompt templates
├── scripts/
│   └── process-gbuffer.mjs                # Arbitrary-aspect slicer, Edge-NCC aligner & anti-tear smoother
└── src/
    ├── relight-wallpaper.js               # Zero-dep <relight-wallpaper> WebGL 1.0 Web Component
    ├── studio.css
    └── studio.js
```

## Critical Design Rules

1. **Strict Orientation Pairing (`16:9` vs `9:16`)**: Never center-crop a `9:16` vertical sheet onto a `16:9` desktop canvas or vice versa. Generate dedicated landscape (`16:9`) and portrait (`9:16`) `2×2` G-Buffer sheets, and mount both via `src="..."` and `src-portrait="..."` on `<relight-wallpaper>`.
2. **Reserve Lockscreen Clock Headroom on `9:16`**: Keep the top `28%` of mobile lockscreen scenes open deep starry sky, with character headwear (cat ears, crown, ahoge, dragon horns) peeking gently at `26%–30%` from the top so `clock-mode="depth"` cleanly occludes the lower edge of `09:41`.
3. **Matte Hand-Drawn Shader for Anime / Chibi Art**: Set `style-mode="illustrated"` (or `"flat-parallax"`) to avoid oily plastic PBR skin highlights, and run CLI calibration with `--detail 0.03`.

## Workflow

### Step 1 — Generate Paired `16:9` & `9:16` `2×2` G-Buffers
Use the prompt templates in [references/model-girls-prompts.md](./references/model-girls-prompts.md) with Gemini Nano Banana 3:
- **Top-Left (Q1)**: RGB Albedo
- **Top-Right (Q2)**: Metric Depth (`#FFFFFF` near → `#080808` far)
- **Bottom-Left (Q3)**: OpenGL Tangent-Space 3D Normal (`#8080FF` flat sky)
- **Bottom-Right (Q4)**: Subject Matte Mask (`#FFFFFF` subject, `#000000` background)

### Step 2 — Slice, Calibrate & Verify
```bash
npm install
node scripts/process-gbuffer.mjs ./raw_desktop_2x2.jpg ./assets/my-char/desktop --detail 0.03
node scripts/process-gbuffer.mjs ./raw_mobile_2x2.jpg  ./assets/my-char/mobile  --detail 0.03
```
Inspect `_verify_alignment.png` and `gbuffer_meta.json`:
- Verify `trimmed` is minimal (`trimmed.outer` should not eat dark starry top margins).
- Confirm depth polarity is normal (`near = white`) and `corrX > 0, corrY > 0`.

### Step 3 — Mount or Export `<relight-wallpaper>`
```html
<script type="module" src="./src/relight-wallpaper.js"></script>
<relight-wallpaper
  src="./assets/deepseek/desktop/gbuffer_2x2.png"
  src-portrait="./assets/deepseek/mobile/gbuffer_2x2.png"
  style-mode="illustrated"
  clock-mode="auto"
  clock-layout="auto"
  motion-mode="cruise"
  quality="balanced"
  gyro
></relight-wallpaper>
```
Or serve the studio (`python3 -m http.server 5180`) and use **Export HTML** (`⬇ 导出屏保`) to bundle single-file offline `.html` packages for Wallpaper Engine, Lively Wallpaper, macOS Plash / WebViewScreenSaver, Android, and iOS.
