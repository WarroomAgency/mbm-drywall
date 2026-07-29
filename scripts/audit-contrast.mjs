import { chromium } from 'playwright';
import { serve, PAGES } from './serve.mjs';
const server=await serve(4324);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const ctx=await b.newContext({viewport:{width:1280,height:900}});
const page=await ctx.newPage();
const all=[];
for (const path of PAGES) {
  await page.goto('http://localhost:4324'+path,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.querySelectorAll('[data-reveal]').forEach(e=>e.classList.add('is-in')));
  await page.waitForTimeout(120);
  const res=await page.evaluate(()=>{
    const parse=c=>{const m=c.match(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?/);return m?{r:+m[1],g:+m[2],b:+m[3],a:m[4]===undefined?1:+m[4]}:null;};
    const lum=({r,g,b})=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);};
    const ratio=(a,b)=>{const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);};
    const over=(fg,bg)=>({r:fg.r*fg.a+bg.r*(1-fg.a),g:fg.g*fg.a+bg.g*(1-fg.a),b:fg.b*fg.a+bg.b*(1-fg.a),a:1});
    const effBg=el=>{
      let n=el, acc=null, imgFlag=false;
      while(n && n!==document.documentElement){
        const cs=getComputedStyle(n);
        if(cs.backgroundImage && cs.backgroundImage!=='none' && !cs.backgroundImage.startsWith('url("data:image/svg')) imgFlag=true;
        const c=parse(cs.backgroundColor);
        if(c && c.a>0){ acc = acc? over(acc,c) : c; if(acc.a>=0.999 || c.a>=0.999) return {bg:acc,imgFlag}; }
        n=n.parentElement;
      }
      return {bg:acc||{r:255,g:255,b:255,a:1}, imgFlag};
    };
    const out=[];
    document.querySelectorAll('*').forEach(el=>{
      if(el.children.length) return;
      const t=(el.textContent||'').trim(); if(!t) return;
      const cs=getComputedStyle(el);
      if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)===0) return;
      if(el.classList.contains('sr-only')||el.closest('.sr-only')||el.classList.contains('skip-link')) return;
      // WCAG 1.4.3 applies to text that conveys information. Purely decorative
      // text hidden from assistive tech is out of scope.
      if(el.closest('[aria-hidden="true"]')) return;
      const r=el.getBoundingClientRect(); if(r.width<1||r.height<1) return;
      const fg=parse(cs.color); if(!fg) return;
      // skip gradient-clipped text (background-clip:text) — colour is transparent by design
      if(cs.webkitTextFillColor==='rgba(0, 0, 0, 0)'||fg.a===0) return;
      const {bg,imgFlag}=effBg(el);
      const fgc = fg.a<1 ? over(fg,bg) : fg;
      const fs=parseFloat(cs.fontSize), fw=parseInt(cs.fontWeight)||400;
      const large = fs>=24 || (fs>=18.66 && fw>=700);
      const need = large?3.0:4.5;
      const cr = ratio(fgc,bg);
      if(cr < need){
        out.push({sel:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\s+/)[0]:''),
          txt:t.slice(0,26), ratio:+cr.toFixed(2), need, fs:+fs.toFixed(1), fw,
          fg:`rgb(${Math.round(fgc.r)},${Math.round(fgc.g)},${Math.round(fgc.b)})`,
          bg:`rgb(${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)})`,
          overImage:imgFlag});
      }
    });
    return [...new Map(out.map(o=>[o.sel+o.ratio,o])).values()];
  });
  res.forEach(r=>all.push({path,...r}));
}
await b.close(); server.close();
const dedup=[...new Map(all.map(o=>[o.sel+o.ratio+o.fg+o.bg,o])).values()].sort((a,b)=>a.ratio-b.ratio);
const solid=dedup.filter(d=>!d.overImage), onImg=dedup.filter(d=>d.overImage);
console.log(`===== CONTRAST FAILURES on solid backgrounds (${solid.length}) =====`);
solid.forEach(d=>console.log(`  ${String(d.ratio).padStart(5)} (need ${d.need})  ${d.fs}px/${d.fw}  ${d.sel.padEnd(24)} ${d.fg} on ${d.bg}  "${d.txt}"  [${d.path}]`));
console.log(`\n===== over background-image (manual review, ${onImg.length}) =====`);
onImg.slice(0,10).forEach(d=>console.log(`  ${String(d.ratio).padStart(5)} ${d.sel.padEnd(22)} "${d.txt}" [${d.path}]`));
