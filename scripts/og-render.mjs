/**
 * Renders Open Graph / social share cards at 1200x630 using headless Chromium,
 * so the cards use the *real* brand fonts (Archivo + Inter) and the real logo
 * rather than a fallback face. The previous card was drawn with Pillow and
 * fell back to DejaVu Sans, which looked nothing like the site.
 *
 *   npm i -D playwright          # audit/build-tooling only, not a dependency
 *   node scripts/og-render.mjs           # renders every card into public/og/
 *   node scripts/og-render.mjs --proofs  # renders the 3 design candidates
 */
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const b64 = (p) => readFileSync(join(root, p)).toString('base64');

const FONTS = {
  archivo800: b64('node_modules/@fontsource/archivo/files/archivo-latin-800-normal.woff2'),
  archivo700: b64('node_modules/@fontsource/archivo/files/archivo-latin-700-normal.woff2'),
  inter: b64('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'),
};
const IMG = (f) => `data:image/${f.endsWith('.png') ? 'png' : 'jpeg'};base64,${b64('src/assets/' + f)}`;

const LOGO = IMG('logo-mbm-drywall.png');
const PHOTOS = {
  kitchen: IMG('finished-kitchen-smooth-walls.jpg'),
  framing: IMG('metal-stud-framing-fireplace-wall.jpg'),
  before: IMG('before-drywall-remodel-san-diego.jpg'),
  after: IMG('after-drywall-finished-san-diego.jpg'),
  rough: IMG('wood-framing-remodel-rough-in.jpg'),
  exterior: IMG('new-construction-exterior-north-county.jpg'),
  ceiling: IMG('drywall-ceiling-installation.jpg'),
};

const BASE_CSS = `
@font-face{font-family:'Archivo';src:url(data:font/woff2;base64,${FONTS.archivo800}) format('woff2');font-weight:800;font-display:block}
@font-face{font-family:'Archivo';src:url(data:font/woff2;base64,${FONTS.archivo700}) format('woff2');font-weight:700;font-display:block}
@font-face{font-family:'InterV';src:url(data:font/woff2;base64,${FONTS.inter}) format('woff2');font-weight:100 900;font-display:block}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px}
body{font-family:'InterV',sans-serif;background:#0e1116;color:#fff;overflow:hidden;-webkit-font-smoothing:antialiased}
.card{position:relative;width:1200px;height:630px;overflow:hidden;display:flex}
.noise{position:absolute;inset:0;opacity:.3;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E")}
.display{font-family:'Archivo',sans-serif;font-weight:800;letter-spacing:-.035em;line-height:.98}
`;

/* ------------------------------------------------------------------ *
 * Design A — split panel: content left, photo right with a red seam.
 * ------------------------------------------------------------------ */
const designA = ({ kicker, headline, sub, photo, chips }) => `
<style>${BASE_CSS}
.left{width:706px;padding:54px 44px 50px 62px;display:flex;flex-direction:column;position:relative;z-index:2;background:#0e1116}
.right{position:absolute;inset:0 0 0 656px;z-index:1}
.right img{width:100%;height:100%;object-fit:cover}
.right::after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,#0e1116 0%,rgba(14,17,22,.72) 22%,rgba(14,17,22,.18) 60%,rgba(14,17,22,.42) 100%)}
.seam{position:absolute;top:0;bottom:0;left:702px;width:5px;background:linear-gradient(180deg,#e02233,#8d0d17);z-index:3}
.brandrow{display:flex;align-items:center;gap:15px;margin-bottom:auto}
.brandrow img{height:78px;width:auto;display:block}
.bname{font-family:'Archivo',sans-serif;font-weight:800;font-size:31px;letter-spacing:-.03em;line-height:1}
.bloc{font-size:13.5px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#94a1b1;margin-top:5px}
.kicker{display:inline-flex;align-items:center;gap:11px;font-size:14px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;color:#ff6b78;margin-bottom:19px}
.kicker::before{content:'';width:30px;height:3px;background:#ff6b78;flex:none}
h1{font-size:58px;max-width:15ch;margin-bottom:18px}
h1 em{font-style:normal;color:#ff5765}
.sub{font-size:19.5px;line-height:1.42;color:#c3ccd8;max-width:34ch;margin-bottom:24px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:30px}
.chip{font-size:13px;font-weight:650;letter-spacing:.02em;color:#dbe2ea;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);border-radius:100px;padding:7px 14px}
.foot{display:flex;align-items:center;gap:16px;border-top:1px solid rgba(255,255,255,.16);padding-top:22px}
.phone{font-family:'Archivo',sans-serif;font-weight:800;font-size:37px;letter-spacing:-.035em;color:#fff}
.dot{width:5px;height:5px;border-radius:50%;background:#5a6675}
.dom{font-size:17px;font-weight:600;color:#9aa6b4;letter-spacing:.01em}
</style>
<div class="card">
  <div class="right"><img src="${photo}"></div>
  <div class="seam"></div>
  <div class="left">
    <div class="brandrow">
      <img src="${LOGO}">
      <div><div class="bname">MBM Drywall</div><div class="bloc">Escondido, California</div></div>
    </div>
    <div class="kicker">${kicker}</div>
    <h1 class="display">${headline}</h1>
    <div class="sub">${sub}</div>
    ${chips ? `<div class="chips">${chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>` : ''}
    <div class="foot"><span class="phone">(760) 429-6182</span><span class="dot"></span><span class="dom">mbmdrywall.com</span></div>
  </div>
  <div class="noise"></div>
</div>`;

/* ------------------------------------------------------------------ *
 * Design B — before/after: shows the trade instantly.
 * ------------------------------------------------------------------ */
const designB = ({ kicker, headline, sub, chips, pair, pairLabels }) => {
  const [lKey, rKey] = pair ?? ['before', 'after'];
  const [lLabel, rLabel] = pairLabels ?? ['Before', 'After'];
  return `
<style>${BASE_CSS}
.card{display:block}
.split{position:absolute;inset:0}
.half{position:absolute;top:0;bottom:0;width:50%;overflow:hidden}
.half img{width:100%;height:100%;object-fit:cover}
.hL img{object-position:center 38%}
.hR img{object-position:center 62%}
.hL{left:0}.hR{right:0}
/* Keep the imagery readable at the top, then hand off to the panel scrim. */
.hL::after,.hR::after{content:'';position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(14,17,22,.46) 0%,rgba(14,17,22,.06) 34%,rgba(14,17,22,.06) 100%)}
.divider{position:absolute;top:-70px;bottom:-70px;left:50%;width:8px;background:#e02233;
  transform:translateX(-50%) rotate(7deg);z-index:3;box-shadow:0 0 34px rgba(224,34,51,.6)}
.tag{position:absolute;top:100px;font-family:'Archivo',sans-serif;font-weight:800;font-size:13.5px;
  letter-spacing:.19em;text-transform:uppercase;padding:8px 15px;border-radius:4px;z-index:4;color:#fff;
  backdrop-filter:blur(3px)}
.tagL{right:calc(50% + 34px);background:rgba(10,13,18,.86);border:1px solid rgba(255,255,255,.28)}
.tagR{left:calc(50% + 34px);background:#c1121f}
/* Brand sits top-left in its own scrim, clear of the busy jobsite imagery. */
.brandwrap{position:absolute;top:0;left:0;right:0;z-index:5;padding:24px 40px 46px;
  background:linear-gradient(180deg,rgba(10,13,18,.9),rgba(10,13,18,.45) 55%,transparent)}
.brandrow{display:flex;align-items:center;gap:13px}
.brandrow img{height:60px;width:auto;display:block}
.bname{font-family:'Archivo',sans-serif;font-weight:800;font-size:25px;letter-spacing:-.03em;line-height:1}
.bloc{font-size:11.5px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#a3aebc;margin-top:4px}
.panel{position:absolute;left:0;right:0;bottom:0;z-index:5;padding:24px 58px 38px;background:#0a0d12}
.panel::before{content:'';position:absolute;left:0;right:0;bottom:100%;height:130px;
  background:linear-gradient(180deg,rgba(10,13,18,0) 0%,rgba(10,13,18,.55) 45%,rgba(10,13,18,.92) 80%,#0a0d12 100%)}
.panel h1 em{font-style:normal;color:#ff5765}
.kicker{display:inline-flex;align-items:center;gap:10px;font-size:13.5px;font-weight:700;letter-spacing:.18em;
  text-transform:uppercase;color:#ff6b78;margin-bottom:13px}
.kicker::before{content:'';width:26px;height:3px;background:#ff6b78;flex:none}
h1{font-size:54px;max-width:22ch;margin-bottom:20px}
.sub{font-size:18px;color:#c8d2dd;max-width:58ch;margin-bottom:15px;line-height:1.38}
.chips{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:20px}
.chip{font-size:12.5px;font-weight:650;color:#dbe2ea;border:1px solid rgba(255,255,255,.22);
  background:rgba(255,255,255,.07);border-radius:100px;padding:6px 13px}
.foot{display:flex;align-items:center;gap:15px;border-top:1px solid rgba(255,255,255,.14);padding-top:18px}
.phone{font-family:'Archivo',sans-serif;font-weight:800;font-size:36px;letter-spacing:-.035em}
.dot{width:5px;height:5px;border-radius:50%;background:#5a6675}
.dom{font-size:16.5px;font-weight:600;color:#9aa6b4}
.topbar{position:absolute;top:0;left:0;right:0;height:7px;background:linear-gradient(90deg,#8d0d17,#e02233 45%,#c1121f);z-index:6}
</style>
<div class="card">
  <div class="split">
    <div class="half hL"><img src="${PHOTOS[lKey] || PHOTOS.before}"></div>
    <div class="half hR"><img src="${PHOTOS[rKey] || PHOTOS.after}"></div>
    <div class="divider"></div>
    <span class="tag tagL">${lLabel}</span>
    <span class="tag tagR">${rLabel}</span>
  </div>
  <div class="brandwrap">
    <div class="brandrow">
      <img src="${LOGO}">
      <div><div class="bname">MBM Drywall</div><div class="bloc">Escondido · North County San Diego</div></div>
    </div>
  </div>
  <div class="panel">
    <div class="kicker">${kicker}</div>
    <h1 class="display">${headline}</h1>
    <div class="foot"><span class="phone">(760) 429-6182</span><span class="dot"></span><span class="dom">mbmdrywall.com</span></div>
  </div>
  <div class="topbar"></div>
  <div class="noise"></div>
</div>`;
};

/* ------------------------------------------------------------------ *
 * Design C — type-led: maximum legibility at feed thumbnail size.
 * ------------------------------------------------------------------ */
const designC = ({ kicker, headline, sub, photo, chips }) => `
<style>${BASE_CSS}
.card{display:block}
.bg{position:absolute;inset:0}
.bg img{width:100%;height:100%;object-fit:cover;filter:saturate(.75)}
.bg::after{content:'';position:absolute;inset:0;background:
  radial-gradient(125% 105% at 8% 50%, rgba(10,13,18,.98) 32%, rgba(10,13,18,.90) 60%, rgba(10,13,18,.66) 100%)}
.inner{position:absolute;inset:0;z-index:2;padding:46px 62px 42px;display:flex;flex-direction:column}
.brandrow{display:flex;align-items:center;gap:15px;margin-bottom:34px}
.brandrow img{height:74px;width:auto;display:block}
.bname{font-family:'Archivo',sans-serif;font-weight:800;font-size:30px;letter-spacing:-.03em;line-height:1}
.bloc{font-size:13px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#94a1b1;margin-top:5px}
.kicker{display:inline-flex;align-items:center;gap:11px;font-size:14px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;color:#ff6b78;margin-bottom:18px}
.kicker::before{content:'';width:30px;height:3px;background:#ff6b78}
h1{font-size:70px;max-width:16ch;margin-bottom:16px}
h1 em{font-style:normal;color:#ff5765}
.sub{font-size:20px;line-height:1.38;color:#c8d2dd;max-width:46ch;margin-bottom:20px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.chip{font-size:13px;font-weight:650;color:#dbe2ea;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);border-radius:100px;padding:7px 14px}
.foot{display:flex;align-items:center;gap:16px;border-top:1px solid rgba(255,255,255,.16);padding-top:20px;margin-top:auto}
.phone{font-family:'Archivo',sans-serif;font-weight:800;font-size:38px;letter-spacing:-.035em}
.dot{width:5px;height:5px;border-radius:50%;background:#5a6675}
.dom{font-size:17px;font-weight:600;color:#9aa6b4}
.edge{position:absolute;left:0;top:0;bottom:0;width:9px;background:linear-gradient(180deg,#e02233,#8d0d17);z-index:3}
</style>
<div class="card">
  <div class="bg"><img src="${photo}"></div>
  <div class="inner">
    <div class="brandrow">
      <img src="${LOGO}">
      <div><div class="bname">MBM Drywall</div><div class="bloc">Escondido · North County San Diego</div></div>
    </div>
    <div class="kicker">${kicker}</div>
    <h1 class="display">${headline}</h1>
    <div class="sub">${sub}</div>
    ${chips ? `<div class="chips">${chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>` : ''}
    <div class="foot"><span class="phone">(760) 429-6182</span><span class="dot"></span><span class="dom">mbmdrywall.com</span></div>
  </div>
  <div class="edge"></div>
  <div class="noise"></div>
</div>`;

export const DESIGNS = { A: designA, B: designB, C: designC };

const HOME = {
  kicker: 'Drywall Contractor',
  headline: 'Drywall done right<br><em>the first time.</em>',
  sub: 'Installation, finishing, framing and insulation across North County San Diego.',
  photo: PHOTOS.kitchen,
  chips: ['Family owned', '12+ years', 'Free estimates'],
};

async function main() {
  const proofs = process.argv.includes('--proofs');
  const outDir = join(root, proofs ? 'og-proofs' : 'public/og');
  mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

  const shoot = async (html, file) => {
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(160);
    const isJpg = file.endsWith('.jpg');
    writeFileSync(
      join(outDir, file),
      await page.screenshot(isJpg ? { type: 'jpeg', quality: 90 } : { type: 'png' })
    );
    console.log('  ✓', file);
  };

  if (proofs) {
    for (const [k, fn] of Object.entries(DESIGNS)) await shoot(fn(HOME), `design-${k}.png`);
  } else {
    const { CARDS } = await import('./og-cards.mjs');
    const chosen = DESIGNS[process.env.OG_DESIGN || 'A'];
    console.log(`Rendering ${CARDS.length} cards with design ${process.env.OG_DESIGN || 'A'}`);
    for (const c of CARDS) {
      // A and C take a single resolved photo; B resolves its own pair by key.
      await shoot(chosen({ ...c, photo: PHOTOS[c.photo] || PHOTOS.kitchen }), c.file);
    }
  }
  await browser.close();
}
main();
