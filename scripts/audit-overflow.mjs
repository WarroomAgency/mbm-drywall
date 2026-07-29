import { chromium } from 'playwright';
import { serve, PAGES } from './serve.mjs';
const server=await serve(4328);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
for (const w of [320,360,390]) {
  const ctx=await b.newContext({viewport:{width:w,height:800},isMobile:true,hasTouch:true});
  const page=await ctx.newPage();
  for (const path of PAGES) {
    await page.goto('http://localhost:4328'+path,{waitUntil:'networkidle'});
    await page.evaluate(()=>document.querySelectorAll('[data-reveal]').forEach(e=>e.classList.add('is-in')));
    await page.waitForTimeout(80);
    const r=await page.evaluate((vpw)=>{
      // does it ACTUALLY scroll horizontally?
      const before=window.scrollX;
      window.scrollTo(500,0);
      const moved=window.scrollX;
      window.scrollTo(before,0);
      // find the widest element ignoring html/body clip, walking only in-flow boxes
      let worst=null;
      document.querySelectorAll('body *').forEach(el=>{
        const cs=getComputedStyle(el);
        if(cs.display==='none'||cs.visibility==='hidden')return;
        if(el.classList.contains('skip-link')||el.closest('.sr-only'))return;
        const rc=el.getBoundingClientRect();
        if(rc.width<1||rc.height<1)return;
        // ignore elements whose own parent clips them
        const par=el.parentElement; if(par){const px=getComputedStyle(par).overflowX; if(px==='hidden'||px==='clip'||px==='scroll'||px==='auto')return;}
        if(rc.right>vpw+1 && (!worst||rc.right>worst.right)) worst={sel:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):''),right:Math.round(rc.right),w:Math.round(rc.width),pos:cs.position};
      });
      return {docW:document.documentElement.scrollWidth, bodyW:document.body.scrollWidth, actuallyScrolled:moved, worst};
    }, w);
    const bad = r.actuallyScrolled>0;
    if(bad||r.worst) console.log(`[${w}] ${path.padEnd(38)} scrolls=${r.actuallyScrolled>0?'YES ***':'no'} docW=${r.docW} worst=${r.worst?JSON.stringify(r.worst):'-'}`);
  }
  await ctx.close();
}
await b.close(); server.close();
console.log('(no lines above = no horizontal scroll anywhere)');
