import { gsap } from 'gsap';

/**
 * About: click (or tap, or Enter/Space) on Ed and he vanishes in a puff of cloud and comes back in another outfit:
 * the hanfu, then festival wear with a pig mask and a piglet (his zodiac, the Pig), then a water bearer pouring a
 * vase (Aquarius), then a kung fu training kit swinging a porcelain kettlebell (he trains for HYROX), then the hanfu again. The figure is a real button; a live region says what he is wearing now.
 * Reduced motion: the outfit changes at once, no puff.
 */
export const OUTFITS = ['hanfu', 'pig', 'water', 'fitness'] as const;
export type Outfit = (typeof OUTFITS)[number];

/** The outfit after this one, round and round. Pure, for tests. */
export const nextOutfit = (o: Outfit): Outfit => OUTFITS[(OUTFITS.indexOf(o) + 1) % OUTFITS.length];

/** Where each puff cloud settles, as fractions of the figure's box from its centre, and how wide it is (a share of
 *  the figure's width). The big ones overlap into a cover of the whole tall figure, head to feet and sleeve to sleeve;
 *  the small ones stack on top of them round the edges and over the joins, so the puff reads as a heap of clouds,
 *  large and small (Ed, round 17: the new curled hero clouds, more of them, all sizes). */
export const PUFF_LAYOUT: [number, number, number][] = [
  // the big cover
  [0, 0, 0.95], [0, -0.4, 0.9], [-0.22, -0.24, 0.85], [0.22, -0.24, 0.85], [-0.26, 0.02, 0.85], [0.26, 0.02, 0.85],
  [0, 0.22, 0.9], [-0.2, 0.36, 0.8], [0.2, 0.36, 0.8], [0, -0.16, 0.85],
  // mid-sized, over the joins
  [-0.34, -0.38, 0.55], [0.34, -0.36, 0.55], [-0.4, 0.18, 0.55], [0.4, 0.16, 0.55], [0, 0.45, 0.6], [0, -0.5, 0.55],
  // small ones on top, round the rim
  [-0.46, -0.12, 0.34], [0.46, -0.1, 0.34], [-0.3, -0.52, 0.3], [0.3, -0.5, 0.32], [-0.36, 0.46, 0.32], [0.36, 0.46, 0.34],
  [-0.1, 0.08, 0.3], [0.12, -0.3, 0.28], [0.06, 0.3, 0.3], [-0.14, -0.44, 0.26],
];
/** The clouds the puff uses, in order (the curled hero set, public/hero/cloud-x*.webp); repeated round the layout. */
export const PUFF_CLOUDS = ['x11', 'x6', 'x3', 'x2', 'x13', 'x1', 'x10', 'x9', 'x12'];
/** How far each outfit's painting reaches from the figure's centre, as a share of the figure's width (measured from
 *  the paintings: the hanfu's ribbon and sleeve run almost to its sides, the other two stop well short). */
export const OUTFIT_REACH: Record<Outfit, number> = { hanfu: 0.48, pig: 0.38, water: 0.38, fitness: 0.38 };
/** How far past the widest painting the puff spreads (share of the figure's width), so its edges are under cloud. */
export const PUFF_MARGIN = 0.04;
/** How much of a cloud's half-width may run past the screen's edge (its painted rim is soft), and the gap kept (px). */
export const PUFF_SCREEN_EDGE = 0;
export const PUFF_SCREEN_GAP = 8;

/** Where a puff cloud settles across, in px from the figure's centre. The layout is spread to cover the wider of the
 *  two outfits (Ed, 18 Dec 2026: the hanfu's ribbon and hem showed past the clouds as he changed back into it), then
 *  kept inside the screen: no cloud runs off the page (earlier the same day it ran off the right). Pure, for tests. */
export function puffX(px: number, size: number, w: number, reach: number, left: number, right: number): number {
  const x = px * w * ((reach + PUFF_MARGIN) / 0.46); // the layout's rim clouds sit at ±0.46
  const half = (size * w) / 2;
  const lo = -(left - half * (1 - PUFF_SCREEN_EDGE) - PUFF_SCREEN_GAP);
  const hi = right - half * (1 - PUFF_SCREEN_EDGE) - PUFF_SCREEN_GAP;
  return lo > hi ? 0 : Math.min(hi, Math.max(lo, x));
}
/** Seconds between one cloud bursting out and the next. */
export const PUFF_STAGGER = 0.008;
/** Seconds into the puff: when the outfit changes (every cloud is in place) and when the clouds start to clear. */
export const PUFF_SWAP = 0.52;
export const PUFF_CLEAR = 0.62;
/** ...and when the new outfit fades in: once the clouds are about half gone, done as they vanish. */
export const PUFF_REVEAL = 1.02;

export function initOutfitSwap(button: HTMLButtonElement): () => void {
  const ed = button.querySelector<HTMLElement>('.about__outfits');
  const puff = button.querySelector<HTMLElement>('[data-puff]');
  const status = document.querySelector<HTMLElement>('[data-outfit-status]');
  const imgs = new Map(OUTFITS.map((o) => [o, button.querySelector<HTMLImageElement>(`[data-outfit="${o}"]`)]));
  if (!ed || !puff || !status || [...imgs.values()].some((i) => !i)) return () => {};
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current: Outfit = 'hanfu';
  let busy = false;

  const show = (o: Outfit) => {
    for (const [k, img] of imgs) img!.hidden = k !== o;
    current = o;
    button.dataset.outfit = o;
    status.textContent = imgs.get(o)!.dataset.label ?? '';
    // each outfit holds still in its own places (face, hands, props): the wind repaints its map
    window.dispatchEvent(new CustomEvent('wind:outfit', { detail: o }));
  };

  // the puff, a magic trick: big billows close over the whole figure, the outfit changes while he is completely
  // hidden, and when the clouds drift apart and thin away the new outfit is already standing there
  const clouds = [...puff.querySelectorAll<HTMLElement>('img')];
  const mist = puff.querySelector<HTMLElement>('[data-puff-mist]');
  // every outfit is fetched and decoded up front: a painting still loading when it is swapped in would pop in
  // after the clouds had gone, which gives the trick away
  for (const img of imgs.values()) { img!.loading = 'eager'; img!.decode().catch(() => {}); }
  const burst = (ready: Promise<unknown>, swap: () => void, reach: number) => {
    const ed = button.querySelector<HTMLElement>('.about__outfits')!;
    const tl = gsap.timeline();
    const w = puff.clientWidth, h = puff.clientHeight;
    // room from the figure's centre to each side of the screen, for keeping the clouds on the page
    const box = puff.getBoundingClientRect(), mid = box.left + box.width / 2;
    const left = mid, right = document.documentElement.clientWidth - mid;
    // a soft, solid bank of porcelain mist behind the billows: whatever gaps they leave, he can't be seen through it
    if (mist) {
      tl.fromTo(mist, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.14, ease: 'power2.out' }, 0)
        .to(mist, { opacity: 0, scale: 1.15, duration: 0.6, ease: 'power1.in' }, PUFF_CLEAR + 0.12);
    }
    clouds.forEach((c, i) => {
      const [px, py, size] = PUFF_LAYOUT[i % PUFF_LAYOUT.length];
      const flip = i % 2 ? -1 : 1;
      // as wide as the wider outfit of the two, and never off the page (puffX)
      const x = puffX(px, size, w, reach, left, right), y = py * h;
      // clearing drifts out a little; that too stays on the page
      const xOut = puffX(px * 1.15, size * 1.12, w, reach, left, right);
      c.style.width = `${size * 100}%`;
      // every other cloud faces the other way, so the tails don't all trail left. Done with GSAP's scaleX, never the
      // CSS scale property: that one is applied after the centring translate, so it flipped the cloud a whole width
      // to the right (from the second tap on, once GSAP had stopped clearing it)
      c.style.scale = '';
      // each billow bursts out already solid (opaque within 0.06s), so he is never seen through a half-formed cloud
      tl.fromTo(c,
        { xPercent: -50, yPercent: -50, x: x * 0.35, y: y * 0.35, scaleX: flip * 0.5, scaleY: 0.5, rotation: flip * 12 },
        { x, y, scaleX: flip, scaleY: 1, rotation: 0, duration: 0.3, ease: 'power3.out' }, i * PUFF_STAGGER)
        .fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: 'none' }, i * PUFF_STAGGER)
        // clearing: they lift and thin away, spreading only a little sideways, so they stay over him
        .to(c, { x: Math.abs(xOut) > Math.abs(x) ? xOut : x, y: y * 1.3 - h * 0.08, scaleX: flip * 1.12, scaleY: 1.12, opacity: 0, duration: 0.8, ease: 'power1.in' }, PUFF_CLEAR + (i % 10) * 0.02);
    });
    // fully covered: he steps out of sight, changes under the cloud (the cover holds until the new painting is
    // decoded), and only reappears as the billows thin away, so he is never glimpsed through them
    tl.set(ed, { opacity: 0 }, PUFF_SWAP - 0.02)
      .to(ed, { opacity: 1, duration: 0.35, ease: 'power1.out' }, PUFF_REVEAL);
    tl.call(() => {
      tl.pause();
      ready.then(() => { swap(); requestAnimationFrame(() => requestAnimationFrame(() => tl.resume())); });
    }, [], PUFF_SWAP);
    if (import.meta.env.DEV) (window as unknown as { __puff?: gsap.core.Timeline }).__puff = tl; // e2e/dev: scrub frames
    return tl;
  };

  // the "Click for a magic trick" hint: gone after the first trick, for the rest of this visit (Ed: it should be
  // there every time someone new arrives, so nothing is stored)
  const hint = button.querySelector<HTMLElement>('[data-magic-hint]');
  const onClick = () => {
    hint?.classList.add('is-done');
    if (busy) return;
    const to = nextOutfit(current);
    if (reduce.matches) { show(to); return; }
    busy = true;
    const ready = imgs.get(to)!.decode().catch(() => {});
    burst(ready, () => show(to), Math.max(OUTFIT_REACH[current], OUTFIT_REACH[to])).eventCallback('onComplete', () => { busy = false; });
  };
  button.addEventListener('click', onClick);
  show('hanfu');
  status.textContent = ''; // say nothing until the first change
  return () => {
    button.removeEventListener('click', onClick);
  };
}
