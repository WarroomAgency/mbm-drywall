import { createServer } from 'http';
import { readFileSync, existsSync, statSync } from 'fs';
import { extname, join } from 'path';
const DIST=new URL('../dist/', import.meta.url).pathname;
const MIME={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.json':'application/json','.xml':'application/xml','.txt':'text/plain','.webmanifest':'application/manifest+json'};
export function serve(port=4321){
  const server=createServer((req,res)=>{
    let p=decodeURIComponent(req.url.split('?')[0]);
    let f=join(DIST,p);
    const isDir=existsSync(f)&&statSync(f).isDirectory();
    if(!existsSync(f)||isDir||p.endsWith('/')){
      if(existsSync(join(DIST,p+'.html'))) f=join(DIST,p+'.html');
      else f=join(DIST,p,'index.html');
    }
    if(!existsSync(f)){res.writeHead(404);return res.end('404');}
    res.writeHead(200,{'Content-Type':MIME[extname(f)]||'application/octet-stream'});
    res.end(readFileSync(f));
  });
  return new Promise(r=>server.listen(port,()=>r(server)));
}
export const PAGES=['/','/services','/services/drywall-installation','/services/popcorn-ceiling-removal','/drywall-contractor/escondido','/drywall-contractor/rancho-bernardo','/projects','/about','/contact','/service-areas','/privacy-policy','/404','/thank-you'];
