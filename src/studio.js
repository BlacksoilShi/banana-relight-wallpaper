import './relight-wallpaper.js';

const MODELS = [
  {
    id: 'deepseek',
    name: { zh: 'DeepSeek 娘', en: 'DeepSeek-chan' },
    title: { zh: '蓝鲸干饭娘', en: 'Blue Whale Foodie' },
    lab: { zh: 'DeepSeek · Q版手绘', en: 'DeepSeek · Chibi Ink' },
    tagline: {
      zh: '蓝发呆毛鲸鱼尾 · 抱饭碗摸鱼开源王',
      en: 'Blue ahoge & whale-fin maid hugging a steaming rice bowl + plush whale',
    },
    accent: '#4ea8ff',
    accent2: '#7be8ff',
    badgeDot: 'linear-gradient(135deg, #7be8ff, #3888ff)',
    desktopSrc: './assets/deepseek/desktop/gbuffer_2x2.png',
    mobileSrc: './assets/deepseek/mobile/gbuffer_2x2.png',
    mobileFocalY: -0.018,
    defaults: {
      styleMode: 'illustrated',
      depth: 0.048,
      normalScale: 0.52,
      lightPower: 1.05,
      metallic: 0.24,
      shadowStr: 0.42,
      foil: 0.56,
      foilMode: 'cosmos',
      lightColor: '#f2f9ff',
      rimColor: '#5cd6ff',
      overscan: 1.06,
      focalY: 0.0,
    },
  },
  {
    id: 'claude',
    name: { zh: 'Claude 娘', en: 'Claude-chan' },
    title: { zh: '傲娇书卷小姐', en: 'Tsundere Scholar' },
    lab: { zh: 'Anthropic · Q版手绘', en: 'Anthropic · Chibi Ink' },
    tagline: {
      zh: '暖橙卷发圆眼镜 · 严谨代码安全学霸',
      en: 'Warm amber curls, round glasses, hardcover tomes & sunburst charm',
    },
    accent: '#f5a65b',
    accent2: '#ffd085',
    badgeDot: 'linear-gradient(135deg, #ffd085, #e67e45)',
    desktopSrc: './assets/claude/desktop/gbuffer_2x2.png',
    mobileSrc: './assets/claude/mobile/gbuffer_2x2.png',
    mobileFocalY: -0.024,
    defaults: {
      styleMode: 'illustrated',
      depth: 0.048,
      normalScale: 0.52,
      lightPower: 1.05,
      metallic: 0.24,
      shadowStr: 0.42,
      foil: 0.54,
      foilMode: 'gold',
      lightColor: '#fff6ea',
      rimColor: '#ffb067',
      overscan: 1.06,
      focalY: 0.0,
    },
  },
  {
    id: 'gpt',
    name: { zh: 'GPT 娘', en: 'GPT-chan' },
    title: { zh: '银发白龙大姐', en: 'Silver Dragon Senpai' },
    lab: { zh: 'OpenAI · Q版手绘', en: 'OpenAI · Chibi Ink' },
    tagline: {
      zh: '银白龙角小茶杯 · 优雅全能初代前辈',
      en: 'Silver dragon horns, teacup & emerald origami polyhedron on starry clouds',
    },
    accent: '#2ee6a6',
    accent2: '#78e6ff',
    badgeDot: 'linear-gradient(135deg, #5ef5c0, #46c8e0)',
    desktopSrc: './assets/gpt/desktop/gbuffer_2x2.png',
    mobileSrc: './assets/gpt/mobile/gbuffer_2x2.png',
    mobileFocalY: -0.025,
    defaults: {
      styleMode: 'illustrated',
      depth: 0.048,
      normalScale: 0.52,
      lightPower: 1.05,
      metallic: 0.24,
      shadowStr: 0.42,
      foil: 0.56,
      foilMode: 'prism',
      lightColor: '#f4fff9',
      rimColor: '#3ee8b0',
      overscan: 1.06,
      focalY: 0.0,
    },
  },
  {
    id: 'gemini',
    name: { zh: 'Gemini 娘', en: 'Gemini-chan' },
    title: { zh: '异色瞳星猫娘', en: 'Heterochromia Star-Neko' },
    lab: { zh: 'Google DeepMind · Q版手绘', en: 'Google DeepMind · Chibi Ink' },
    tagline: {
      zh: '蓝紫双马尾异色瞳 · 四芒星多模态元气少女',
      en: 'Pastel twin-tails, neko ears, blue/gold eyes & glowing 4-point star plush',
    },
    accent: '#78b8ff',
    accent2: '#c084fc',
    badgeDot: 'linear-gradient(135deg, #7cd4ff, #9b72cb, #da6678)',
    desktopSrc: './assets/gemini/desktop/gbuffer_2x2.png',
    mobileSrc: './assets/gemini/mobile/gbuffer_2x2.png',
    mobileFocalY: -0.026,
    defaults: {
      styleMode: 'illustrated',
      depth: 0.048,
      normalScale: 0.52,
      lightPower: 1.05,
      metallic: 0.24,
      shadowStr: 0.42,
      foil: 0.58,
      foilMode: 'prism',
      lightColor: '#f4f8ff',
      rimColor: '#78b8ff',
      overscan: 1.06,
      focalY: 0.0,
    },
  },
];

const I18N = {
  zh: {
    pageTitle: 'AI 模型娘 · 裸眼 3D 物理打光屏保 & 锁屏壁纸馆',
    ratioFull: '全屏',
    ratioPhone: '手机 9:19.5',
    ratioTablet: '平板 4:3',
    btnFullscreen: '⛶ 全屏屏保 (F)',
    btnExport: '⬇ 导出屏保',
    swapToPhone: '📱 切至手机锁屏 9:19.5',
    swapToDesktop: '🖥 切回桌面横屏 16:9',
    fsHint: '按 ESC 或双击退出全屏 · 静止 2.5s 自动隐藏界面',
    btnExitFs: '退出全屏',
    dropTitle: '松开加载自定义模型娘 2×2 G-Buffer',
    dropSub: '自动识别 16:9 横屏 / 9:16 竖屏 · 实时修复深度极性与边缘撕裂',
    drawerTitle: '模型娘屏保控制台',
    secClock: '时钟与锁屏层 (DEPTH CLOCK)',
    optAuto: '自动',
    optDepthClock: '景深遮挡',
    optTopClock: '顶层显示',
    optOff: '关闭',
    optLayoutAuto: '自动布局',
    optLayoutLock: '手机锁屏',
    optLayoutCenter: '居中',
    optLayoutCorner: '角落',
    lblScrim: '时钟暗角可读性 (Scrim)',
    secMotion: '运动与天色光照',
    optCruise: '自动巡光',
    optInteractive: '仅跟随',
    optStill: '静止',
    optSchedPreset: '角色专属光',
    optSchedReal: '真实时间',
    optSchedManual: '24h 预览',
    lblHour: '昼夜时间轴 (24h Circadian)',
    swAstral: '星穹霓虹',
    swAmber: '琥珀流金',
    swJade: '量子翠环',
    swAbyss: '沧渊深蓝',
    secQuality: '画质与功耗档位',
    optHigh: '极致',
    optBalanced: '均衡',
    optEco: '低功耗 Eco',
    secMaterial: '手绘渲染质感 & 全息镀膜',
    optStyleIllus: '手绘纸雕 / 亚克力',
    optStyleFlat: '纯 2.5D 纸层',
    optStylePbr: '轻黏土立体',
    optFoilPrism: '幻彩全息',
    optFoilCosmos: '星尘碎闪',
    optFoilGold: '鎏金浮雕',
    optFoilOff: '无镀膜',
    optFitCover: '铺满裁切 Cover',
    optFitContain: '完整留边 Contain',
    lblDepth: '裸眼 3D 纵深 (POM Depth)',
    lblNormal: '柔和纸雕凹凸 (Normal)',
    lblMetal: '纸面柔光反射 (Sheen)',
    lblFoil: '亚克力斜扫 / 星闪 (Foil)',
    lblOverscan: '防边缘撕裂缩放 (Overscan)',
    lblFocalY: '画面上下焦点偏移 (Focal Y)',
    secXray: 'X-RAY 调试通道',
    dbgFinal: '3D 成品',
    dbgAlbedo: '2D 原图',
    dbgClay: '白模打光',
    dbgQuad: '2×2 原表',
    secCustom: '自制新模型娘 & 实用工具',
    btnOpenPrompt: '复制模型娘咒语',
    btnUpload: '＋ 导入本地模型娘 2×2 图（支持拖放）',
    btnAwaken: '✦ 觉醒动画',
    btnGyro: '📱 陀螺仪',
    btnReset: '↺ 重置',
    exportModalDesc: '单文件离线 HTML 内嵌 G-Buffer 贴图与零依赖 WebGL 着色器。推荐导出「双端自适应版」：电脑横屏自动载入 16:9 宽屏画幅，手机竖屏自动切换 9:16 锁屏构图与景深时钟！',
    btnWeJson: '⬇ 下载 Wallpaper Engine project.json',
    platWinTitle: 'Windows 桌面壁纸 / 屏保',
    platWinDesc: '将导出的 HTML（重命名为 <code>index.html</code>）与 <code>project.json</code> 放入同一文件夹，拖入 <b>Wallpaper Engine</b> 或 <b>Lively Wallpaper</b>。',
    platMacTitle: 'macOS 壁纸 / 屏保',
    platMacDesc: '壁纸用 <b>Plash</b> 加载 HTML；系统屏保用开源 <b>WebViewScreenSaver</b> 指向该文件即可。',
    platAndTitle: 'Android 手机锁屏 / 壁纸',
    platAndDesc: '手机浏览器全屏即可体验陀螺仪，或套入 <code>WallpaperService</code> 设为动态锁屏与壁纸。',
    platIosTitle: 'iOS 桌搭摆件时钟',
    platIosDesc: 'Safari 打开 HTML → 分享 → <b>添加到主屏幕</b>，开启陀螺仪即可横竖自适应作充电屏保时钟。',
    promptTitle: '各家模型娘 · 2×2 G-Buffer 咒语模板',
    ptabDesktop: '桌面横屏 16:9 模板',
    ptabMobile: '手机锁屏 9:16 模板',
    ptabExtra: 'Qwen / Kimi / Grok 娘配方',
    btnCopyPrompt: '📋 复制当前 Prompt',
    aspectLand: (w, h) => `原生横版 16:9 (${w}×${h})`,
    aspectPort: (w, h) => `原生竖版 9:16 (${w}×${h})`,
    aspectCustom: (isLand, r, w, h) => `${isLand ? '原生横版' : '原生竖版'} ${r}:1 (${w}×${h})`,
    mismatchWarn: '⚠ 比例不匹配 · ',
    tSwitchedPort: (n) => `已切换 ${n} · 手机竖版 9:16 原图`,
    tSwitchedLand: (n) => `已切换 ${n} · 桌面横版 16:9 原图`,
    tReset: (n) => `已恢复 ${n} 默认参数`,
    tGyroOk: '已开启手机陀螺仪联动',
    tGyroDeny: '陀螺仪权限被拒绝',
    tGyroNa: '当前设备不支持陀螺仪或需 HTTPS 环境',
    tFsDeny: '浏览器限制无法自动全屏，请按 F11',
    tUploadBad: '请上传 PNG / JPG / WebP 格式的 2×2 G-Buffer 图像',
    tUploadPort: '已识别为竖版模型娘 2×2 原图，自动切至手机竖屏',
    tUploadLand: '已识别为横版模型娘 2×2 原图，自动切至桌面横屏',
    tCopyPrompt: '已复制 Prompt 到剪贴板',
    expTitle: (n) => `导出「${n}」独立全屏屏保`,
    expBtnPort: (n) => `⬇ 下载当前「${n}」竖版 (9:16) HTML`,
    expBtnLand: (n) => `⬇ 下载当前「${n}」横版 (16:9) HTML`,
    expBtnDual: (n) => `⬇ 下载「${n}」电脑+手机双端自适应 HTML`,
    tPackSingle: '正在打包单端屏保 HTML...',
    tPackDual: (n) => `正在打包「${n}」横竖双端自适应 HTML...`,
    tPackDone: (fn) => `已导出 ${fn}`,
    tWeDone: '已下载 Wallpaper Engine project.json',
  },
  en: {
    pageTitle: 'AI Model-Girls · 3D Relit Chibi Screensaver & Lockscreen Studio',
    ratioFull: 'Full',
    ratioPhone: 'Phone 9:19.5',
    ratioTablet: 'Tablet 4:3',
    btnFullscreen: '⛶ Screensaver (F)',
    btnExport: '⬇ Export HTML',
    swapToPhone: '📱 Switch to Phone 9:19.5',
    swapToDesktop: '🖥 Switch to Desktop 16:9',
    fsHint: 'Press ESC or double-click to exit · HUD auto-hides after 2.5s idle',
    btnExitFs: 'Exit Fullscreen',
    dropTitle: 'Drop custom Model-Girl 2×2 G-Buffer image',
    dropSub: 'Auto-detects 16:9 vs 9:16 orientation · Anti-tear depth smoothing',
    drawerTitle: 'Wallpaper Rig & Shader Controls',
    secClock: 'DEPTH CLOCK & LOCKSCREEN',
    optAuto: 'Auto',
    optDepthClock: 'Depth Occluded',
    optTopClock: 'Always Top',
    optOff: 'Off',
    optLayoutAuto: 'Auto Layout',
    optLayoutLock: 'Lockscreen',
    optLayoutCenter: 'Center',
    optLayoutCorner: 'Corner',
    lblScrim: 'Clock Readability Scrim',
    secMotion: 'MOTION & CIRCADIAN LIGHTING',
    optCruise: 'Auto Cruise',
    optInteractive: 'Pointer Only',
    optStill: 'Still',
    optSchedPreset: 'Character Rig',
    optSchedReal: 'Real Clock',
    optSchedManual: '24h Scrub',
    lblHour: 'Circadian Time (24h)',
    swAstral: 'Astral Neon',
    swAmber: 'Amber Gold',
    swJade: 'Emerald',
    swAbyss: 'Abyss Blue',
    secQuality: 'QUALITY & POWER TIER',
    optHigh: 'High',
    optBalanced: 'Balanced',
    optEco: 'Eco',
    secMaterial: 'HAND-DRAWN SHADER & HOLO FOIL',
    optStyleIllus: 'Watercolor / Acrylic',
    optStyleFlat: '2.5D Paper Layers',
    optStylePbr: 'Soft Clay PBR',
    optFoilPrism: 'Prism Holo',
    optFoilCosmos: 'Stardust',
    optFoilGold: 'Liquid Gold',
    optFoilOff: 'No Foil',
    optFitCover: 'Fill Crop (Cover)',
    optFitContain: 'Letterbox (Contain)',
    lblDepth: 'POM 3D Depth',
    lblNormal: 'Paper Relief Normal',
    lblMetal: 'Paper Sheen',
    lblFoil: 'Acrylic Glare & Sparkle',
    lblOverscan: 'Anti-Tear Overscan',
    lblFocalY: 'Vertical Focal Shift',
    secXray: 'X-RAY DEBUG PASSES',
    dbgFinal: '3D Final',
    dbgAlbedo: '2D Albedo',
    dbgClay: 'Clay Sculpt',
    dbgQuad: '2×2 Sheet',
    secCustom: 'CUSTOM MODEL-GIRL & TOOLS',
    btnOpenPrompt: 'Copy Prompts',
    btnUpload: '＋ Load Local 2×2 Sheet (or Drop)',
    btnAwaken: '✦ Awaken',
    btnGyro: '📱 Gyro',
    btnReset: '↺ Reset',
    exportModalDesc: 'Exports a zero-dependency standalone HTML wallpaper with embedded G-Buffer maps & WebGL shader. Choose "Dual-Adaptive" to automatically switch between native 16:9 desktop art and 9:16 Depth Clock mobile lockscreen art!',
    btnWeJson: '⬇ Download Wallpaper Engine project.json',
    platWinTitle: 'Windows Desktop / Screensaver',
    platWinDesc: 'Rename the exported HTML to <code>index.html</code> alongside <code>project.json</code> in one folder and drop into <b>Wallpaper Engine</b> or <b>Lively</b>.',
    platMacTitle: 'macOS Wallpaper / Screensaver',
    platMacDesc: 'Load the HTML with <b>Plash</b> for desktop wallpaper, or point <b>WebViewScreenSaver</b> at the local file for a macOS screensaver.',
    platAndTitle: 'Android Live Lockscreen',
    platAndDesc: 'Open fullscreen in mobile browser for gyro parallax, or wrap in a minimal <code>WallpaperService</code> WebView.',
    platIosTitle: 'iOS Desk Standby Clock',
    platIosDesc: 'Open in Safari → Share → <b>Add to Home Screen</b>, grant Gyro access, and dock upright or sideways.',
    promptTitle: 'AI Model-Girls · 2×2 G-Buffer Prompt Templates',
    ptabDesktop: '16:9 Desktop Template',
    ptabMobile: '9:16 Phone Lockscreen',
    ptabExtra: 'Qwen / Kimi / Grok Recipes',
    btnCopyPrompt: '📋 Copy Current Prompt',
    aspectLand: (w, h) => `Native 16:9 (${w}×${h})`,
    aspectPort: (w, h) => `Native 9:16 (${w}×${h})`,
    aspectCustom: (isLand, r, w, h) => `${isLand ? 'Landscape' : 'Portrait'} ${r}:1 (${w}×${h})`,
    mismatchWarn: '⚠ Aspect Mismatch · ',
    tSwitchedPort: (n) => `Switched ${n} to native 9:16 mobile lockscreen`,
    tSwitchedLand: (n) => `Switched ${n} to native 16:9 desktop screensaver`,
    tReset: (n) => `Restored ${n} defaults`,
    tGyroOk: 'Device gyroscope enabled',
    tGyroDeny: 'Gyroscope permission denied',
    tGyroNa: 'Gyroscope unavailable (requires mobile/HTTPS)',
    tFsDeny: 'Fullscreen blocked by browser — press F11',
    tUploadBad: 'Please upload a PNG / JPG / WebP 2×2 G-Buffer image',
    tUploadPort: 'Detected portrait 2×2 sheet — switched to mobile lockscreen preview',
    tUploadLand: 'Detected landscape 2×2 sheet — switched to desktop widescreen preview',
    tCopyPrompt: 'Copied prompt to clipboard',
    expTitle: (n) => `Export "${n}" Standalone Screensaver`,
    expBtnPort: (n) => `⬇ Download "${n}" Portrait (9:16) HTML`,
    expBtnLand: (n) => `⬇ Download "${n}" Widescreen (16:9) HTML`,
    expBtnDual: (n) => `⬇ Download "${n}" Dual-Adaptive (Desktop + Mobile) HTML`,
    tPackSingle: 'Packaging standalone HTML screensaver...',
    tPackDual: (n) => `Packaging "${n}" dual-adaptive HTML...`,
    tPackDone: (fn) => `Exported ${fn}`,
    tWeDone: 'Downloaded Wallpaper Engine project.json',
  },
};

const PROMPTS = {
  desktop: `Generate a single high-resolution 2x2 technical G-Buffer contact sheet (exact 16:9 widescreen landscape aspect ratio).

CRITICAL LAYOUT & ALIGNMENT RULES:
- Exact 2x2 grid splitting the full image into 4 mathematically equal quadrants (each exactly 50% width x 50% height).
- EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines or black gutters, ZERO text, ZERO letters, ZERO watermarks.
- PIXEL-PERFECT ALIGNMENT: All four quadrants depict the EXACT SAME character, camera viewpoint, proportions, and silhouette down to every pixel.

ART STYLE (CRITICAL):
- Strictly 2.5-head-tall adorable Q-version (chibi) hand-drawn anime illustration in a cozy watercolor + colored-pencil + soft dark-brown ink lineart storybook style with gentle visible paper texture, big sparkling chibi eyes, rosy cheeks.
- NO 3D CGI render, NO realistic adult proportions, NO shiny plastic skin, NO metallic RPG armor.

SUBJECT (shown identically in all 4 quadrants):
Wide cozy hand-drawn storybook diorama of [Chibi Model-Girl character posed slightly right-of-center leaving clean dark starry space on the lower-left for a clock, hugging or holding her signature cute prop toward the foreground edges].

EXACT 4 QUADRANTS:
- TOP-LEFT (RGB Albedo): Cozy watercolor & colored-pencil 2.5-head chibi illustration with soft brown ink lineart and even bright storybook lighting.
- TOP-RIGHT (Metric Depth Map): Pure grayscale paper-cut diorama depth map (closest foreground props = #FFFFFF, chibi head/body = #D4D4D4..#A0A0A0, midground = #525252, far sky = #080808).
- BOTTOM-LEFT (Tangent-Space 3D Normal Map): OpenGL tangent-space RGB normal map encoding soft plump paper-relief contours (#8080FF flat sky, smooth gentle pillow normals; no ink lines or baked shadows).
- BOTTOM-RIGHT (Subject Mask): Pure B&W mask (chibi character + foreground props = #FFFFFF, far sky = #000000).`,

  mobile: `Generate a single high-resolution 2x2 technical G-Buffer contact sheet (exact 9:16 vertical portrait aspect ratio).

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
- BOTTOM-RIGHT (Subject Mask): Pure B&W mask (chibi character + foreground prop = #FFFFFF, top sky = #000000).`,

  extra: `【扩展 Q 版手绘模型娘配方 / Custom Chibi Model-Girl Recipes】

1. Qwen 娘（通义千问 · Q版国风紫发大小姐）
Adorable 2.5-head chibi Chinese-style scholar lady with fluffy violet-indigo twin buns, cute cloud ribbons, cozy lavender-and-cream silk hanfu jacket, holding a glowing pastel folding fan & tiny amethyst star lantern toward the foreground lens against a starry watercolor night sky.

2. Kimi 娘（月之暗面 · Q版银月黑发少女）
Adorable 2.5-head chibi lunar girl with fluffy obsidian-black bob hair, silver crescent-moon hairclip, cozy oversized midnight-navy knitted sweater, hugging a glowing crescent moon pillow against a starry watercolor night sky.

3. Grok 娘（X 平台 · Q版金发小恶魔雌小鬼）
Adorable 2.5-head chibi cheeky little devil girl with fluffy golden twin-tails, cute tiny dark-crimson devil horns and bat wings, smug playful grin, cozy black-and-red hoodie holding a cute glowing Mars star plushie toward the lens.`,
};

const queryParams = new URLSearchParams(window.location.search);
if (queryParams.get('embed') === '1') {
  document.body.classList.add('is-embed');
}

function detectInitialLang() {
  const q = queryParams.get('lang');
  if (q && q in I18N) return q;
  try {
    const saved = localStorage.getItem('relight-wp-lang');
    if (saved && saved in I18N) return saved;
    const potebo = localStorage.getItem('potebo-lang');
    if (potebo === 'en') return 'en';
  } catch {}
  return 'zh';
}

let lang = detectInitialLang();
const tr = (key) => I18N[lang]?.[key] ?? I18N.zh[key];

const wallpaperEl = document.getElementById('wallpaper');
const deviceFrame = document.getElementById('deviceFrame');
const charBar = document.getElementById('charBar');
const stageBadge = document.getElementById('stageBadge');
const stageStatsText = document.getElementById('stageStatsText');
const drawerStats = document.getElementById('drawerStats');
const dayHourRow = document.getElementById('dayHourRow');
const charDot = document.getElementById('charDot');
const charLab = document.getElementById('charLab');
const charName = document.getElementById('charName');
const charTitle = document.getElementById('charTitle');
const charTagline = document.getElementById('charTagline');
const quickRatioSwapBtn = document.getElementById('quickRatioSwapBtn');

let activeModel = MODELS[0];
let activeRatio = 'full';
let lastDesktopRatio = 'full';
let customDataUrl = null;
let customFileName = '';
let manualClockModeOverride = false;

const state = {
  ...MODELS[0].defaults,
  fit: 'cover',
  motionMode: 'cruise',
  quality: 'balanced',
  clockMode: 'auto',
  clockLayout: 'auto',
  clockScrim: 0.30,
  lightSchedule: 'preset',
  dayHour: 18.0,
  debugMode: 'final',
};

const sliders = {
  clockScrim: { el: document.getElementById('slScrim'), out: document.getElementById('valScrim'), fmt: (v) => Number(v).toFixed(2) },
  dayHour: {
    el: document.getElementById('slHour'),
    out: document.getElementById('valHour'),
    fmt: (v) => {
      const h = Math.floor(v) % 24;
      const m = Math.round((v - Math.floor(v)) * 60);
      return `${String(h).padStart(2, '0')}:${String(m === 60 ? 0 : m).padStart(2, '0')}`;
    },
  },
  depth: { el: document.getElementById('slDepth'), out: document.getElementById('valDepth'), fmt: (v) => Number(v).toFixed(3) },
  normalScale: { el: document.getElementById('slNormal'), out: document.getElementById('valNormal'), fmt: (v) => Number(v).toFixed(2) },
  metallic: { el: document.getElementById('slMetal'), out: document.getElementById('valMetal'), fmt: (v) => Number(v).toFixed(2) },
  foil: { el: document.getElementById('slFoil'), out: document.getElementById('valFoil'), fmt: (v) => Number(v).toFixed(2) },
  overscan: { el: document.getElementById('slOverscan'), out: document.getElementById('valOverscan'), fmt: (v) => `${Number(v).toFixed(2)}×` },
  focalY: { el: document.getElementById('slFocalY'), out: document.getElementById('valFocalY'), fmt: (v) => Number(v).toFixed(2) },
};

let toastTimer = 0;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function isPortraitRatio(ratio = activeRatio) {
  return ratio === '9-19.5';
}

function applyCharacterTheme(model) {
  document.documentElement.style.setProperty('--accent', model.accent);
  document.documentElement.style.setProperty('--accent-warm', model.accent2);
  charDot.style.background = model.badgeDot;
  charLab.textContent = model.lab[lang] || model.lab.zh;
  charName.textContent = model.name[lang] || model.name.zh;
  charTitle.textContent = model.title[lang] || model.title.zh;
  charTagline.textContent = model.tagline[lang] || model.tagline.zh;
}

function renderCharBar() {
  charBar.innerHTML = '';
  for (const m of MODELS) {
    const btn = document.createElement('button');
    btn.className = `char-chip ${!customDataUrl && m.id === activeModel.id ? 'active' : ''}`;
    btn.dataset.id = m.id;
    const n = m.name[lang] || m.name.zh;
    const sub = m.title[lang] || m.title.zh;
    btn.innerHTML = `<span class="chip-dot" style="background:${m.badgeDot}"></span><span>${n}</span><span class="chip-sub">${sub}</span>`;
    btn.addEventListener('click', () => selectModel(m));
    charBar.appendChild(btn);
  }
}

function applyLang(nextLang) {
  lang = nextLang in I18N ? nextLang : 'zh';
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.title = tr('pageTitle');
  try { localStorage.setItem('relight-wp-lang', lang); } catch {}

  document.querySelectorAll('#langSwitch .lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = tr(el.dataset.i18n);
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const val = tr(el.dataset.i18nHtml);
    if (typeof val === 'string') el.innerHTML = val;
  });

  applyCharacterTheme(activeModel);
  renderCharBar();
  syncQuickSwapBtn();
  updateStageBadge();
}

function formatAspectLabel(stats) {
  const r = stats.texAspect;
  if (Math.abs(r - 16 / 9) < 0.08) return tr('aspectLand')(stats.quadWidth, stats.quadHeight);
  if (Math.abs(r - 9 / 16) < 0.06) return tr('aspectPort')(stats.quadWidth, stats.quadHeight);
  return tr('aspectCustom')(r >= 1, r.toFixed(2), stats.quadWidth, stats.quadHeight);
}

function updateStageBadge() {
  const stats = wallpaperEl.getStats();
  const aspectLabel = formatAspectLabel(stats);
  const prefix = stats.orientationMismatch ? tr('mismatchWarn') : '';
  stageBadge.classList.toggle('mismatch', !!stats.orientationMismatch);
  stageStatsText.textContent = `${prefix}${aspectLabel} · ${stats.fps} FPS · ${stats.quality.toUpperCase()}`;
  drawerStats.textContent = `${stats.quality.toUpperCase()} · POM ${stats.pomSteps}+${stats.shadowSteps}`;
}

function syncQuickSwapBtn() {
  quickRatioSwapBtn.textContent = isPortraitRatio() ? tr('swapToDesktop') : tr('swapToPhone');
}

function setDeviceRatio(ratio) {
  const wasPortrait = isPortraitRatio();
  const nextPortrait = isPortraitRatio(ratio);
  activeRatio = ratio;
  if (!nextPortrait) lastDesktopRatio = ratio;

  document.body.classList.toggle('ratio-full', ratio === 'full');
  deviceFrame.className = `device-frame ratio-${ratio}`;
  document.querySelectorAll('#ratioBar .ratio-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.ratio === ratio);
  });
  syncQuickSwapBtn();

  if (!customDataUrl && wasPortrait !== nextPortrait) {
    const nextSrc = nextPortrait ? activeModel.mobileSrc : activeModel.desktopSrc;
    wallpaperEl.loadSheet(nextSrc, { autoSmooth: false });
    state.overscan = nextPortrait ? 1.10 : activeModel.defaults.overscan;
    state.focalY = nextPortrait ? activeModel.mobileFocalY : activeModel.defaults.focalY;
    if (!manualClockModeOverride) {
      state.clockMode = 'auto';
    }
    syncUI();
    const mName = activeModel.name[lang] || activeModel.name.zh;
    showToast(nextPortrait ? tr('tSwitchedPort')(mName) : tr('tSwitchedLand')(mName));
  }
  requestAnimationFrame(updateStageBadge);
}

function syncSegGroup(groupId, activeVal) {
  document.querySelectorAll(`#${groupId} .seg-btn`).forEach((b) => {
    b.classList.toggle('active', b.dataset.val === activeVal);
  });
}

function syncUI() {
  wallpaperEl.setParams({
    styleMode: state.styleMode,
    fit: state.fit,
    overscan: state.overscan,
    focalY: state.focalY,
    depth: state.depth,
    normalScale: state.normalScale,
    lightPower: state.lightPower,
    lightColor: state.lightColor,
    rimColor: state.rimColor,
    metallic: state.metallic,
    shadowStr: state.shadowStr,
    foil: state.foil,
    foilMode: state.foilMode,
    motionMode: state.motionMode,
    quality: state.quality,
    clockMode: state.clockMode,
    clockLayout: state.clockLayout,
    clockScrim: state.clockScrim,
    lightSchedule: state.lightSchedule,
    dayHour: state.dayHour,
    debugMode: state.debugMode,
  });

  for (const [k, s] of Object.entries(sliders)) {
    s.el.value = state[k];
    s.out.textContent = s.fmt(state[k]);
  }

  dayHourRow.classList.toggle('disabled', state.lightSchedule !== 'manual-hour');

  syncSegGroup('styleModeGroup', state.styleMode);
  syncSegGroup('clockModeGroup', state.clockMode);
  syncSegGroup('clockLayoutGroup', state.clockLayout);
  syncSegGroup('motionGroup', state.motionMode);
  syncSegGroup('scheduleGroup', state.lightSchedule);
  syncSegGroup('qualityGroup', state.quality);
  syncSegGroup('foilGrid', state.foilMode);
  syncSegGroup('fitGroup', state.fit);
  syncSegGroup('debugGroup', state.debugMode);

  document.querySelectorAll('#lightSwatches .swatch').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.key === state.lightColor && btn.dataset.rim === state.rimColor);
  });
}

function selectModel(model) {
  activeModel = model;
  customDataUrl = null;
  customFileName = '';
  wallpaperEl.stopAwakenReveal();
  wallpaperEl.setParams({ autoSmooth: false });

  const portrait = isPortraitRatio();
  const targetSrc = portrait ? model.mobileSrc : model.desktopSrc;
  wallpaperEl.loadSheet(targetSrc, { autoSmooth: false });

  Object.assign(state, model.defaults, {
    overscan: portrait ? 1.10 : model.defaults.overscan,
    focalY: portrait ? model.mobileFocalY : model.defaults.focalY,
    debugMode: 'final',
    clockMode: manualClockModeOverride ? state.clockMode : 'auto',
  });
  applyCharacterTheme(model);
  renderCharBar();
  syncUI();
  requestAnimationFrame(updateStageBadge);
}

// Language switcher
document.querySelectorAll('#langSwitch .lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

// Wire ratio & quick swap
document.querySelectorAll('#ratioBar .ratio-btn').forEach((btn) => {
  btn.addEventListener('click', () => setDeviceRatio(btn.dataset.ratio));
});
quickRatioSwapBtn.addEventListener('click', () => {
  setDeviceRatio(isPortraitRatio() ? lastDesktopRatio : '9-19.5');
});

// Wire drawer toggle
document.getElementById('drawerToggleBtn').addEventListener('click', () => {
  document.body.classList.toggle('drawer-open');
});
document.getElementById('closeDrawerBtn').addEventListener('click', () => {
  document.body.classList.remove('drawer-open');
});

// Wire segmented groups
function bindSeg(groupId, prop, onChange) {
  document.querySelectorAll(`#${groupId} .seg-btn`).forEach((btn) => {
    btn.addEventListener('click', () => {
      state[prop] = btn.dataset.val;
      if (onChange) onChange(state[prop]);
      syncUI();
    });
  });
}

bindSeg('styleModeGroup', 'styleMode');
bindSeg('clockModeGroup', 'clockMode', (val) => {
  manualClockModeOverride = val !== 'auto';
});
bindSeg('clockLayoutGroup', 'clockLayout');
bindSeg('motionGroup', 'motionMode');
bindSeg('scheduleGroup', 'lightSchedule');
bindSeg('qualityGroup', 'quality');
bindSeg('foilGrid', 'foilMode');
bindSeg('fitGroup', 'fit');
bindSeg('debugGroup', 'debugMode');

// Wire sliders
for (const [k, s] of Object.entries(sliders)) {
  s.el.addEventListener('input', () => {
    state[k] = Number(s.el.value);
    if (k === 'dayHour' && state.lightSchedule !== 'manual-hour') {
      state.lightSchedule = 'manual-hour';
    }
    syncUI();
  });
}

// Wire light swatches
document.querySelectorAll('#lightSwatches .swatch').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.lightSchedule = 'preset';
    state.lightColor = btn.dataset.key;
    state.rimColor = btn.dataset.rim;
    syncUI();
  });
});

// Quick actions
document.getElementById('awakenBtn').addEventListener('click', () => {
  state.debugMode = 'final';
  syncUI();
  wallpaperEl.playAwakenReveal();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  manualClockModeOverride = false;
  const portrait = isPortraitRatio();
  Object.assign(state, activeModel.defaults, {
    overscan: portrait ? 1.10 : activeModel.defaults.overscan,
    focalY: portrait ? activeModel.mobileFocalY : activeModel.defaults.focalY,
    fit: 'cover',
    motionMode: 'cruise',
    clockMode: 'auto',
    clockLayout: 'auto',
    clockScrim: 0.30,
    lightSchedule: 'preset',
    debugMode: 'final',
  });
  wallpaperEl.resetView();
  syncUI();
  showToast(tr('tReset')(activeModel.name[lang] || activeModel.name.zh));
});

document.getElementById('gyroBtn').addEventListener('click', async () => {
  try {
    const ok = await wallpaperEl.requestGyro();
    showToast(ok ? tr('tGyroOk') : tr('tGyroDeny'));
  } catch {
    showToast(tr('tGyroNa'));
  }
});

// Fullscreen screensaver & idle HUD auto-hide
let idleTimer = 0;
function wakeHud() {
  document.body.classList.remove('screensaver-idle');
  clearTimeout(idleTimer);
  if (document.fullscreenElement) {
    idleTimer = setTimeout(() => document.body.classList.add('screensaver-idle'), 2500);
  }
}

async function toggleFullscreen() {
  if (!document.fullscreenElement) {
    setDeviceRatio('full');
    document.body.classList.remove('drawer-open');
    try {
      await document.documentElement.requestFullscreen();
    } catch {
      showToast(tr('tFsDeny'));
    }
  } else {
    await document.exitFullscreen();
  }
}

document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);
document.getElementById('exitFsBtn').addEventListener('click', () => document.exitFullscreen().catch(() => {}));
window.addEventListener('keydown', (e) => {
  if ((e.key === 'f' || e.key === 'F') && !e.target.matches('input, textarea')) {
    toggleFullscreen();
  }
});
document.addEventListener('fullscreenchange', () => {
  const isFs = !!document.fullscreenElement;
  document.body.classList.toggle('is-fullscreen', isFs);
  if (isFs) wakeHud();
  else {
    clearTimeout(idleTimer);
    document.body.classList.remove('screensaver-idle');
  }
});
window.addEventListener('pointermove', wakeHud, { passive: true });
window.addEventListener('pointerdown', wakeHud, { passive: true });

// Custom file upload & drag-drop
async function handleUpload(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast(tr('tUploadBad'));
    return;
  }
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  const img = await new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = reject;
    el.src = dataUrl;
  });
  const isPortrait = img.naturalWidth / Math.max(1, img.naturalHeight) < 0.9;

  customDataUrl = dataUrl;
  customFileName = file.name;
  await wallpaperEl.loadSheet(dataUrl, { autoSmooth: true });
  renderCharBar();
  state.debugMode = 'final';
  if (isPortrait) {
    state.clockMode = 'depth';
    setDeviceRatio('9-19.5');
    showToast(tr('tUploadPort'));
  } else {
    state.clockMode = 'top';
    setDeviceRatio(lastDesktopRatio);
    showToast(tr('tUploadLand'));
  }
  syncUI();
  requestAnimationFrame(updateStageBadge);
}

document.getElementById('fileInput').addEventListener('change', (e) => {
  if (e.target.files?.[0]) handleUpload(e.target.files[0]);
});

const dropOverlay = document.getElementById('dropOverlay');
let dragCounter = 0;
window.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dragCounter++;
  dropOverlay.classList.remove('hidden');
});
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('dragleave', (e) => {
  e.preventDefault();
  dragCounter = Math.max(0, dragCounter - 1);
  if (dragCounter === 0) dropOverlay.classList.add('hidden');
});
window.addEventListener('drop', (e) => {
  e.preventDefault();
  dragCounter = 0;
  dropOverlay.classList.add('hidden');
  const file = e.dataTransfer?.files?.[0];
  if (file) handleUpload(file);
});

// Modals
document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => document.getElementById(btn.dataset.close).classList.add('hidden'));
});
document.querySelectorAll('.modal-backdrop').forEach((bg) => {
  bg.addEventListener('click', (e) => {
    if (e.target === bg) bg.classList.add('hidden');
  });
});

let activePromptTab = 'desktop';
function renderPrompt() {
  document.getElementById('promptText').textContent = PROMPTS[activePromptTab];
  document.querySelectorAll('#promptTabs .tab-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.ptab === activePromptTab);
  });
}

document.getElementById('openPromptBtn').addEventListener('click', () => {
  renderPrompt();
  document.getElementById('promptModal').classList.remove('hidden');
});
document.querySelectorAll('#promptTabs .tab-btn').forEach((b) => {
  b.addEventListener('click', () => {
    activePromptTab = b.dataset.ptab;
    renderPrompt();
  });
});
document.getElementById('copyPromptBtn').addEventListener('click', async () => {
  await navigator.clipboard.writeText(PROMPTS[activePromptTab]);
  showToast(tr('tCopyPrompt'));
});

// Exporters
function triggerDownload(filename, content, mime = 'text/html;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function imageUrlToDataUrl(url) {
  if (url.startsWith('data:')) return url;
  const resp = await fetch(url);
  const blob = await resp.blob();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

function buildStandaloneHtml({ title, desktopUrl, portraitUrl = '', cfg }) {
  return `<!DOCTYPE html>
<html lang="${lang === 'en' ? 'en' : 'zh-CN'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <title>${title} · Relight 3D Screensaver</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 100%; height: 100%; overflow: hidden; background: #05070d; }
    relight-wallpaper { width: 100%; height: 100%; display: block; }
  </style>
</head>
<body>
  <relight-wallpaper
    id="wp"
    src="${desktopUrl}"${portraitUrl ? `\n    src-portrait="${portraitUrl}"` : ''}
    style-mode="${cfg.styleMode || 'illustrated'}"
    fit="${cfg.fit}"
    overscan="${cfg.overscan.toFixed(2)}"
    focal-y="${cfg.focalY.toFixed(2)}"
    depth="${cfg.depth.toFixed(3)}"
    normal-scale="${cfg.normalScale.toFixed(2)}"
    light-intensity="${cfg.lightPower.toFixed(2)}"
    light-color="${cfg.lightColor}"
    rim-color="${cfg.rimColor}"
    metallic="${cfg.metallic.toFixed(2)}"
    shadow="${cfg.shadowStr.toFixed(2)}"
    foil="${cfg.foil.toFixed(2)}"
    foil-mode="${cfg.foilMode}"
    motion-mode="${cfg.motionMode}"
    quality="${cfg.quality}"
    clock-mode="${cfg.clockMode}"
    clock-layout="${cfg.clockLayout}"
    clock-scrim="${cfg.clockScrim.toFixed(2)}"
    light-schedule="${cfg.lightSchedule}"
    day-hour="${cfg.dayHour.toFixed(2)}"
    gyro
  ></relight-wallpaper>
  <script type="module">
${cfg.safeJs}
  <\/script>
  <script>
    const wp = document.getElementById('wp');
    let lastTap = 0;
    window.addEventListener('dblclick', () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });
    window.addEventListener('pointerdown', () => {
      wp.requestGyro?.().catch(() => {});
      const now = Date.now();
      if (now - lastTap < 300 && !document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      }
      lastTap = now;
    }, { passive: true });
  <\/script>
</body>
</html>`;
}

document.getElementById('exportBtn').addEventListener('click', () => {
  const stats = wallpaperEl.getStats();
  const isPortrait = stats.texAspect < 0.9;
  const activeName = activeModel.name[lang] || activeModel.name.zh;
  const labelName = customDataUrl ? customFileName : activeName;
  document.getElementById('exportModalTitle').textContent = tr('expTitle')(labelName);
  document.getElementById('downloadHtmlBtn').textContent = isPortrait
    ? tr('expBtnPort')(labelName)
    : tr('expBtnLand')(labelName);
  document.getElementById('downloadDualHtmlBtn').textContent = tr('expBtnDual')(activeName);
  document.getElementById('exportModal').classList.remove('hidden');
});

document.getElementById('downloadHtmlBtn').addEventListener('click', async () => {
  showToast(tr('tPackSingle'));
  const currentSrc = customDataUrl || (isPortraitRatio() ? activeModel.mobileSrc : activeModel.desktopSrc);
  const [jsSource, sheetDataUrl] = await Promise.all([
    fetch('./src/relight-wallpaper.js').then((r) => r.text()),
    imageUrlToDataUrl(currentSrc),
  ]);
  const safeJs = jsSource.replace(/<\/script>/gi, '<\\/script>');
  const title = customDataUrl
    ? customFileName
    : `${activeModel.name[lang] || activeModel.name.zh} · ${activeModel.title[lang] || activeModel.title.zh}`;
  const html = buildStandaloneHtml({
    title,
    desktopUrl: sheetDataUrl,
    cfg: { ...state, safeJs },
  });
  const slug = customDataUrl ? 'custom' : `${activeModel.id}-${isPortraitRatio() ? 'mobile' : 'desktop'}`;
  const outName = `relight-wallpaper-${slug}.html`;
  triggerDownload(outName, html);
  showToast(tr('tPackDone')(outName));
});

document.getElementById('downloadDualHtmlBtn').addEventListener('click', async () => {
  const activeName = activeModel.name[lang] || activeModel.name.zh;
  showToast(tr('tPackDual')(activeName));
  const [jsSource, desktopDataUrl, portraitDataUrl] = await Promise.all([
    fetch('./src/relight-wallpaper.js').then((r) => r.text()),
    imageUrlToDataUrl(activeModel.desktopSrc),
    imageUrlToDataUrl(activeModel.mobileSrc),
  ]);
  const safeJs = jsSource.replace(/<\/script>/gi, '<\\/script>');
  const html = buildStandaloneHtml({
    title: `${activeName} · ${activeModel.title[lang] || activeModel.title.zh}`,
    desktopUrl: desktopDataUrl,
    portraitUrl: portraitDataUrl,
    cfg: { ...state, clockMode: 'auto', clockLayout: 'auto', safeJs },
  });
  const outName = `relight-wallpaper-${activeModel.id}-dual-adaptive.html`;
  triggerDownload(outName, html);
  showToast(tr('tPackDone')(outName));
});

document.getElementById('downloadWeJsonBtn').addEventListener('click', () => {
  const activeName = activeModel.name[lang] || activeModel.name.zh;
  const title = customDataUrl ? customFileName : `${activeName} · ${activeModel.title[lang] || activeModel.title.zh}`;
  const projectJson = {
    title: `Banana Relight 3D · ${title}`,
    type: 'web',
    file: 'index.html',
    description: 'Zero-dependency WebGL 1.0 AI Model-Girl 2x2 G-Buffer 3D Parallax & Depth Clock Live Wallpaper.',
    general: { supportsaudioprocessing: false },
    tags: ['Anime', 'Chibi', '3D', 'Clock'],
  };
  triggerDownload('project.json', JSON.stringify(projectJson, null, 2), 'application/json;charset=utf-8');
  showToast(tr('tWeDone'));
});

// Live FPS & native aspect badge
wallpaperEl.addEventListener('load', updateStageBadge);
setInterval(updateStageBadge, 600);

// Initialize
applyLang(lang);
syncUI();
updateStageBadge();
