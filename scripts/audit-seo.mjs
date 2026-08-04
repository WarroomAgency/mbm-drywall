import { chromium } from 'playwright';
import { serve } from './serve.mjs';
import { readFileSync, readdirSync, existsSync } from 'fs';
const DIST = new URL('../dist', import.meta.url).pathname;
import { join } from 'path';
const server=await serve(4327);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const ctx=await b.newContext({viewport:{width:1280,height:900}});
const page=await ctx.newPage();
const walk=(d,base='')=>readdirSync(d,{withFileTypes:true}).flatMap(e=>{const p=join(d,e.name);
  if(e.isDirectory())return walk(p,base+'/'+e.name);
  if(e.name.endsWith('.html'))return [(base+'/'+e.name).replace('/index.html','/').replace('.html','')||'/'];return [];});
const pages=[...new Set(walk(new URL('../dist', import.meta.url).pathname))].sort();
const issues=[], titles=new Map(), descs=new Map(), h1s=new Map();
const SITE='https://www.mbmdrywall.com';
for (const path of pages) {
  await page.goto('http://localhost:4327'+(path==='/'?'/':path),{waitUntil:'domcontentloaded'});
  const d=await page.evaluate(()=>{
    const g=(s,a='content')=>document.querySelector(s)?.getAttribute(a)||'';
    const ld=[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>{try{return JSON.parse(s.textContent)}catch(e){return{__err:e.message}}});
    return {
      title:document.title, desc:g('meta[name=description]'), canon:g('link[rel=canonical]','href'),
      robots:g('meta[name=robots]'), ogT:g('meta[property="og:title"]'), ogD:g('meta[property="og:description"]'),
      ogImg:g('meta[property="og:image"]'), twImg:g('meta[name="twitter:image"]'),
      ogImgType:g('meta[property="og:image:type"]'), ogUrl:g('meta[property="og:url"]'), ogType:g('meta[property="og:type"]'),
      ogAlt:g('meta[property="og:image:alt"]'), twCard:g('meta[name="twitter:card"]'),
      lang:document.documentElement.lang, vp:g('meta[name=viewport]'),
      h1:[...document.querySelectorAll('h1')].map(h=>h.textContent.trim()),
      h2count:document.querySelectorAll('h2').length,
      hs:[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h=>+h.tagName[1]),
      // Images inside <dialog> are JS-populated placeholders; alt="" is correct there.
      imgs:[...document.querySelectorAll('img')].filter(i=>!i.closest('dialog')).map(i=>({alt:i.getAttribute('alt'),src:(i.getAttribute('src')||'').split('/').pop()})),
      intLinks:[...document.querySelectorAll('a[href^="/"]')].length,
      extLinks:[...document.querySelectorAll('a[href^="http"]')].map(a=>({h:a.getAttribute('href'),rel:a.getAttribute('rel')||'',t:a.getAttribute('target')||''})),
      ld, wordCount:(document.querySelector('main')?.innerText||'').split(/\s+/).filter(Boolean).length,
    };
  });
  const P=`[${path}]`;
  // --- duplicates ---
  if(titles.has(d.title)) issues.push(`DUP-TITLE ${P} same as ${titles.get(d.title)}`); else titles.set(d.title,path);
  if(descs.has(d.desc)) issues.push(`DUP-DESC ${P} same as ${descs.get(d.desc)}`); else descs.set(d.desc,path);
  if(d.h1[0] && h1s.has(d.h1[0])) issues.push(`DUP-H1 ${P} "${d.h1[0]}" same as ${h1s.get(d.h1[0])}`); else if(d.h1[0]) h1s.set(d.h1[0],path);
  // --- basics ---
  if(d.title.length<15||d.title.length>60) issues.push(`TITLE-LEN ${P} ${d.title.length} chars`);
  if(d.desc.length<70||d.desc.length>160) issues.push(`DESC-LEN ${P} ${d.desc.length} chars`);
  if(d.h1.length!==1) issues.push(`H1-COUNT ${P} ${d.h1.length}`);
  if(!d.lang) issues.push(`NO-LANG ${P}`);
  if(!d.vp.includes('width=device-width')) issues.push(`VIEWPORT ${P} "${d.vp}"`);
  if(!d.canon) issues.push(`NO-CANONICAL ${P}`);
  else { const expect=SITE+(path==='/'?'/':path.replace(/\/$/,'')); if(d.canon!==expect) issues.push(`CANONICAL-MISMATCH ${P} got ${d.canon} expected ${expect}`); }
  if(!d.ogT||!d.ogD||!d.ogImg||!d.ogUrl) issues.push(`OG-INCOMPLETE ${P}`);
  if(d.ogUrl && d.canon && d.ogUrl!==d.canon) issues.push(`OG-URL≠CANONICAL ${P}`);
  if(!d.ogAlt) issues.push(`NO-OG-ALT ${P}`);
  // A broken og:image is worse than a plain one — the platform falls back to
  // scraping a random inline image, or shows nothing at all.
  for (const u of [d.ogImg, d.twImg].filter(Boolean)) {
    const rel = u.replace(SITE, '');
    if (!existsSync(join(DIST, rel))) issues.push(`OG-IMAGE-404 ${P} ${rel}`);
  }
  if (d.ogImg && !/^https:\/\//.test(d.ogImg)) issues.push(`OG-IMAGE-NOT-ABSOLUTE ${P}`);
  if (d.ogImgType !== 'image/jpeg' && d.ogImgType !== 'image/png') issues.push(`OG-IMAGE-NO-TYPE ${P}`);
  if(d.twCard!=='summary_large_image') issues.push(`TW-CARD ${P} "${d.twCard}"`);
  let skips=[]; for(let i=1;i<d.hs.length;i++) if(d.hs[i]-d.hs[i-1]>1) skips.push(d.hs[i-1]+'->'+d.hs[i]);
  if(skips.length) issues.push(`HEADING-SKIP ${P} ${skips.join(',')}`);
  d.imgs.forEach(i=>{ if(i.alt===null) issues.push(`IMG-NO-ALT ${P} ${i.src}`); else if(!i.alt.trim() && !i.src.includes('logo')) issues.push(`IMG-EMPTY-ALT ${P} ${i.src}`); });
  d.extLinks.forEach(l=>{ if(l.t==='_blank' && !l.rel.includes('noopener')) issues.push(`EXT-NO-NOOPENER ${P} ${l.h}`); });
  if(d.wordCount<250 && !['/404','/thank-you'].includes(path.replace(/\/$/,''))) issues.push(`THIN-CONTENT ${P} ${d.wordCount} words`);
  // --- JSON-LD ---
  d.ld.forEach(block=>{
    if(block.__err) return issues.push(`LD-PARSE ${P} ${block.__err}`);
    const graph=block['@graph']||[block];
    const ids=new Set(graph.map(n=>n['@id']).filter(Boolean));
    const types=graph.map(n=>Array.isArray(n['@type'])?n['@type'].join('|'):n['@type']);
    // dangling @id references
    const refs=[];
    const scan=(o)=>{ if(!o||typeof o!=='object')return; if(Array.isArray(o))return o.forEach(scan);
      if(Object.keys(o).length===1&&o['@id'])refs.push(o['@id']); Object.values(o).forEach(scan); };
    scan(graph);
    refs.forEach(r=>{ if(!ids.has(r)) issues.push(`LD-DANGLING-REF ${P} ${r}`); });
    graph.forEach(n=>{
      const t=Array.isArray(n['@type'])?n['@type'][0]:n['@type'];
      if(t==='HomeAndConstructionBusiness'){
        ['name','telephone','address','url','image'].forEach(k=>{ if(!n[k]) issues.push(`LD-LOCALBIZ-MISSING ${P} ${k}`); });
        if(n.address && !n.address.addressLocality) issues.push(`LD-ADDRESS-INCOMPLETE ${P}`);
        if(n.aggregateRating) issues.push(`LD-FAKE-RATING ${P} aggregateRating present — must be real+visible`);
      }
      if(t==='FAQPage'){
        if(!n.mainEntity||!n.mainEntity.length) issues.push(`LD-FAQ-EMPTY ${P}`);
        else n.mainEntity.forEach(q=>{ if(!q.name||!q.acceptedAnswer?.text) issues.push(`LD-FAQ-BAD-Q ${P}`); });
      }
      if(t==='BreadcrumbList'){
        n.itemListElement?.forEach((li,i)=>{ if(li.position!==i+1) issues.push(`LD-CRUMB-POS ${P}`); if(!li.item) issues.push(`LD-CRUMB-NO-ITEM ${P}`); });
      }
      if(t==='Service'){ if(!n.provider) issues.push(`LD-SERVICE-NO-PROVIDER ${P}`); if(!n.areaServed) issues.push(`LD-SERVICE-NO-AREA ${P}`); }
    });
    // FAQ text must exist on page
  });
  // FAQ answers present in visible text?
  const faqNode=(d.ld[0]?.['@graph']||[]).find(n=>n['@type']==='FAQPage');
  if(faqNode){
    const body=await page.evaluate(()=>document.body.innerText);
    const missing=faqNode.mainEntity.filter(q=>!body.includes(q.name.slice(0,30)));
    if(missing.length) issues.push(`LD-FAQ-NOT-ON-PAGE ${P} ${missing.length} Q not visible → policy violation`);
  }
}
// --- sitemap / robots ---
const smIdx=existsSync(new URL('../dist/sitemap-index.xml', import.meta.url).pathname)?readFileSync(new URL('../dist/sitemap-index.xml', import.meta.url).pathname,'utf8'):'';
const sm=existsSync(new URL('../dist/sitemap-0.xml', import.meta.url).pathname)?readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url).pathname,'utf8'):'';
if(!smIdx) issues.push('NO-SITEMAP-INDEX');
const smUrls=[...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const expected=pages.filter(p=>!['/404','/thank-you/','/thank-you'].includes(p)).map(p=>SITE+(p==='/'?'/':p));
const missingFromSm=expected.filter(u=>!smUrls.some(s=>s.replace(/\/$/,'')===u.replace(/\/$/,'')));
const extraInSm=smUrls.filter(u=>u.includes('/404')||u.includes('thank-you'));
if(missingFromSm.length) issues.push(`SITEMAP-MISSING ${missingFromSm.length}: ${missingFromSm.slice(0,5).join(', ')}`);
if(extraInSm.length) issues.push(`SITEMAP-SHOULD-EXCLUDE ${extraInSm.join(', ')}`);
const robots=existsSync(new URL('../dist/robots.txt', import.meta.url).pathname)?readFileSync(new URL('../dist/robots.txt', import.meta.url).pathname,'utf8'):'';
if(!robots.includes('Sitemap:')) issues.push('ROBOTS-NO-SITEMAP');
console.log(`pages=${pages.length} sitemapUrls=${smUrls.length}`);
console.log(`\n===== SEO ISSUES (${issues.length}) =====`);
[...new Set(issues)].forEach(i=>console.log(' • '+i.slice(0,190)));
await b.close(); server.close();
