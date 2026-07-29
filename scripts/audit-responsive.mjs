import { chromium } from 'playwright';
import { serve, PAGES } from './serve.mjs';
const server = await serve(4322);
const b = await chromium.launch({ executablePath:'/opt/pw-browsers/chromium' });
const out=[];
for (const w of [320,360,390,768,1024,1440]) {
  const ctx=await b.newContext({viewport:{width:w,height:800}, isMobile:w<=430, hasTouch:w<=430});
  const page=await ctx.newPage();
  for (const path of PAGES) {
    await page.goto('http://localhost:4322'+path.replace(':4321',''),{waitUntil:'networkidle'});
    await page.evaluate(()=>document.querySelectorAll('[data-reveal]').forEach(e=>e.classList.add('is-in')));
    await page.waitForTimeout(100);
    const r = await page.evaluate((vpw)=>{
      const res={docW:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth), real:[], tiny:[], taps:[]};
      const visible = el => {
        const cs=getComputedStyle(el);
        if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)===0) return false;
        const r=el.getBoundingClientRect();
        if(r.width<1||r.height<1) return false;
        if(el.closest('.sr-only')||el.classList.contains('sr-only')||el.classList.contains('skip-link')) return false;
        return true;
      };
      // is any ancestor clipping horizontally?
      const clipped = el => {
        let p=el.parentElement;
        while(p && p!==document.documentElement){
          const ox=getComputedStyle(p).overflowX;
          if(ox==='hidden'||ox==='clip'||ox==='auto'||ox==='scroll') return true;
          p=p.parentElement;
        }
        return false;
      };
      document.querySelectorAll('body *').forEach(el=>{
        if(!visible(el)) return;
        const cs=getComputedStyle(el);
        if(cs.position==='fixed') return;
        const rect=el.getBoundingClientRect();
        const par=el.parentElement; const parClips = par && ['hidden','clip','scroll','auto'].includes(getComputedStyle(par).overflowX);
        if(rect.right>vpw+1 && !parClips){
          res.real.push({sel:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):''),right:Math.round(rect.right),w:Math.round(rect.width),txt:(el.textContent||'').trim().slice(0,26)});
        }
      });
      // dedupe to leaf-most / widest
      res.real = [...new Map(res.real.map(o=>[o.sel+o.right,o])).values()].slice(0,5);
      // fixed-position bar overflow measured separately
      const bar=document.querySelector('[data-callbar]');
      if(bar){ let maxR=0; bar.querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect(); if(r.width&&r.right>maxR)maxR=r.right;});
        if(maxR>vpw+1) res.barOverflow=Math.round(maxR); }
      // visible tiny text
      document.querySelectorAll('*').forEach(el=>{
        if(el.children.length||!(el.textContent||'').trim()) return;
        if(!visible(el)) return;
        const fs=parseFloat(getComputedStyle(el).fontSize);
        if(fs<11 && !el.closest('[aria-hidden="true"]')) res.tiny.push({sel:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\s+/)[0]:''),fs:+fs.toFixed(1),txt:(el.textContent||'').trim().slice(0,20)});
      });
      res.tiny=[...new Map(res.tiny.map(o=>[o.sel,o])).values()].slice(0,10);
      // WCAG 2.5.8 AA: 24x24 minimum for pointer targets (excluding inline-in-prose)
      document.querySelectorAll('a,button,summary,input:not([type=hidden]),select,textarea').forEach(el=>{
        if(!visible(el)) return;
        if(el.tagName==='A'&&el.closest('p,.prose,figcaption,.crumbs')) return;
        const r=el.getBoundingClientRect();
        if(r.height<24||r.width<24) res.taps.push({sel:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\s+/)[0]:''),h:Math.round(r.height),w:Math.round(r.width),txt:(el.textContent||el.getAttribute('aria-label')||'').trim().slice(0,22)});
      });
      res.taps=[...new Map(res.taps.map(o=>[o.sel+o.h,o])).values()].slice(0,10);
      return res;
    }, w);
    if(r.docW>w+1) out.push(`[${w}] ${path} DOC-OVERFLOW ${r.docW}px :: ${JSON.stringify(r.real)}`);
    if(r.barOverflow) out.push(`[${w}] ${path} CALLBAR-OVERFLOW to ${r.barOverflow}px`);
    if(r.tiny.length) out.push(`[${w}] ${path} TINY ${JSON.stringify(r.tiny)}`);
    if(r.taps.length) out.push(`[${w}] ${path} TAP<24 ${JSON.stringify(r.taps)}`);
  }
  await ctx.close();
}
await b.close(); server.close();
const dedup=new Map();
for(const l of out){const k=l.replace(/^\[\d+\] \S+ /,'').slice(0,150); if(!dedup.has(k))dedup.set(k,l);}
console.log(`===== CONFIRMED (${dedup.size} unique) =====`);
[...dedup.values()].forEach(l=>console.log(l.slice(0,400)));
