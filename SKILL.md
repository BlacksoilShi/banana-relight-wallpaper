---
name: banana-relight-wallpaper
description: >-
  Converts single-image Gemini Nano Banana 3 2x2 G-Buffer sheets into naked-eye 3D parallax
  fullscreen screensavers and Depth-Clock mobile live wallpapers using <relight-wallpaper>.
  Supports face-safe anime key-art shader (style-mode="anime"), matte watercolor chibi mode
  (style-mode="illustrated"), depth-layered GPU particles (sakura/embers/mana/prism), custom
  clock typography, paired 16:9 desktop + 9:16 mobile artwork, circadian lighting, gyroscope tilt,
  and one-click offline HTML export. Ships with Anime/Game Heroes (Wukong, Frieren, Miku, Raiden)
  and Chibi AI Model-Girls (DeepSeek, Claude, GPT, Gemini).
---

# banana-relight-wallpaper — 3D Relit Screensaver & Depth Clock Engine (v2.0)

Build responsive desktop (`16:9` / `21:9`) and mobile lockscreen (`9:16` / `9:19.5`) 3D parallax live wallpapers from single `2×2` Gemini Nano Banana 3 G-Buffer images, with zero runtime bundler or Three.js dependencies.

## Key Engine Capabilities

- **Shader Styles (`style-mode`)**:
  - `anime`: Protects cel-shaded/painted anime & game hero faces from oily plastic specular while keeping crisp GGX highlights on weapons/armor/jewelry + volumetric depth shafts.
  - `illustrated`: Warm watercolor/colored-pencil matte paper-cut look with micro paper grain.
  - `flat-parallax`: Pure 2.5D parallax layers + subtle acrylic sweep.
  - `pbr`: Classic full metallic PBR showcase.
- **Depth-Layered Ambient Particles (`particle-mode`, `particle-density`)**:
  - `off | sakura | embers | mana | prism` rendered on both far background and near bokeh foreground planes.
- **Depth-Occluded Clocks (`clock-mode`, `clock-layout`, `clock-style`)**:
  - `modern | editorial | cyber` font families occluded seamlessly by subject silhouettes.

## End-to-End Workflow

1. **Generate Paired `16:9` & `9:16` `2×2` G-Buffers** (see `references/model-girls-prompts.md`):
   - `16:9` desktop scenes pose the subject right-of-center (`x ≈ 58%–68%`) leaving dark space lower-left for desktop clocks.
   - `9:16` mobile scenes keep the top `28%` dark sky uncluttered with headwear/staff/ears peaking around `25%–29%` from top for Depth Clock overlap.
2. **Slice, Calibrate & Verify**:
   ```bash
   npm install
   node scripts/process-gbuffer.mjs ./raw_desktop_2x2.jpg ./assets/my-hero/desktop --detail 0.04 --no-trim
   node scripts/process-gbuffer.mjs ./raw_mobile_2x2.jpg  ./assets/my-hero/mobile  --detail 0.04 --no-trim
   ```
3. **Mount `<relight-wallpaper>`**:
   ```html
   <script type="module" src="./src/relight-wallpaper.js"></script>
   <relight-wallpaper
     src="./assets/wukong/desktop/gbuffer_2x2.png"
     src-portrait="./assets/wukong/mobile/gbuffer_2x2.png"
     style-mode="anime"
     particle-mode="embers"
     particle-density="0.90"
     clock-mode="auto"
     clock-style="editorial"
     motion-mode="cruise"
     quality="balanced"
     gyro
   ></relight-wallpaper>
   ```
