import './relight-wallpaper.js';

const COLLECTIONS = {
  'anime-games': [
    {
      id: 'wukong',
      name: { zh: '天命人', en: 'Destined One' },
      title: { zh: '黑神话：悟空', en: 'Black Myth: Wukong' },
      lab: { zh: '黑神话 · 国风 3A 原画', en: 'Black Myth · Mythic Key-Art' },
      tagline: {
        zh: '凤翅紫金冠 × 如意金箍棒 · 苍穹金烬随视角流转',
        en: 'Fengchi phoenix crown & glowing Ruyi Jingu Bang piercing golden embers',
      },
      accent: '#ff9d3b',
      accent2: '#ffd06b',
      badgeDot: 'linear-gradient(135deg, #ffd06b, #ff6b2b)',
      desktopSrc: './assets/wukong/desktop/gbuffer_2x2.png',
      mobileSrc: './assets/wukong/mobile/gbuffer_2x2.png',
      mobileFocalY: -0.015,
      portraitFocalX: 0.0,
      defaults: {
        styleMode: 'anime',
        particleMode: 'embers',
        particleDensity: 0.90,
        clockStyle: 'editorial',
        depth: 0.052,
        normalScale: 0.78,
        lightPower: 1.18,
        metallic: 0.68,
        shadowStr: 0.50,
        foil: 0.56,
        foilMode: 'gold',
        lightColor: '#fff1d6',
        rimColor: '#ff9d3b',
        overscan: 1.06,
        focalX: 0.0,
        focalY: 0.0,
      },
    },
    {
      id: 'frieren',
      name: { zh: '芙莉莲', en: 'Frieren' },
      title: { zh: '葬送的芙莉莲', en: 'Beyond Journey\'s End' },
      lab: { zh: '葬送的芙莉莲 · 番剧原画', en: 'Frieren · Anime Key-Art' },
      tagline: {
        zh: '月夜极光 × 苍月草魔法阵 · 魔法星雪前后景深漂浮',
        en: 'Crescent staff & glowing Blue-Moon flowers amidst aurora arcane snow',
      },
      accent: '#76dcff',
      accent2: '#d5f3ff',
      badgeDot: 'linear-gradient(135deg, #b8f1ff, #549cff)',
      desktopSrc: './assets/frieren/desktop/gbuffer_2x2.png',
      mobileSrc: './assets/frieren/mobile/gbuffer_2x2.png',
      mobileFocalY: -0.015,
      portraitFocalX: 0.0,
      defaults: {
        styleMode: 'anime',
        particleMode: 'mana',
        particleDensity: 0.95,
        clockStyle: 'editorial',
        depth: 0.050,
        normalScale: 0.64,
        lightPower: 1.10,
        metallic: 0.36,
        shadowStr: 0.44,
        foil: 0.54,
        foilMode: 'cosmos',
        lightColor: '#eef8ff',
        rimColor: '#76dcff',
        overscan: 1.06,
        focalX: 0.0,
        focalY: 0.0,
      },
    },
    {
      id: 'miku',
      name: { zh: '初音未来', en: 'Hatsune Miku' },
      title: { zh: '未来歌姬', en: 'Virtual Diva' },
      lab: { zh: 'VOCALOID · 星夜霓虹原画', en: 'VOCALOID · Neon Key-Art' },
      tagline: {
        zh: '苍翠双马尾 × 水晶蝶音符 · 赛博星夜幻彩棱镜光',
        en: 'Turquoise twin-tails, crystal butterflies & prism equalizer notes',
      },
      accent: '#3bf0e4',
      accent2: '#7cd8ff',
      badgeDot: 'linear-gradient(135deg, #5fffe8, #28a9ff)',
      desktopSrc: './assets/miku/desktop/gbuffer_2x2.png',
      mobileSrc: './assets/miku/mobile/gbuffer_2x2.png',
      mobileFocalY: -0.018,
      portraitFocalX: 0.0,
      defaults: {
        styleMode: 'anime',
        particleMode: 'prism',
        particleDensity: 0.95,
        clockStyle: 'cyber',
        depth: 0.052,
        normalScale: 0.66,
        lightPower: 1.12,
        metallic: 0.42,
        shadowStr: 0.44,
        foil: 0.62,
        foilMode: 'prism',
        lightColor: '#ebffff',
        rimColor: '#3bf0e4',
        overscan: 1.06,
        focalX: 0.0,
        focalY: 0.0,
      },
    },
    {
      id: 'raiden',
      name: { zh: '雷电将军', en: 'Raiden Shogun' },
      title: { zh: '稻妻雷神', en: 'Genshin Impact' },
      lab: { zh: '原神 · 梦想一心立绘', en: 'Genshin · Electro Key-Art' },
      tagline: {
        zh: '紫电诸愿百眼之轮 × 梦想一太刀 · 漫天落樱立体视差',
        en: 'Chakra Desiderata & crackling purple katana through drifting sakura',
      },
      accent: '#c77dff',
      accent2: '#ff9ee5',
      badgeDot: 'linear-gradient(135deg, #d79eff, #7a38ff)',
      desktopSrc: './assets/raiden/desktop/gbuffer_2x2.png',
      mobileSrc: './assets/raiden/mobile/gbuffer_2x2.png',
      mobileFocalY: -0.020,
      portraitFocalX: 0.0,
      defaults: {
        styleMode: 'anime',
        particleMode: 'sakura',
        particleDensity: 1.00,
        clockStyle: 'editorial',
        depth: 0.054,
        normalScale: 0.72,
        lightPower: 1.14,
        metallic: 0.52,
        shadowStr: 0.46,
        foil: 0.58,
        foilMode: 'prism',
        lightColor: '#f5ecff',
        rimColor: '#c77dff',
        overscan: 1.06,
        focalX: 0.0,
        focalY: 0.0,
      },
    },
  ],
  'model-girls': [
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
      portraitFocalX: 0.0,
      defaults: {
        styleMode: 'illustrated',
        particleMode: 'mana',
        particleDensity: 0.45,
        clockStyle: 'modern',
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
        focalX: 0.0,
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
      portraitFocalX: 0.0,
      defaults: {
        styleMode: 'illustrated',
        particleMode: 'embers',
        particleDensity: 0.40,
        clockStyle: 'editorial',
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
        focalX: 0.0,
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
      portraitFocalX: 0.0,
      defaults: {
        styleMode: 'illustrated',
        particleMode: 'mana',
        particleDensity: 0.45,
        clockStyle: 'modern',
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
        focalX: 0.0,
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
      portraitFocalX: 0.0,
      defaults: {
        styleMode: 'illustrated',
        particleMode: 'prism',
        particleDensity: 0.50,
        clockStyle: 'modern',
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
        focalX: 0.0,
        focalY: 0.0,
      },
    },
  ],
};

const I18N = {
  zh: {
    pageTitle: '裸眼 3D 物理打光屏保 & 景深锁屏馆 | banana-relight-wallpaper',
    colAnime: '🔥 热门动漫/游戏',
    colModels: '🤖 AI 模型娘',
    ratioFull: '全屏',
    ratioPhone: '手机 9:19.5',
    ratioTablet: '平板 4:3',
    btnFullscreen: '⛶ 全屏屏保 (F)',
    btnExport: '⬇ 导出屏保',
    swapToPhone: '📱 切至手机锁屏 9:19.5',
    swapToDesktop: '🖥 切回桌面横屏 16:9',
    fsHint: '按 ESC 或双击退出全屏 · 静止 2.5s 自动隐藏界面',
    btnExitFs: '退出全屏',
    dropTitle: '松开加载自定义角色 2×2 G-Buffer',
    dropSub: '自动识别 16:9 横屏 / 9:16 竖屏 · 实时修复深度极性与边缘撕裂',
    drawerTitle: '3D 屏保导演控制台',
    secClock: '时钟与锁屏层 (DEPTH CLOCK)',
    optAuto: '自动',
    optDepthClock: '景深遮挡',
    optTopClock: '顶层显示',
    optOff: '关闭',
    optLayoutAuto: '自动布局',
    optLayoutLock: '手机锁屏',
    optLayoutCenter: '居中',
    optLayoutCorner: '角落',
    optClkModern: '现代圆体',
    optClkEditorial: '番剧衬线',
    optClkCyber: '赛博数显',
    lblScrim: '时钟暗角可读性 (Scrim)',
    secMotion: '运动、轮播与天色光照',
    optCruise: '自动巡光',
    optInteractive: '仅跟随',
    optStill: '静止',
    optSlideOff: '轮播关闭',
    optSchedPreset: '角色专属光',
    optSchedReal: '真实时间',
    optSchedManual: '24h 预览',
    lblHour: '昼夜时间轴 (24h Circadian)',
    swAstral: '星穹霓虹',
    swAmber: '琥珀流金',
    swJade: '量子翠环',
    swAbyss: '沧渊深蓝',
    secParticles: '3D 前后景粒子氛围',
    optPOff: '关闭',
    optPSakura: '落樱',
    optPEmbers: '金烬',
    optPMana: '魔法星雪',
    optPPrism: '幻彩星光',
    lblParticleDensity: '粒子密度 (Density)',
    secQuality: '画质与功耗档位',
    optHigh: '极致',
    optBalanced: '均衡',
    optEco: '低功耗 Eco',
    secMaterial: '着色器质感 & 全息镀膜',
    optStyleAnime: '番剧护脸',
    optStyleIllus: '手绘纸雕',
    optStyleFlat: '纯 2.5D',
    optStylePbr: '金属 PBR',
    optFoilPrism: '幻彩全息',
    optFoilCosmos: '星尘碎闪',
    optFoilGold: '鎏金浮雕',
    optFoilOff: '无镀膜',
    optFitCover: '铺满裁切 Cover',
    optFitContain: '完整留边 Contain',
    lblDepth: '裸眼 3D 纵深 (POM Depth)',
    lblNormal: '柔和纸雕凹凸 (Normal)',
    lblMetal: '武器金属高光 (Metallic)',
    lblFoil: '全息斜扫 / 星闪 (Foil)',
    lblOverscan: '防边缘撕裂缩放 (Overscan)',
    lblFocalY: '画面上下焦点偏移 (Focal Y)',
    secXray: 'X-RAY 调试通道',
    dbgFinal: '3D 成品',
    dbgAlbedo: '2D 原图',
    dbgClay: '白模打光',
    dbgQuad: '2×2 原表',
    secCustom: '自制新角色 & 实用工具',
    btnOpenPrompt: '复制角色咒语',
    btnUpload: '＋ 导入本地 2×2 G-Buffer 图（支持拖放）',
    btnAwaken: '✦ 觉醒动画',
    btnGyro: '📱 陀螺仪',
    btnReset: '↺ 重置',
    exportModalDesc: '单文件离线 HTML 内嵌 G-Buffer 贴图、3D 粒子与零依赖 WebGL 着色器。有专属竖版的角色推荐导出「双端自适应版」，根据横竖屏自动切换构图与景深时钟！',
    btnWeJson: '⬇ 下载 Wallpaper Engine project.json',
    platWinTitle: 'Windows 桌面壁纸 / 屏保',
    platWinDesc: '将导出的 HTML（重命名为 <code>index.html</code>）与 <code>project.json</code> 放入同一文件夹，拖入 <b>Wallpaper Engine</b> 或 <b>Lively Wallpaper</b>。',
    platMacTitle: 'macOS 壁纸 / 屏保',
    platMacDesc: '壁纸用 <b>Plash</b> 加载 HTML；系统屏保用开源 <b>WebViewScreenSaver</b> 指向该文件即可。',
    platAndTitle: 'Android 手机锁屏 / 壁纸',
    platAndDesc: '手机浏览器全屏即可体验陀螺仪，或套入 <code>WallpaperService</code> 设为动态锁屏与壁纸。',
    platIosTitle: 'iOS 桌搭摆件时钟',
    platIosDesc: 'Safari 打开 HTML → 分享 → <b>添加到主屏幕</b>，开启陀螺仪即可横竖自适应作充电屏保时钟。',
    promptTitle: '热门动漫 / 游戏角色 · 2×2 G-Buffer 咒语模板',
    ptabDesktop: '桌面横屏 16:9 模板',
    ptabMobile: '手机锁屏 9:16 模板',
    ptabExtra: '更多热门角色 / 模型娘配方',
    btnCopyPrompt: '📋 复制当前 Prompt',
    aspectLand: (w, h) => `原生横版 16:9 (${w}×${h})`,
    aspectPort: (w, h) => `原生竖版 9:16 (${w}×${h})`,
    aspectCustom: (isLand, r, w, h) => `${isLand ? '横版' : '竖版'} ${r}:1 (${w}×${h})`,
    mismatchWarn: '⚠ 比例不同 · ',
    tSwitchedPort: (n) => `已切换 ${n} · 手机竖版 9:16 原图`,
    tSwitchedLand: (n) => `已切换 ${n} · 桌面横版 16:9 原图`,
    tSwitchedFallbackPort: (n) => `${n} 暂以 16:9 智能居中展示手机锁屏`,
    tReset: (n) => `已恢复 ${n} 默认参数`,
    tSlideOn: (s) => `已开启屏保自动轮播（每 ${s} 秒切换）`,
    tSlideOff: '已关闭屏保自动轮播',
    tGyroOk: '已开启手机陀螺仪联动',
    tGyroDeny: '陀螺仪权限被拒绝',
    tGyroNa: '当前设备不支持陀螺仪或需 HTTPS 环境',
    tFsDeny: '浏览器限制无法自动全屏，请按 F11',
    tUploadBad: '请上传 PNG / JPG / WebP 格式的 2×2 G-Buffer 图像',
    tUploadPort: '已识别为竖版 2×2 原图，自动切至手机竖屏',
    tUploadLand: '已识别为横版 2×2 原图，自动切至桌面横屏',
    tCopyPrompt: '已复制 Prompt 到剪贴板',
    expTitle: (n) => `导出「${n}」独立全屏屏保`,
    expBtnPort: (n) => `⬇ 下载当前「${n}」竖版 (9:16) HTML`,
    expBtnLand: (n) => `⬇ 下载当前「${n}」横版 (16:9) HTML`,
    expBtnDual: (n) => `⬇ 下载「${n}」电脑+手机双端自适应 HTML`,
    expBtnDualNa: (n) => `「${n}」暂无独立 9:16 竖版（请下载上方 16:9 版）`,
    tPackSingle: '正在打包单端屏保 HTML...',
    tPackDual: (n) => `正在打包「${n}」横竖双端自适应 HTML...`,
    tPackDone: (fn) => `已导出 ${fn}`,
    tWeDone: '已下载 Wallpaper Engine project.json',
  },
  en: {
    pageTitle: '3D Relit Screensaver & Depth Lockscreen Studio | banana-relight-wallpaper',
    colAnime: '🔥 Anime & Games',
    colModels: '🤖 AI Model-Girls',
    ratioFull: 'Full',
    ratioPhone: 'Phone 9:19.5',
    ratioTablet: 'Tablet 4:3',
    btnFullscreen: '⛶ Screensaver (F)',
    btnExport: '⬇ Export HTML',
    swapToPhone: '📱 Switch to Phone 9:19.5',
    swapToDesktop: '🖥 Switch to Desktop 16:9',
    fsHint: 'Press ESC or double-click to exit · HUD auto-hides after 2.5s idle',
    btnExitFs: 'Exit Fullscreen',
    dropTitle: 'Drop custom character 2×2 G-Buffer image',
    dropSub: 'Auto-detects 16:9 vs 9:16 orientation · Anti-tear depth smoothing',
    drawerTitle: '3D Screensaver Director Controls',
    secClock: 'DEPTH CLOCK & LOCKSCREEN',
    optAuto: 'Auto',
    optDepthClock: 'Depth Occluded',
    optTopClock: 'Always Top',
    optOff: 'Off',
    optLayoutAuto: 'Auto Layout',
    optLayoutLock: 'Lockscreen',
    optLayoutCenter: 'Center',
    optLayoutCorner: 'Corner',
    optClkModern: 'Modern Sans',
    optClkEditorial: 'Editorial Serif',
    optClkCyber: 'Cyber Mono',
    lblScrim: 'Clock Readability Scrim',
    secMotion: 'MOTION, SLIDESHOW & LIGHTING',
    optCruise: 'Auto Cruise',
    optInteractive: 'Pointer Only',
    optStill: 'Still',
    optSlideOff: 'Playlist Off',
    optSchedPreset: 'Hero Rig',
    optSchedReal: 'Real Clock',
    optSchedManual: '24h Scrub',
    lblHour: 'Circadian Time (24h)',
    swAstral: 'Astral Neon',
    swAmber: 'Amber Gold',
    swJade: 'Emerald',
    swAbyss: 'Abyss Blue',
    secParticles: 'DEPTH-LAYERED 3D PARTICLES',
    optPOff: 'Off',
    optPSakura: 'Sakura',
    optPEmbers: 'Embers',
    optPMana: 'Arcane Snow',
    optPPrism: 'Prism Stars',
    lblParticleDensity: 'Particle Density',
    secQuality: 'QUALITY & POWER TIER',
    optHigh: 'High',
    optBalanced: 'Balanced',
    optEco: 'Eco',
    secMaterial: 'SHADER FINISH & HOLO FOIL',
    optStyleAnime: 'Anime Safe',
    optStyleIllus: 'Watercolor',
    optStyleFlat: '2.5D Paper',
    optStylePbr: 'Metallic PBR',
    optFoilPrism: 'Prism Holo',
    optFoilCosmos: 'Stardust',
    optFoilGold: 'Liquid Gold',
    optFoilOff: 'No Foil',
    optFitCover: 'Fill Crop (Cover)',
    optFitContain: 'Letterbox (Contain)',
    lblDepth: 'POM 3D Depth',
    lblNormal: 'Relief Normal Scale',
    lblMetal: 'Metallic Armor / Gear',
    lblFoil: 'Holo Sweep & Sparkle',
    lblOverscan: 'Anti-Tear Overscan',
    lblFocalY: 'Vertical Focal Shift',
    secXray: 'X-RAY DEBUG PASSES',
    dbgFinal: '3D Final',
    dbgAlbedo: '2D Albedo',
    dbgClay: 'Clay Sculpt',
    dbgQuad: '2×2 Sheet',
    secCustom: 'CUSTOM CHARACTER & TOOLS',
    btnOpenPrompt: 'Copy Prompts',
    btnUpload: '＋ Load Local 2×2 Sheet (or Drop)',
    btnAwaken: '✦ Awaken',
    btnGyro: '📱 Gyro',
    btnReset: '↺ Reset',
    exportModalDesc: 'Exports a zero-dependency standalone HTML wallpaper with embedded G-Buffer maps, 3D particles & WebGL shader. Choose "Dual-Adaptive" for characters with dedicated 9:16 sheets!',
    btnWeJson: '⬇ Download Wallpaper Engine project.json',
    platWinTitle: 'Windows Desktop / Screensaver',
    platWinDesc: 'Rename exported HTML to <code>index.html</code> alongside <code>project.json</code> in one folder and drop into <b>Wallpaper Engine</b> or <b>Lively</b>.',
    platMacTitle: 'macOS Wallpaper / Screensaver',
    platMacDesc: 'Load the HTML with <b>Plash</b> for desktop wallpaper, or point <b>WebViewScreenSaver</b> at the local file for a macOS screensaver.',
    platAndTitle: 'Android Live Lockscreen',
    platAndDesc: 'Open fullscreen in mobile browser for gyro parallax, or wrap in a minimal <code>WallpaperService</code> WebView.',
    platIosTitle: 'iOS Desk Standby Clock',
    platIosDesc: 'Open in Safari → Share → <b>Add to Home Screen</b>, grant Gyro access, and dock upright or sideways.',
    promptTitle: 'Anime & Game Heroes · 2×2 G-Buffer Prompt Templates',
    ptabDesktop: '16:9 Desktop Template',
    ptabMobile: '9:16 Phone Lockscreen',
    ptabExtra: 'More Hero & Chibi Recipes',
    btnCopyPrompt: '📋 Copy Current Prompt',
    aspectLand: (w, h) => `Native 16:9 (${w}×${h})`,
    aspectPort: (w, h) => `Native 9:16 (${w}×${h})`,
    aspectCustom: (isLand, r, w, h) => `${isLand ? 'Landscape' : 'Portrait'} ${r}:1 (${w}×${h})`,
    mismatchWarn: '⚠ Aspect · ',
    tSwitchedPort: (n) => `Switched ${n} to native 9:16 lockscreen`,
    tSwitchedLand: (n) => `Switched ${n} to native 16:9 desktop screensaver`,
    tSwitchedFallbackPort: (n) => `${n} using smart-centered 16:9 preview on phone`,
    tReset: (n) => `Restored ${n} defaults`,
    tSlideOn: (s) => `Auto-slideshow active (every ${s}s)`,
    tSlideOff: 'Auto-slideshow paused',
    tGyroOk: 'Device gyroscope enabled',
    tGyroDeny: 'Gyroscope permission denied',
    tGyroNa: 'Gyroscope unavailable (requires mobile/HTTPS)',
    tFsDeny: 'Fullscreen blocked by browser — press F11',
    tUploadBad: 'Please upload a PNG / JPG / WebP 2×2 G-Buffer image',
    tUploadPort: 'Detected portrait 2×2 sheet — switched to mobile lockscreen',
    tUploadLand: 'Detected landscape 2×2 sheet — switched to desktop widescreen',
    tCopyPrompt: 'Copied prompt to clipboard',
    expTitle: (n) => `Export "${n}" Standalone Screensaver`,
    expBtnPort: (n) => `⬇ Download "${n}" Portrait (9:16) HTML`,
    expBtnLand: (n) => `⬇ Download "${n}" Widescreen (16:9) HTML`,
    expBtnDual: (n) => `⬇ Download "${n}" Dual-Adaptive (Desktop + Mobile) HTML`,
    expBtnDualNa: (n) => `"${n}" 9:16 portrait sheet pending — download 16:9 HTML above`,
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
- EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines or black gutters, ZERO text, ZERO watermarks.
- PIXEL-PERFECT ALIGNMENT: All four quadrants depict the EXACT SAME composition, pose, camera perspective, and silhouette down to every pixel.

ART STYLE (CRITICAL):
- High-craft theatrical anime key-art / eastern mythic game splash-art (normal heroic proportions, matte expressive face skin with ZERO oily plastic CGI highlights).

SUBJECT (IDENTICAL in all 4 quadrants):
- [Hero Name & Pose] posed slightly RIGHT-OF-CENTER (x ≈ 58%-68%), leaving calm darker atmospheric space on the LOWER-LEFT for a desktop screensaver clock, while thrusting signature weapon / magic / props forward toward the camera lens for 3D POM parallax depth.

EXACT 4 QUADRANTS:
- TOP-LEFT (RGB Albedo): Vibrant full-color illustration with crisp even studio illumination.
- TOP-RIGHT (Metric Depth Map): Pure grayscale depth map (closest foreground prop/weapon = #FFFFFF, hero = #CCCCCC..#9A9A9A, midground = #4E4E4E, far sky = #080808).
- BOTTOM-LEFT (Tangent-Space 3D Normal Map): OpenGL tangent-space RGB normal map (#8080FF neutral sky, crisp directional bevels on weapons/armor/clothes; no ink lines).
- BOTTOM-RIGHT (Subject Mask): Pure B&W matte mask (hero + weapon + foreground elements = #FFFFFF, far sky = #000000).`,

  mobile: `Generate a single high-resolution 2x2 technical G-Buffer contact sheet (exact 9:16 vertical portrait aspect ratio).

CRITICAL LAYOUT & ALIGNMENT RULES:
- Exact 2x2 grid splitting the full image into 4 mathematically equal quadrants (each exactly 50% width x 50% height).
- EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines, ZERO text.
- PIXEL-PERFECT ALIGNMENT matching down to every pixel.

SUBJECT (IDENTICAL in all 4 quadrants):
- Vertical mobile lockscreen composition: TOP 28% is clean uncluttered deep starry sky (reserved behind phone clock), while LOWER 72% features [Hero silhouette/crown/cat ears/horns peaking at 25%-29% from top for iOS Depth Clock overlap], projecting weapon/prop toward foreground camera.

EXACT 4 QUADRANTS:
- TOP-LEFT (RGB Albedo): Full-color anime key-art illustration.
- TOP-RIGHT (Metric Depth Map): Pure grayscale depth map (closest foreground = #FFFFFF, hero = #CCCCCC..#9A9A9A, top sky = #080808).
- BOTTOM-LEFT (Tangent-Space 3D Normal Map): OpenGL tangent-space RGB normal map (#8080FF flat sky, smooth contours, no ink lines).
- BOTTOM-RIGHT (Subject Mask): Pure B&W mask (hero + foreground prop = #FFFFFF, top sky = #000000).`,

  extra: `【热门动漫/游戏主角 & AI 模型娘扩充配方 / Hero Recipes】

1. 五条悟 / Gojo Satoru (Jujutsu Kaisen):
Silver spiky hair, black blindfold partially lifted revealing luminous Six Eyes cyan glow, Hollow Purple radiant sphere projecting forward toward foreground lens, dark starry shrine sky.

2. 芙宁娜 / Furina (Genshin Impact):
White-and-blue asymmetrical bob hair, ornate hydro top hat peaking near top edge, floating Salon Solitaire bubble & glowing Hydro Vision crest thrust toward lens against baroque starry theatre lighting.

3. 流萤 / Firefly (Honkai: Star Rail):
Silver-aqua flowing hair, glowing SAM emerald-gold mecha wing hologram behind shoulders, luminous green firefly embers rising in foreground under twilight starry sky.

4. Qwen / Kimi / Grok 娘 (Q 版手绘扩展):
2.5-head chibi watercolor-ink girls with hanfu folding fan (Qwen), crescent moon knit sweater (Kimi), or playful Mars plushie (Grok) with --detail 0.03 + style-mode="illustrated".`,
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
const slideVeil = document.getElementById('slideVeil');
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

let activeCollectionKey = queryParams.get('collection') === 'model-girls' ? 'model-girls' : 'anime-games';
let activeModel = COLLECTIONS[activeCollectionKey][0];
let activeRatio = 'full';
let lastDesktopRatio = 'full';
let customDataUrl = null;
let customFileName = '';
let manualClockModeOverride = false;
let slideshowSec = 0;
let slideshowTimer = 0;

const state = {
  ...activeModel.defaults,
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
  particleDensity: { el: document.getElementById('slParticleDensity'), out: document.getElementById('valParticleDensity'), fmt: (v) => Number(v).toFixed(2) },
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

function resolveModelFraming(model, portrait) {
  if (portrait && model.mobileSrc) {
    return {
      src: model.mobileSrc,
      focalX: 0.0,
      focalY: model.mobileFocalY ?? 0.0,
      overscan: 1.10,
      hasDedicatedMobile: true,
    };
  }
  if (portrait && !model.mobileSrc) {
    return {
      src: model.desktopSrc,
      focalX: model.portraitFocalX ?? 0.06,
      focalY: model.defaults.focalY ?? 0.0,
      overscan: 1.08,
      hasDedicatedMobile: false,
    };
  }
  return {
    src: model.desktopSrc,
    focalX: model.defaults.focalX ?? 0.0,
    focalY: model.defaults.focalY ?? 0.0,
    overscan: model.defaults.overscan ?? 1.06,
    hasDedicatedMobile: true,
  };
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

function renderCollectionBar() {
  document.querySelectorAll('#collectionBar .col-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.col === activeCollectionKey);
  });
}

function renderCharBar() {
  const list = COLLECTIONS[activeCollectionKey] || COLLECTIONS['anime-games'];
  charBar.innerHTML = '';
  for (const m of list) {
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
  renderCollectionBar();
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
  const showWarn = stats.orientationMismatch && (customDataUrl || !!activeModel.mobileSrc);
  const prefix = showWarn ? tr('mismatchWarn') : '';
  stageBadge.classList.toggle('mismatch', showWarn);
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
    const framing = resolveModelFraming(activeModel, nextPortrait);
    if (framing.src) wallpaperEl.loadSheet(framing.src, { autoSmooth: false });
    state.overscan = framing.overscan;
    state.focalX = framing.focalX;
    state.focalY = framing.focalY;
    if (!manualClockModeOverride) {
      state.clockMode = 'auto';
    }
    syncUI();
    const mName = activeModel.name[lang] || activeModel.name.zh;
    if (nextPortrait) {
      showToast(framing.hasDedicatedMobile ? tr('tSwitchedPort')(mName) : tr('tSwitchedFallbackPort')(mName));
    } else {
      showToast(tr('tSwitchedLand')(mName));
    }
  }
  requestAnimationFrame(updateStageBadge);
}

function syncSegGroup(groupId, activeVal) {
  document.querySelectorAll(`#${groupId} .seg-btn`).forEach((b) => {
    b.classList.toggle('active', b.dataset.val === String(activeVal));
  });
}

function syncUI() {
  wallpaperEl.setParams({
    styleMode: state.styleMode,
    particleMode: state.particleMode,
    particleDensity: state.particleDensity,
    clockStyle: state.clockStyle,
    fit: state.fit,
    overscan: state.overscan,
    focalX: state.focalX ?? 0,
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
    if (!s.el) continue;
    s.el.value = state[k];
    s.out.textContent = s.fmt(state[k]);
  }

  dayHourRow.classList.toggle('disabled', state.lightSchedule !== 'manual-hour');

  syncSegGroup('styleModeGroup', state.styleMode);
  syncSegGroup('particleGroup', state.particleMode);
  syncSegGroup('clockModeGroup', state.clockMode);
  syncSegGroup('clockLayoutGroup', state.clockLayout);
  syncSegGroup('clockStyleGroup', state.clockStyle);
  syncSegGroup('motionGroup', state.motionMode);
  syncSegGroup('slideshowGroup', slideshowSec);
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
  const framing = resolveModelFraming(model, portrait);
  wallpaperEl.loadSheet(framing.src, { autoSmooth: false });

  Object.assign(state, model.defaults, {
    overscan: framing.overscan,
    focalX: framing.focalX,
    focalY: framing.focalY,
    debugMode: 'final',
    clockMode: manualClockModeOverride ? state.clockMode : 'auto',
  });
  applyCharacterTheme(model);
  renderCharBar();
  syncUI();
  requestAnimationFrame(updateStageBadge);
}

function switchCollection(colKey) {
  if (!(colKey in COLLECTIONS) || colKey === activeCollectionKey) return;
  activeCollectionKey = colKey;
  renderCollectionBar();
  selectModel(COLLECTIONS[colKey][0]);
}

function setSlideshow(sec) {
  slideshowSec = Number(sec) || 0;
  clearInterval(slideshowTimer);
  syncSegGroup('slideshowGroup', slideshowSec);
  if (slideshowSec > 0) {
    slideshowTimer = setInterval(() => {
      const modalOpen = !document.getElementById('exportModal').classList.contains('hidden')
                     || !document.getElementById('promptModal').classList.contains('hidden');
      if (document.hidden || modalOpen) return;
      const list = COLLECTIONS[activeCollectionKey] || COLLECTIONS['anime-games'];
      const idx = list.findIndex((m) => m.id === activeModel.id);
      const next = list[(idx + 1) % list.length];
      slideVeil.classList.add('active');
      setTimeout(() => {
        selectModel(next);
        setTimeout(() => slideVeil.classList.remove('active'), 120);
      }, 280);
    }, slideshowSec * 1000);
    showToast(tr('tSlideOn')(slideshowSec));
  } else {
    showToast(tr('tSlideOff'));
  }
}

// Collection switcher
document.querySelectorAll('#collectionBar .col-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchCollection(btn.dataset.col));
});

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
bindSeg('particleGroup', 'particleMode');
bindSeg('clockModeGroup', 'clockMode', (val) => {
  manualClockModeOverride = val !== 'auto';
});
bindSeg('clockLayoutGroup', 'clockLayout');
bindSeg('clockStyleGroup', 'clockStyle');
bindSeg('motionGroup', 'motionMode');
bindSeg('scheduleGroup', 'lightSchedule');
bindSeg('qualityGroup', 'quality');
bindSeg('foilGrid', 'foilMode');
bindSeg('fitGroup', 'fit');
bindSeg('debugGroup', 'debugMode');

document.querySelectorAll('#slideshowGroup .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => setSlideshow(btn.dataset.val));
});

// Wire sliders
for (const [k, s] of Object.entries(sliders)) {
  if (!s.el) continue;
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
  const framing = resolveModelFraming(activeModel, portrait);
  Object.assign(state, activeModel.defaults, {
    overscan: framing.overscan,
    focalX: framing.focalX,
    focalY: framing.focalY,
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
  state.focalX = 0.0;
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
    style-mode="${cfg.styleMode || 'anime'}"
    particle-mode="${cfg.particleMode || 'off'}"
    particle-density="${Number(cfg.particleDensity ?? 0.85).toFixed(2)}"
    fit="${cfg.fit}"
    overscan="${cfg.overscan.toFixed(2)}"
    focal-x="${Number(cfg.focalX ?? 0).toFixed(2)}"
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
    clock-style="${cfg.clockStyle || 'modern'}"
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
  const dualBtn = document.getElementById('downloadDualHtmlBtn');
  document.getElementById('exportModalTitle').textContent = tr('expTitle')(labelName);
  document.getElementById('downloadHtmlBtn').textContent = isPortrait
    ? tr('expBtnPort')(labelName)
    : tr('expBtnLand')(labelName);
  const canDual = !customDataUrl && !!activeModel.mobileSrc;
  dualBtn.disabled = !canDual;
  dualBtn.textContent = canDual ? tr('expBtnDual')(activeName) : tr('expBtnDualNa')(activeName);
  document.getElementById('exportModal').classList.remove('hidden');
});

document.getElementById('downloadHtmlBtn').addEventListener('click', async () => {
  showToast(tr('tPackSingle'));
  const currentSrc = customDataUrl || ((isPortraitRatio() && activeModel.mobileSrc) ? activeModel.mobileSrc : activeModel.desktopSrc);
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
  const slug = customDataUrl ? 'custom' : `${activeModel.id}-${(isPortraitRatio() && activeModel.mobileSrc) ? 'mobile' : 'desktop'}`;
  const outName = `relight-wallpaper-${slug}.html`;
  triggerDownload(outName, html);
  showToast(tr('tPackDone')(outName));
});

document.getElementById('downloadDualHtmlBtn').addEventListener('click', async () => {
  if (!activeModel.mobileSrc) return;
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
    cfg: { ...state, clockMode: 'auto', clockLayout: 'auto', focalX: 0, safeJs },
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
    description: 'Zero-dependency WebGL 1.0 2x2 G-Buffer 3D Parallax, Particles & Depth Clock Live Wallpaper.',
    general: { supportsaudioprocessing: false },
    tags: ['Anime', 'Game', '3D', 'Clock'],
  };
  triggerDownload('project.json', JSON.stringify(projectJson, null, 2), 'application/json;charset=utf-8');
  showToast(tr('tWeDone'));
});

// Live FPS & native aspect badge
wallpaperEl.addEventListener('load', updateStageBadge);
setInterval(updateStageBadge, 600);

// Initialize
applyLang(lang);
selectModel(activeModel);
