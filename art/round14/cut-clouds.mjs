// Round 14c: cut the simple xiangyun (1-4 curls each, Ed) out of the two Seedream sheets into transparent PNGs for
// art/hero-source/clouds/v4/, which art/hero-source/build.mjs turns into public/hero/cloud-x*.webp.
// Clouds whose tail trails right are mirrored (Ed's rule: tails trail left).
import sharp from 'sharp';
import fs from 'node:fs';
const OUT = 'art/hero-source/clouds/v4'; fs.mkdirSync(OUT, { recursive: true });
const FLIP = { a: [4], b: [4] }; // index in reading order (row by row, left to right) of the right-tailed ones
let n = 0;
for (const s of ['a', 'b']) {
  const img = sharp(`art/round14/clouds/sheet-${s}.png`).removeAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H;
  // paper colour: median of the border
  const alpha = Buffer.alloc(N);
  for (let p = 0; p < N; p++) {
    const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
    const ink = b - r; // the paper is warm (blue below red); every cloud stroke and wash is blue
    alpha[p] = Math.max(0, Math.min(255, Math.round((ink - 3) * 255 / 28)));
  }
  // group strokes into clouds: blur the ink map heavily, then label blobs on a small grid
  const S = 8, w = Math.ceil(W / S), h = Math.ceil(H / S);
  const small = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).resize(w, h).blur(6).extractChannel(0).raw().toBuffer();
  const lab = new Int32Array(w * h); let id = 0; const boxes = [];
  for (let p = 0; p < w * h; p++) {
    if (lab[p] || small[p] < 20) continue;
    id++; const st = [p]; lab[p] = id; let x0 = w, y0 = h, x1 = 0, y1 = 0, size = 0;
    while (st.length) {
      const q = st.pop(), x = q % w, y = (q / w) | 0; size++;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (const r of [x > 0 ? q - 1 : -1, x < w - 1 ? q + 1 : -1, y > 0 ? q - w : -1, y < h - 1 ? q + w : -1])
        if (r >= 0 && !lab[r] && small[r] >= 20) { lab[r] = id; st.push(r); }
    }
    if (size > 400) boxes.push({ x0, y0, x1, y1 });
  }
  boxes.sort((a, b) => (Math.abs(a.y0 - b.y0) > h / 8 ? a.y0 - b.y0 : a.x0 - b.x0));
  for (const [i, bx] of boxes.entries()) {
    const m = 30, left = Math.max(0, bx.x0 * S - m), top = Math.max(0, bx.y0 * S - m);
    const width = Math.min(W - left, (bx.x1 - bx.x0 + 1) * S + 2 * m), height = Math.min(H - top, (bx.y1 - bx.y0 + 1) * S + 2 * m);
    const rgba = Buffer.alloc(width * height * 4);
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const src = (top + y) * W + left + x, o = (y * width + x) * 4;
      rgba[o] = data[src * 3]; rgba[o + 1] = data[src * 3 + 1]; rgba[o + 2] = data[src * 3 + 2]; rgba[o + 3] = alpha[src];
    }
    let out = sharp(rgba, { raw: { width, height, channels: 4 } });
    if (FLIP[s].includes(i)) out = sharp(await out.png().toBuffer()).flop();
    n++; await out.png().toFile(`${OUT}/x${n}.png`);
    console.log(`x${n}`, s, i, width, height, FLIP[s].includes(i) ? 'flipped' : '');
  }
}
