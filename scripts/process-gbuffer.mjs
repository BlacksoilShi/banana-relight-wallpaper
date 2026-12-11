#!/usr/bin/env node
/**
 * relight-screensaver — Aspect-Invariant 2x2 G-Buffer Auto-Slicer, Pixel Aligner,
 * Edge-Anti-Tear Height Smoother & Depth Polarity Validator
 *
 * Input:  A single 2x2 G-Buffer contact sheet (16:9 desktop, 9:16 mobile, or any ratio):
 *           Top-Left     (Q1): RGB Albedo / Original Art
 *           Top-Right    (Q2): Metric Depth Map (grayscale, near=white, far=black)
 *           Bottom-Left  (Q3): Tangent-Space 3D Normal Map
 *           Bottom-Right (Q4): Subject / Foil Matte Mask
 *
 * Usage:
 *   node relight-screensaver/scripts/process-gbuffer.mjs <input_2x2.png> <out_dir> [options]
 *
 * Options:
 *   --dilate <px>       Foreground depth cushion radius (default: 3)
 *   --smooth <px>       Bilateral spatial radius (default: 5)
 *   --bevel <px>        Extra smoothing radius on steep depth cliffs (default: 4)
 *   --mask-boost <0..1> Foreground/background depth boost from mask (default: 0.14)
 *   --detail <0..1>     Micro-relief normal fusion from albedo luminance (default: 0.12)
 *   --max-shift <px>    Max alignment search shift in px at full res (default: 24)
 *   --no-align          Disable automatic Edge-NCC quadrant alignment
 *   --no-auto-invert    Disable automatic inverted-depth detection & correction
 *   --size <px>         Optional target quadrant width (preserves aspect ratio)
 *   --hi-res-albedo <p> Optional original full-res RGB artwork; upscales & aligns G-Buffer to match
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

function parseArgs(argv) {
  const positional = [];
  const opts = {
    dilate: 3,
    smooth: 5,
    bevel: 4,
    maskBoost: 0.14,
    detail: 0.12,
    maxShift: 24,
    align: true,
    trim: true,
    autoInvert: true,
    size: 0,
    hiResAlbedo: '',
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--no-align') opts.align = false;
    else if (a === '--no-trim') opts.trim = false;
    else if (a === '--no-auto-invert') opts.autoInvert = false;
    else if (a === '--dilate') opts.dilate = Number(argv[++i]);
    else if (a === '--smooth') opts.smooth = Number(argv[++i]);
    else if (a === '--bevel') opts.bevel = Number(argv[++i]);
    else if (a === '--mask-boost') opts.maskBoost = Number(argv[++i]);
    else if (a === '--detail') opts.detail = Number(argv[++i]);
    else if (a === '--max-shift') opts.maxShift = Number(argv[++i]);
    else if (a === '--size') opts.size = Number(argv[++i]);
    else if (a === '--hi-res-albedo') opts.hiResAlbedo = argv[++i];
    else if (!a.startsWith('-')) positional.push(a);
  }

  if (positional.length < 2) {
    console.error('Usage: node process-gbuffer.mjs <input_2x2.png> <out_dir> [--size 960] [--no-auto-invert]');
    process.exit(1);
  }
  return { inputPath: positional[0], outDir: positional[1], opts };
}

/**
 * Detect accidental solid outer border or center gutter lines in an AI-generated 2x2 sheet.
 */
function detectGridBounds(rgba, W, H) {
  const rowVariance = (y, x0, x1) => {
    let mean = 0;
    const count = x1 - x0;
    for (let x = x0; x < x1; x++) {
      const i = (y * W + x) * 4;
      mean += (rgba[i] + rgba[i + 1] + rgba[i + 2]) / 3;
    }
    mean /= Math.max(1, count);
    let v = 0;
    for (let x = x0; x < x1; x++) {
      const i = (y * W + x) * 4;
      const l = (rgba[i] + rgba[i + 1] + rgba[i + 2]) / 3;
      const d = l - mean;
      v += d * d;
    }
    return Math.sqrt(v / Math.max(1, count));
  };

  const colVariance = (x, y0, y1) => {
    let mean = 0;
    const count = y1 - y0;
    for (let y = y0; y < y1; y++) {
      const i = (y * W + x) * 4;
      mean += (rgba[i] + rgba[i + 1] + rgba[i + 2]) / 3;
    }
    mean /= Math.max(1, count);
    let v = 0;
    for (let y = y0; y < y1; y++) {
      const i = (y * W + x) * 4;
      const l = (rgba[i] + rgba[i + 1] + rgba[i + 2]) / 3;
      const d = l - mean;
      v += d * d;
    }
    return Math.sqrt(v / Math.max(1, count));
  };

  const maxOuterX = Math.floor(W * 0.03);
  const maxOuterY = Math.floor(H * 0.03);
  const outerThresh = 1.6;
  const gutterThresh = 3.0;

  let left = 0;
  while (left < maxOuterX && colVariance(left, 0, H) < outerThresh) left++;
  let right = W - 1;
  while (right > W - 1 - maxOuterX && colVariance(right, 0, H) < outerThresh) right--;
  let top = 0;
  while (top < maxOuterY && rowVariance(top, 0, W) < outerThresh) top++;
  let bottom = H - 1;
  while (bottom > H - 1 - maxOuterY && rowVariance(bottom, 0, W) < outerThresh) bottom--;

  const midX = Math.round((left + right) / 2);
  const midY = Math.round((top + bottom) / 2);
  const searchX = Math.max(4, Math.floor(W * 0.012));
  const searchY = Math.max(4, Math.floor(H * 0.012));

  let gutX0 = midX;
  let gutX1 = midX;
  for (let x = midX; x >= midX - searchX; x--) {
    if (colVariance(x, top, bottom) < gutterThresh) gutX0 = x;
    else break;
  }
  for (let x = midX; x <= midX + searchX; x++) {
    if (colVariance(x, top, bottom) < gutterThresh) gutX1 = x + 1;
    else break;
  }

  let gutY0 = midY;
  let gutY1 = midY;
  for (let y = midY; y >= midY - searchY; y--) {
    if (rowVariance(y, left, right) < gutterThresh) gutY0 = y;
    else break;
  }
  for (let y = midY; y <= midY + searchY; y++) {
    if (rowVariance(y, left, right) < gutterThresh) gutY1 = y + 1;
    else break;
  }

  const trimX = gutX1 - gutX0 <= Math.floor(W * 0.018) ? { x0: gutX0, x1: gutX1 } : { x0: midX, x1: midX };
  const trimY = gutY1 - gutY0 <= Math.floor(H * 0.018) ? { y0: gutY0, y1: gutY1 } : { y0: midY, y1: midY };

  const qW = Math.min(trimX.x0 - left, right + 1 - trimX.x1);
  const qH = Math.min(trimY.y0 - top, bottom + 1 - trimY.y1);

  return {
    qW,
    qH,
    rects: {
      q1: { left, top, width: qW, height: qH },
      q2: { left: trimX.x1, top, width: qW, height: qH },
      q3: { left, top: trimY.y1, width: qW, height: qH },
      q4: { left: trimX.x1, top: trimY.y1, width: qW, height: qH },
    },
    trimmed: {
      outer: { left, top, right: W - 1 - right, bottom: H - 1 - bottom },
      gutter: { x: trimX.x1 - trimX.x0, y: trimY.y1 - trimY.y0 },
    },
  };
}

function rgbaToLuma(buf, w, h) {
  const out = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const p = i * 4;
    out[i] = (0.299 * buf[p] + 0.587 * buf[p + 1] + 0.114 * buf[p + 2]) / 255;
  }
  return out;
}

function rgbaToNormalEdgeSignal(buf, w, h) {
  const out = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      let gx2 = 0;
      let gy2 = 0;
      for (let c = 0; c < 3; c++) {
        const l = buf[(y * w + (x - 1)) * 4 + c];
        const r = buf[(y * w + (x + 1)) * 4 + c];
        const u = buf[((y - 1) * w + x) * 4 + c];
        const d = buf[((y + 1) * w + x) * 4 + c];
        gx2 += (r - l) * (r - l);
        gy2 += (d - u) * (d - u);
      }
      out[y * w + x] = Math.sqrt(gx2 + gy2) / 255;
    }
  }
  return out;
}

function sobelMagnitude(field, w, h) {
  const out = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const tl = field[(y - 1) * w + (x - 1)];
      const tc = field[(y - 1) * w + x];
      const tr = field[(y - 1) * w + (x + 1)];
      const ml = field[y * w + (x - 1)];
      const mr = field[y * w + (x + 1)];
      const bl = field[(y + 1) * w + (x - 1)];
      const bc = field[(y + 1) * w + x];
      const br = field[(y + 1) * w + (x + 1)];
      const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      out[y * w + x] = Math.hypot(gx, gy);
    }
  }
  return out;
}

function downsampleField(field, w, h, targetW) {
  const scale = targetW / w;
  const dw = Math.max(32, Math.round(w * scale));
  const dh = Math.max(32, Math.round(h * scale));
  const out = new Float32Array(dw * dh);
  const invX = w / dw;
  const invY = h / dh;
  for (let y = 0; y < dh; y++) {
    const sy = Math.min(h - 1, Math.floor(y * invY));
    for (let x = 0; x < dw; x++) {
      const sx = Math.min(w - 1, Math.floor(x * invX));
      out[y * dw + x] = field[sy * w + sx];
    }
  }
  return { data: out, w: dw, h: dh, scaleX: w / dw, scaleY: h / dh };
}

function boxBlurFloat(src, w, h, radius, passes = 2) {
  if (radius < 1) return new Float32Array(src);
  let cur = new Float32Array(src);
  const tmp = new Float32Array(w * h);
  const win = radius * 2 + 1;

  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      for (let k = -radius; k <= radius; k++) sum += cur[row + clamp(k, 0, w - 1)];
      for (let x = 0; x < w; x++) {
        tmp[row + x] = sum / win;
        sum += cur[row + clamp(x + radius + 1, 0, w - 1)] - cur[row + clamp(x - radius, 0, w - 1)];
      }
    }
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) sum += tmp[clamp(k, 0, h - 1) * w + x];
      for (let y = 0; y < h; y++) {
        cur[y * w + x] = sum / win;
        sum += tmp[clamp(y + radius + 1, 0, h - 1) * w + x] - tmp[clamp(y - radius, 0, h - 1) * w + x];
      }
    }
  }
  return cur;
}

function findOptimalShift(refEdge, movEdge, w, h, maxShiftPx) {
  const refS = downsampleField(refEdge, w, h, 200);
  const movS = downsampleField(movEdge, w, h, 200);
  const refB = boxBlurFloat(refS.data, refS.w, refS.h, 1, 1);
  const movB = boxBlurFloat(movS.data, movS.w, movS.h, 1, 1);

  const maxS = Math.max(2, Math.ceil(maxShiftPx / refS.scaleX));
  const marginX = maxS + 4;
  const marginY = maxS + 4;

  const evalNcc = (a, b, W, H, dx, dy, mx, my) => {
    let dot = 0;
    let na = 0;
    let nb = 0;
    for (let y = my; y < H - my; y++) {
      const by = y - dy;
      const rowA = y * W;
      const rowB = by * W;
      for (let x = mx; x < W - mx; x++) {
        const av = a[rowA + x];
        const bv = b[rowB + (x - dx)];
        dot += av * bv;
        na += av * av;
        nb += bv * bv;
      }
    }
    return dot / (Math.sqrt(na * nb) + 1e-8);
  };

  let bestScore = -1;
  let bestDx = 0;
  let bestDy = 0;
  const zeroScore = evalNcc(refB, movB, refS.w, refS.h, 0, 0, marginX, marginY);

  for (let dy = -maxS; dy <= maxS; dy++) {
    for (let dx = -maxS; dx <= maxS; dx++) {
      const s = evalNcc(refB, movB, refS.w, refS.h, dx, dy, marginX, marginY);
      if (s > bestScore) {
        bestScore = s;
        bestDx = dx;
        bestDy = dy;
      }
    }
  }

  const cDx = Math.round(bestDx * refS.scaleX);
  const cDy = Math.round(bestDy * refS.scaleY);
  const fineR = Math.max(2, Math.ceil(refS.scaleX));
  const fMargin = maxShiftPx + fineR + 8;

  let fineBest = -1;
  let fDx = cDx;
  let fDy = cDy;

  for (let dy = cDy - fineR; dy <= cDy + fineR; dy++) {
    for (let dx = cDx - fineR; dx <= cDx + fineR; dx++) {
      if (Math.abs(dx) > maxShiftPx || Math.abs(dy) > maxShiftPx) continue;
      let dot = 0;
      let na = 0;
      let nb = 0;
      for (let y = fMargin; y < h - fMargin; y += 2) {
        const rowA = y * w;
        const rowB = (y - dy) * w;
        for (let x = fMargin; x < w - fMargin; x += 2) {
          const av = refEdge[rowA + x];
          const bv = movEdge[rowB + (x - dx)];
          dot += av * bv;
          na += av * av;
          nb += bv * bv;
        }
      }
      const s = dot / (Math.sqrt(na * nb) + 1e-8);
      if (s > fineBest) {
        fineBest = s;
        fDx = dx;
        fDy = dy;
      }
    }
  }

  const gain = bestScore - zeroScore;
  if (gain < 0.008) {
    return { dx: 0, dy: 0, score: zeroScore, gain: 0, applied: false };
  }
  return { dx: fDx, dy: fDy, score: fineBest, gain, applied: true };
}

function shiftRGBA(buf, w, h, dx, dy) {
  if (dx === 0 && dy === 0) return Buffer.from(buf);
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    const sy = clamp(y - dy, 0, h - 1);
    for (let x = 0; x < w; x++) {
      const sx = clamp(x - dx, 0, w - 1);
      const dst = (y * w + x) * 4;
      const src = (sy * w + sx) * 4;
      out[dst] = buf[src];
      out[dst + 1] = buf[src + 1];
      out[dst + 2] = buf[src + 2];
      out[dst + 3] = buf[src + 3];
    }
  }
  return out;
}

function dilateMaxFloat(src, w, h, radius) {
  if (radius < 1) return new Float32Array(src);
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      let m = 0;
      const x0 = Math.max(0, x - radius);
      const x1 = Math.min(w - 1, x + radius);
      for (let k = x0; k <= x1; k++) {
        const v = src[row + k];
        if (v > m) m = v;
      }
      tmp[row + x] = m;
    }
  }
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - radius);
    const y1 = Math.min(h - 1, y + radius);
    for (let x = 0; x < w; x++) {
      let m = 0;
      for (let k = y0; k <= y1; k++) {
        const v = tmp[k * w + x];
        if (v > m) m = v;
      }
      out[y * w + x] = m;
    }
  }
  return out;
}

function bilateralSmooth(src, w, h, radius, sigmaRange = 0.14) {
  if (radius < 1) return new Float32Array(src);
  const out = new Float32Array(w * h);
  const inv2SigS = 1 / (2 * (radius * 0.6) * (radius * 0.6));
  const inv2SigR = 1 / (2 * sigmaRange * sigmaRange);
  const step = radius >= 5 ? 2 : 1;

  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - radius);
    const y1 = Math.min(h - 1, y + radius);
    for (let x = 0; x < w; x++) {
      const center = src[y * w + x];
      const x0 = Math.max(0, x - radius);
      const x1 = Math.min(w - 1, x + radius);
      let wSum = 0;
      let vSum = 0;
      for (let ky = y0; ky <= y1; ky += step) {
        const dy = ky - y;
        const row = ky * w;
        for (let kx = x0; kx <= x1; kx += step) {
          const dx = kx - x;
          const val = src[row + kx];
          const dr = val - center;
          const weight = Math.exp(-(dx * dx + dy * dy) * inv2SigS - dr * dr * inv2SigR);
          wSum += weight;
          vSum += val * weight;
        }
      }
      out[y * w + x] = wSum > 0 ? vSum / wSum : center;
    }
  }
  return out;
}

function percentileNormalize(arr, lowP = 0.015, highP = 0.985) {
  const sample = [];
  const stride = Math.max(1, Math.floor(arr.length / 40000));
  for (let i = 0; i < arr.length; i += stride) sample.push(arr[i]);
  sample.sort((a, b) => a - b);
  const lo = sample[Math.floor(sample.length * lowP)] ?? 0;
  const hi = sample[Math.floor(sample.length * highP)] ?? 1;
  const span = Math.max(0.05, hi - lo);
  const out = new Float32Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    out[i] = clamp((arr[i] - lo) / span, 0, 1);
  }
  return { data: out, lo, hi };
}

/**
 * Validate and optionally invert depth polarity if background is brighter than foreground.
 */
function validateAndNormalizeDepthPolarity(rawDepth, cleanMask, autoInvert) {
  let fgSum = 0, fgCnt = 0;
  let bgSum = 0, bgCnt = 0;
  const n = rawDepth.length;

  for (let i = 0; i < n; i++) {
    const m = cleanMask[i];
    if (m > 0.72) {
      fgSum += rawDepth[i];
      fgCnt++;
    } else if (m < 0.22) {
      bgSum += rawDepth[i];
      bgCnt++;
    }
  }

  let fgMean = fgCnt > 0 ? fgSum / fgCnt : 0.5;
  let bgMean = bgCnt > 0 ? bgSum / bgCnt : 0.5;
  let inverted = false;

  const minPixels = n * 0.01;
  if (autoInvert && fgCnt > minPixels && bgCnt > minPixels && bgMean - fgMean > 0.12) {
    for (let i = 0; i < n; i++) {
      rawDepth[i] = 1 - rawDepth[i];
    }
    inverted = true;
    fgMean = 1 - fgMean;
    bgMean = 1 - bgMean;
  }

  return {
    inverted,
    fgDepthMean: Number(fgMean.toFixed(4)),
    bgDepthMean: Number(bgMean.toFixed(4)),
  };
}

function edgeAntiTearSmooth(rawDepth, cleanMask, w, h, opts) {
  const { data: normDepth } = percentileNormalize(rawDepth, 0.01, 0.99);
  const grad = sobelMagnitude(normDepth, w, h);

  const dilated = dilateMaxFloat(normDepth, w, h, opts.dilate);
  const cushioned = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const cliffWeight = clamp((grad[i] - 0.18) * 1.8, 0, 0.65);
    cushioned[i] = normDepth[i] * (1 - cliffWeight) + dilated[i] * cliffWeight;
  }

  const bilat = bilateralSmooth(cushioned, w, h, opts.smooth, 0.13);
  const wideBevel = boxBlurFloat(bilat, w, h, opts.bevel, 3);
  const cliffMask = boxBlurFloat(
    Float32Array.from(grad, (g) => clamp((g - 0.22) * 2.2, 0, 1)),
    w,
    h,
    Math.max(2, Math.round(opts.bevel * 0.75)),
    2
  );

  const softMask = boxBlurFloat(cleanMask, w, h, Math.max(2, opts.dilate), 2);
  const combined = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const bevelBlend = cliffMask[i] * 0.78;
    const hBeveled = bilat[i] * (1 - bevelBlend) + wideBevel[i] * bevelBlend;
    const lifted = hBeveled * (1 - opts.maskBoost * 0.45) + softMask[i] * opts.maskBoost;
    combined[i] = clamp(lifted, 0, 1);
  }

  const finalH = boxBlurFloat(combined, w, h, 1, 1);
  return percentileNormalize(finalH, 0.005, 0.995).data;
}

function calibrateNormalMap(normalRGBA, smoothDepth, albedoLuma, w, h, detailWeight) {
  const n = w * h;
  const nxArr = new Float32Array(n);
  const nyArr = new Float32Array(n);
  const nzArr = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const p = i * 4;
    nxArr[i] = (normalRGBA[p] / 255) * 2 - 1;
    nyArr[i] = (normalRGBA[p + 1] / 255) * 2 - 1;
    nzArr[i] = (normalRGBA[p + 2] / 255) * 2 - 1;
  }

  let corrX = 0;
  let corrY = 0;
  for (let y = 4; y < h - 4; y += 2) {
    for (let x = 4; x < w - 4; x += 2) {
      const dDx = smoothDepth[y * w + (x + 3)] - smoothDepth[y * w + (x - 3)];
      const dDy = smoothDepth[(y + 3) * w + x] - smoothDepth[(y - 3) * w + x];
      const idx = y * w + x;
      corrX += nxArr[idx] * -dDx;
      corrY += nyArr[idx] * dDy;
    }
  }

  const flipY = corrY < -0.5;
  const flipX = corrX < -0.5;
  const microLuma = boxBlurFloat(albedoLuma, w, h, 1, 1);

  const out = Buffer.alloc(n * 4);
  for (let y = 0; y < h; y++) {
    const ym = Math.max(0, y - 1);
    const yp = Math.min(h - 1, y + 1);
    for (let x = 0; x < w; x++) {
      const xm = Math.max(0, x - 1);
      const xp = Math.min(w - 1, x + 1);
      const i = y * w + x;

      let nx = flipX ? -nxArr[i] : nxArr[i];
      let ny = flipY ? -nyArr[i] : nyArr[i];
      let nz = Math.max(0.22, nzArr[i]);

      if (detailWeight > 0) {
        const lx = microLuma[y * w + xp] - microLuma[y * w + xm];
        const ly = microLuma[yp * w + x] - microLuma[ym * w + x];
        nx += -lx * detailWeight * 2.4;
        ny += ly * detailWeight * 2.4;
      }

      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;

      const p = i * 4;
      out[p] = clamp(Math.round((nx * 0.5 + 0.5) * 255), 0, 255);
      out[p + 1] = clamp(Math.round((ny * 0.5 + 0.5) * 255), 0, 255);
      out[p + 2] = clamp(Math.round((nz * 0.5 + 0.5) * 255), 0, 255);
      out[p + 3] = 255;
    }
  }

  return { buffer: out, flipX, flipY, corrX, corrY };
}

function cleanMaskField(rawMask, w, h) {
  const { data: norm } = percentileNormalize(rawMask, 0.02, 0.98);
  const sm = boxBlurFloat(norm, w, h, 1, 1);
  const out = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const t = clamp((sm[i] - 0.12) / 0.76, 0, 1);
    out[i] = t * t * (3 - 2 * t);
  }
  return out;
}

function floatToGrayRGBA(field, w, h) {
  const buf = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const v = clamp(Math.round(field[i] * 255), 0, 255);
    const p = i * 4;
    buf[p] = v;
    buf[p + 1] = v;
    buf[p + 2] = v;
    buf[p + 3] = 255;
  }
  return buf;
}

function buildVerifyOverlay(albedoRGBA, smoothDepth, cleanMask, w, h) {
  const dGrad = sobelMagnitude(smoothDepth, w, h);
  const mGrad = sobelMagnitude(cleanMask, w, h);
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const p = i * 4;
    const dg = clamp(dGrad[i] * 2.2, 0, 1);
    const mg = clamp(mGrad[i] * 2.2, 0, 1);
    out[p] = clamp(Math.round(albedoRGBA[p] * 0.75 + mg * 255), 0, 255);
    out[p + 1] = clamp(Math.round(albedoRGBA[p + 1] * 0.75 + dg * 230), 0, 255);
    out[p + 2] = clamp(Math.round(albedoRGBA[p + 2] * 0.75 + (dg + mg) * 200), 0, 255);
    out[p + 3] = 255;
  }
  return out;
}

async function run() {
  const { inputPath, outDir, opts } = parseArgs(process.argv.slice(2));
  await fs.mkdir(outDir, { recursive: true });

  const { data: fullRGBA, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: W, height: H } = info;
  const grid = opts.trim
    ? detectGridBounds(fullRGBA, W, H)
    : {
        qW: Math.floor(W / 2),
        qH: Math.floor(H / 2),
        rects: {
          q1: { left: 0, top: 0, width: Math.floor(W / 2), height: Math.floor(H / 2) },
          q2: { left: Math.floor(W / 2), top: 0, width: Math.floor(W / 2), height: Math.floor(H / 2) },
          q3: { left: 0, top: Math.floor(H / 2), width: Math.floor(W / 2), height: Math.floor(H / 2) },
          q4: { left: Math.floor(W / 2), top: Math.floor(H / 2), width: Math.floor(W / 2), height: Math.floor(H / 2) },
        },
        trimmed: { outer: { left: 0, top: 0, right: 0, bottom: 0 }, gutter: { x: 0, y: 0 } },
      };
  let { qW, qH } = grid;

  let targetW = grid.qW;
  let targetH = grid.qH;
  let hiResBuf = null;

  if (opts.hiResAlbedo) {
    let hiPipe = sharp(opts.hiResAlbedo).ensureAlpha();
    if (opts.size > 0) hiPipe = hiPipe.resize({ width: opts.size });
    const hiRes = await hiPipe.raw().toBuffer({ resolveWithObject: true });
    targetW = hiRes.info.width;
    targetH = hiRes.info.height;
    hiResBuf = hiRes.data;
  } else if (opts.size > 0 && opts.size !== grid.qW) {
    targetW = opts.size;
    targetH = Math.round((grid.qH * opts.size) / grid.qW);
  }

  const extractQuad = async (rect) => {
    let pipe = sharp(inputPath).extract(rect).ensureAlpha();
    if (targetW !== rect.width || targetH !== rect.height) {
      pipe = pipe.resize(targetW, targetH, { kernel: 'lanczos3', fit: 'fill' });
    }
    return pipe.raw().toBuffer({ resolveWithObject: true });
  };

  const [q1Res, q2Res, q3Res, q4Res] = await Promise.all([
    hiResBuf ? Promise.resolve({ data: hiResBuf, info: { width: targetW, height: targetH } }) : extractQuad(grid.rects.q1),
    extractQuad(grid.rects.q2),
    extractQuad(grid.rects.q3),
    extractQuad(grid.rects.q4),
  ]);

  qW = q1Res.info.width;
  qH = q1Res.info.height;

  // Aspect-invariant diagonal scaling so 16:9 and 9:16 receive equivalent physical smoothing
  const rScale = Math.min(2.4, Math.max(1, Math.hypot(qW, qH) / 680));
  const scaledOpts = {
    ...opts,
    dilate: Math.round(opts.dilate * rScale),
    smooth: Math.round(opts.smooth * rScale),
    bevel: Math.round(opts.bevel * rScale),
  };

  const albedoBuf = q1Res.data;
  let depthBuf = q2Res.data;
  let normalBuf = q3Res.data;
  let maskBuf = q4Res.data;

  const albedoLuma = rgbaToLuma(albedoBuf, qW, qH);
  const refEdge = sobelMagnitude(albedoLuma, qW, qH);

  const shifts = { depth: { dx: 0, dy: 0 }, normal: { dx: 0, dy: 0 }, mask: { dx: 0, dy: 0 } };
  if (opts.align) {
    const depthEdge = sobelMagnitude(rgbaToLuma(depthBuf, qW, qH), qW, qH);
    const normalEdge = rgbaToNormalEdgeSignal(normalBuf, qW, qH);
    const maskEdge = sobelMagnitude(rgbaToLuma(maskBuf, qW, qH), qW, qH);

    shifts.depth = findOptimalShift(refEdge, depthEdge, qW, qH, opts.maxShift);
    shifts.normal = findOptimalShift(refEdge, normalEdge, qW, qH, opts.maxShift);
    shifts.mask = findOptimalShift(refEdge, maskEdge, qW, qH, opts.maxShift);

    if (shifts.depth.applied) depthBuf = shiftRGBA(depthBuf, qW, qH, shifts.depth.dx, shifts.depth.dy);
    if (shifts.normal.applied) normalBuf = shiftRGBA(normalBuf, qW, qH, shifts.normal.dx, shifts.normal.dy);
    if (shifts.mask.applied) maskBuf = shiftRGBA(maskBuf, qW, qH, shifts.mask.dx, shifts.mask.dy);
  }

  const rawDepth = rgbaToLuma(depthBuf, qW, qH);
  const rawMask = rgbaToLuma(maskBuf, qW, qH);
  const cleanMask = cleanMaskField(rawMask, qW, qH);
  const depthCheck = validateAndNormalizeDepthPolarity(rawDepth, cleanMask, opts.autoInvert);
  const smoothDepth = edgeAntiTearSmooth(rawDepth, cleanMask, qW, qH, scaledOpts);

  const normalCal = calibrateNormalMap(normalBuf, smoothDepth, albedoLuma, qW, qH, scaledOpts.detail);

  const depthRawRGBA = floatToGrayRGBA(rawDepth, qW, qH);
  const depthSmoothRGBA = floatToGrayRGBA(smoothDepth, qW, qH);
  const maskRGBA = floatToGrayRGBA(cleanMask, qW, qH);
  const verifyRGBA = buildVerifyOverlay(albedoBuf, smoothDepth, cleanMask, qW, qH);

  const calibrated2x2 = Buffer.alloc(qW * 2 * qH * 2 * 4);
  const blit = (src, ox, oy) => {
    for (let y = 0; y < qH; y++) {
      const dstOff = ((oy + y) * (qW * 2) + ox) * 4;
      const srcOff = y * qW * 4;
      src.copy(calibrated2x2, dstOff, srcOff, srcOff + qW * 4);
    }
  };
  blit(albedoBuf, 0, 0);
  blit(depthSmoothRGBA, qW, 0);
  blit(normalCal.buffer, 0, qH);
  blit(maskRGBA, qW, qH);

  const savePng = (buf, w, h, name, compressionLevel = 7) =>
    sharp(buf, { raw: { width: w, height: h, channels: 4 } })
      .png({ compressionLevel })
      .toFile(path.join(outDir, name));

  await Promise.all([
    savePng(albedoBuf, qW, qH, 'albedo.png'),
    savePng(depthRawRGBA, qW, qH, 'depth_raw.png'),
    savePng(depthSmoothRGBA, qW, qH, 'depth_smooth.png'),
    savePng(normalCal.buffer, qW, qH, 'normal.png'),
    savePng(maskRGBA, qW, qH, 'mask.png'),
    savePng(calibrated2x2, qW * 2, qH * 2, 'gbuffer_2x2.png'),
    savePng(verifyRGBA, qW, qH, '_verify_alignment.png'),
  ]);

  const report = {
    input: path.resolve(inputPath),
    outputDir: path.resolve(outDir),
    sourceSize: { width: W, height: H },
    quadrantSize: { width: qW, height: qH },
    aspectRatio: Number((qW / Math.max(1, qH)).toFixed(4)),
    trimmed: grid.trimmed,
    alignment: {
      depth: { dx: shifts.depth.dx, dy: shifts.depth.dy, applied: !!shifts.depth.applied },
      normal: { dx: shifts.normal.dx, dy: shifts.normal.dy, applied: !!shifts.normal.applied },
      mask: { dx: shifts.mask.dx, dy: shifts.mask.dy, applied: !!shifts.mask.applied },
    },
    depthPolarity: {
      depthAutoInverted: depthCheck.inverted,
      fgDepthMean: depthCheck.fgDepthMean,
      bgDepthMean: depthCheck.bgDepthMean,
    },
    normalCalibration: {
      flippedX: normalCal.flipX,
      flippedY: normalCal.flipY,
      corrX: Number(normalCal.corrX.toFixed(2)),
      corrY: Number(normalCal.corrY.toFixed(2)),
    },
    smoothingParams: {
      rScale: Number(rScale.toFixed(3)),
      dilate: scaledOpts.dilate,
      smooth: scaledOpts.smooth,
      bevel: scaledOpts.bevel,
      maskBoost: opts.maskBoost,
      detail: opts.detail,
    },
  };

  await fs.writeFile(path.join(outDir, 'gbuffer_meta.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
