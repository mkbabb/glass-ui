import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { build, launch, sleep } from "./lib.mjs";
const out=path.resolve(import.meta.dirname,"../trees/ssr-"+build);
const T={".js":"text/javascript",".css":"text/css",".html":"text/html",".woff2":"font/woff2",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png"};
const s=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,"http://x").pathname);let f=path.join(out,"client",p);if(!path.extname(p))f=path.join(out,"pages",p==="/"?"index.html":p+".html");if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{"content-type":T[path.extname(f)]??"application/octet-stream"});fs.createReadStream(f).pipe(r);});
await new Promise(r=>s.listen(0,"127.0.0.1",r)); const W=`http://127.0.0.1:${s.address().port}`; const b=await launch();
const pages=["/","/containers","/containers/dialog","/substrates/aurora","/motion","/forms/button","/navigation/tabs","/feedback"];
try{for(const cs of ["light","dark"])for(const rm of ["no-preference","reduce"])for(const u of pages){const c=await b.newContext({viewport:{width:1440,height:1000},colorScheme:cs,reducedMotion:rm});const p=await c.newPage();const lz=[];p.on("console",m=>{if(/Skipping lazy/.test(m.text()))lz.push(m.text().replace(/\s+/g," ").slice(0,160))});
await p.addInitScript(()=>{window.__log=[];window.__tags=0;window.__anim=[];
 const snap=()=>{const a=document.getElementById("app");if(!a)return;if(!window.__first&&document.readyState!=="loading"){window.__first=[...document.querySelectorAll("#app *")];window.__first.forEach(e=>e.__ssr=1)}
  const g=document.querySelector(".shell-ground"),au=document.querySelectorAll('[style*="--aurora-ground"]').length;const n=document.querySelectorAll("#app *");let live=0;n.forEach(e=>{if(e.__ssr)live++});
  const an=document.getAnimations().filter(x=>x.playState==="running"&&x.effect&&x.effect.target).map(x=>(x.transitionProperty||x.animationName||"waapi")+":"+(x.effect.target.className?.baseVal??x.effect.target.className??"").toString().slice(0,24)+":"+Math.round(x.effect.getComputedTiming().duration)+":"+(x.effect.getComputedTiming().iterations===Infinity?"inf":1));an.forEach(k=>window.__anim.includes(k)||window.__anim.push(k));
  const l=[n.length,live,au].join("/");const last=window.__log.at(-1);if(!last||last[1]!==l)window.__log.push([Math.round(performance.now()),l]);};
 const f=()=>{snap();requestAnimationFrame(f)};requestAnimationFrame(f)});
await p.goto(W+u,{waitUntil:"load"});await sleep(1500);const r=await p.evaluate(()=>({log:window.__log.slice(0,8),n:window.__log.length,end:window.__log.at(-1),anim:window.__anim}));
console.log(build,cs,rm,u,"lazy",lz.length,[...new Set(lz)].join(" | ").slice(0,300),"\n   nodes/ssrkept/auroras",JSON.stringify(r.log),"end",JSON.stringify(r.end),"\n   anim",r.anim.length,r.anim.slice(0,14).join(" ; "));await c.close();}}
finally{await b.close();s.close();s.closeAllConnections?.();}
