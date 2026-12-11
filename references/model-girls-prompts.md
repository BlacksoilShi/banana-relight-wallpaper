# AI Model-Girls · 2×2 G-Buffer Prompt Templates (Bilingual EN / 中文)

Designed for **Gemini Nano Banana 3** + `<relight-wallpaper style-mode="illustrated">`.
Keep faces matte watercolor/colored-pencil with zero 3D CGI plastic skin, and calibrate outputs with `node scripts/process-gbuffer.mjs <input> <outDir> --detail 0.03`.

---

## 1. Desktop Widescreen `16:9` Template

```text
Generate a single high-resolution 2x2 technical G-Buffer contact sheet (exact 16:9 widescreen landscape aspect ratio).

CRITICAL LAYOUT & ALIGNMENT RULES:
- Exact 2x2 grid splitting the full image into 4 mathematically equal quadrants (each exactly 50% width x 50% height).
- EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines or black gutters, ZERO text, ZERO letters, ZERO watermarks.
- PIXEL-PERFECT ALIGNMENT: All four quadrants depict the EXACT SAME character, camera viewpoint, proportions, and silhouette down to every pixel.

ART STYLE (CRITICAL):
- Strictly 2.5-head-tall adorable Q-version (chibi) hand-drawn anime illustration in a cozy watercolor + colored-pencil + soft dark-brown ink lineart storybook style with gentle visible paper texture, big sparkling chibi eyes, rosy cheeks.
- NO 3D CGI render, NO realistic adult proportions, NO shiny plastic skin, NO metallic RPG armor.

SUBJECT (shown identically in all 4 quadrants):
Wide cozy hand-drawn storybook diorama of [Chibi Model-Girl posed slightly right-of-center leaving clean dark starry space on the lower-left for a desktop clock, hugging or holding her signature cute foreground props].

EXACT 4 QUADRANTS:
- TOP-LEFT (RGB Albedo): Cozy watercolor & colored-pencil 2.5-head chibi illustration with soft brown ink lineart and even bright storybook lighting.
- TOP-RIGHT (Metric Depth Map): Pure grayscale paper-cut diorama depth map (closest foreground props = #FFFFFF, chibi head/body = #D4D4D4..#A0A0A0, midground = #525252, far sky = #080808).
- BOTTOM-LEFT (Tangent-Space 3D Normal Map): OpenGL tangent-space RGB normal map encoding soft plump paper-relief contours (#8080FF flat sky, smooth gentle pillow normals; no ink lines or baked shadows).
- BOTTOM-RIGHT (Subject Mask): Pure B&W mask (chibi character + foreground props = #FFFFFF, far sky = #000000).
```

---

## 2. Mobile Lockscreen `9:16` Template (Depth Clock Ready)

```text
Generate a single high-resolution 2x2 technical G-Buffer contact sheet (exact 9:16 vertical portrait aspect ratio).

CRITICAL LAYOUT & ALIGNMENT RULES:
- Exact 2x2 grid splitting the full image into 4 mathematically equal quadrants (each exactly 50% width x 50% height).
- EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines, ZERO text.
- PIXEL-PERFECT ALIGNMENT matching down to every pixel.

ART STYLE (CRITICAL):
- Strictly 2.5-head-tall adorable Q-version (chibi) hand-drawn watercolor + colored-pencil + soft dark-brown ink lineart storybook illustration (NO 3D CGI render, NO plastic skin).

SUBJECT (shown identically in all 4 quadrants):
Vertical mobile lockscreen composition: TOP 28% is clean uncluttered hand-drawn deep starry watercolor night sky (reserved for lockscreen clock), while LOWER 72% features [Chibi Model-Girl with her cat ears / crown / dragon horns / whale-fin headband peaking gently around 26%-30% from top for Depth Clock overlap, holding her cute foreground prop toward the lens].

EXACT 4 QUADRANTS:
- TOP-LEFT (RGB Albedo): Cozy hand-drawn watercolor chibi illustration.
- TOP-RIGHT (Metric Depth Map): Pure grayscale paper-cut depth map (closest foreground prop = #FFFFFF, chibi head/body = #D4D4D4..#A0A0A0, top sky = #080808).
- BOTTOM-LEFT (Tangent-Space 3D Normal Map): OpenGL tangent-space RGB normal map (#8080FF flat sky, smooth plump pillow contours, no ink lines).
- BOTTOM-RIGHT (Subject Mask): Pure B&W mask (chibi character + foreground prop = #FFFFFF, top sky = #000000).
```

---

## 3. Built-In & Extended Character Recipes (内置 & 扩展模型娘配方)

- **DeepSeek 娘 (DeepSeek-chan)**: 2.5-head blue-haired chibi maid with ahoge & whale-fin headband, hugging a giant steaming white rice bowl + chopsticks, cute smiling pastel-blue whale plushie & floating soap bubbles.
- **Claude 娘 (Claude-chan)**: 2.5-head warm-orange wavy-haired chibi scholar with round brass glasses, cute blushing pout, warm cream-amber cloak, hugging hardcover tomes with floating parchment & golden sunburst medallion.
- **GPT 娘 (GPT-chan)**: 2.5-head silver-haired white-dragon chibi senpai with pearlescent horns, mini gold crown, mint-emerald ribbon, sipping a warm teacup on starry watercolor clouds beside a floating emerald icosahedron.
- **Gemini 娘 (Gemini-chan)**: 2.5-head pastel lavender-to-cyan twin-tail chibi neko-girl with heterochromia (sapphire blue left eye + amber gold right eye) & four-point star clip, hugging a plush glowing star pillow.
- **Qwen 娘 (通义千问)**: Fluffy violet-indigo twin buns, cloud-ribbon pastel hanfu jacket, glowing hand-painted folding fan & amethyst star lantern.
- **Kimi 娘 (月之暗面)**: Fluffy obsidian-black bob hair, silver crescent moon hairclip, oversized midnight-navy knit sweater hugging a glowing crescent pillow.
- **Grok 娘 (xAI)**: Fluffy golden twin-tails, tiny dark-crimson devil horns & bat wings, smug playful grin, cozy black-and-red hoodie hugging a Mars star plushie.
