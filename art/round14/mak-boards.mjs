// Round 14: Mak Psychology thumbnails, rebuilt from the guide's own vectors (art/round14/svg, from extract.py).
// Each layout renders twice: "site" (the portfolio's cobalt-and-porcelain) and "real" (Mak's palette), for the hover swap.
import { chromium } from 'playwright';
import fs from 'node:fs';
const S = (n) => fs.readFileSync(`art/round14/svg/${n}.svg`, 'utf8');
const T = {
  real: { dark: '#21386D', cobalt: '#174897', ice: '#EAF4FB', egg: '#F8F2E9', off: '#F3F3F3', coffee: '#73594B', noir: '#463328', slate: '#363636', ground: '#EEF1F4' },
  site: { dark: '#3231b0', cobalt: '#5353c4', ice: '#eeeffc', egg: '#f4f0e6', off: '#faf8f2', coffee: '#7375d7', noir: '#131095', slate: '#1b1c1a', ground: '#f4f0e6' },
};
const icons = Array.from({ length: 16 }, (_, i) => S(`icon-${String(i + 1).padStart(2, '0')}`));
const pattern = (fg, n = 60) => Array.from({ length: n }, (_, i) => `<i style="color:${fg}">${[S('mark'), S('heart'), S('sprout')][i % 3]}</i>`).join('');
const card = (t, front = true) => front
  ? `<div class="bc" style="background:${t.dark};color:${t.ice}"><div class="bc__logo">${S('primary')}</div></div>`
  : `<div class="bc bc--back" style="background:${t.egg};color:${t.dark}"><div class="bc__mark">${S('secondary')}</div><p class="bc__name">Book a session</p><p class="bc__line">Counselling and psychology</p></div>`;
const phone = (t) => `<div class="phone"><div class="phone__screen" style="background:${t.off}">
  <div class="ig__top"><span class="ig__av" style="background:${t.dark};color:${t.ice}">${S('mark')}</span><b>makpsychology</b></div>
  <div class="ig__post" style="background:${t.dark};color:${t.ice}"><span class="ig__ic" style="color:${t.egg}">${S('sprout')}</span><h3>Small steps<br>still count.</h3><span class="ig__m">${S('mark')}</span></div>
  <div class="ig__post ig__post--2" style="background:${t.egg};color:${t.coffee}"><span class="ig__ic">${S('heart')}</span></div></div></div>`;
const base = `@import url('https://fonts.googleapis.com/css2?family=Staatliches&family=Nunito+Sans:wght@300;600;800&display=block');
*{box-sizing:border-box;margin:0}body{width:1600px;height:900px;overflow:hidden;font-family:'Nunito Sans'}svg{display:block;width:100%;height:auto}
.bc{width:420px;height:240px;border-radius:14px;box-shadow:0 2px 3px rgba(0,0,0,.08),0 24px 48px -12px rgba(20,30,60,.28);display:grid;place-items:center;position:absolute}
.bc__logo{width:190px}.bc--back{place-items:start;padding:34px 36px;align-content:space-between}.bc__mark{width:200px}.bc__name{font:800 15px 'Nunito Sans';letter-spacing:.14em;text-transform:uppercase}.bc__line{font:300 15px 'Nunito Sans';margin-top:-40px}
.phone{position:absolute;width:330px;height:680px;border-radius:52px;background:#111;padding:12px;box-shadow:0 30px 60px -16px rgba(20,30,60,.35)}
.phone__screen{width:100%;height:100%;border-radius:42px;overflow:hidden;padding:56px 0 0}
.ig__top{display:flex;align-items:center;gap:10px;padding:0 16px 12px;font-size:15px}.ig__av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;padding:7px}
.ig__post{height:306px;display:grid;place-items:center;position:relative;text-align:center}.ig__post h3{font:400 44px/1 Staatliches;letter-spacing:.02em}.ig__ic{width:58px;position:absolute;top:40px}.ig__m{width:30px;position:absolute;bottom:22px}
.ig__post--2{height:260px}.ig__post--2 .ig__ic{position:static;width:110px}
.pat{position:absolute;display:grid;grid-template-columns:repeat(10,1fr);gap:56px 64px;padding:40px}.pat i{display:block;width:56px}
.tile{position:absolute;border-radius:28px;overflow:hidden}
.sw{display:flex;height:100%}.sw b{flex:1}`;
const layouts = {
  // A: bento brand board
  bento: (t) => `<div style="position:absolute;inset:0;background:${t.ground}"></div>
   <div class="tile" style="left:40px;top:40px;width:820px;height:820px;background:${t.dark};color:${t.ice};display:grid;place-items:center"><div class="pat" style="inset:-20px;opacity:.09">${pattern(t.ice)}</div><div style="width:430px;position:relative">${S('primary')}</div></div>
   <div class="tile" style="left:890px;top:40px;width:670px;height:420px;background:${t.egg}">${card(t, false).replace('class="bc', 'style="left:60px;top:120px;transform:rotate(-6deg)" class="bc').replace('style="background', 'data-x style="left:60px;top:120px;transform:rotate(-6deg);background')}</div>
   <div class="tile" style="left:890px;top:490px;width:320px;height:370px;background:${t.coffee};color:${t.egg};display:grid;place-items:center"><div style="width:150px">${S('heart')}</div></div>
   <div class="tile" style="left:1240px;top:490px;width:320px;height:370px;background:${t.ice};padding:34px;display:grid;grid-template-columns:repeat(3,1fr);gap:26px;align-content:center;color:${t.dark}">${icons.slice(0, 9).map((s) => `<div>${s}</div>`).join('')}</div>`,
  // B: brand in action, flat lay on the pattern
  action: (t) => `<div style="position:absolute;inset:0;background:${t.ice}"></div><div class="pat" style="inset:-30px -30px;opacity:.16">${pattern(t.dark, 80)}</div>
   <div style="position:absolute;left:150px;top:140px;width:420px;height:240px;transform:rotate(-8deg)">${card(t, true)}</div>
   <div style="position:absolute;left:190px;top:450px;width:420px;height:240px;transform:rotate(4deg)">${card(t, false)}</div>
   <div style="position:absolute;left:760px;top:110px;transform:rotate(0deg)">${phone(t)}</div>
   <div class="tile" style="left:1170px;top:250px;width:300px;height:400px;background:${t.coffee};color:${t.egg};display:grid;place-items:center;box-shadow:0 24px 48px -12px rgba(20,30,60,.28)"><div style="width:150px">${S('sprout')}</div></div>`,
  // C: split, logo on dark, the system on light
  split: (t) => `<div style="position:absolute;inset:0 50% 0 0;background:${t.dark};color:${t.ice};display:grid;place-items:center"><div style="width:420px">${S('primary')}</div>
   <div style="position:absolute;left:60px;bottom:60px;width:300px;height:44px;border-radius:22px;overflow:hidden"><div class="sw">${['cobalt', 'ice', 'egg', 'coffee', 'noir'].map((k) => `<b style="background:${t[k]}"></b>`).join('')}</div></div></div>
   <div style="position:absolute;inset:0 0 0 50%;background:${t.egg}"><div style="position:absolute;left:90px;top:80px;right:90px;display:grid;grid-template-columns:repeat(4,1fr);gap:50px 0;justify-items:center">${icons.slice(0, 8).map((s) => `<i style="display:block;color:${t.coffee};width:70px">${s}</i>`).join('')}</div></div>
   <div style="position:absolute;left:900px;top:500px;transform:rotate(-4deg)">${card(t, true).replace('position:absolute', '')}</div>
   <div style="position:absolute;left:1110px;top:560px;transform:rotate(5deg)">${card(t, false)}</div>`,
};
fs.mkdirSync('art/round14/out', { recursive: true });
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
for (const [name, fn] of Object.entries(layouts)) for (const [tn, t] of Object.entries(T)) {
  await p.setContent(`<style>${base}</style>${fn(t)}`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `art/round14/out/${name}-${tn}.png` });
}
await b.close(); console.log('ok');
