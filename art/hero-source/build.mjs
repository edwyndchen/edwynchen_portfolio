// Rebuilds the hero layers in ../hero-preview from the editable PNGs in this folder.
// Run from the project root: node art/hero-source/build.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { cobalt } from '../portrait/cobalt.mjs';

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, '..', 'hero-preview');
const SITE = join(SRC, '..', '..', 'public', 'hero'); // the real site reads from here
const W = 2400;
const H = Math.round((W * 1328) / 3120);
const PORCELAIN = [0xfb, 0xfa, 0xf7];
const WASH = [0xc4, 0xcf, 0xef]; // soft periwinkle that cloud outlines are pulled towards

// Every column is filled with porcelain from the top of the painted shape down to the bottom,
// so nothing behind a mountain or building shows through. Shapes count as "painted" above 85% opacity.
async function solidify(file, out) {
  const { data, info } = await sharp(join(SRC, file)).resize({ width: W, height: H, fit: 'fill' })
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  // top of the painted shape in each column
  const tops = new Int32Array(W).fill(H);
  for (let x = 0; x < W; x++) {
    for (let y = 0; y < H; y++) if (data[(y * W + x) * 4 + 3] >= 215) { tops[x] = y; break; }
  }
  // ignore thin spikes (lamp posts, the spire's needle, stray strokes): a column only fills from the
  // highest point that most of its ±30px neighbourhood also reaches, so narrow details never leave white stripes
  const R = 30, smooth = new Int32Array(W);
  for (let x = 0; x < W; x++) {
    const win = [];
    for (let k = Math.max(0, x - R); k <= Math.min(W - 1, x + R); k++) win.push(tops[k]);
    win.sort((a, b) => a - b);
    smooth[x] = Math.max(tops[x], win[Math.floor(win.length * 0.5)]);
  }
  for (let x = 0; x < W; x++) {
    const top = smooth[x];
    if (top >= H) continue;
    for (let y = top; y < H; y++) {
      const i = (y * W + x) * 4, a = data[i + 3] / 255;
      for (let c = 0; c < 3; c++) data[i + c] = Math.round(data[i + c] * a + PORCELAIN[c] * (1 - a));
      data[i + 3] = 255;
    }
  }
  await sharp(data, { raw: info }).webp({ quality: 70, alphaQuality: 90 }).toFile(join(OUT, out));
}

// Clouds: keep the main shape, make the inside fully opaque, and soften dark outlines.
async function cloud(file, out, width, soften = 0.5) {
  const { data: d, info } = await sharp(join(SRC, 'clouds', file)).resize({ width: 1600 })
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, N = w * h;
  const lab = new Int32Array(N); let id = 0, best = 0, bestSize = 0; const st = [];
  for (let p = 0; p < N; p++) {
    if (lab[p] || d[p * 4 + 3] < 40) continue;
    id++; let size = 0; st.push(p); lab[p] = id;
    while (st.length) {
      const q = st.pop(); size++; const x = q % w;
      for (const r of [x > 0 ? q - 1 : -1, x < w - 1 ? q + 1 : -1, q - w, q + w]) {
        if (r < 0 || r >= N || lab[r] || d[r * 4 + 3] < 40) continue;
        lab[r] = id; st.push(r);
      }
    }
    if (size > bestSize) { bestSize = size; best = id; }
  }
  const keep = new Uint8Array(N); for (let p = 0; p < N; p++) if (lab[p] === best) keep[p] = 1;
  for (let k = 0; k < 4; k++) {
    const nk = keep.slice();
    for (let p = 0; p < N; p++) if (keep[p]) { const x = p % w; if (x > 0) nk[p - 1] = 1; if (x < w - 1) nk[p + 1] = 1; if (p >= w) nk[p - w] = 1; if (p < N - w) nk[p + w] = 1; }
    keep.set(nk);
  }
  for (let p = 0; p < N; p++) if (!keep[p]) d[p * 4 + 3] = 0;
  const outside = new Uint8Array(N); const s2 = [];
  for (let x = 0; x < w; x++) s2.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) s2.push(y * w, y * w + w - 1);
  while (s2.length) {
    const p = s2.pop(); if (outside[p] || d[p * 4 + 3] >= 60) continue; outside[p] = 1; const x = p % w;
    if (x > 0) s2.push(p - 1); if (x < w - 1) s2.push(p + 1); if (p >= w) s2.push(p - w); if (p < N - w) s2.push(p + w);
  }
  for (let p = 0; p < N; p++) {
    if (outside[p]) continue;
    const i = p * 4, a = d[i + 3] / 255;
    for (let c = 0; c < 3; c++) d[i + c] = Math.round(d[i + c] * a + PORCELAIN[c] * (1 - a));
    d[i + 3] = 255;
    // soften: the darker the pixel, the more it moves towards the pale wash
    const lum = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    const t = Math.max(0, Math.min(1, (200 - lum) / 200)) * soften;
    for (let c = 0; c < 3; c++) d[i + c] = Math.round(d[i + c] + (WASH[c] - d[i + c]) * t);
    // then onto the mountains' cobalt, brightness for brightness (2026-10-05, Ed: clouds match the cobalt)
    const [r, g, b] = cobalt(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]);
    d[i] = r; d[i + 1] = g; d[i + 2] = b;
  }
  const t = await sharp(d, { raw: info }).png().toBuffer().then((b) => sharp(b).trim({ threshold: 5 }).toBuffer());
  await sharp(t).resize({ width }).webp({ quality: 72, alphaQuality: 90 }).toFile(join(OUT, out));
}

// fourth set (round 14, Ed: simpler, at most three curls each): Seedream sheets cut by art/round14/cut-clouds.mjs.
// x4 (a ring-shaped curl), x5 (tails both ways), x14 (lost a curl in the fill) and x7, x8, x15, x16 (four curls) were left out. `node art/hero-source/build.mjs clouds-x`
// rebuilds only these, without touching the 4k landscape layers.
const SIMPLE = [1, 2, 3, 6, 9, 10, 11, 12, 13];
if (process.argv[2] === 'clouds-x') {
  const { mkdirSync, copyFileSync } = await import('node:fs');
  mkdirSync(OUT, { recursive: true });
  for (const n of SIMPLE) { await cloud(`v4/x${n}.png`, `cloud-x${n}.webp`, 1100); copyFileSync(join(OUT, `cloud-x${n}.webp`), join(SITE, `cloud-x${n}.webp`)); }
  console.log('simple clouds rebuilt'); process.exit(0);
}

await sharp(join(SRC, '1-far-range.png')).resize({ width: W }).webp({ quality: 72 }).toFile(join(OUT, 'far.webp'));
// Ed's hand-finished layers already carry their own white mist underneath, so they are only resized, not solidified.
async function plain(file, out) {
  await sharp(join(SRC, file)).resize({ width: W, height: H, fit: 'fill' }).webp({ quality: 60, alphaQuality: 80, effort: 6 }).toFile(join(OUT, out));
}
await plain('mountains.png', 'peaks.webp'); // three centre peaks, behind
await plain('mountain 2.png', 'peaks-front.webp'); // the two outer peaks, in front of the centre ones
await plain('3-melbourne.png', 'mid.webp');
await sharp(join(SRC, '4-tram.png')).resize({ width: 400 }).webp({ quality: 80, alphaQuality: 90 }).toFile(join(OUT, 'tram.webp'));
for (let n = 1; n <= 7; n++) await cloud(`cloud-n${n}.png`, `cloud-n${n}.webp`, 1100);
// second set (2026-10-04, Ed: more variety, fewer swirls): long low bands v1-v4, soft billows v5-v8 (Seedream, see image-prompts.md)
for (let n = 1; n <= 8; n++) await cloud(`v2/c${n}.png`, `cloud-v${n}.webp`, 1100);
// third set (2026-10-05, Ed: more swirls, to match the rest of the site): xiangyun clouds s1-s4, small ruyi scrolls r1-r4
for (const n of ['s1', 's2', 's3', 's4', 'r1', 'r2', 'r3', 'r4']) await cloud(`v3/${n}.png`, `cloud-${n}.webp`, 1100);
for (const n of SIMPLE) await cloud(`v4/x${n}.png`, `cloud-x${n}.webp`, 1100);
// About transition: a full-width cloud bank and a tall cloud Ed flies out from behind
await cloud('cloud-bank.png', 'cloud-bank.webp', 2400);
await cloud('cloud-tower.png', 'cloud-tower.webp', 1200);
// the two cloud walls that part for Ed: opaque but low contrast (outlines pulled almost to the pale wash)
await cloud('cloud-wall-left.png', 'cloud-wall-left.webp', 1600, 1);
// the right wall is the short-tailed repaint, cropped by hand to keep its billow at --inner (art/about/), so it is
// not rebuilt here: rebuilding from cloud-wall-right.png would bring back the long tails

const { mkdirSync, readdirSync, copyFileSync } = await import('node:fs');
mkdirSync(SITE, { recursive: true });
const SKIP = new Set(['cloud-n1.webp', 'cloud-bank.webp', 'cloud-tower.webp', 'cloud-wall-right.webp']); // unused on the site; the right wall is hand-made (above)
for (const f of readdirSync(OUT)) if (f.endsWith('.webp') && !SKIP.has(f)) copyFileSync(join(OUT, f), join(SITE, f));
console.log('Hero layers rebuilt in art/hero-preview/ and public/hero/');
