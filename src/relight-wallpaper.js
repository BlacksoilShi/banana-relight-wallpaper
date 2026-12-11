/**
 * <relight-wallpaper> — Zero-Dependency Single-File WebGL 1.0 Fullscreen 3D Relit Screensaver & Live Wallpaper Component
 *
 * Consumes a single 2x2 Gemini Nano Banana 3 G-Buffer image (16:9, 9:16, or any ratio):
 *   Top-Left     (Q1): RGB Albedo
 *   Top-Right    (Q2): Metric Depth (near = white, far = black)
 *   Bottom-Left  (Q3): OpenGL Tangent-Space 3D Normal Map
 *   Bottom-Right (Q4): Subject / Foil Matte Mask
 *
 * Features:
 *   - Aspect-aware UV projection (cover / contain) + overscan + focalY framing
 *   - Isotropic aspect-normalized POM raymarching, GGX Cook-Torrance specular, and relief shadows
 *   - Power/Quality tiers ('high' | 'balanced' | 'eco') + automatic visibility pause
 *   - Depth-Occluded Live Clock Layer (iOS/Android lockscreen & desktop screensaver layouts)
 *   - Autonomous cruise motion, mouse/touch drag/hover, orientation-compensated gyroscope, and 24h circadian lighting
 *   - Zero external dependencies; designed for direct standalone HTML & Wallpaper Engine export.
 */

const VERT_SRC = `#version 100
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 100
precision highp float;

varying vec2 vUv;

uniform sampler2D uTex;
uniform sampler2D uClockTex;
uniform vec2  uResolution;
uniform vec2  uTexSize;
uniform int   uFitMode;       // 0: cover, 1: contain
uniform float uOverscan;      // 1.00 .. 1.20
uniform float uFocalX;        // -0.25 .. 0.25
uniform float uFocalY;        // -0.25 .. 0.25
uniform vec2  uTilt;          // Normalized tangent view tilt
uniform vec3  uLightPos;      // Spotlight position in normalized screen space
uniform vec3  uLightColor;
uniform vec3  uRimColor;
uniform float uDepth;
uniform float uNormalScale;
uniform float uLightPower;
uniform float uAmbient;
uniform float uMetallic;
uniform float uShadowStr;
uniform float uFoil;
uniform int   uFoilMode;      // 0: Prism, 1: Cosmos, 2: Gold, 3: Pure PBR
uniform float uReveal;
uniform float uWavePos;
uniform float uTime;
uniform int   uDebugMode;     // 0: Final, 1: Albedo, 2: Depth, 3: Normal, 4: Mask, 5: 2x2 Quad, 6: Clay
uniform float uPomSteps;      // 10 .. 28 (constant loop bound 32)
uniform float uBinarySteps;   // 3 .. 6  (constant loop bound 6)
uniform float uShadowSteps;   // 3 .. 8  (constant loop bound 8)
uniform int   uClockMode;     // 0: off, 1: depth-occluded, 2: top
uniform float uClockScrim;    // 0.0 .. 1.0
uniform int   uStyleMode;     // 0: pbr, 1: illustrated, 2: flat-parallax, 3: anime key-art
uniform int   uParticleMode;  // 0: off, 1: sakura, 2: embers, 3: mana, 4: prism
uniform float uParticleDensity; // 0.0 .. 1.5

vec2 qUv(vec2 uv, vec2 q) {
  vec2 pad = 2.0 / max(uTexSize * 0.5, vec2(64.0));
  vec2 c = clamp(uv, pad, 1.0 - pad);
  return (q + c) * 0.5;
}

vec3 sampleAlbedo(vec2 uv)    { return texture2D(uTex, qUv(uv, vec2(0.0, 1.0))).rgb; }
float sampleDepth(vec2 uv)    { return texture2D(uTex, qUv(uv, vec2(1.0, 1.0))).r; }
vec3 sampleNormalRaw(vec2 uv) { return texture2D(uTex, qUv(uv, vec2(0.0, 0.0))).rgb; }
float sampleMask(vec2 uv)     { return texture2D(uTex, qUv(uv, vec2(1.0, 0.0))).r; }

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 holoSpectrum(float t) {
  return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
}

vec2 parallaxOcclusion(vec2 uv, vec3 viewDir, float depthAmp, vec2 aspectNorm, out float hitDepth) {
  float edgeDist = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
  float borderGuard = smoothstep(0.0, 0.022, edgeDist);
  float amp = depthAmp * borderGuard;
  if (amp < 0.0005) {
    hitDepth = sampleDepth(uv);
    return clamp(uv, vec2(0.001), vec2(0.999));
  }

  vec2 maxShift = (viewDir.xy / max(viewDir.z, 0.52)) * amp * aspectNorm;
  vec2 startUv = uv + maxShift * 0.55;
  vec2 endUv   = uv - maxShift * 0.45;
  float steps = max(uPomSteps, 1.0);
  vec2 deltaUv = (endUv - startUv) / steps;

  float curLayer = 1.0;
  float layerStep = 1.0 / steps;
  vec2 curUv = startUv;
  float curH = sampleDepth(curUv);

  for (int i = 0; i < 32; i++) {
    if (float(i) >= uPomSteps) break;
    if (curLayer <= curH) break;
    curUv += deltaUv;
    curLayer -= layerStep;
    curH = sampleDepth(curUv);
  }

  vec2 loUv = curUv - deltaUv;
  vec2 hiUv = curUv;
  float loL = curLayer + layerStep;
  float hiL = curLayer;
  for (int j = 0; j < 6; j++) {
    if (float(j) >= uBinarySteps) break;
    vec2 midUv = 0.5 * (loUv + hiUv);
    float midL = 0.5 * (loL + hiL);
    float midH = sampleDepth(midUv);
    if (midL > midH) { loUv = midUv; loL = midL; }
    else             { hiUv = midUv; hiL = midL; }
  }

  vec2 finalUv = 0.5 * (loUv + hiUv);
  hitDepth = sampleDepth(finalUv);
  return clamp(finalUv, vec2(0.001), vec2(0.999));
}

float reliefShadow(vec2 uv, float baseH, vec3 lightDir, float depthAmp, vec2 aspectNorm) {
  if (uShadowStr <= 0.001 || depthAmp <= 0.001) return 1.0;
  float steps = max(uShadowSteps, 1.0);
  vec2 stepUv = (lightDir.xy / max(lightDir.z, 0.35)) * depthAmp * (1.12 / steps) * aspectNorm;
  float occ = 0.0;
  for (int i = 1; i <= 8; i++) {
    if (float(i) > uShadowSteps) break;
    float fi = float(i);
    vec2 sUv = uv + stepUv * fi;
    float sH = sampleDepth(sUv);
    float rayH = baseH + lightDir.z * (fi * (0.44 / steps));
    float diff = sH - rayH;
    if (diff > 0.0) {
      occ = max(occ, diff * (1.0 - fi / (steps + 1.5)) * 4.6);
    }
  }
  return clamp(1.0 - occ * uShadowStr, 0.28, 1.0);
}

float ggxSpecular(vec3 N, vec3 V, vec3 L, float roughness) {
  vec3 H = normalize(V + L);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  float NdotL = max(dot(N, L), 0.001);
  float a = roughness * roughness;
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * denom * denom + 1e-5);
  float k = (roughness + 1.0) * (roughness + 1.0) * 0.125;
  float Gv = NdotV / (NdotV * (1.0 - k) + k);
  float Gl = NdotL / (NdotL * (1.0 - k) + k);
  return (D * Gv * Gl) / (4.0 * NdotV * NdotL + 0.001);
}

float cosmosSparkle(vec2 uv, vec2 tilt, float mask, vec2 aspectNorm) {
  float stars = 0.0;
  vec2 isoUv = uv / aspectNorm;
  for (int layer = 0; layer < 2; layer++) {
    float fl = float(layer);
    vec2 grid = (isoUv + tilt * (0.045 + fl * 0.035)) * (32.0 + fl * 24.0);
    vec2 id = floor(grid);
    vec2 f = fract(grid) - 0.5;
    float rnd = hash21(id + fl * 17.3);
    vec2 off = vec2(hash21(id * 1.7 + 3.1), hash21(id * 2.3 + 9.7)) - 0.5;
    vec2 p = f - off * 0.55;
    float d = length(p);
    float crossFlare = exp(-abs(p.x) * 28.0) * exp(-abs(p.y) * 5.5)
                     + exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 5.5);
    float core = smoothstep(0.16, 0.0, d);
    float twinkle = pow(0.5 + 0.5 * sin(rnd * 25.0 + tilt.x * 11.0 - tilt.y * 9.0 + uTime * 1.4), 5.0);
    stars += step(0.72, rnd) * (core + crossFlare * 0.65) * twinkle;
  }
  return stars * mix(1.0, 0.48, mask);
}

vec3 volumetricShafts(vec2 uv, vec2 tilt, float time, vec3 tint) {
  float diag = dot(uv, vec2(0.76, -0.64));
  float s1 = pow(0.5 + 0.5 * sin(diag * 11.0 + tilt.x * 2.2 + time * 0.25), 3.0);
  float s2 = pow(0.5 + 0.5 * sin(diag * 19.0 - tilt.y * 1.8 - time * 0.18), 4.0);
  float falloff = smoothstep(1.15, 0.05, uv.y) * 0.75 + 0.25;
  return tint * (s1 * 0.55 + s2 * 0.38) * falloff;
}

vec4 evalParticles(vec2 uv, vec2 tilt, float time, int mode, float density, float depthLayer, vec2 aspectNorm) {
  if (mode == 0 || density <= 0.01) return vec4(0.0);
  vec2 isoUv = uv / max(aspectNorm, vec2(0.35));
  float pScale = (depthLayer > 0.5) ? -0.14 : 0.035;
  vec2 scroll = vec2(0.0);
  if (mode == 1) scroll = vec2(-0.045, 0.065) * time;
  else if (mode == 2) scroll = vec2(0.015, -0.095) * time;
  else if (mode == 3) scroll = vec2(-0.018, 0.032) * time;
  else scroll = vec2(0.01, -0.025) * time;

  vec3 accCol = vec3(0.0);
  float accA = 0.0;
  float thresh = clamp(0.92 - clamp(density, 0.0, 1.5) * 0.16, 0.62, 0.96);

  for (int layer = 0; layer < 2; layer++) {
    float fl = float(layer);
    float gridScale = mix(8.5, 13.5, fl) * mix(1.0, 0.62, depthLayer);
    vec2 drift = scroll * (0.75 + 0.45 * fl) * mix(0.65, 1.45, depthLayer);
    vec2 sway = vec2(sin(time * (0.7 + fl * 0.35) + isoUv.y * 2.4), cos(time * 0.55 + isoUv.x * 2.0)) * 0.018;
    vec2 g = (isoUv + tilt * pScale * (1.0 + fl * 0.35) + drift + sway) * gridScale;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float rnd = hash21(id + fl * 31.7 + depthLayer * 73.1);
    if (rnd > thresh) {
      vec2 off = (vec2(hash21(id * 1.9 + 5.1), hash21(id * 2.7 + 11.3)) - 0.5) * 0.48;
      vec2 p = f - off;
      float pulse = 0.65 + 0.35 * sin(time * (1.8 + rnd * 3.0) + rnd * 28.0);
      float shape = 0.0;
      vec3 pCol = vec3(1.0);

      if (mode == 1) {
        float ang = rnd * 6.283 + time * (0.9 + rnd);
        float ca = cos(ang), sa = sin(ang);
        vec2 rp = vec2(ca * p.x - sa * p.y, sa * p.x + ca * p.y);
        float d = length(vec2(rp.x * 1.0, rp.y * 1.9));
        float rad = mix(0.09, 0.16, depthLayer);
        shape = smoothstep(rad, rad * 0.25, d) * pulse;
        pCol = mix(vec3(1.0, 0.72, 0.84), vec3(1.0, 0.94, 0.97), fract(rnd * 13.7));
      } else if (mode == 2) {
        vec2 ep = vec2(p.x * 1.35, p.y * 0.78);
        float d = length(ep);
        float rad = mix(0.11, 0.19, depthLayer);
        shape = exp(-d * d / (rad * rad * 0.36)) * (0.5 + 0.5 * pulse);
        pCol = mix(vec3(1.0, 0.46, 0.12), vec3(1.0, 0.90, 0.55), clamp(shape * 1.15, 0.0, 1.0));
      } else if (mode == 3) {
        float d = length(p);
        float rad = mix(0.12, 0.21, depthLayer);
        shape = smoothstep(rad, 0.0, d) * (0.45 + 0.55 * pulse);
        pCol = mix(vec3(0.55, 0.92, 1.0), vec3(1.0, 0.95, 0.78), fract(rnd * 9.3));
      } else {
        float d = length(p);
        float crossF = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 5.0)
                     + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 5.0);
        shape = (smoothstep(0.14, 0.0, d) + crossF * 0.65) * pulse;
        pCol = holoSpectrum(rnd + time * 0.12 + tilt.x * 0.5);
      }

      float fade = (depthLayer > 0.5) ? 0.58 : 0.78;
      accCol += pCol * shape * fade;
      accA = max(accA, clamp(shape * fade, 0.0, 1.0));
    }
  }
  return vec4(accCol, clamp(accA, 0.0, 1.0));
}

vec4 composeClock(vec3 baseColor, float hitDepth, float mask) {
  if (uClockMode == 0) return vec4(baseColor, 1.0);
  vec2 clockUv = vUv + vec2(uTilt.x, -uTilt.y) * 0.008;
  vec4 clk = texture2D(uClockTex, clamp(clockUv, 0.002, 0.998));

  // Soft readability halo sampled around clock glyphs
  vec2 off = vec2(0.012, 0.012 * (uResolution.x / max(uResolution.y, 1.0)));
  float halo = clk.a;
  halo = max(halo, texture2D(uClockTex, clamp(clockUv + vec2(off.x, 0.0), 0.002, 0.998)).a * 0.72);
  halo = max(halo, texture2D(uClockTex, clamp(clockUv - vec2(off.x, 0.0), 0.002, 0.998)).a * 0.72);
  halo = max(halo, texture2D(uClockTex, clamp(clockUv + vec2(0.0, off.y), 0.002, 0.998)).a * 0.72);
  halo = max(halo, texture2D(uClockTex, clamp(clockUv - vec2(0.0, off.y), 0.002, 0.998)).a * 0.72);

  float fgOcc = 0.0;
  if (uClockMode == 1) {
    fgOcc = smoothstep(0.45, 0.72, mask * 0.85 + smoothstep(0.38, 0.72, hitDepth) * 0.35);
  }
  float clockVis = (uClockMode == 1) ? mix(1.0, 0.10, fgOcc) : 1.0;

  vec3 scrimmed = baseColor * (1.0 - halo * uClockScrim * 0.68 * (1.0 - fgOcc * 0.75));
  vec3 outCol = mix(scrimmed, clk.rgb, clamp(clk.a * clockVis, 0.0, 1.0));
  return vec4(outCol, 1.0);
}

void main() {
  if (uDebugMode == 5) {
    vec3 col = texture2D(uTex, vUv).rgb;
    float gx = smoothstep(0.003, 0.0, abs(vUv.x - 0.5));
    float gy = smoothstep(0.003, 0.0, abs(vUv.y - 0.5));
    col = mix(col, vec3(0.45, 0.85, 1.0), max(gx, gy) * 0.85);
    gl_FragColor = vec4(col, 1.0);
    return;
  }

  float viewAspect = uResolution.x / max(uResolution.y, 1.0);
  float texAspect  = uTexSize.x / max(uTexSize.y, 1.0);

  vec2 baseUv;
  float inBounds = 1.0;
  if (uFitMode == 0) {
    vec2 coverScale = viewAspect > texAspect
      ? vec2(1.0, texAspect / viewAspect)
      : vec2(viewAspect / texAspect, 1.0);
    vec2 shifted = (vUv - 0.5) * (coverScale / max(uOverscan, 1.0)) + vec2(0.5 + uFocalX, 0.5 + uFocalY);
    baseUv = clamp(shifted, vec2(0.001), vec2(0.999));
  } else {
    vec2 containScale = viewAspect > texAspect
      ? vec2(viewAspect / texAspect, 1.0)
      : vec2(1.0, texAspect / viewAspect);
    vec2 rawUv = (vUv - 0.5) * containScale + vec2(0.5 + uFocalX, 0.5 + uFocalY);
    float bx = step(0.0, rawUv.x) * step(rawUv.x, 1.0);
    float by = step(0.0, rawUv.y) * step(rawUv.y, 1.0);
    inBounds = bx * by;
    baseUv = clamp(rawUv, vec2(0.001), vec2(0.999));
  }

  if (inBounds < 0.5) {
    vec3 edgeTint = sampleAlbedo(baseUv) * 0.14 + vec3(0.018, 0.024, 0.042);
    gl_FragColor = composeClock(edgeTint, 0.0, 0.0);
    return;
  }

  float rev = clamp(uReveal, 0.0, 1.0);
  vec2 aspectNorm = vec2(1.0 / sqrt(texAspect), sqrt(texAspect));
  vec2 normScreen = vec2(sqrt(viewAspect), 1.0 / sqrt(viewAspect));

  vec2 centered = vUv - 0.5;
  vec3 camPos = vec3(-uTilt.x * 1.05, uTilt.y * 1.05, 1.25);
  vec3 V = normalize(camPos - vec3(centered * 0.42 * normScreen, 0.0));

  float hitDepth = 0.0;
  vec2 pomUv = parallaxOcclusion(baseUv, V, uDepth * rev, aspectNorm, hitDepth);

  vec3 albedo = sampleAlbedo(pomUv);
  vec3 rawN   = sampleNormalRaw(pomUv);
  float mask  = sampleMask(pomUv);

  if (uDebugMode == 1) { gl_FragColor = vec4(sampleAlbedo(baseUv), 1.0); return; }
  if (uDebugMode == 2) {
    float d = sampleDepth(baseUv);
    vec3 heat = mix(vec3(0.05, 0.08, 0.22), vec3(0.18, 0.78, 0.98), smoothstep(0.0, 0.65, d));
    heat = mix(heat, vec3(1.0, 0.96, 0.82), smoothstep(0.65, 1.0, d));
    gl_FragColor = vec4(mix(vec3(d), heat, 0.35), 1.0);
    return;
  }
  if (uDebugMode == 3) { gl_FragColor = vec4(sampleNormalRaw(baseUv), 1.0); return; }
  if (uDebugMode == 4) { gl_FragColor = vec4(vec3(sampleMask(baseUv)), 1.0); return; }

  vec3 N = normalize(vec3((rawN.xy * 2.0 - 1.0) * uNormalScale, max(rawN.z * 2.0 - 1.0, 0.15)));

  vec3 surfPos = vec3((vUv.x * 2.0 - 1.0) * normScreen.x, (vUv.y * 2.0 - 1.0) * normScreen.y, (hitDepth - 0.45) * 0.36);
  vec3 lightPos = vec3(uLightPos.x * normScreen.x, uLightPos.y * normScreen.y, uLightPos.z);
  vec3 toLight = lightPos - surfPos;
  float dist = length(toLight);
  vec3 L = toLight / max(dist, 0.001);

  float atten = 1.0 / (1.0 + 0.18 * dist * dist);
  float spotBeam = smoothstep(2.65, 0.15, dist) * 0.65 + 0.35;

  float NdotL = max(dot(N, L), 0.0);
  float wrapDiff = clamp((dot(N, L) + 0.28) / 1.28, 0.0, 1.0);
  float shadow = reliefShadow(pomUv, hitDepth, L, uDepth * rev, aspectNorm);

  float luma = dot(albedo, vec3(0.299, 0.587, 0.114));
  float maxC = max(albedo.r, max(albedo.g, albedo.b));
  float minC = min(albedo.r, min(albedo.g, albedo.b));
  float sat  = (maxC - minC) / (maxC + 0.001);
  float armorMetal = clamp(mask * (0.48 + 0.52 * smoothstep(0.18, 0.78, luma)) * uMetallic, 0.0, 1.0);
  float roughness  = mix(0.46, 0.17, armorMetal);

  float specBroad = ggxSpecular(N, V, L, roughness);
  float specSharp = ggxSpecular(N, V, L, 0.09) * 0.45;
  vec3 specTint   = mix(vec3(1.0), albedo * 1.45 + 0.25, armorMetal * 0.62);
  vec3 specular   = (specBroad * 0.65 + specSharp * (0.35 + 0.65 * armorMetal)) * specTint * uLightColor * NdotL * shadow;

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);
  vec3 rimDir = normalize(vec3(-lightPos.x, -lightPos.y * 0.6, 0.65));
  float rimAlign = clamp(dot(N, rimDir) * 0.5 + 0.5, 0.0, 1.0);
  vec3 rimLight = uRimColor * fresnel * (0.28 + 0.72 * rimAlign) * (0.35 + 0.65 * mask) * uLightPower * 0.55;

  if (uDebugMode == 6) {
    vec3 clayBase = mix(vec3(0.42, 0.44, 0.48), vec3(0.76, 0.78, 0.84), mask);
    vec3 clay = clayBase * (0.22 + wrapDiff * shadow * uLightPower * atten * 0.95)
              + vec3(1.0, 0.96, 0.90) * (specBroad * 0.55 + specSharp * 0.4) * NdotL * shadow * atten
              + rimLight * 0.8;
    clay = clay / (clay + vec3(0.65));
    gl_FragColor = vec4(pow(clay, vec3(0.95)), 1.0);
    return;
  }

  vec3 litColor;
  if (uStyleMode == 2) {
    // Pure 2.5D paper-cut parallax: faithful pastel hand-drawn colors + gentle layer shadow + subtle acrylic/stardust
    float cutShadow = mix(1.0, shadow, 0.32);
    float acrylicDiag = dot(vUv, vec2(0.68, 0.73));
    float acrylicGlare = exp(-pow((acrylicDiag - 0.52 + uTilt.x * 0.42 - uTilt.y * 0.30), 2.0) * 34.0) * 0.08 * uFoil;
    float bgStars = (1.0 - mask) * cosmosSparkle(pomUv, uTilt, 0.0, aspectNorm) * 0.45 * uFoil;
    litColor = albedo * cutShadow + vec3(0.95, 0.98, 1.0) * (acrylicGlare + bgStars);
  } else if (uStyleMode == 1) {
    // Tactile hand-drawn paper-cut / acrylic standee: matte watercolor warmth, zero plastic face oiliness
    float softDiff = 0.74 + 0.30 * wrapDiff * atten * spotBeam * uLightPower;
    float cutShadow = mix(1.0, shadow, 0.55);
    float paperTooth = (hash21(floor(pomUv * uTexSize * 0.45)) - 0.5) * 0.045;
    float grainLight = 1.0 + paperTooth * (0.4 + 0.8 * NdotL);
    float paperSheen = ggxSpecular(N, V, L, 0.72) * 0.14 * uMetallic * NdotL * cutShadow;
    float rimHalo = pow(1.0 - max(dot(N, V), 0.0), 3.6) * 0.36 * uLightPower * (0.35 + 0.65 * mask);

    litColor = albedo * mix(vec3(1.0), uLightColor, 0.38) * softDiff * cutShadow * grainLight
             + uLightColor * paperSheen
             + uRimColor * rimHalo;

    if (uFoil > 0.001 && uFoilMode != 3) {
      float diag = dot(pomUv, vec2(0.72, 0.69));
      float phase = diag * 1.45 + dot(N.xy, vec2(0.5, -0.4)) + uTilt.x * 1.3 - uTilt.y * 1.0;
      float bgArea = 1.0 - mask * 0.82;
      float stars = cosmosSparkle(pomUv, uTilt, mask * 0.65, aspectNorm);
      vec3 bgFoil = vec3(0.0);
      if (uFoilMode == 0) {
        vec3 opal = holoSpectrum(phase);
        float beam = exp(-pow((diag - 0.50 + uTilt.x * 0.36 - uTilt.y * 0.28), 2.0) * 24.0);
        bgFoil = opal * bgArea * (0.12 + 0.52 * beam) + mix(vec3(1.0), opal, 0.5) * stars * 0.78;
      } else if (uFoilMode == 1) {
        vec3 opal = holoSpectrum(phase * 0.85 + 0.18);
        bgFoil = mix(vec3(1.0, 0.98, 0.92), opal, 0.42) * stars * 1.15 + opal * bgArea * 0.18;
      } else if (uFoilMode == 2) {
        vec3 gold = mix(vec3(1.0, 0.80, 0.36), vec3(1.0, 0.96, 0.76), 0.5);
        float sheen = exp(-pow((diag - 0.50 + uTilt.x * 0.36 - uTilt.y * 0.28), 2.0) * 24.0);
        bgFoil = gold * (bgArea * 0.35 + sheen * 0.38) + gold * stars * 0.68;
      }
      float acrylicDiag = dot(vUv, vec2(0.68, 0.73));
      float acrylicGlare = exp(-pow((acrylicDiag - 0.52 + uTilt.x * 0.42 - uTilt.y * 0.30), 2.0) * 34.0) * 0.16;
      litColor += bgFoil * (uFoil * 0.55) + vec3(0.96, 0.99, 1.0) * acrylicGlare * uFoil;
    }

    litColor = min(litColor, vec3(1.15));
    litColor = litColor / (1.0 + max(litColor - 0.92, 0.0) * 0.65);
  } else if (uStyleMode == 3) {
    // Anime Key-Art Face-Safe Shader: matte luminous skin, crisp metal/weapon glints & rim halos
    float isWarmSkin = smoothstep(0.01, 0.09, albedo.r - albedo.g)
                     * smoothstep(-0.02, 0.08, albedo.g - albedo.b * 0.84)
                     * smoothstep(0.36, 0.56, luma)
                     * (1.0 - smoothstep(0.34, 0.62, sat));
    float smoothPlane = smoothstep(0.66, 0.92, rawN.z);
    float specGuard = 1.0 - isWarmSkin * (0.58 + 0.34 * smoothPlane);

    float animeDiff = 0.76 + 0.28 * wrapDiff * atten * spotBeam * uLightPower;
    float cutShadow = mix(1.0, shadow, 0.48);
    vec3 coolShadow = mix(vec3(0.75, 0.80, 0.93), vec3(1.0), cutShadow);

    float animeSpec = (specBroad * 0.42 + specSharp * 0.62) * specGuard * (0.28 + 0.72 * uMetallic);
    vec3 metalSpec = specTint * uLightColor * animeSpec * NdotL * shadow * atten * uLightPower;

    float rimPow = pow(1.0 - max(dot(N, V), 0.0), 3.15);
    vec3 rimGlow = uRimColor * rimPow * (0.32 + 0.68 * rimAlign) * (0.28 + 0.72 * mask) * uLightPower * 0.62;
    vec3 shafts = volumetricShafts(vUv, uTilt, uTime, mix(uLightColor, uRimColor, 0.5))
                * (1.0 - mask * 0.75) * (1.0 - hitDepth * 0.55) * 0.14 * uLightPower;

    litColor = albedo * mix(vec3(1.0), uLightColor, 0.28) * animeDiff * coolShadow
             + metalSpec + rimGlow + shafts;

    if (uFoil > 0.001 && uFoilMode != 3) {
      float diag = dot(pomUv, vec2(0.72, 0.69));
      float phase = diag * 1.55 + dot(N.xy, vec2(0.75, -0.55)) + uTilt.x * 1.4 - uTilt.y * 1.1;
      vec3 opal = holoSpectrum(phase);
      float sweep = exp(-pow((diag - 0.50 + uTilt.x * 0.38 - uTilt.y * 0.28), 2.0) * 22.0);
      float stars = cosmosSparkle(pomUv, uTilt, mask * 0.60, aspectNorm);
      float zone = mix(0.18, 0.92, clamp((1.0 - mask * 0.72) + sweep * specGuard * 0.55, 0.0, 1.0));
      vec3 holoCol = (uFoilMode == 2)
        ? mix(vec3(1.0, 0.78, 0.32), vec3(1.0, 0.95, 0.74), sweep) * (sweep * 0.42 + stars * 0.72)
        : opal * sweep * 0.38 * zone + mix(vec3(1.0), opal, 0.45) * stars * 0.95 * specGuard;
      litColor += holoCol * (uFoil * 0.58);
    }

    litColor = min(litColor, vec3(1.18));
    litColor = litColor / (1.0 + max(litColor - 0.94, 0.0) * 0.55);
  } else {
    vec3 keyDiff = uLightColor * wrapDiff * shadow * atten * spotBeam * uLightPower;
    litColor = albedo * (uAmbient + keyDiff * 0.86) + specular * atten * uLightPower * 0.72 + rimLight;

    vec3 foilGlow = vec3(0.0);
    if (uFoil > 0.001 && uFoilMode != 3) {
      vec3 H = normalize(V + L);
      float ndh = max(dot(N, H), 0.0);
      float inkGuard = 0.24 + 0.76 * smoothstep(0.06, 0.48, luma);
      float diag = dot(pomUv, vec2(0.72, 0.69));
      float normalWarp = dot(N.xy, vec2(0.85, -0.70));
      float phase = diag * 1.65 + normalWarp * 0.95 + uTilt.x * 1.55 - uTilt.y * 1.25;

      if (uFoilMode == 0) {
        vec3 rainbow = holoSpectrum(phase);
        rainbow = mix(vec3(dot(rainbow, vec3(0.333))), rainbow, 1.25);
        float beam1 = exp(-pow((diag - 0.52 + uTilt.x * 0.36 - uTilt.y * 0.28), 2.0) * 26.0);
        float beam2 = exp(-pow((diag - 0.18 + uTilt.x * 0.28 - uTilt.y * 0.20), 2.0) * 38.0) * 0.55;
        float bgRibbon = (1.0 - mask * 0.78) * (0.08 + 0.92 * (beam1 + beam2));
        float ridgeCatch = pow(ndh, 11.0) * 1.15 + fresnel * 0.62 + smoothstep(0.55, 0.95, sat) * beam1 * 0.28;
        float armorFoil = mask * ridgeCatch * (0.45 + 0.55 * armorMetal);
        float sparkle = cosmosSparkle(pomUv, uTilt, mask * 0.65, aspectNorm) * (0.45 + 0.55 * beam1);
        vec3 prism = rainbow * (bgRibbon * 0.52 + armorFoil * 0.92) * mix(vec3(1.0), albedo * 1.5 + 0.25, 0.38);
        foilGlow = prism * inkGuard + mix(vec3(1.0), rainbow, 0.5) * sparkle * 0.72;
      } else if (uFoilMode == 1) {
        vec3 opal = holoSpectrum(phase * 0.85 + 0.18);
        float stars = cosmosSparkle(pomUv, uTilt, mask * 0.55, aspectNorm);
        float sweep = exp(-pow((diag - 0.5 + uTilt.x * 0.34 - uTilt.y * 0.26), 2.0) * 20.0);
        foilGlow = mix(vec3(1.0, 0.98, 0.92), opal, 0.45) * stars * 1.38
                 + opal * (sweep * (1.0 - mask * 0.65) * 0.32 + fresnel * 0.40) * inkGuard;
      } else if (uFoilMode == 2) {
        float fineBrushed = 0.86 + 0.14 * sin((pomUv.x * 520.0 - pomUv.y * 260.0) + N.x * 18.0);
        vec3 gold = mix(vec3(1.0, 0.76, 0.28), vec3(1.0, 0.95, 0.72), pow(ndh, 5.0));
        float sheen = exp(-pow((diag - 0.5 + uTilt.x * 0.38 - uTilt.y * 0.28), 2.0) * 22.0);
        foilGlow = gold * ((sheen * 0.75 + pow(ndh, 10.0) * 1.05) * fineBrushed + fresnel * 0.45) * (0.42 + 0.58 * mask) * inkGuard;
      }

      float angleWake = clamp(0.18 + length(uTilt) * 1.0 + pow(ndh, 4.0) * 0.5, 0.0, 1.3);
      litColor += foilGlow * uFoil * angleWake * 0.60;
    }

    litColor = max(vec3(0.0), litColor);
    litColor = (litColor * (2.51 * litColor + 0.03)) / (litColor * (2.43 * litColor + 0.59) + 0.14);
    litColor = mix(albedo * 0.25 + litColor * 0.75, litColor, 0.82);
  }

  vec4 bgP = evalParticles(pomUv, uTilt, uTime, uParticleMode, uParticleDensity, 0.0, aspectNorm);
  litColor += bgP.rgb * (1.0 - mask * 0.80) * 0.85;

  vec3 flat2D = sampleAlbedo(baseUv);
  float diagCoord = vUv.x * 0.55 + (1.0 - vUv.y) * 0.45;
  float waveEdge = smoothstep(uWavePos - 0.14, uWavePos + 0.02, diagCoord);
  float localReveal = (uWavePos > -0.35 && uWavePos < 1.45) ? (1.0 - waveEdge) * rev : rev;
  float scanGlow = (uWavePos > -0.35 && uWavePos < 1.45)
    ? exp(-pow((diagCoord - uWavePos) * 26.0, 2.0)) * rev
    : 0.0;

  vec3 finalColor = mix(flat2D, litColor, localReveal);
  finalColor += mix(vec3(0.45, 0.92, 1.0), vec3(1.0, 0.88, 0.55), 0.45) * scanGlow * 0.95;
  finalColor = clamp(finalColor, 0.0, 1.0);

  vec4 outCol = composeClock(finalColor, hitDepth, mask);
  vec2 viewAspectNorm = vec2(1.0 / sqrt(viewAspect), sqrt(viewAspect));
  vec4 fgP = evalParticles(vUv, uTilt, uTime, uParticleMode, uParticleDensity, 1.0, viewAspectNorm);
  vec3 withFg = mix(outCol.rgb, clamp(outCol.rgb + fgP.rgb, 0.0, 1.0), fgP.a * rev * 0.72);
  gl_FragColor = vec4(clamp(withFg, 0.0, 1.0), 1.0);
}
`;

const FOIL_MAP = { prism: 0, cosmos: 1, gold: 2, pbr: 3 };
const DEBUG_MAP = { final: 0, albedo: 1, depth: 2, normal: 3, mask: 4, quad: 5, clay: 6 };
const FIT_MAP = { cover: 0, contain: 1 };
const CLOCK_MODE_MAP = { off: 0, depth: 1, top: 2, auto: 3 };
const STYLE_MODE_MAP = { pbr: 0, illustrated: 1, 'flat-parallax': 2, anime: 3 };
const PARTICLE_MODE_MAP = { off: 0, sakura: 1, embers: 2, mana: 3, prism: 4 };
const CLOCK_STYLE_MAP = { modern: 0, editorial: 1, cyber: 2 };
const QUALITY_TIERS = {
  high: { pomSteps: 28, binarySteps: 6, shadowSteps: 8, maxDpr: 2.0, targetFps: 60 },
  balanced: { pomSteps: 16, binarySteps: 4, shadowSteps: 5, maxDpr: 1.5, targetFps: 60 },
  eco: { pomSteps: 10, binarySteps: 3, shadowSteps: 3, maxDpr: 1.0, targetFps: 30 },
};

function parseHexColor(hex, fallback) {
  if (!hex || typeof hex !== 'string') return fallback;
  const h = hex.replace('#', '').trim();
  if (h.length !== 6) return fallback;
  const n = parseInt(h, 16);
  if (Number.isNaN(n)) return fallback;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpRgb(c1, c2, t) {
  return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
}

/**
 * Derive circadian spotlight position, key color, rim color, and ambient fill from hour (0..24).
 */
function sampleCircadianLighting(hour) {
  const h = ((hour % 24) + 24) % 24;
  const keyframes = [
    { h: 0,  key: [0.76, 0.85, 1.00], rim: [0.32, 0.54, 1.00], amb: 0.24, lx: -0.65, ly: 0.72, pwr: 1.15 },
    { h: 6,  key: [1.00, 0.78, 0.60], rim: [0.43, 0.77, 1.00], amb: 0.34, lx: -1.15, ly: 0.28, pwr: 1.32 },
    { h: 12, key: [1.00, 0.98, 0.92], rim: [0.42, 0.85, 1.00], amb: 0.44, lx: 0.15,  ly: 0.95, pwr: 1.48 },
    { h: 18, key: [1.00, 0.69, 0.43], rim: [1.00, 0.35, 0.27], amb: 0.32, lx: 1.15,  ly: 0.25, pwr: 1.38 },
    { h: 21, key: [0.85, 0.90, 1.00], rim: [0.61, 0.43, 1.00], amb: 0.26, lx: 0.68,  ly: 0.78, pwr: 1.22 },
    { h: 24, key: [0.76, 0.85, 1.00], rim: [0.32, 0.54, 1.00], amb: 0.24, lx: -0.65, ly: 0.72, pwr: 1.15 },
  ];

  let k0 = keyframes[0];
  let k1 = keyframes[1];
  for (let i = 0; i < keyframes.length - 1; i++) {
    if (h >= keyframes[i].h && h <= keyframes[i + 1].h) {
      k0 = keyframes[i];
      k1 = keyframes[i + 1];
      break;
    }
  }
  const span = Math.max(0.001, k1.h - k0.h);
  const rawT = (h - k0.h) / span;
  const t = rawT * rawT * (3 - 2 * rawT);

  return {
    lightColor: lerpRgb(k0.key, k1.key, t),
    rimColor: lerpRgb(k0.rim, k1.rim, t),
    ambient: lerp(k0.amb, k1.amb, t),
    lx: lerp(k0.lx, k1.lx, t),
    ly: lerp(k0.ly, k1.ly, t),
    power: lerp(k0.pwr, k1.pwr, t),
  };
}

function browserAntiTearProcess(img) {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const qW = Math.floor(w / 2);
  const qH = Math.floor(h / 2);

  const canvas = document.createElement('canvas');
  canvas.width = qW * 2;
  canvas.height = qH * 2;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, qW * 2, qH * 2);

  const dImg = ctx.getImageData(qW, 0, qW, qH);
  const mImg = ctx.getImageData(qW, qH, qW, qH);
  const n = qW * qH;
  const depth = new Float32Array(n);
  const mask = new Float32Array(n);
  let lo = 1, hi = 0;

  let fgSum = 0, fgCnt = 0, bgSum = 0, bgCnt = 0;
  for (let i = 0; i < n; i++) {
    const p = i * 4;
    const d = (0.299 * dImg.data[p] + 0.587 * dImg.data[p + 1] + 0.114 * dImg.data[p + 2]) / 255;
    const m = (0.299 * mImg.data[p] + 0.587 * mImg.data[p + 1] + 0.114 * mImg.data[p + 2]) / 255;
    depth[i] = d;
    mask[i] = m;
    if (d < lo) lo = d;
    if (d > hi) hi = d;
    if (m > 0.72) { fgSum += d; fgCnt++; }
    else if (m < 0.22) { bgSum += d; bgCnt++; }
  }

  if (fgCnt > n * 0.01 && bgCnt > n * 0.01 && (bgSum / bgCnt) - (fgSum / fgCnt) > 0.12) {
    for (let i = 0; i < n; i++) depth[i] = 1 - depth[i];
    const tmpLo = 1 - hi;
    hi = 1 - lo;
    lo = tmpLo;
  }

  const span = Math.max(0.08, hi - lo);
  for (let i = 0; i < n; i++) depth[i] = Math.min(1, Math.max(0, (depth[i] - lo) / span));

  // Scale-invariant radius across portrait & landscape
  const r = Math.max(2, Math.round(Math.hypot(qW, qH) / 260));
  const tmp = new Float32Array(n);
  const out = new Float32Array(n);

  for (let y = 0; y < qH; y++) {
    const row = y * qW;
    for (let x = 0; x < qW; x++) {
      let sum = 0, cnt = 0, mx = 0;
      const x0 = Math.max(0, x - r), x1 = Math.min(qW - 1, x + r);
      for (let k = x0; k <= x1; k++) {
        const v = depth[row + k];
        sum += v; cnt++;
        if (v > mx) mx = v;
      }
      tmp[row + x] = (sum / cnt) * 0.72 + mx * 0.28;
    }
  }
  for (let y = 0; y < qH; y++) {
    const y0 = Math.max(0, y - r), y1 = Math.min(qH - 1, y + r);
    for (let x = 0; x < qW; x++) {
      let sum = 0, cnt = 0;
      for (let k = y0; k <= y1; k++) { sum += tmp[k * qW + x]; cnt++; }
      const idx = y * qW + x;
      out[idx] = Math.min(1, Math.max(0, (sum / cnt) * 0.9 + mask[idx] * 0.1));
    }
  }

  for (let i = 0; i < n; i++) {
    const v = Math.round(out[i] * 255);
    const p = i * 4;
    dImg.data[p] = dImg.data[p + 1] = dImg.data[p + 2] = v;
    dImg.data[p + 3] = 255;
  }
  ctx.putImageData(dImg, qW, 0);
  return canvas;
}

export class RelightWallpaperElement extends HTMLElement {
  static observedAttributes = [
    'src', 'src-portrait', 'fit', 'overscan', 'focal-x', 'focal-y', 'depth', 'normal-scale',
    'light-intensity', 'light-color', 'rim-color', 'ambient', 'metallic',
    'shadow', 'foil', 'foil-mode', 'tilt-max', 'motion-mode', 'quality',
    'clock-mode', 'clock-layout', 'clock-scrim', 'clock-style', 'clock-time', 'clock-date',
    'style-mode', 'particle-mode', 'particle-density', 'light-schedule', 'day-hour',
    'reveal', 'debug-mode', 'auto-smooth', 'gyro', 'interactive'
  ];

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #05070d;
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
        }
        canvas {
          display: block;
          width: 100%;
          height: 100%;
        }
      </style>
      <canvas part="canvas"></canvas>
    `;

    this._canvas = this.shadowRoot.querySelector('canvas');
    this._clockCanvas = document.createElement('canvas');
    this._clockCtx = this._clockCanvas.getContext('2d');
    this._lastClockKey = '';
    this._clockOverride = null;

    this._state = {
      fit: 'cover',
      overscan: 1.06,
      focalX: 0.0,
      focalY: 0.0,
      depth: 0.048,
      normalScale: 1.28,
      lightPower: 1.38,
      lightColor: [1.0, 0.96, 0.88],
      rimColor: [0.38, 0.86, 1.0],
      ambient: 0.36,
      metallic: 0.92,
      shadowStr: 0.56,
      foil: 0.78,
      foilMode: 0,
      tiltMax: 0.58,
      motionMode: 'cruise',     // 'cruise' | 'interactive' | 'still'
      quality: 'balanced',      // 'high' | 'balanced' | 'eco'
      clockMode: 'depth',       // 'depth' | 'top' | 'off' | 'auto'
      clockLayout: 'auto',      // 'auto' | 'lockscreen' | 'center' | 'corner'
      clockScrim: 0.32,
      clockStyle: 'modern',     // 'modern' | 'editorial' | 'cyber'
      styleMode: 'pbr',         // 'pbr' | 'illustrated' | 'flat-parallax' | 'anime'
      particleMode: 'off',      // 'off' | 'sakura' | 'embers' | 'mana' | 'prism'
      particleDensity: 0.85,
      lightSchedule: 'preset',  // 'preset' | 'realtime' | 'manual-hour'
      dayHour: 18.0,
      reveal: 1.0,
      wavePos: 2.0,
      debugMode: 0,
      autoSmooth: false,
      gyroEnabled: false,
      interactive: true,
    };

    this._tilt = { curX: 0, curY: 0, targetX: 0, targetY: 0 };
    this._light = { x: 0.35, y: 0.45, z: 1.35, tx: 0.35, ty: 0.45, manual: false };
    this._drag = { active: false, pointerId: null, lastX: 0, lastY: 0, offsetX: 0, offsetY: 0 };
    this._lastInteractMs = -99999;
    this._pointerActive = false;
    this._sources = { landscape: '', portrait: '', activeUrl: '' };
    this._loadSeq = 0;
    this._texSize = [1920, 1080];
    this._ready = false;
    this._raf = 0;
    this._paused = false;
    this._startTime = performance.now();
    this._lastTime = this._startTime;
    this._lastRenderTime = 0;
    this._awakeningAnim = null;

    this._fpsWindowStart = this._startTime;
    this._fpsFrames = 0;
    this._currentFps = 60;

    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onPointerLeave = this._onPointerLeave.bind(this);
    this._onDblClick = this._onDblClick.bind(this);
    this._onDeviceOrientation = this._onDeviceOrientation.bind(this);
    this._onVisibilityChange = this._onVisibilityChange.bind(this);
    this._tick = this._tick.bind(this);
  }

  connectedCallback() {
    this._syncAllAttributes();
    this._initWebGL();
    this._bindEvents();
    this._resizeObserver = new ResizeObserver(() => this._resize());
    this._resizeObserver.observe(this);
    this._resize();
    this._syncResponsiveSource();
    this._raf = requestAnimationFrame(this._tick);
  }

  disconnectedCallback() {
    cancelAnimationFrame(this._raf);
    this._resizeObserver?.disconnect();
    this._unbindEvents();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (oldVal === newVal) return;
    this._applyAttribute(name, newVal);
    if ((name === 'src' || name === 'src-portrait') && this._gl) {
      this._syncResponsiveSource();
    }
  }

  _syncAllAttributes() {
    for (const attr of RelightWallpaperElement.observedAttributes) {
      if (this.hasAttribute(attr)) this._applyAttribute(attr, this.getAttribute(attr));
    }
  }

  _applyAttribute(name, val) {
    const s = this._state;
    const num = (fallback) => (val === null || val === '' || Number.isNaN(Number(val)) ? fallback : Number(val));
    switch (name) {
      case 'src': this._sources.landscape = val || ''; break;
      case 'src-portrait': this._sources.portrait = val || ''; break;
      case 'fit': s.fit = val === 'contain' ? 'contain' : 'cover'; break;
      case 'overscan': s.overscan = Math.max(1.0, Math.min(1.25, num(1.06))); break;
      case 'focal-x': s.focalX = Math.max(-0.25, Math.min(0.25, num(0.0))); break;
      case 'focal-y': s.focalY = Math.max(-0.25, Math.min(0.25, num(0.0))); break;
      case 'depth': s.depth = num(0.048); break;
      case 'normal-scale': s.normalScale = num(1.28); break;
      case 'light-intensity': s.lightPower = num(1.38); break;
      case 'light-color': s.lightColor = parseHexColor(val, [1.0, 0.96, 0.88]); break;
      case 'rim-color': s.rimColor = parseHexColor(val, [0.38, 0.86, 1.0]); break;
      case 'ambient': s.ambient = num(0.36); break;
      case 'metallic': s.metallic = num(0.92); break;
      case 'shadow': s.shadowStr = num(0.56); break;
      case 'foil': s.foil = num(0.78); break;
      case 'foil-mode':
        s.foilMode = typeof val === 'string' && val in FOIL_MAP ? FOIL_MAP[val] : num(0);
        break;
      case 'tilt-max': s.tiltMax = num(0.58); break;
      case 'motion-mode':
        s.motionMode = val === 'interactive' || val === 'still' ? val : 'cruise';
        break;
      case 'quality':
        s.quality = val && val in QUALITY_TIERS ? val : 'balanced';
        this._resize();
        break;
      case 'clock-mode':
        s.clockMode = val && val in CLOCK_MODE_MAP ? val : 'depth';
        this._lastClockKey = '';
        break;
      case 'clock-layout':
        s.clockLayout = val || 'auto';
        this._lastClockKey = '';
        break;
      case 'clock-scrim': s.clockScrim = Math.max(0, Math.min(1, num(0.32))); break;
      case 'clock-style':
        s.clockStyle = val && val in CLOCK_STYLE_MAP ? val : 'modern';
        this._lastClockKey = '';
        break;
      case 'clock-time':
        this._clockOverride = val
          ? { timeStr: String(val), dateStr: this.getAttribute('clock-date') || this._clockOverride?.dateStr || '' }
          : null;
        this._lastClockKey = '';
        break;
      case 'clock-date':
        if (this._clockOverride || val) {
          this._clockOverride = {
            timeStr: this._clockOverride?.timeStr || this.getAttribute('clock-time') || '09:41',
            dateStr: String(val || ''),
          };
          this._lastClockKey = '';
        }
        break;
      case 'style-mode': s.styleMode = val && val in STYLE_MODE_MAP ? val : 'pbr'; break;
      case 'particle-mode': s.particleMode = val && val in PARTICLE_MODE_MAP ? val : 'off'; break;
      case 'particle-density': s.particleDensity = Math.max(0, Math.min(1.5, num(0.85))); break;
      case 'light-schedule':
        s.lightSchedule = val === 'realtime' || val === 'manual-hour' ? val : 'preset';
        break;
      case 'day-hour': s.dayHour = Math.max(0, Math.min(24, num(18))); break;
      case 'reveal':
        s.reveal = Math.max(0, Math.min(1, num(1.0)));
        s.wavePos = 2.0;
        break;
      case 'debug-mode':
        s.debugMode = typeof val === 'string' && val in DEBUG_MAP ? DEBUG_MAP[val] : num(0);
        break;
      case 'auto-smooth': s.autoSmooth = val !== null && val !== 'false'; break;
      case 'gyro': s.gyroEnabled = val !== null && val !== 'false'; break;
      case 'interactive': s.interactive = val !== 'false'; break;
    }
  }

  setParams(patch) {
    const s = this._state;
    if ('fit' in patch) s.fit = patch.fit === 'contain' ? 'contain' : 'cover';
    if ('overscan' in patch) s.overscan = Math.max(1.0, Math.min(1.25, Number(patch.overscan)));
    if ('focalX' in patch) s.focalX = Math.max(-0.25, Math.min(0.25, Number(patch.focalX)));
    if ('focalY' in patch) s.focalY = Math.max(-0.25, Math.min(0.25, Number(patch.focalY)));
    if ('depth' in patch) s.depth = Number(patch.depth);
    if ('normalScale' in patch) s.normalScale = Number(patch.normalScale);
    if ('lightPower' in patch) s.lightPower = Number(patch.lightPower);
    if ('lightColor' in patch) s.lightColor = Array.isArray(patch.lightColor) ? patch.lightColor : parseHexColor(patch.lightColor, s.lightColor);
    if ('rimColor' in patch) s.rimColor = Array.isArray(patch.rimColor) ? patch.rimColor : parseHexColor(patch.rimColor, s.rimColor);
    if ('ambient' in patch) s.ambient = Number(patch.ambient);
    if ('metallic' in patch) s.metallic = Number(patch.metallic);
    if ('shadowStr' in patch) s.shadowStr = Number(patch.shadowStr);
    if ('foil' in patch) s.foil = Number(patch.foil);
    if ('foilMode' in patch) s.foilMode = typeof patch.foilMode === 'string' ? (FOIL_MAP[patch.foilMode] ?? 0) : Number(patch.foilMode);
    if ('tiltMax' in patch) s.tiltMax = Number(patch.tiltMax);
    if ('motionMode' in patch) s.motionMode = patch.motionMode || 'cruise';
    if ('quality' in patch) {
      s.quality = patch.quality in QUALITY_TIERS ? patch.quality : 'balanced';
      this._resize();
    }
    if ('clockMode' in patch) { s.clockMode = patch.clockMode in CLOCK_MODE_MAP ? patch.clockMode : 'depth'; this._lastClockKey = ''; }
    if ('clockLayout' in patch) { s.clockLayout = patch.clockLayout || 'auto'; this._lastClockKey = ''; }
    if ('clockScrim' in patch) s.clockScrim = Math.max(0, Math.min(1, Number(patch.clockScrim)));
    if ('clockStyle' in patch) { s.clockStyle = patch.clockStyle in CLOCK_STYLE_MAP ? patch.clockStyle : 'modern'; this._lastClockKey = ''; }
    if ('styleMode' in patch) s.styleMode = patch.styleMode in STYLE_MODE_MAP ? patch.styleMode : 'pbr';
    if ('particleMode' in patch) s.particleMode = patch.particleMode in PARTICLE_MODE_MAP ? patch.particleMode : 'off';
    if ('particleDensity' in patch) s.particleDensity = Math.max(0, Math.min(1.5, Number(patch.particleDensity)));
    if ('lightSchedule' in patch) s.lightSchedule = patch.lightSchedule || 'preset';
    if ('dayHour' in patch) s.dayHour = Math.max(0, Math.min(24, Number(patch.dayHour)));
    if ('reveal' in patch) { s.reveal = Number(patch.reveal); s.wavePos = 2.0; }
    if ('debugMode' in patch) s.debugMode = typeof patch.debugMode === 'string' ? (DEBUG_MAP[patch.debugMode] ?? 0) : Number(patch.debugMode);
    if ('autoSmooth' in patch) s.autoSmooth = Boolean(patch.autoSmooth);
  }

  getStats() {
    const tier = QUALITY_TIERS[this._state.quality] || QUALITY_TIERS.balanced;
    const texAspect = Number((this._texSize[0] / Math.max(1, this._texSize[1])).toFixed(3));
    const viewAspect = Number((this._canvas.width / Math.max(1, this._canvas.height)).toFixed(3));
    const orientationMismatch = (texAspect < 0.9 && viewAspect > 1.15) || (texAspect > 1.15 && viewAspect < 0.9);
    return {
      fps: Math.round(this._currentFps),
      width: this._canvas.width,
      height: this._canvas.height,
      texWidth: this._texSize[0],
      texHeight: this._texSize[1],
      quadWidth: Math.round(this._texSize[0] / 2),
      quadHeight: Math.round(this._texSize[1] / 2),
      texAspect,
      viewAspect,
      orientationMismatch,
      pomSteps: tier.pomSteps,
      shadowSteps: tier.shadowSteps,
      quality: this._state.quality,
    };
  }

  resetView() {
    this._drag.offsetX = 0;
    this._drag.offsetY = 0;
    this._tilt.targetX = 0;
    this._tilt.targetY = 0;
    this._light.manual = false;
  }

  setTilt(nx, ny) {
    const cx = Math.max(-1, Math.min(1, nx));
    const cy = Math.max(-1, Math.min(1, ny));
    this._tilt.targetX = cx * this._state.tiltMax;
    this._tilt.targetY = -cy * this._state.tiltMax;
    if (!this._light.manual && this._state.lightSchedule === 'preset') {
      this._light.tx = cx * 1.25;
      this._light.ty = -cy * 1.25;
    }
  }

  setLightPosition(x, y, z = 1.35, manual = true) {
    this._light.manual = manual;
    this._light.tx = x;
    this._light.ty = y;
    this._light.z = z;
  }

  playAwakenReveal({ holdFlatMs = 900, sweepMs = 1200 } = {}) {
    this._awakeningAnim = { start: performance.now(), holdFlatMs, sweepMs };
    this._state.reveal = 0;
    this._state.wavePos = -0.35;
  }

  stopAwakenReveal() {
    this._awakeningAnim = null;
    this._state.reveal = 1.0;
    this._state.wavePos = 2.0;
  }

  setClockOverride(timeStr, dateStr = '') {
    this._clockOverride = timeStr ? { timeStr: String(timeStr), dateStr: String(dateStr || '') } : null;
    this._lastClockKey = '';
  }

  stopLoop() {
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._paused = true;
  }

  createTextureFromImage(img) {
    const gl = this._gl;
    if (!gl || !img) return null;
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    return {
      tex,
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
    };
  }

  useTextureHandle(handle) {
    if (!handle || !handle.tex) return;
    this._tex = handle.tex;
    this._texSize = [handle.width, handle.height];
    this._ready = true;
  }

  renderFrame({ elapsed = 0, tiltX, tiltY, lightX, lightY, lightZ = 1.35, reveal, wavePos } = {}) {
    const s = this._state;
    const tier = QUALITY_TIERS[s.quality] || QUALITY_TIERS.balanced;
    if (typeof tiltX === 'number') this._tilt.curX = this._tilt.targetX = tiltX;
    if (typeof tiltY === 'number') this._tilt.curY = this._tilt.targetY = tiltY;
    if (typeof lightX === 'number') this._light.x = this._light.tx = lightX;
    if (typeof lightY === 'number') this._light.y = this._light.ty = lightY;
    if (typeof lightZ === 'number') this._light.z = lightZ;
    if (typeof reveal === 'number') s.reveal = Math.max(0, Math.min(1, reveal));
    if (typeof wavePos === 'number') s.wavePos = wavePos;

    let effLightColor = s.lightColor;
    let effRimColor = s.rimColor;
    let effAmbient = s.ambient;
    let effLightPower = s.lightPower;

    if (s.lightSchedule === 'realtime' || s.lightSchedule === 'manual-hour') {
      const hour = s.lightSchedule === 'realtime'
        ? (() => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; })()
        : s.dayHour;
      const circ = sampleCircadianLighting(hour);
      effLightColor = circ.lightColor;
      effRimColor = circ.rimColor;
      effAmbient = circ.ambient;
      effLightPower = circ.power;
      if (typeof lightX !== 'number') this._light.x = circ.lx;
      if (typeof lightY !== 'number') this._light.y = circ.ly;
    }

    this._updateClockTexture();
    this._render(elapsed, tier, effLightColor, effRimColor, effAmbient, effLightPower);
  }

  async requestGyro() {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const res = await DeviceOrientationEvent.requestPermission();
      if (res !== 'granted') return false;
    }
    this._state.gyroEnabled = true;
    return true;
  }

  _syncResponsiveSource() {
    if (!this._gl) return;
    const rect = this.getBoundingClientRect();
    const viewAspect = rect.width && rect.height
      ? rect.width / rect.height
      : window.innerWidth / Math.max(1, window.innerHeight);
    const desired = (this._sources.portrait && viewAspect < 0.9)
      ? this._sources.portrait
      : (this._sources.landscape || this._sources.portrait);
    if (desired && desired !== this._sources.activeUrl) {
      this._sources.activeUrl = desired;
      this.loadSheet(desired);
    }
  }

  async loadSheet(srcOrSource, { autoSmooth } = {}) {
    const loadId = ++this._loadSeq;
    const doSmooth = autoSmooth ?? this._state.autoSmooth;
    let source = srcOrSource;
    if (typeof srcOrSource === 'string') {
      this._sources.activeUrl = srcOrSource;
      if (!this._sources.portrait) this._sources.landscape = srcOrSource;
      source = await new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load G-Buffer sheet: ${srcOrSource}`));
        img.src = srcOrSource;
      });
    } else {
      this._sources.activeUrl = '';
    }
    if (loadId !== this._loadSeq) return;
    const uploadSource = doSmooth ? browserAntiTearProcess(source) : source;
    this._uploadTexture(uploadSource);
    this.dispatchEvent(new CustomEvent('load', { detail: { width: this._texSize[0], height: this._texSize[1] } }));
  }

  _initWebGL() {
    const gl = this._canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    if (!gl) {
      console.error('<relight-wallpaper> WebGL context unavailable');
      return;
    }
    this._gl = gl;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(sh) || 'Shader compile error');
      }
      return sh;
    };

    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(prog) || 'Program link error');
    }
    gl.useProgram(prog);
    this._prog = prog;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uNames = [
      'uTex', 'uClockTex', 'uResolution', 'uTexSize', 'uFitMode', 'uOverscan', 'uFocalX', 'uFocalY',
      'uTilt', 'uLightPos', 'uLightColor', 'uRimColor',
      'uDepth', 'uNormalScale', 'uLightPower', 'uAmbient', 'uMetallic',
      'uShadowStr', 'uFoil', 'uFoilMode', 'uReveal', 'uWavePos', 'uTime', 'uDebugMode',
      'uPomSteps', 'uBinarySteps', 'uShadowSteps', 'uClockMode', 'uClockScrim', 'uStyleMode',
      'uParticleMode', 'uParticleDensity'
    ];
    this._u = {};
    for (const name of uNames) this._u[name] = gl.getUniformLocation(prog, name);

    this._tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this._tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    this._clockTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this._clockTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // Initialize 1x1 transparent pixel
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
  }

  _uploadTexture(source) {
    const gl = this._gl;
    if (!gl) return;
    const w = source.naturalWidth || source.width;
    const h = source.naturalHeight || source.height;
    this._texSize = [w, h];
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this._tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    this._ready = true;
  }

  _updateClockTexture() {
    const gl = this._gl;
    if (!gl || this._state.clockMode === 'off') return;
    const cw = this._canvas.width || 1280;
    const ch = this._canvas.height || 720;
    const aspect = cw / Math.max(1, ch);

    const maxSide = 1024;
    const texW = aspect >= 1 ? maxSide : Math.max(256, Math.round(maxSide * aspect));
    const texH = aspect >= 1 ? Math.max(256, Math.round(maxSide / aspect)) : maxSide;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeStr = this._clockOverride?.timeStr || `${hh}:${mm}`;

    let resolvedLayout = this._state.clockLayout;
    if (resolvedLayout === 'auto') {
      resolvedLayout = aspect < 0.85 ? 'lockscreen' : 'corner';
    }

    const locale = document.documentElement.lang || navigator.language || 'zh-CN';
    const dateStr = (this._clockOverride && this._clockOverride.dateStr !== undefined)
      ? this._clockOverride.dateStr
      : now.toLocaleDateString(locale, { month: 'long', day: 'numeric', weekday: 'long' });
    const cStyle = this._state.clockStyle || 'modern';
    const key = `${timeStr}|${dateStr}|${resolvedLayout}|${cStyle}|${texW}x${texH}`;
    if (key === this._lastClockKey) return;
    this._lastClockKey = key;

    this._clockCanvas.width = texW;
    this._clockCanvas.height = texH;
    const ctx = this._clockCtx;
    ctx.clearRect(0, 0, texW, texH);

    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(4, 8, 18, 0.45)';

    const timeFontFamily = cStyle === 'editorial'
      ? '"Songti SC", "Noto Serif CJK SC", Georgia, "Times New Roman", serif'
      : cStyle === 'cyber'
        ? '"SF Mono", "JetBrains Mono", Menlo, ui-monospace, monospace'
        : '"SF Pro Rounded", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const dateFontFamily = cStyle === 'editorial'
      ? '"PingFang SC", "Noto Serif SC", Georgia, sans-serif'
      : cStyle === 'cyber'
        ? '"SF Mono", ui-monospace, monospace'
        : '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif';
    const timeWeight = cStyle === 'editorial' ? 600 : 700;
    const timeColor = cStyle === 'editorial' ? 'rgba(255, 250, 238, 0.97)' : 'rgba(255, 255, 255, 0.97)';

    if (resolvedLayout === 'lockscreen') {
      const dateY = texH * 0.135;
      const timeY = texH * 0.225;
      const dateSize = Math.round(texW * 0.040);
      const timeSize = Math.round(texW * (cStyle === 'cyber' ? 0.205 : 0.225));

      ctx.textAlign = 'center';
      ctx.shadowBlur = Math.round(texW * 0.014);
      ctx.fillStyle = 'rgba(242, 246, 255, 0.90)';
      ctx.font = `600 ${dateSize}px ${dateFontFamily}`;
      ctx.fillText(dateStr, texW * 0.5, dateY);

      ctx.shadowBlur = Math.round(texW * 0.032);
      ctx.fillStyle = timeColor;
      ctx.font = `${timeWeight} ${timeSize}px ${timeFontFamily}`;
      ctx.fillText(timeStr, texW * 0.5, timeY);
    } else if (resolvedLayout === 'center') {
      const base = Math.min(texW, texH);
      const dateSize = Math.round(base * 0.032);
      const timeSize = Math.round(base * (cStyle === 'cyber' ? 0.160 : 0.175));
      const timeY = texH * 0.30;
      const dateY = timeY + timeSize * 0.62;

      ctx.textAlign = 'center';
      ctx.shadowBlur = Math.round(base * 0.025);
      ctx.fillStyle = timeColor;
      ctx.font = `${timeWeight} ${timeSize}px ${timeFontFamily}`;
      ctx.fillText(timeStr, texW * 0.5, timeY);

      ctx.shadowBlur = Math.round(base * 0.012);
      ctx.fillStyle = 'rgba(232, 240, 255, 0.85)';
      ctx.font = `500 ${dateSize}px ${dateFontFamily}`;
      ctx.fillText(dateStr, texW * 0.5, dateY);
    } else {
      // 'corner' minimalist desktop screensaver clock (lower-left)
      const base = Math.min(texW, texH);
      const padX = texW * 0.055;
      const timeSize = Math.round(base * (cStyle === 'cyber' ? 0.132 : 0.145));
      const dateSize = Math.round(base * 0.030);
      const timeY = texH * 0.81;
      const dateY = timeY + timeSize * 0.58;

      ctx.textAlign = 'left';
      ctx.shadowBlur = Math.round(base * 0.024);
      ctx.fillStyle = timeColor;
      ctx.font = `${timeWeight} ${timeSize}px ${timeFontFamily}`;
      ctx.fillText(timeStr, padX, timeY);

      ctx.shadowBlur = Math.round(base * 0.012);
      ctx.fillStyle = 'rgba(224, 236, 255, 0.84)';
      ctx.font = `500 ${dateSize}px ${dateFontFamily}`;
      ctx.fillText(dateStr, padX + 4, dateY);
    }

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this._clockTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this._clockCanvas);
  }

  _resize() {
    const rect = this.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const tier = QUALITY_TIERS[this._state.quality] || QUALITY_TIERS.balanced;
    const dpr = Math.min(window.devicePixelRatio || 1, tier.maxDpr);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (this._canvas.width !== w || this._canvas.height !== h) {
      this._canvas.width = w;
      this._canvas.height = h;
      this._gl?.viewport(0, 0, w, h);
      this._lastClockKey = '';
      if (this._ready && this._lastRenderArgs) {
        this._updateClockTexture();
        this._render(...this._lastRenderArgs);
      }
    }
    if (this._sources.portrait) {
      this._syncResponsiveSource();
    }
  }

  _bindEvents() {
    this.addEventListener('pointerdown', this._onPointerDown);
    this.addEventListener('pointermove', this._onPointerMove);
    this.addEventListener('pointerup', this._onPointerUp);
    this.addEventListener('pointercancel', this._onPointerUp);
    this.addEventListener('pointerleave', this._onPointerLeave);
    this.addEventListener('dblclick', this._onDblClick);
    window.addEventListener('deviceorientation', this._onDeviceOrientation);
    document.addEventListener('visibilitychange', this._onVisibilityChange);
  }

  _unbindEvents() {
    this.removeEventListener('pointerdown', this._onPointerDown);
    this.removeEventListener('pointermove', this._onPointerMove);
    this.removeEventListener('pointerup', this._onPointerUp);
    this.removeEventListener('pointercancel', this._onPointerUp);
    this.removeEventListener('pointerleave', this._onPointerLeave);
    this.removeEventListener('dblclick', this._onDblClick);
    window.removeEventListener('deviceorientation', this._onDeviceOrientation);
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
  }

  _onVisibilityChange() {
    if (document.hidden) {
      this._paused = true;
      cancelAnimationFrame(this._raf);
      this._raf = 0;
    } else if (this._paused) {
      this._paused = false;
      this._lastTime = performance.now();
      this._lastRenderTime = 0;
      this._fpsWindowStart = this._lastTime;
      this._fpsFrames = 0;
      if (!this._raf) this._raf = requestAnimationFrame(this._tick);
    }
  }

  _onPointerDown(e) {
    if (!this._state.interactive || e.button !== 0) return;
    this._drag.active = true;
    this._drag.pointerId = e.pointerId;
    this._drag.lastX = e.clientX;
    this._drag.lastY = e.clientY;
    this._lastInteractMs = performance.now();
    try { this.setPointerCapture(e.pointerId); } catch {}
  }

  _onPointerMove(e) {
    if (!this._state.interactive || this._state.motionMode === 'still') return;
    const now = performance.now();
    this._lastInteractMs = now;
    this._pointerActive = true;

    if (this._drag.active) {
      const rect = this.getBoundingClientRect();
      const dx = (e.clientX - this._drag.lastX) / Math.max(120, rect.width * 0.35);
      const dy = (e.clientY - this._drag.lastY) / Math.max(120, rect.height * 0.35);
      this._drag.lastX = e.clientX;
      this._drag.lastY = e.clientY;
      this._drag.offsetX = Math.max(-1, Math.min(1, this._drag.offsetX + dx));
      this._drag.offsetY = Math.max(-1, Math.min(1, this._drag.offsetY + dy));
      this.setTilt(this._drag.offsetX, this._drag.offsetY);
      return;
    }

    const rect = this.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    this.setTilt(nx, ny);
  }

  _onPointerUp(e) {
    if (!this._drag.active) return;
    this._drag.active = false;
    try { this.releasePointerCapture(e.pointerId); } catch {}
  }

  _onPointerLeave() {
    this._pointerActive = false;
  }

  _onDblClick() {
    if (!this._state.interactive) return;
    this.resetView();
    this.dispatchEvent(new CustomEvent('viewreset'));
  }

  _onDeviceOrientation(e) {
    if (!this._state.gyroEnabled || this._state.motionMode === 'still' || e.gamma === null || e.beta === null) return;
    this._lastInteractMs = performance.now();
    const rawGx = Math.max(-1, Math.min(1, e.gamma / 28));
    const rawGy = Math.max(-1, Math.min(1, (e.beta - 45) / 28));
    const angle = Number(screen.orientation?.angle ?? window.orientation ?? 0);

    let nx = rawGx;
    let ny = rawGy;
    if (angle === 90) {
      nx = -rawGy;
      ny = rawGx;
    } else if (angle === -90 || angle === 270) {
      nx = rawGy;
      ny = -rawGx;
    } else if (angle === 180) {
      nx = -rawGx;
      ny = -rawGy;
    }
    this.setTilt(nx, ny);
  }

  _tick(now) {
    if (this._paused) return;
    this._raf = requestAnimationFrame(this._tick);

    const tier = QUALITY_TIERS[this._state.quality] || QUALITY_TIERS.balanced;
    if (tier.targetFps < 60 && this._lastRenderTime && now - this._lastRenderTime < 1000 / tier.targetFps - 2) {
      return;
    }
    this._lastRenderTime = now;

    const dt = Math.min(0.05, (now - this._lastTime) / 1000);
    this._lastTime = now;
    const elapsed = (now - this._startTime) / 1000;
    const s = this._state;

    // FPS tracking
    this._fpsFrames++;
    if (now - this._fpsWindowStart >= 500) {
      this._currentFps = (this._fpsFrames * 1000) / (now - this._fpsWindowStart);
      this._fpsWindowStart = now;
      this._fpsFrames = 0;
    }

    if (this._awakeningAnim) {
      const a = this._awakeningAnim;
      const ms = now - a.start;
      if (ms < a.holdFlatMs) {
        s.reveal = 0.0;
        s.wavePos = -0.35;
      } else if (ms < a.holdFlatMs + a.sweepMs) {
        const p = (ms - a.holdFlatMs) / a.sweepMs;
        const ease = p * p * (3 - 2 * p);
        s.reveal = Math.min(1.0, ease * 1.35);
        s.wavePos = -0.25 + ease * 1.6;
      } else {
        s.reveal = 1.0;
        s.wavePos = 2.0;
        this._awakeningAnim = null;
      }
    }

    // Autonomous cruise motion when idle for 2.5s
    const idleForMs = now - this._lastInteractMs;
    if (s.motionMode === 'cruise' && !this._drag.active && (!this._pointerActive || idleForMs > 2500)) {
      const cruiseX = Math.sin(elapsed * 0.38) * 0.58 + Math.sin(elapsed * 0.17) * 0.24;
      const cruiseY = Math.cos(elapsed * 0.29) * 0.42 + Math.sin(elapsed * 0.13) * 0.14;
      this._tilt.targetX = cruiseX * s.tiltMax;
      this._tilt.targetY = cruiseY * s.tiltMax;
      if (!this._light.manual && s.lightSchedule === 'preset') {
        this._light.tx = Math.sin(elapsed * 0.28) * 1.15;
        this._light.ty = 0.32 + Math.cos(elapsed * 0.21) * 0.55;
      }
    } else if (s.motionMode === 'still') {
      this._tilt.targetX = 0;
      this._tilt.targetY = 0;
    }

    // Circadian lighting schedule
    let effLightColor = s.lightColor;
    let effRimColor = s.rimColor;
    let effAmbient = s.ambient;
    let effLightPower = s.lightPower;

    if (s.lightSchedule === 'realtime' || s.lightSchedule === 'manual-hour') {
      const hour = s.lightSchedule === 'realtime'
        ? (() => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; })()
        : s.dayHour;
      const circ = sampleCircadianLighting(hour);
      effLightColor = circ.lightColor;
      effRimColor = circ.rimColor;
      effAmbient = circ.ambient;
      effLightPower = circ.power;
      this._light.tx = circ.lx;
      this._light.ty = circ.ly;
    }

    const smooth = 1 - Math.exp(-5.5 * dt);
    this._tilt.curX += (this._tilt.targetX - this._tilt.curX) * smooth;
    this._tilt.curY += (this._tilt.targetY - this._tilt.curY) * smooth;
    this._light.x += (this._light.tx - this._light.x) * smooth;
    this._light.y += (this._light.ty - this._light.y) * smooth;

    this._updateClockTexture();
    this._render(elapsed, tier, effLightColor, effRimColor, effAmbient, effLightPower);
  }

  _render(elapsed, tier, lightColor, rimColor, ambient, lightPower) {
    this._lastRenderArgs = [elapsed, tier, lightColor, rimColor, ambient, lightPower];
    const gl = this._gl;
    if (!gl || !this._ready) return;
    const u = this._u;
    const s = this._state;

    gl.useProgram(this._prog);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this._tex);
    gl.uniform1i(u.uTex, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this._clockTex);
    gl.uniform1i(u.uClockTex, 1);

    gl.uniform2f(u.uResolution, this._canvas.width, this._canvas.height);
    gl.uniform2f(u.uTexSize, this._texSize[0], this._texSize[1]);
    gl.uniform1i(u.uFitMode, FIT_MAP[s.fit] ?? 0);
    gl.uniform1f(u.uOverscan, s.overscan);
    gl.uniform1f(u.uFocalX, s.focalX);
    gl.uniform1f(u.uFocalY, s.focalY);
    gl.uniform2f(u.uTilt, this._tilt.curX, this._tilt.curY);
    gl.uniform3f(u.uLightPos, this._light.x, this._light.y, this._light.z);
    gl.uniform3fv(u.uLightColor, lightColor);
    gl.uniform3fv(u.uRimColor, rimColor);
    gl.uniform1f(u.uDepth, s.depth);
    gl.uniform1f(u.uNormalScale, s.normalScale);
    gl.uniform1f(u.uLightPower, lightPower);
    gl.uniform1f(u.uAmbient, ambient);
    gl.uniform1f(u.uMetallic, s.metallic);
    gl.uniform1f(u.uShadowStr, s.shadowStr);
    gl.uniform1f(u.uFoil, s.foil);
    gl.uniform1i(u.uFoilMode, s.foilMode);
    gl.uniform1f(u.uReveal, s.reveal);
    gl.uniform1f(u.uWavePos, s.wavePos);
    gl.uniform1f(u.uTime, elapsed);
    gl.uniform1i(u.uDebugMode, s.debugMode);
    gl.uniform1f(u.uPomSteps, tier.pomSteps);
    gl.uniform1f(u.uBinarySteps, tier.binarySteps);
    gl.uniform1f(u.uShadowSteps, tier.shadowSteps);
    const rawClockMode = CLOCK_MODE_MAP[s.clockMode] ?? 1;
    const effClockMode = rawClockMode === 3
      ? ((this._canvas.width / Math.max(1, this._canvas.height)) < 0.9 ? 1 : 2)
      : rawClockMode;
    gl.uniform1i(u.uClockMode, effClockMode);
    gl.uniform1f(u.uClockScrim, s.clockScrim);
    gl.uniform1i(u.uStyleMode, STYLE_MODE_MAP[s.styleMode] ?? 0);
    gl.uniform1i(u.uParticleMode, PARTICLE_MODE_MAP[s.particleMode] ?? 0);
    gl.uniform1f(u.uParticleDensity, s.particleDensity);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('relight-wallpaper')) {
  customElements.define('relight-wallpaper', RelightWallpaperElement);
}
