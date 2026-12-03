// Round 14b: Mak Psychology cover, a brand board rebuilt crisp from the guide's vectors (art/round14/svg): the primary
// lockup on Deep Ocean, Ed's "we can mak a change" poster, the heart and the icon suite. Real colours; the site tints it
// cobalt until hover. No business cards or phone (Ed, round 14b).
import { chromium } from 'playwright';
import fs from 'node:fs';
const S = (n) => fs.readFileSync(`art/round14/svg/${n}.svg`, 'utf8');
const C = { dark: '#21386D', ice: '#EAF4FB', egg: '#F8F2E9', coffee: '#73594B', ground: '#F3F3F3' };
const icons = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => S(`icon-${String(i).padStart(2, '0')}`));
let pat = '';
for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
  const x = c * 104 + (r % 2 ? 52 : 0), y = r * 96;
  pat += (r + c) % 2 ? `<b style="left:${x + 14}px;top:${y + 14}px"></b>` : `<i style="left:${x}px;top:${y}px">${S('mark')}</i>`;
}
const html = `<style>@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500&display=block');
*{box-sizing:border-box;margin:0}body{width:1600px;height:900px;overflow:hidden;background:${C.ground};position:relative;font-family:Montserrat}
svg{display:block;width:100%;height:auto}.t{position:absolute;border-radius:28px;overflow:hidden}
.pat i,.pat b{position:absolute;display:block}.pat i{width:44px;color:${C.ice}}.pat b{width:15px;height:15px;border:3px solid ${C.ice};border-radius:50%}</style>
<div class="t" style="left:40px;top:40px;width:820px;height:820px;background:${C.dark};color:${C.ice}">
  <div class="pat" style="position:absolute;inset:20px;opacity:.1">${pat}</div>
  <div style="position:absolute;left:50%;top:50%;width:540px;padding:60px 50px;background:${C.dark};transform:translate(-50%,-50%)">${S('primary')}</div></div>
<div class="t" style="left:890px;top:40px;width:670px;height:420px;background:${C.ice};color:${C.dark}">
  <div style="position:absolute;left:40px;top:36px;width:130px">${S('secondary')}</div>
  <div style="position:absolute;right:-40px;bottom:-60px;width:360px;color:#b7c4dc">${S('mark')}</div>
  <p style="position:absolute;left:42px;bottom:44px;font-size:54px;line-height:1.12">we can<br>mak a change</p></div>
<div class="t" style="left:890px;top:490px;width:320px;height:370px;background:${C.coffee};color:${C.egg};display:grid;place-items:center"><div style="width:160px">${S('heart')}</div></div>
<div class="t" style="left:1240px;top:490px;width:320px;height:370px;background:${C.egg};color:${C.coffee};display:grid;grid-template-columns:repeat(3,1fr);gap:34px 30px;padding:0 44px;align-content:center">${icons.map((s) => `<div>${s}</div>`).join('')}</div>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'art/round14/out/cover-v3.png' });
await b.close(); console.log('ok');
