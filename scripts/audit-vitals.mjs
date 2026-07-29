import { chromium } from 'playwright';
import { serve, PAGES } from './serve.mjs';
const server=await serve(4323);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
console.log('=== LCP / CLS / image loading ===');
for (const vp of [{n:'mob',w:390,h:844},{n:'desk',w:1440,h:900}]) {
  const ctx=await b.newContext({viewport:{width:vp.w,height:vp.h},isMobile:vp.n==='mob',hasTouch:vp.n==='mob'});
  const page=await ctx.newPage();
  for (const path of ['/','/services/drywall-installation','/drywall-contractor/escondido','/projects','/contact']) {
    await page.addInitScript(()=>{
      window.__lcp=null; window.__cls=0; window.__shifts=[];
      new PerformanceObserver(l=>{for(const e of l.getEntries()) window.__lcp={t:e.startTime,size:e.size,url:e.url||'',id:e.id||'',tag:e.element?e.element.tagName:'',cls:e.element&&typeof e.element.className==='string'?e.element.className:''};}).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(l=>{for(const e of l.getEntries()){ if(!e.hadRecentInput){ window.__cls+=e.value; if(e.value>0.001) window.__shifts.push({v:+e.value.toFixed(4), n:(e.sources||[]).map(s=>s.node?(s.node.tagName||'')+'.'+((typeof s.node.className==='string'&&s.node.className)||''):'').slice(0,2)});}}}).observe({type:'layout-shift',buffered:true});
    });
    await page.goto('http://localhost:4323'+path,{waitUntil:'networkidle'});
    await page.waitForTimeout(1600);
    const m=await page.evaluate(()=>{
      const imgs=[...document.querySelectorAll('img')].map(i=>({
        src:(i.currentSrc||i.src).split('/').pop().slice(0,42),
        loading:i.getAttribute('loading')||'(auto)',
        fp:i.getAttribute('fetchpriority')||'',
        yTop:Math.round(i.getBoundingClientRect().top+window.scrollY),
        hasDim:!!(i.getAttribute('width')&&i.getAttribute('height')),
        decoded:i.complete,
      }));
      return {lcp:window.__lcp, cls:+window.__cls.toFixed(4), shifts:window.__shifts.slice(0,4), imgs, vh:window.innerHeight};
    });
    const eagerBelowFold = m.imgs.filter(i=>i.loading==='eager' && i.yTop > m.vh*1.6);
    const lazyAboveFold  = m.imgs.filter(i=>i.loading==='lazy' && i.yTop < m.vh*0.9);
    const noDim = m.imgs.filter(i=>!i.hasDim);
    console.log(`\n[${vp.n} ${vp.w}] ${path}`);
    console.log(`  LCP ${m.lcp?Math.round(m.lcp.t)+'ms '+m.lcp.tag+'.'+String(m.lcp.cls).slice(0,30)+' '+String(m.lcp.url).split('/').pop().slice(0,40):'n/a'}`);
    console.log(`  CLS ${m.cls}${m.cls>0.1?'  *** POOR (>0.1)':m.cls>0.05?'  ** needs work':'  OK'}`);
    if(m.shifts.length) console.log(`      shifts: ${JSON.stringify(m.shifts)}`);
    if(eagerBelowFold.length) console.log(`  !! EAGER-BELOW-FOLD (${eagerBelowFold.length}): ${eagerBelowFold.map(i=>i.src+'@y'+i.yTop).join(', ')}`);
    if(lazyAboveFold.length) console.log(`  !! LAZY-ABOVE-FOLD (${lazyAboveFold.length}): ${lazyAboveFold.map(i=>i.src+'@y'+i.yTop).join(', ')}`);
    if(noDim.length) console.log(`  !! NO width/height attrs (${noDim.length}): ${noDim.map(i=>i.src).slice(0,4).join(', ')}`);
  }
  await ctx.close();
}
await b.close(); server.close();
