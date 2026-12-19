import { describe, expect, it } from 'vitest';
import { OUTFIT_REACH, PUFF_LAYOUT, PUFF_MARGIN, puffX } from '../../src/scripts/outfit-swap';

// a figure 400px wide with plenty of screen either side, and one hard against the right of the screen
const W = 400;
const roomy = { left: 2000, right: 2000 };
const tight = { left: 700, right: 220 };

describe('puffX', () => {
  it('spreads the rim clouds past the hanfu, the widest outfit', () => {
    const reach = OUTFIT_REACH.hanfu;
    const xs = PUFF_LAYOUT.map(([px, , size]) => Math.abs(puffX(px, size, W, reach, roomy.left, roomy.right)) + (size * W) / 2);
    expect(Math.max(...xs)).toBeGreaterThan((reach + PUFF_MARGIN) * W);
  });
  it('spreads wider for the hanfu than for the narrower outfits', () => {
    const [px, , size] = PUFF_LAYOUT[4];
    expect(Math.abs(puffX(px, size, W, OUTFIT_REACH.hanfu, roomy.left, roomy.right)))
      .toBeGreaterThan(Math.abs(puffX(px, size, W, OUTFIT_REACH.pig, roomy.left, roomy.right)));
  });
  it('never puts a cloud past the edge of the screen', () => {
    for (const [px, , size] of PUFF_LAYOUT) {
      const x = puffX(px, size, W, OUTFIT_REACH.hanfu, tight.left, tight.right);
      expect(x + (size * W) / 2).toBeLessThanOrEqual(tight.right);
      expect(x - (size * W) / 2).toBeGreaterThanOrEqual(-tight.left);
    }
  });
});
