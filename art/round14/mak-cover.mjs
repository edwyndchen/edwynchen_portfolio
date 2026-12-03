// Round 14: Mak Psychology cover, rebuilt crisp from the guide's vectors (art/round14/svg) and Ed's own designs in the
// concept deck (~/Downloads/mak_concept_presentation-compressed.pdf): his business card front and back, the pattern
// phone wallpaper and the "we can mak a change" poster. Renders in Mak's real colours; the site greys it until hover.
import { chromium } from 'playwright';
import fs from 'node:fs';
const S = (n) => fs.readFileSync(`art/round14/svg/${n}.svg`, 'utf8');
const C = { dark: '#21386D', ice: '#EAF4FB', egg: '#F8F2E9', coffee: '#73594B', ground: '#DCE4EC' };
const pat = (fg, cols, rows, size, gx, gy, off = true) => {
  let h = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = c * gx + (off && r % 2 ? gx / 2 : 0), y = r * gy, dot = (r + c) % 2;
    h += dot ? `<b class="ring" style="left:${x + size * .32}px;top:${y + size * .3}px;width:${size * .34}px;height:${size * .34}px;border-color:${fg}"></b>`
             : `<i style="left:${x}px;top:${y}px;width:${size}px;color:${fg}">${S('mark')}</i>`;
  }
  return h;
};
const front = `<div class="bc" style="background:${C.ice};color:${C.dark}"><h4>GILBERT MAK</h4><h5>Co-Founder &amp; CEO</h5><hr>
  <p><span>T:</span>(912) 555-1234</p><p><span>M:</span>gilbert@yourwebsite.com</p><p><span>W:</span>yourwebsite.com</p></div>`;
const back = `<div class="bc" style="background:${C.dark};overflow:hidden"><div class="pat">${pat(C.ice, 7, 5, 34, 66, 52)}</div></div>`;
const html = `<style>@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700&display=block');
*{box-sizing:border-box;margin:0}body{width:1600px;height:900px;overflow:hidden;font-family:Montserrat;background:${C.ground};position:relative}
svg{display:block;width:100%;height:auto}.pat{position:absolute;inset:14px 0 0 14px}.pat i,.pat b{position:absolute;display:block}
.ring{border:3px solid;border-radius:50%}
.bc{position:absolute;width:504px;height:288px;border-radius:10px;padding:46px 48px;box-shadow:0 1px 2px rgba(0,0,0,.12),0 26px 50px -14px rgba(20,30,60,.35)}
.bc h4{font:700 30px Montserrat;letter-spacing:.04em}.bc h5{font:700 17px Montserrat;margin-top:6px}.bc hr{width:34px;border:0;border-top:2px solid;margin:22px 0 18px}
.bc p{font:500 17px/1.5 Montserrat}.bc p span{display:inline-block;width:34px}
.phone{position:absolute;width:300px;height:620px;border-radius:48px;background:#16171a;padding:11px;box-shadow:0 30px 60px -16px rgba(20,30,60,.4)}
.screen{position:relative;width:100%;height:100%;border-radius:38px;overflow:hidden;background:${C.ice}}
.island{position:absolute;left:50%;top:14px;width:86px;height:24px;margin-left:-43px;border-radius:12px;background:#16171a;z-index:2}
.poster{position:absolute;background:#121418;padding:16px;box-shadow:0 30px 60px -16px rgba(20,30,60,.4)}
.poster__in{position:relative;width:100%;height:100%;background:${C.ice};overflow:hidden;color:${C.dark}}
</style>
<div class="pat" style="inset:0;opacity:.35">${pat('#c4d0dc', 16, 12, 44, 104, 82)}</div>
<div style="position:absolute;left:64px;top:96px;transform:rotate(-7deg)">${back.replace('class="bc"', 'class="bc" data-b')}</div>
<div style="position:absolute;left:150px;top:470px;transform:rotate(3deg)">${front}</div>
<div class="phone" style="left:690px;top:140px"><div class="screen"><span class="island"></span>
  <div class="pat" style="inset:30px 0 0 18px">${pat(C.dark, 7, 15, 22, 40, 40)}</div>
  <div style="position:absolute;left:50%;top:50%;width:190px;padding:30px 26px;margin:-70px 0 0 -95px;border-radius:14px;background:${C.ice};color:${C.dark}">${S('primary')}</div></div></div>
<div class="poster" style="left:1060px;top:190px;width:480px;height:520px"><div class="poster__in">
  <div style="position:absolute;left:24px;top:24px;width:110px">${S('secondary')}</div>
  <div style="position:absolute;right:-60px;bottom:-30px;width:400px;color:#9fb0cf;opacity:.7">${S('mark')}</div>
  <p style="position:absolute;left:28px;bottom:40px;font:500 44px/1.15 Montserrat">we can<br>mak a change</p></div></div>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'art/round14/out/cover-v2.png' });
await b.close(); console.log('ok');
