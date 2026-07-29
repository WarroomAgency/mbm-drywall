import { chromium } from 'playwright';
import { serve } from './serve.mjs';
import { PNG } from 'pngjs';
const server=await serve(4326);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const L=(r,g,bb)=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*f(r)+0.7152*f(g)+0.0722*f(bb);};
const ratio=(a,c)=>{const l1=L(a.r,a.g,a.b),l2=L(c.r,c.g,c.b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);};
for (const vp of [{w:1440,h:900},{w:390,h:844}]) {
const ctx=await b.newContext({viewport:{width:vp.w,height:vp.h},isMobile:vp.w<500,hasTouch:vp.w<500});
const page=await ctx.newPage();
console.log(`\n########## viewport ${vp.w} ##########`);
for (const [path,sels] of [
  ['/',[['.hero__title','hero h1'],['.hero__sub','hero sub'],['.hero__trust span','trust label'],['.hero__marquee li','marquee']]],
  ['/contact',[['h1','h1'],['.phero__sub','sub'],['.phero .eyebrow','eyebrow'],['.crumbs a','crumb']]],
  ['/services/drywall-installation',[['h1','h1'],['.phero__sub','sub'],['.phero .eyebrow','eyebrow'],['.crumbs a','crumb']]],
  ['/drywall-contractor/escondido',[['h1','h1'],['.phero__sub','sub'],['.phero .eyebrow','eyebrow']]],
]) {
  await page.goto('http://localhost:4326'+path,{waitUntil:'networkidle'});
  await page.waitForTimeout(500);
  console.log(`\n=== ${path} ===`);
  for (const [sel,label] of sels) {
    const el=await page.$(sel); if(!el){console.log(`  ${label}: n/a`);continue;}
    const box=await el.boundingBox(); if(!box||box.width<2){console.log(`  ${label}: no box`);continue;}
    const info=await el.evaluate(e=>({color:getComputedStyle(e).color,fs:parseFloat(getComputedStyle(e).fontSize),fw:getComputedStyle(e).fontWeight}));
    const vpw=page.viewportSize().width, vph=page.viewportSize().height;
    const x=Math.max(0,Math.min(box.x,vpw-4)), y=Math.max(0,Math.min(box.y,vph-4));
    const clip={x,y,width:Math.max(2,Math.min(box.width,500,vpw-x)),height:Math.max(2,Math.min(box.height,50,vph-y))};
    if(clip.width<2||clip.height<2||y>=vph||x>=vpw){console.log(`  ${label}: off-screen, skipped`);continue;}
    // hide just this element's glyphs, keep layout identical
    await el.evaluate(e=>{e.dataset.prevVis=e.style.visibility;e.style.visibility='hidden';});
    const bgBuf=await page.screenshot({clip});
    await el.evaluate(e=>{e.style.visibility=e.dataset.prevVis||'';});
    const png=PNG.sync.read(bgBuf);
    // average + worst-case (lightest) background pixel under the text
    let sum=[0,0,0],n=0,best=null,bestL=-1;
    for(let i=0;i<png.data.length;i+=4){
      const r=png.data[i],g=png.data[i+1],bb=png.data[i+2];
      sum[0]+=r;sum[1]+=g;sum[2]+=bb;n++;
      const l=L(r,g,bb); if(l>bestL){bestL=l;best={r,g,b:bb};}
    }
    const avg={r:Math.round(sum[0]/n),g:Math.round(sum[1]/n),b:Math.round(sum[2]/n)};
    const m=info.color.match(/[\d.]+/g); const fg={r:+m[0],g:+m[1],b:+m[2]};
    const large=info.fs>=24||(info.fs>=18.66&&+info.fw>=700);
    const need=large?3.0:4.5;
    const rAvg=ratio(fg,avg), rWorst=ratio(fg,best);
    const verdict = rWorst>=need ? 'PASS (even worst pixel)' : rAvg>=need ? 'PASS avg / worst pixel '+rWorst.toFixed(2) : '*** FAIL';
    console.log(`  ${label.padEnd(11)} ${String(info.fs).padStart(5)}px/${info.fw}  avg-bg rgb(${avg.r},${avg.g},${avg.b}) ratio ${rAvg.toFixed(2)} | need ${need} → ${verdict}`);
  }
}
await ctx.close();
}
await b.close(); server.close();
