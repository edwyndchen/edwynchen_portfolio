# Porcelain portfolio — handoff

_Last updated 2026-10-07 (round 12). Read this first in any new session, then the spec._

## What this is

Ed's new portfolio site. Chinese blue-and-white porcelain at first glance, Australian details on a close look. Astro 7 + Keystatic (CMS at `/keystatic`), GSAP motion, Ed's own Porcelain Design System.

- Spec (decisions, incl. section 9 design-system adoption): `docs/2026-10-03-porcelain-portfolio-design.md`
- Original build plan: `docs/2026-10-03-porcelain-portfolio-plan.md` (Tasks 1–10 done in spirit; many were revised along the way, see below)
- Every image prompt, model and approved generation id: `docs/image-prompts.md`
- Ed's design system (tokens, components, readme): `docs/design-system/`
- Review screenshots: `docs/review/`

## Run it

```bash
cd "UI UX Design/Portfolio/porcelain-portfolio"
npm run dev -- --port 4321 --ignore-lock
```

Or use the `porcelain-portfolio` entry in `/Users/ed/Claude/Cowork/.claude/launch.json` (browser pane). Tests: `npm test` (unit) and `npm run e2e` (Playwright, desktop + mobile, includes axe). Hero art rebuild after Ed edits PNGs in `art/hero-source/`: `npm run hero`.

## State at handoff

Committed up to the latest commit on `main` (unit 66, e2e 160 passing, 18 skipped). The State section below describes round 2; rounds 3 to 8 follow it. Built:

- Colours: "Kiln cobalt", the blue ramp sampled from the painted art (primary `#3231b0`), in the site tokens and the design system.
- Hero: one line ("Melbourne-based product designer making the world more accessible and beautiful, one screen at a time."), View work under it. Clouds: 8 new (v1-v4 long bands, v5-v8 soft billows, few curls), recoloured pale; 2 gentlest old ones kept; 20% faster. `npm run hero` rebuilds them and no longer touches the hand-cropped right About wall.
- Nav: Work, About, Contact | Workshop (plain link after a hairline), then a Pause motion button (stops every endless animation and the page transition; remembered via localStorage; `src/scripts/motion.ts`). Phones: brush mark, Menu holding all four links, Pause motion.
- About: pinned cloud-wall stage on desktop/tablet/phone; fabric wind with a stillness map per outfit (tune at `/?wind` in dev). Ed is a button: a puff of cloud and a costume change through three different outfits and poses (hanfu; Tang-style festival jacket with pig mask and piglet; Song-style robe pouring a vase), `src/scripts/outfit-swap.ts`.
- Workshop (`/workshop/`): lattice header titled Workshop, statuses On the easel / Fired / Sketch, "Brushes and tools" filter, placeholder frames until images are added. The waratah, gum and wattle live here now (none on the home page). Two draft entries (HYROX Lap Timer, Our Attachments) for Ed to edit and publish.
- Case studies: image across the top (Keystatic `hero`, falls back to the cover), then a cobalt band (title, tags, `overview` field, at a glance; no Results), then the story with the On this page column (sticky; a strip on phones). Problem has a Section image block; Outcomes and Process have Gallery (carousel) blocks with four placeholder slides.
- Contact: a hanging scroll (painted wooden rods, silk mount, pale range and clouds from `npm run range`, cobalt Southern Cross) holding the heading and links (form removed in round 5).
- Footer: "Product designer making the world more accessible and beautiful one screen at a time.", LinkedIn and Behance, copyright line with Privacy policy, Terms of use, Back to top; Acknowledgement of Country band below with the Aboriginal and Torres Strait Islander flags (the latter's copyright: Torres Strait Island Regional Council). `/privacy/` and `/terms/` drafted in plain English (Ed to review; not legal advice).
- Page transition, two stages: brush strokes paint the old page cobalt, then paint the new page in (cross-document view transition; Chrome/Safari; none with reduced motion). Sprites and CSS built by `npm run transition` (`scripts/brush-reveal.mjs`).
- Dev gotcha: after adding imports or `markdoc.config.mjs` changes, restart the dev server (Vite's "Outdated Optimize Dep" breaks Keystatic until then). Screenshots: block Google Fonts in Playwright scripts, they hang from here.
- Note: `art/` is git-ignored (large sources and build scripts live there, untracked).

## Round 3 fixes (2026-10-05)

- Clouds everywhere (hero, About walls, puff) now use the mountains' cobalt ramp; hero Southern Cross is cobalt.
- Pig outfit: ribbon loops over both arms. Aquarius: one stream from the vase. On both, only the ribbon and water ripple; the body is held by a painted map (`OUTFIT_MAP` in `fabric-wind.ts`, built by `art/round3/wind-maps.mjs`). Hanfu keeps its ellipses.
- Puff: 12 large billows cover the whole figure, the outfit swaps under full cover (`PUFF_SWAP`), and the new outfit is already showing as they clear. No fade-in.
- Contact scroll: rods, range and clouds repainted in the art's cobalt brushwork (`npm run scroll`, `scripts/scroll-art.mjs`); glaze-white paper with a cobalt keyline. `public/hero/contact-*.webp` and `scripts/contact-range.mjs` are no longer used (left in place until Ed confirms they can go).

## Round 4 (2026-10-05)

- Hero: clouds mix the swirly xiangyun/ruyi with the earlier long bands and billows. Southern Cross is the back layer: behind the painting, outside the parallax, above the right peak, 50% bigger.
- Contact scroll: one painting with its clouds painted in, fitted inside the inner keyline; the silk tucks under the rods (no gap). Email, LinkedIn and Behance are icon buttons (footer too, `SocialIcon.astro`).
- Stamp: hovering the heading wakes a porcelain seal that follows the pointer; one click on the paper presses Ed's mark in seal red, once (`src/scripts/stamp.ts`, `SealStamp.astro`). Mouse/trackpad only.
- About: the outfit paintings are decoded up front and the swap waits for them; a solid mist sits behind the billows, which now land opaque within 0.06s. "Tap me" is gone: a cobalt magic-wand cursor over Ed, and three sparkles glint by him every few seconds (rest when motion is paused).
- Intro: first page of a visit, two cobalt doors carry the secondary mark; they part and the top-left quarter shrinks onto the nav logo (`Intro.astro`, `src/scripts/intro.ts`). Skipped with reduced motion, paused motion, or in Playwright; preview any time with `/?intro`. 4.5s fail-safe.
- Workshop header: painted begonia lattice (`public/workshop/`), pending Ed's pick.
- `/lab/` held alternative page transitions and lattices (removed 2026-10-05; recover from commit `1183d45` if needed).
- Dev hook: `window.__puff` (dev only) is the last puff timeline. Headless Chromium skips GSAP timelines when you scrub it, so judge the puff in a real browser (`__puff.timeScale(0.1)`).

## Round 5 (2026-10-05)

- Hero: the back layer (far range plus the Southern Cross) is `data-static`: it sits at its settled position and never moves on scroll or pointer.
- About: a "Let’s make some magic" tag follows the wand cursor. The new outfit is hidden at the swap and fades in only as the billows thin away (`PUFF_REVEAL`). The hanfu is repainted (shawl over both arms, rounded hem) and, like the others, only its shawl moves in the wind.
- Contact: the form is gone (heading, line and icons, centred). The seal stands upright, face down, and drifts in softly; the stamp is a round seal-red disc with the mark cut through (see-through).

## Round 6 (2026-10-05)

- Landing: Door B painted doors with the secondary mark in the moon window (`Intro.astro`, `intro.ts`). Shown on every fresh arrival or reload (not on in-site clicks), held until the page is ready plus at least 0.5s (`INTRO_LINGER`). Preview: `/?intro`.
- Page transitions stay the brush strokes.
- Workshop: octagon and plum blossom lattice; no flora anywhere on the page.
- Contact is now "Let’s make something beautiful together." with the icon links, above a scroll you paint on (`scroll-paint.ts`): a pulsing skeleton of the scene, a bristle brush that reveals the painting, then a flying pig, then the seal; next-scene arrow (mountains, river), Start again, and a button for every step. Stamp is fully opaque.
- Footer: Ed's seal (named image) instead of the Southern Cross; flags stacked at the same size (Aboriginal flag redrawn at its official 1:2); Pause motion moved here from the nav (still needed for WCAG 2.2.2).
- About: hanfu repainted (new shawl, softer hem, bigger); Aquarius has both feet and outlined hands; its stream "flows" (the wind noise travels, `WATER_FLOW`).

## Round 7 (2026-10-05)

- Landing: the doors keep the whole mark and carry it away; behind them Ed's logo and name, which then shrink onto the nav logo. Cleaned-up Door B art.
- Pause motion is back in the nav (Ed's choice; needed for WCAG 2.2.2).
- About: hanfu repainted (high floating shawl, smaller sleeves); pig outfit re-framed smaller so all three match. The cloth drags with his motion during the descent and glide (`DRAG` in fabric-wind.ts: speed pushes harder and streams the ripples against the direction of travel).
- Scroll: the Twelve Apostles and Wilsons Promontory (the mountains and river are gone), a realistic cobalt pig, a foreshortened brush that follows the pointer, the seal and stamp tilted right, a rustic imperfect stamp (still solid ink). The prompt and buttons sit under the scroll.
- Workshop project pages use the case study layout (image, cobalt band with overview, at a glance and a "See it live" button when there's a link, then the write-up). New Keystatic fields: overview, role, timeline; the Section image and Gallery blocks work in write-ups. Both drafts have placeholder write-ups to replace.

## Round 8 (2026-10-05)

- Landing: the logo never fades on its way to the nav; only the porcelain behind it does.
- Hero: the far layer's top edge feathers out (no line between copy and mountains).
- About: the white-line glitch came from the drag trail building up; it now springs back (`DRAG.settle`), the water's flow is two cross-faded copies that never run out (`flowCopies`), and the filter region is wider.
- Contact: the steps sit above the scroll (the current one is highlighted), "Contact me to make more beautiful work together." and the icons sit under it. New 30° seal and brush, bold-cobalt Apostles and Prom, a spotted pig matching the About piglet, and a cleaner seal impression (slight imperfections only).

## Round 9 (2026-10-05)

- Landing: the porcelain holds until the logo has landed, then fades (`intro.ts`); the nav logo really is hidden during the flight (the old rule was scoped to Intro and never applied).
- Contact (home page only, `<Contact scroll />`; other pages get just the line and the links): no visible heading (a hidden "Contact" h2 names it); steps "1 Paint, 2 Add animal, 3 Seal" and icon buttons above the scroll. The cheeky per-step prompts (`PROMPTS`) are screen-reader only now. Strokes feather at the edge (`SOFTNESS`). The brush and seal live on the scroll, not the paper, so they pass over the rods. Under it: "Let’s connect to make the world more beautiful." at h2 size, bold.
- About: the wand's floating label is gone and the wand cursor has a white halo. Out at Ed's lower left, clear of the painting, a painted hand (Ed's pick, hand B) points up at him with a "Tap me" tag under it, once he has landed (`is-landed`); it goes after the first trick (back on the next visit). Button name: "A magic trick: change Edwyn's outfit".
- Descent: the walls start parting `DESCEND.lead` (0.55 of a screen) before the pin, while the last work cards leave (pin and timeline are separate triggers now). Ed is there behind the closed walls from the very start (opaque throughout, `dropFrom` small enough that his head never shows above them) and comes down as they open, so the opening reveals him.
- Work cards: no numbers; they drift up into frame tied to the scroll (`REVEAL` in `reveal.ts`); on two-column screens the right-hand card of each row starts later (`REVEAL.lag`), so rows stagger in.
- Landing doors: the messy painted key-fret border is repainted as a clean mitred frame with keylines and corner blocks (`art/round9/door-frame.mjs`; original kept as `art/round9/doors-before.webp`).
- Footer: no social links (Contact has them); the seal ends the copyright line, far right, travelling with Back to top when it wraps.
- Contact brush swings in and settles as it appears, like the seal.
- Case studies: "The finished work" carousel between the blue band and the story (Keystatic field `finals`, Finished work; placeholders until filled).
- Galleries: click any image to open a full-screen viewer; click again to zoom to full size, then drag or scroll to look around. Arrow keys step through, Esc closes. Applies to every gallery on the site (`Gallery.astro`).
- Hero: we start high above the land. At the top of the page the layers behind the city stand well up and apart (`spreadPercent`, k 50; front layers dip only 30% as much), and as the scene reaches the top of the screen everything flattens close to the city's level (`collapsePercent`, c 3). The far range now moves with the rest (only its blank paper feathers); the Southern Cross has its own still layer in front of it. Clouds drift far slower the further back they are (`cloudDuration`); the back clouds are smaller, and the two flat band clouds (v1, v3) are swapped for swirly ones (r1, s2). Heading and tagline one size smaller; the name is set in Poppins SemiBold with 0.03em letter spacing, from the logo wordmark's family (`--font-wordmark`, loaded for its letters only). The scene is clipped at the sides only and has no background or mask, so layers that stand high at the top of the page rise past its top edge whole (no clipped clouds, no gradient on a peak, no line); its foot fades under an overlay (`::after`) and the copy sits above it. Only the far range has its own soft top. The Southern Cross is gone from the hero (Ed, round 9).
- About: during the descent the ribbons stream behind his motion (a velocity bias on the wind filter, `DRAG.lift`), so they billow up as he floats down. Hanfu repainted with two ribbon ends, floating higher (`art/round9/hanfu-A1-updraft.png`, placed by `art/round9/hanfu-place.mjs`, which registers the body onto the old painting so the traced wind map still fits; old one kept as `art/round9/ed-porcelain-before.webp`). The wind maps now also ripple a thin band along the hanfu's sleeve ends and hem, and the water bearer's hem slightly (`EDGES` in `art/round3/wind-maps.mjs`).
- Scroll pig: Ed switched to option 1, the crane-winged pig, 30% smaller, always flying towards the land (each scene's `land` side in `SCENES`) (own flood-fill cutout `art/round9/pig-cut.mjs`, so the white wings stay solid); before that option 2, the pig riding a ruyi cloud (`public/scroll/pig.webp`; the old one is `art/round9/pig-old.webp`).

## Round 10 (2026-10-05, in progress)

- Descent performance: the cloud walls and Ed stay on their own GPU layers for the whole stage (`will-change: transform` while staged, GSAP `force3D: true`). Before, GSAP dropped each wall to a 2D transform between phases, so the browser repainted the huge wall paintings mid-scroll (the jitter). The walls are decoded up front, and with motion paused the wind filter comes off entirely (`is-windy` follows the Pause switch).
- About: the magic-wand cursor is drawn at 72px (was 32), hotspot 16 16. It stays as the fallback: a painted porcelain ruyi sceptre (`public/about/ruyi.webp`, Ed's pick over a porcelain or wooden wand) follows the mouse over Ed and flicks on a tap (`src/scripts/magic-wand.ts`, `WAND`; lives on `<body>` so the pin never moves it; mouse and pen only).
- Smooth scrolling site-wide: Lenis on GSAP's ticker (`src/scripts/smooth-scroll.ts`, `SMOOTH.lerp` 0.09), off for reduced motion, held still during the landing doors. Same-page links, Back to top and the About link all glide through `scrollToY`. Touch keeps native scrolling.
- Descent retimed (Ed: he lingered in the centre, felt choppy): the glide starts while he is still settling (`phases` descend 0–0.45, glide 0.28–0.85, sine eases), scrub 0.4 (was 1; the smooth scroll already eases). Ed is hidden until the walls start to part and fades in over `DESCEND.appear` (his ribbon used to peek over the walls' feathered top).
- Contact scroll: the bottom rod tucks under the silk again. The rule used `:last-child`, which broke when the brush and seal were moved in after the rod; now `.scroll__rod--top` / `--bottom`.
- Hero: a slight zoom into the city as you scroll, on top of the parallax (`zoomScale` in hero-motion.ts, set by `CITY_ZOOM` 0.5: Melbourne ends 50% bigger (Ed), far range ~25%, front clouds ~77%, nearer layers growing more; same on phones; all towards `ZOOM_ORIGIN` 50% 72%).
- Contact: a caption tucked under the scroll's bottom right corner names the place the painting is after ("The Twelve Apostles, Victoria", "Wilsons Promontory, Victoria"; `place` in `SCENES`, updates on Next scene). Ed asked for this, which overrides the earlier "Australian details never labelled" rule for this caption.
- Wand: star A is Ed's pick and the default (`?wand=ruyi` / `?wand=star-b` show the others for that visit only). Its flick is a quick -8° from the handle end (`grip`), so the star end moves; no resting tilt, so the tip stays on the pointer.
- Hanfu brightened (Ed: he read darker than the other outfits): mid-tones lifted with gamma 1.3 by `art/round10/brighten-hanfu.mjs` from the kept original `art/round10/ed-porcelain-before-brighten.webp` (mean 129 -> 145; the water bearer is 150). Rerun it after any hanfu re-place.
- Covers (Ed's picks): Punters A, EonX B (new specimen-sheet paintings: Aa, colour shades, grid, pattern, buttons, spacing; EonX adds form fields and icons). EonX B had gibberish words painted on its buttons; a Seedream edit removed them (`6da3f945`, `art/round10/eonx-b-clean-1.png`).
- Wand: ruyi A live (Ed's pick). Two traditional porcelain star wands to compare (`/about/wand-a.webp`, `wand-b.webp`, cut by `art/round10/wand-cut.mjs`): open `/?wand=star-a`, `/?wand=star-b` or `/?wand=ruyi` (remembered in localStorage, `WANDS` in magic-wand.ts). A click throws a burst of cobalt stars and sparkles from the tip (`SPARKS`, `burst()`); a tap on a phone bursts from the finger.
- Landing doors: the frame's inner edge moved 14px in to cover the old painting's wobbly inner moulding (a broken double line), and the moon mask is fitted to the ring (`cy 568.5, r 358`), so the seam-side frame runs into the ring with no key-fret stub (`art/round9/door-frame.mjs`).

## Round 10b, scroll performance (2026-10-06)

Measured first: the main thread holds 120fps down the whole page with no long frames, so the "slow and laggy" feel was
latency, plus GPU load that hurts weaker devices. Fixes:
- Less stacked smoothing: Lenis `lerp` 0.09 -> 0.13, hero scrub 0.6 -> 0.2, descent scrub 0.4 -> 0.15.
- Descent pin shorter: 180% -> 120% desktop, 140% -> 100% phones (phases unchanged, so it all plays over less scroll).
- Hero clouds and tram pause while the scene is off screen (IntersectionObserver alongside the Pause switch).
- Work covers: `mix-blend-mode: multiply` removed (the plate is pure white, so it changed nothing and cost a blend per
  frame). Still on the case-study and Workshop images, which sit on paper.
- Hero paintings have a srcset (1200/1800/2400w, `npm run hero:sizes`, chained into `npm run hero`).
- Phones drop two of the cloud-only hero layers (depth 0.12 and 0.35).
- Hero name letter spacing 0.03em -> 0.01em (Ed).
- Wand fallback cursor is now star wand A (`public/about/wand-a-cursor.png`, 64px, hotspot 7 7), not the old drawn SVG wand: it shows wherever the painted wand isn't running (touch screens, DevTools device mode, before the painting loads), so there's only ever one wand.
- Phones, About: no pin any more (it snapped as the browser switched the section in and out of fixed). The scene plays as the stage scrolls up under the nav (from `DESCEND.mobileFrom` 0.6 of the screen): the closed clouds rise over it, part and clear while Ed comes down, all ending together so Tap me shows as the clouds go (`phasesMobile` part 0-0.5, descend 0-0.75, clear 0.45-1). `ScrollTrigger.config({ ignoreMobileResize: true })` stops the address bar from re-laying out the triggers. Tap me sits at his lower right on phones, inside his box.
- Right cloud wall: its see-through washes (under the long tail, at the top, a few spots) filled solid with the cloud's own tones by `art/round10/fill-wall.mjs` (closing + hole fill, colour from a premultiplied blur), soft outer edge kept; original in `art/round10/cloud-wall-right-before-fill.webp`.
- Scroll buttons: "Paint for me", "Restart", "Paint pig", "Final Seal" (Ed).
- Hero in 4k: the four painted layers were AI upscaled on Higgsfield (split into two overlapping halves, since the upscaler rejects the 3120px width) and rebuilt by `art/round10/hero-4k.mjs` at 4800px, srcset 1200-4800 (`npm run hero:4k`; `npm run hero` now runs it after build.mjs, which needs the 4k tiles in `art/round10/upscale/`). `scripts/hero-sizes.mjs` is gone (superseded).
- Hanfu in high resolution (2200px, `art/round10/hanfu-hd.mjs` from the 4k upscale `c98c40ee`), same shape, mid-tones lifted as before, and the skin's light tones lifted round the face, neck and hands (`SKIN`, `LIFT`).
- Desktop About: each wall now makes one continuous move from closed to off-screen (`wallsDesktop` 0-0.8, power1.out); the old part-then-drift tweens overlapped on x and jerked at the handover. Pin 120% -> 90%. Phones keep the two-step walls.
- Work section sits above the About cloud walls (`z-index: 3`), so the last cards stay readable as the clouds rise.
- Tap me on phones closer to Ed (right 12%, bottom 4%).
- Scroll steps: the current step has a darker 2px ring and a bold blue label; finished steps are filled with a white tick.
- Hosting: switched to Vercel (`@astrojs/vercel`, `site` https://edwynchen-portfolio.vercel.app); privacy page rewritten for Vercel and for no contact form (it still described Netlify Forms).
- Ed didn't show on Ed's phone (Chrome). Likely the wind filter: Apple's WebKit (Safari and every iPhone browser) can draw an element blank under an SVG displacement filter with feImage. The wind now runs only off WebKit and off touch-first devices (`windSupported()` in fabric-wind.ts); they get the still painting. Not yet confirmed on the real phone.

## Round 11 (2026-10-06)

- New pages: `/about/` (coffee game, where I've worked with results, a bit more about me, why the pig and the water bearer, then the plain Contact block) and `/contact/` (form: name, email, phone optional, topic, message; plus email, LinkedIn, Behance). Nav Contact now goes to `/contact/`; the home About section links to `/about/` ("More about me"). The home page keeps its cloud scene, outfit trick and paint-the-scroll.
- Contact form posts to Formspree (`formspree` in `src/data/site.ts`, the form ID). Empty: the form opens the visitor's email app with everything filled in (`mailtoFor` in `src/scripts/contact-form.ts`). Honeypot field `_gotcha`.
- Coffee game (`src/scripts/coffee.ts`, `ENERGY`, `FRAMES`, `LINES`): Ed is the button. A painted porcelain cup (`public/about/cup.webp`) follows the mouse over his face; click him (or tap, or Enter) to give him a coffee, and the cup tips to pour. The bar turns red only in its last quarter (`LOW` 0.25). Energy starts at 4, drains 2.5/s while on screen (rests when hidden, off screen or motion paused), a coffee adds 30. Three stages for the line under him (tired, okay, buzzing). His face follows the energy through twelve frames (`public/about/face-1..12.webp`, sleepiest first): one front-facing portrait from Ed's photos plus expression-only edits of it, all repainted onto the hero's cobalt ramp (no photo-brown eyes, one blue throughout) on pure white, by `art/round11/faces-build.mjs` (`ORDER`). It steps one frame at a time (`FRAME_STEP` 110ms) with a 0.5s crossfade.
- Social proof: `Clients.astro` between the hero and Selected work: a painted lattice transom across the whole screen (simple lattice, Higgsfield `788ff241`, an edit of the key-fret `6d82f3da`; `art/round11/window-build.mjs`: cropped to the band, cobalt ramp, panes flood-filled see-through) with the brands sliding past behind it (`src/data/clients.ts`). Logos in cobalt by `art/round11/logos/build.mjs`: Mastercard (Wikimedia Commons, 2019 symbol), Crown (crownmelbourne.com.au header SVG), New Aim (newaim.com.au header PNG). Punters and Racenet are text until Ed supplies files (their sites block fetching). Pauses on hover/focus and with Pause motion; static for reduced motion.
- Proven results (`ProvenResults.astro`, on the About page after the coffee game; moved off the home page, Ed): six porcelain tiles with the headline case-study numbers (500%, 1,450+, 52%, 79%, 30%, <1 day), each linking to its case study; the numbers count up once on scroll (static for reduced motion).
- Selected work heading and the brands window rise in on their own as you scroll (`[data-reveal-heading]` in `reveal.ts`).
- EonX cover: the empty strip and stray line removed (Seedream edit `5ff641d0` of the cleaned B, then the leftover stray line painted out locally, `art/round11/eonx-fix-a-clean.png`).

## Round 12 (2026-10-07)

- Brands window: still, one brand centred in each of the six panes (EonX added as the sixth, logo from eonx.com via `art/round11/logos/build.mjs`). The window keeps its painted shape (no crop); pane positions are measured in `Clients.astro` (`PANE6`, `PANE3`). Every logo gets about the same ink (equal area, `AREA`). Phones: two three-pane windows stacked (`public/clients/window-3.webp`, `art/round12/window-3.mjs`, joined on a mullion).
- About, coffee game: "Running low…" sits right under the energy bar. Touch screens get a "Tap to caffeinate" button; a coffee (button or tapping Ed) brings a cup up from his lower left and tips it to his mouth (`.coffee__sip`, `coffee-drink`).
- About, "Why a pig and a water vase?": the crane-winged pig from the Contact scroll and the water bearer's vase, repainted on its own (Higgsfield gpt_image_2_5, options `art/round12/vase-1..3.png`, cut by `art/round12/vase-cut.mjs`; option 1, Ed's pick).
- Contact line and links: tried inside a painted cloud plaque (left-aligned, after the Social Impact Capital site), then reverted to the round 11 layout at Ed's request (2026-10-07). The cloud art and cutter stay in `art/round12/` (cloud-1..3.png, cloud-cut.mjs) if it comes back.
- Workshop header: no fades. The octagon lattice sits in a painted frame with mitred corners and hard edges (`public/workshop/frame.webp`, a nine-slice built from the brands window's moulding by `art/round12/frame-build.mjs`). Ed picked layout B: the lattice across the page, the words on a framed paper plaque set into it (phones: a taller window, the plaque low). Layout A (words left, window right) is in `docs/review/round12/workshop-a-vs-b.png`.
- EonX cover rebuilt on a strict grid from its own painted pieces (`art/round12/eonx-rebuild.mjs`; original kept as `art/round12/eonx-cover-before.webp`): 100px margins, 30px gutters, shared edges, swatches on an exact 9x3 grid, buttons in two aligned rows, stray dots gone, contents centred with equal padding.
- Comparison sheets: `docs/review/round12/`. Screenshot helper: `node art/round12/shot.mjs <path> <out.png> [w] [h] [selector]` (dev server on BASE, default the preview port).
- e2e: 10 tests fail, and they fail the same way on the round 11 commit (hero layers, hero spread, footer Back to top, case-study quick links, two About wind/descent tests on mobile). They broke in rounds 10b/11 (Lenis smooth scroll, 4k hero); fix in review round 2. Unit 73 passing.

## Round 12b (2026-10-08)

- Contact foot (every page): a full-width wall of clouds, tall on the left and tapering to the right, falling into solid cobalt; "Let's connect…" left-aligned in big white serif with white outline icons under it (Ed's reference: the Social Impact Capital site). Seedream with the hero and About cloud wall as references (options `art/round12/wall-1..3.png`, option 3 live; cut by `art/round12/wall-cut.mjs` into `public/contact/wall-{800,1600,2400}.webp`). The CSS continues the painting's ground colour (`--ground: #232590`, measured by the cutter) under it. Phones crop the wall to its tall left end (15rem). Contact is no longer a `.wrap` section; the home page's scroll toy has its own `.wrap`.
- Nav About now goes to `/about/` (was `/#about`), and nav links mark the current page (`aria-current`).
- About page restyled (impeccable, brand register, existing tokens kept): Where I've worked is a ledger of just the places (company in display serif, role and brands, years), no job details; "A bit more about me" and Favourite tools removed; the signs are a two-up spread, each painting large over a pale character (亥 for the pig, 瓶 for the vase), both on one baseline. Photos of Ed: list them in `src/data/about-photos.ts` (files in `public/about/photos/`) and a strip appears after the signs; empty for now (Ed adding some).
- e2e: the two old "nav link to About" tests replaced by one that checks the link goes to /about/ and is marked current. Still the same 10 older failures.

## Round 12c (2026-10-08)

- Contact cloud wall repainted with fewer, much bigger billows that darken to navy at the foot (`art/round12/bigwall-2.png`, options in `docs/review/round12/contact-bigwall-options.png`; cut by `wall-cut.mjs`). The words sit on the clouds' lower left (no solid block); a navy shade masked to the painting's shape (`.contact__ground::before`) keeps the white type readable, and the last stretch fades to `--surface-invert`, so the clouds run straight into the footer. Social buttons are filled (paper discs, navy icons; cobalt on hover). Phones and tablets crop the wall to its tall left end (34rem / 36rem).
- About: Proven results tiles are smaller (display-md numbers, tighter padding), three by two on wide screens, two by three in between. The pig's character is 豬 (pig); the vase has the Aquarius sign (two waves, drawn as SVG so no emoji font swaps it). New "Outside of work" section: Gym and HYROX, Side projects (links to the Workshop). Copy is a draft for Ed to check ("It's the one place I'm happy to be timed." is a line I wrote).
- Screenshot helper for the page foot: `node art/round12/shot-foot.mjs <path> <out> <w> <h>` (full-page clip; at tablet width it can miss the lazy wall, check in the browser pane).

## Round 12d (2026-10-16)

- Aquarius sign behind the vase: drawn as a serif glyph (thick downstrokes, thin upstrokes, overlapping at the corners) to sit with 豬, built in the About page front matter (`aquariusPath`), solid fill so overlaps don't darken.
- Coffee cup in layers (`CoffeeCup.astro`): the painted cup (`public/about/cup-body.webp`, an upright empty cup, Nano Banana 2.1 edit `70fbbb00`, cut by `art/round12/cup-build.mjs`) tips by a registered `--tilt`; the coffee (an ellipse pool clipped to the measured mouth, `MOUTH`) turns back by the same angle so its surface stays level; three steam wisps rise from the rim (rest with Pause motion and reduced motion). Upright at rest; the pour tips -28deg, the phone sip -24deg. `public/about/cup.webp` is no longer used.
- Out of energy (the sleepiest frame, mouse and pen only), Ed's eyes follow the pointer anywhere on the page: nine Nano Banana 2.1 gaze edits of frame 1 (`art/round12/gaze/`), only their eye band pasted onto face-1 through a feathered mask (`art/round12/gaze-build.mjs` -> `public/about/gaze-0..8.webp`), pupils measured into `src/data/gaze.json`; `gazeFor()` in coffee.ts picks the closest. After a coffee the normal (energetic) faces take over.
- Mobile menu: the current page has a pale cobalt bar and a bold label.
- Case studies: no flora on any screen (banksia removed; the flora no-crop test now checks the Workshop). The phone section tabs sit flush on the strip's bottom border (no bottom padding).
- Case study alternative for Ed: `?cs=neutral` (preview switch in `work/[slug].astro`): the hero framed in the column, the band as paper with cobalt type, a hairline under it. Compare: `docs/review/round12/case-study-band-vs-neutral.png`. Remove the switch once Ed picks.

## Round 12e (2026-10-16)

- Coffee: as the cup tips, the pool sinks towards the low rim (|sin tilt|) and narrows to the tipped mouth (cos tilt), always level, so the coffee gathers on the low side and the inside wall shows on the high side (CSS trig in `CoffeeCup.astro`; without trig support it stays the upright pool).
- Neutral case study preview (`?cs=neutral`): the info band stays, in porcelain cream (`--surface-sunken`) with hairlines above and below, instead of cobalt; the hero framed in the column.
- Every case study now opens with Outcomes, then My role, Problem, Goals, Process, Learnings, Next steps.

## Round 12f (2026-10-19)

- Case studies are neutral by default (the `?cs` preview is gone): the hero runs full width as before; the info band is porcelain cream (`--surface-sunken`) with cream hairlines; inside `.case` the brand tokens are re-pointed to gold (`--text-brand`, `--cobalt`, `--action-primary` = gold-600) and the dividers to paper-300, so headings, labels, links, markers and the tab line are gold, not blue. Placeholder frames take cream there too (`--frame-bg`, `--frame-lattice`). The rule shorthands (`--rule`, `--rule-soft`, `--rule-hair`) are restated on `.case`: they resolve on :root, so overriding the border colours alone left the At a glance and band dividers blue.
- Ed invisible on his iPhone (Safari and Chrome, live site): not reproducible in Playwright's WebKit 26.6 (installed 2026-10-19; `node art/round12/ios-ed.mjs <out>` checks it, also against the live site with BASE). Suspected an older iOS Safari failing to size the phone figure button from a child whose width hangs off a percentage height; the phone stage now sizes Ed from container units (`.about__swap` is a size container, Ed `min(100cqw, 100cqh * ratio)`), with a `42svh` fallback without container units. Ed to confirm on his phone after the push.

## Round 12g (2026-10-19)

- Brands: Ed's own Punters, Racenet and Mastercard files (from his Folio/Logos folder, copied to `art/round11/logos/`), tinted cobalt by `build.mjs`; every pane now has a real logo. Phones get one window of two rows of three sharing a middle rail (`public/clients/window-3x2.webp`, `art/round12/window-3x2.mjs`), not two stacked windows.
- Contact cloud wall repainted onto the cobalt ramp and lifted into the About walls' brightness (155-234), its foot turning to the footer navy (`wall-cut.mjs`, FOOT); "Let's connect" a size smaller (display-lg; phones display-md).
- Case studies: the band is a step darker (paper-200, secondary text paper-600 for contrast); the phone title is 2rem. The finished work is now a showreel: a new Keystatic field (`showreel`, MP4/WebM/GIF, with `showreelAlt`) shown as one wide looping frame with its own Pause (it stops for reduced motion and the Pause motion switch); stills fall back to the carousel; otherwise one placeholder.

## Round 12h (2026-10-19)

- Brands order (Ed): Mastercard, Crown, EonX, New Aim, Punters, Racenet (`src/data/clients.ts`).
- Scroll toy on phones: icon buttons (a 46px circle, the main action filled cobalt) with a short label under each (Paint, Pig, Seal, Restart, Next), all on one line; `.paint__long` / `.paint__short` swap the label text at the phone breakpoint. Desktop unchanged.
- The current step's number now has a light cobalt fill (blue-100) as well as the darker ring.
- "Let's connect" a touch bigger: clamp(2.25rem … 3.75rem); phones display-lg.

## Round 12i (2026-10-21)

- Footer: Ed's seal sits on the logo's line (`.footer__brandrow`); under the rule, the copyright, then Privacy policy, Terms of use and a Back to top button (an outlined pill with an arrow, a real `<button>`) on one line, phones included.
- Case study sections (Ed): Overview (band), the finished work (showreel), then Context, Problem, Process, Solution, Results. Regrouped by `art/round12/restructure.py`, nothing dropped: My role -> Context; Goals -> "What we set out to do" under Problem; Discover/Research (and the first Develop paragraphs where they're about method) -> Process; the designs and Launch and test -> Solution, which opens with a new one-line lead per case study (Ed to check); Outcomes, Learnings ("What I learned") and Next steps ("What's next") -> Results. Galleries relabelled (Solution, Process).
- CMS: Keystatic runs locally only (`storage: local`): start the dev server and open /keystatic; edits save into the repo files, then commit and push to publish.

## Round 12j (2026-11-07)

- Hero: a "Scroll" cue with a line that draws downward, bottom centre of the first screen (or of the hero, if that ends first on phones); fades out once you scroll; still for reduced motion and Pause motion.
- Coffee eyes, smooth: the nine gaze frames are gone. The sleepiest face has its irises painted out (`public/about/face-eyes.webp`, `art/round12/eyes-build.mjs`, eye openings measured as lid curves into `src/data/eyes.json`) and the page draws the irises (gradient iris, pupil, catchlight) clipped to each opening, easing towards the pointer every frame (`EYES`, `irisFor()` in coffee.ts). Touch screens: they look straight out.
- About: Proven results numbers larger (clamp 2.5-3.75rem), no case study links (just the project name, small). "Outside of work" is the page's one cobalt-drenched band (white type, large titles); "Fitness" replaces "Gym and HYROX" with Ed's words.
- Acknowledgement of Country: the two flags side by side.

## Round 12k (2026-11-07)

- Acknowledgement of Country: the words take the band's full width (`.country__text` grows; the global paragraph cap lifted there).
- Scroll cue: a frosted paper pill (hairline, soft shadow) holding "Scroll" and a small arrow that nudges down.
- Workshop header: the lattice runs the full width of the page (rails top and bottom only); the title and line sit on a plain white patch aligned with the text column.
- Workshop project pages: no "Workshop" back link; the write-up starts close under the band (desktop: the first heading level with On this page; phones: the tabs flush under the band).

## Round 12l (2026-11-07)

- Pause motion shows a toast, bottom centre: "Animations paused" / "Animations playing" (a polite status region in Nav.astro, fades out after 2.4s).
- Workshop header patch is frosted: translucent white with a 10px backdrop blur, so the lattice softens through it.

## Round 12m (2026-11-07)

- Acknowledgement flags stacked again (Ed).
- Proven results: just the number and its label (project names gone), more space between them.
- Outside of work: the section title is the big one (display-xl); Fitness and Side projects one step under it (display-md).

## Round 12n (2026-11-07)

- Workshop header flush under the nav. Every lattice flower is five-petal now: the four-petal ones in the small squares replaced by the painting's own five-petal flower (`art/round12/lattice-petals.mjs`, from `art/round12/lattice-octagon-before.webp`; petal-shaped mask, the horizontal bar kept behind). The frosted patch feathers out on every side (a radial mask on `.ws-head__inner::before`); on phones it stays inside the window, clear of the bottom rail.
- Acknowledgement flags: stacked beside the words on wide screens, side by side on phones (where the words drop underneath).

## Round 13 (2026-12-03)

- Work section split into two tabs, "Product design" and "Branding" (`src/components/WorkPlates.astro`). The panels sit in a horizontal snap scroller, so phones swipe between them; the script keeps the tab, `inert` and the track height in step. Previous/next on a case study page stays within its tab, and shows one link when the tab has two (`CaseNav.astro`).
- Product design tab: Form Guide and Punters design system only. EonX and Pay by Account are unpublished (new `draft` field on case studies, "Unpublished" in Keystatic): still in Keystatic and in dev, off the live site.
- Branding tab: new `branding` discipline. Mak Psychology (pages of Ed's brand guide PDF, `~/Downloads/Mak%20Psychology%20UsageGuide-compressed.pdf`, rendered with pymupdf; page 23 has Ed's phone number and is never used; cover from `art/round13/mak-cover.mjs`) and Red Panda Rhythm (logo files from the channel's Resources/logo, `art/round13/build-brand.mjs`). Both carry "Draft:" lines where only Ed knows the why.
- Workshop is now AI work only: new dek, and two draft entries, Red Panda Rhythm (the AI process: niche scrape, mascot rounds, scenes and music) and Little Whisper (the local dictation app, from `UI UX Design/local-dictation/docs`).
- Proven results: "Prototyping productivity up 500%" comes from EonX, which is now unpublished. Ed to decide whether to keep it.

## Form guide case study polish (2026-12-13)

- "Fixing the Page Punters Skipped" published in three commits: de1af73 (rounds 16 and 17), 07fab30 (racing terms in plain English, odds button before/after, decision 6 split) and 14735a3 (sharp 4x odds images with red up and green down trend arrows, matching web and iOS runner rows, revenue line in the overview, iOS Exposay row fixed).
- The odds Before image is a vector rebuild in Figma of the old row, not a capture. Ed has not yet confirmed showing it.
- Published 2026-12-14 in 4ec59a1: decision 7 trade-off, decision 8 expanded to cover Punters+ education (desktop and mobile locked and unlocked screens), decision 9 web and iOS phones matched, and the index phone's Safari bars hide on scroll. Open: the PDF deck is behind the site.
- How to write and polish case studies (titles, figures, Figma export, publish routine) now lives in the `portfolio-case-study` skill (`~/.claude/skills/portfolio-case-study/SKILL.md`).
- Never commit the unfinished `punters-homepage-redesign.mdoc`, its image folder or `top-bookmakers.webp`.

## Next steps

Everything through round 12 is committed and pushed to GitHub (`main`) and live on Vercel: https://edwynchen-portfolio.vercel.app.

1. Waiting on Ed: his Formspree form ID (goes in `formspree` in `src/data/site.ts`; until then the contact form opens an email), and a screen recording or GIF per case study (Keystatic: Finished work showreel).
1b. Ed's photos for the About page (`src/data/about-photos.ts`).
2. Ed uploads real images for Workshop entries and case studies in Keystatic (run `npm run dev`, edit at /keystatic, push; Keystatic edits files locally, not on the live site).
4. Review round 2 (plan Task 11): four reviewers, screenshots at 1440, tablet and 375. Start by fixing the 10 stale e2e tests.
5. Handoff README.

## Open items for Ed

- Old scroll files kept for now (Ed, 2026-10-05): `public/hero/contact-*.webp`, `scripts/contact-range.mjs` (`npm run range`), and unused `public/scroll/` cloud-a to d, range, range-sketch, river, river-sketch. Revisit before launch.
- LinkedIn URL and resume link (Contact shows them only when set in `src/data/site.ts`).
- Hero assets are 728KB (over the original 600KB budget; 7 layers). Accepted for now.
- Small dark mound between the Flinders Street dome and clock tower comes from `art/hero-source/1-far-range.png`.

## Logged minor polish (from task reviews, for the review rounds)

- devToolbar disabled globally to satisfy an h1-count test; could scope the test to `main h1` instead.
- coverAlt only enforced at build, not in the Keystatic UI.
- Hidden mobile hero clouds still tween; hero copy can flash before the reveal script runs.
- Hard-coded cover image dimensions (1600x900, real 1600x904).
- Dev server sometimes serves stale component CSS after an edit: `touch` the file.

## Task 10e brief (for reference)

Two cloud walls close over the end of the case studies, part on scroll (pinned stage, scrub), Ed descends centred through the gap, then glides to the right column as the About text fades/rises in on the left; end state equals the static About layout. Mobile: same, lands below the text. Reduced motion / no JS: static layout, no pin. Walls fully opaque, low contrast, no flat edge ever visible. Fabric wind ripple on sleeves/ribbon/robes only. Tests: stage between #work and About, wall parting, Ed ends right and opaque, reduced-motion static, no horizontal overflow at 320/1440, axe green.

## How Ed likes to work on this project

- Show 2–4 options side by side and let him pick; he gives precise visual feedback and iterates.
- Art rules he set: no corner ornaments; clouds' wispy tails trail left (they travel left→right); no hard or cropped edges anywhere; figures and objects must sit fully inside their frame with margin; everything solid/opaque where layered (nothing see-through behind mountains or buildings); artwork blues match the hero landscape (use `art/portrait/recolor.mjs`); Melbourne kept simple (Spire + Flinders Street + tram only); Chinese first, Australian details subtle and never labelled.
- Art rules from rounds 3 to 9: illustrations must read as drawn (every part outlined, never photographic); all About outfits keep the same figure size; only ribbons, water and the thin outer edge of sleeves and hems ripple (bodies masked out via painted maps in `art/round3/wind-maps.mjs`), and ribbons stream dramatically while he moves; Ed is already there behind the clouds and revealed as they open, never popping in after; gradients only on the very back layer, never on a peak or anything in front; nothing is ever clipped; hero layers start high and apart, then flatten as you scroll down; any new scene or creature matches the hero's bold cobalt and the About figures' style; seal impressions are round, opaque, tilted right and about 95% clean.
- Motion rule (Ed, rounds 10 and 11): motion is gradual and smooth, never abrupt; no jumps or cuts, no lingering pauses, and small over big (a quick flick, not a swing).
- Higgsfield: Seedream 5.0 Pro for landscape/cloud art (reference the approved hero `7fe457e1`), Nano Banana for Ed's likeness. Local images upload via `media_upload` + curl PUT (header `If-None-Match: *`), since the upload widget doesn't render in the Code tab.
- Publishing rule (Ed, 2026-12-15): when the repo holds other unfinished work (drafts, other sessions' changes), publish only the files for the current request. Build that exact set in a clean copy first, and leave everyone else's changes uncommitted.

## 18 Dec 2026 (commit 30e0ac2, not yet pushed)

- Card to case study: the clicked card's picture flies into the case's top image over the brush transition. Shared name `case-cover`, set only on that card (`data-cover`) and the hero (`data-cover-target`) by the inline script in BaseLayout; styles in `src/styles/cover-transition.css`. A card off screen, reduced motion or Pause motion: brush only. Works because every case's hero is its cover; a case with its own `hero` will cross-fade between the two.
- Work tabs: the hide near About used to translate the bar itself, which moved the measurement and flickered every pixel on slow scrolls. Now only `.work__tabs` slides, with 8px of give. The fade under the bar is taller (`--space-xl`) and eased.
- Phone brands window: `art/round19/window-3x2.mjs` builds one mitred middle bar from the painted post (1227x780, rows at 69 and 440). Old one in `art/round19/window-3x2-before.webp`.
- Form guide retitled "Winning Back Punters' Busiest Page". "Mobile web" dropped from every case's platforms.
