// critic's probe: node probe.mjs <label> <engine>
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { serve } from "../../tools/serve.mjs";
const D="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200";
const require=createRequire(D+"/trees/crit2/package.json"); const pw=require("playwright"),{PNG}=require("pngjs");
const [label,engine,inject]=process.argv.slice(2); const srv=await serve(`${D}/trees/dist-${label}`); const url=`http://127.0.0.1:${srv.address().port}/`;
const b=await pw[engine].launch(); const out=[];
const lin=(c)=>((c/=255)<=0.04045?c/12.92:((c+0.055)/1.055)**2.4), lum=([r,g,b])=>0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b), cr=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return+((x+0.05)/(y+0.05)).toFixed(1)};
try{ for(const scheme of ["light","dark"]) for(const rm of ["no-preference","reduce"]){
 const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:2,colorScheme:scheme,reducedMotion:rm}); try{
  const pg=await ctx.newPage(); await pg.goto(`${url}?scheme=${scheme}`); await pg.waitForFunction(()=>window.__ready); await pg.waitForTimeout(400); if(inject) await pg.addStyleTag({content:`@media (prefers-reduced-motion: no-preference){.toggle-group__item{transition: --control-surface-fill var(--engage-control-engage-release) var(--ease-standard), --control-surface-rim var(--engage-control-engage-release) var(--ease-standard), border-color var(--engage-control-engage-release) var(--ease-standard), background-color var(--engage-control-engage-release) var(--ease-standard), color var(--engage-control-engage-release) var(--ease-standard), outline-color var(--duration-instant) var(--ease-standard);}}`});
  const px=async(k,t)=>{const l=pg.locator(`[data-s="${k}"] [data-t="${t}"]`); await l.evaluate(e=>e.scrollIntoView({block:"center",behavior:"instant"})); await pg.waitForTimeout(60); const r=await l.boundingBox(); const x=Math.floor(r.x)-4,y=Math.floor(r.y)-4; const p=PNG.sync.read(await pg.screenshot({clip:{x,y,width:Math.ceil(r.width)+8,height:Math.ceil(r.height)+8}})); const at=(d)=>{const i=(Math.round((r.y+r.height/2-y)*2)*p.width+Math.round((r.x+d-x)*2))*4;return[...p.data.slice(i,i+3)]}; const g=at(-3); return [-1,-.5,0,.5,1,1.5,2,2.5].map(d=>{const c=at(d);return `${c.join("/")}(${cr(c,g)})`}).join(" ")};
  const say=(n,v)=>{out.push([scheme,rm,n,v]);console.log(scheme,rm,n,v)};
  if(rm==="no-preference") for(const k of ["x-none","x-nonecut","x-pic","x-fill","x-bad","x-rest"]) for(const t of ["week","day"]) say(`still ${k} ${t}`,await px(k,t));
  // the pick, paused frame by frame, and by a live per-frame read
  for(const k of ["x-rest","x-cut","x-plain"]) for (const [t,to] of [["day","day"],["day","week"]]) {
   const live=await pg.evaluate(async([k,t,to])=>{const e=document.querySelector(`[data-s="${k}"] [data-t="${t}"]`);const r=()=>getComputedStyle(e).borderTopColor;const a=[r()];await window.__mine(to);const s=performance.now();a.push("0:"+r());let last="";for(let i=0;i<20;i++){await new Promise(requestAnimationFrame);const v=r();if(v!==last)a.push(Math.round(performance.now()-s)+":"+v);last=v;}return a},[k,t,to]);
   say(`live ${k} ${t} ${to===t?"picked":"left"}`,live.join(" | ")); await pg.waitForTimeout(300);
  }
  await pg.evaluate(()=>window.__mine("week")); await pg.waitForTimeout(300);
  for(const k of ["x-rest","x-cut"]){ const before=await px(k,"day"); const fr=[]; for(const T of [0,40,90,140]){ await pg.evaluate(async([T])=>{await window.__mine("day");document.body.offsetWidth;for(const a of document.getAnimations()){a.pause();a.currentTime=T}},[T]); fr.push(T+"ms "+await px(k,"day")); await pg.evaluate(async()=>{document.getAnimations().forEach(a=>a.finish());await window.__mine("week");}); await pg.waitForTimeout(300);} say(`painted ${k}`,"\n   before "+before+"\n   "+fr.join("\n   ")); }
 }finally{await ctx.close()} } }finally{await b.close();srv.close()}
