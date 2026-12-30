import { createRequire } from "node:module";
import { serve } from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200/tools/serve.mjs";
const D="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200", X=D+"/trees/x";
const require=createRequire(D+"/trees/t/package.json"); const pw=require("playwright"),{PNG}=require("pngjs");
const [label,engine]=process.argv.slice(2); const srv=await serve(`${D}/trees/dist-${label}`); const b=await pw[engine].launch(); let bad=0,n=0;
const lin=(c)=>((c/=255)<=0.04045?c/12.92:((c+0.055)/1.055)**2.4), lum=([r,g,b])=>0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b), cr=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return+((x+0.05)/(y+0.05)).toFixed(1)};
try{ for(const scheme of ["light","dark"]) for(const rm of ["no-preference","reduce"]){
 const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:2,colorScheme:scheme,reducedMotion:rm}); try{
  const pg=await ctx.newPage(); pg.setDefaultTimeout(15000); await pg.goto(`http://127.0.0.1:${srv.address().port}/?scheme=${scheme}`); await pg.waitForFunction(()=>window.__ready); await pg.waitForTimeout(400);
  const px=async(k,t)=>{const l=pg.locator(`[data-s="y-${k}"] [data-t="${t}"]`); await l.evaluate(e=>e.scrollIntoView({block:"center",behavior:"instant"})); await pg.waitForTimeout(50); const r=await l.boundingBox(); const x=Math.floor(r.x)-6,y=Math.floor(r.y)-6; const p=PNG.sync.read(await pg.screenshot({clip:{x,y,width:Math.ceil(r.width)+12,height:Math.ceil(r.height)+12}})); return [-3,-1,-.5,0,.5,1,1.5,2,2.5,3.5].map(d=>{const i=(Math.round((r.y+r.height/2-y)*2)*p.width+Math.floor((r.x+d-x)*2+.01))*4;return[...p.data.slice(i,i+3)]})};
  const say=(k,ok,v)=>{n++; if(!ok)bad++; console.log(ok?"ok  ":"FAIL",engine,scheme,rm,k,v)};
  const con=(p)=>p.slice(1).map(c=>cr(c,p[0])).join(" ");
  if(rm==="no-preference") for(const k of ["plain","rest","multi","off","offrest","bare","tone"]) { const p=await px(k,"week"); say("still "+k,p.slice(1).filter(c=>cr(c,p[0])>=3).length>=(/^off/.test(k)?0:4),con(p)); }
  const step=async(name,k,t,go,back,at=[0,60,100])=>{ const was=await px(k,t), run=[]; for(const T of at){ await pg.evaluate(async([go,T])=>{await (0,eval)(go);void document.body.offsetWidth;for(const a of document.getAnimations()){a.pause();a.currentTime=T}},[go,T]); run.push(await px(k,t)); await pg.evaluate(async(back)=>{document.getAnimations().forEach(a=>a.finish());await (0,eval)(back)},back); await pg.waitForTimeout(350);} await pg.evaluate((g)=>(0,eval)(g),go); await pg.waitForTimeout(350); const end=await px(k,t); await pg.evaluate((g)=>(0,eval)(g),back); await pg.waitForTimeout(350);
   const d=(a,c)=>Math.max(...a.map((v,i)=>Math.max(...v.map((w,j)=>Math.abs(w-c[i][j]))))); const j=d(was,run[0]); say(`${name} ${t}`, j<=8 && d(was,end)>20, `jump at 0: ${j}; whole ${d(was,end)}; way ${run.map(r=>d(was,r))}` + (j>8?`\n was ${was.join("|")}\n 0ms ${run[0].join("|")}\n end ${end.join("|")}`:"")); };
  for(const k of ["plain","rest","off","offrest","bare","ownt","tone"]) for(const t of ["day","week"]) await step(`pick ${k}`,k,t,`__y("${k}","day")`,`__y("${k}","week")`);
  await step("pick multi","multi","day",`__y("multi",["week","day"])`,`__y("multi",["week"])`);
  for(const k of ["bad","badrest"]) for(const t of ["week","day"]) if(!(k==="badrest"&&t==="day")) { await step(`invalid ${k}`,k,t,"__yb(true)","__yb(false)"); }
  await pg.evaluate(()=>__yb(true)); await pg.waitForTimeout(300); for(const k of ["bad","badrest"]) for(const t of ["week","day"]) await step(`pick in invalid ${k}`,k,t,`__y("${k}","day")`,`__y("${k}","week")`);
  await pg.evaluate(()=>__yb(false)); await step("tone","tone","week",`__yt("oklch(0.6 0.15 250)")`,`__yt("oklch(0.5 0.2 25)")`);
  // reversal
  const rev=await pg.evaluate(async()=>{const e=document.querySelector('[data-s="y-rest"] [data-t="day"]'),o=()=>+getComputedStyle(e,"::before").opacity,w=(ms)=>new Promise(r=>setTimeout(r,ms));await __y("rest","day");o();await w(60);const a=o();await __y("rest","week");const c=o();await w(400);return[a,c,o()]}); say("reversal",Math.abs(rev[0]-rev[1])<.2&&rev[2]===0,rev);
  if(rm==="no-preference"){ await pg.locator('[data-s="y-plain"] [data-t="week"]').focus(); await pg.keyboard.press("ArrowRight"); await pg.keyboard.press("ArrowLeft"); await pg.waitForTimeout(400); for(const k of ["y-plain","y-rest"]) { const l=pg.locator(`[data-s="${k}"]`); await l.screenshot({path:`${X}/${label}-${engine}-${scheme}-${k}.png`}); } }
 }finally{await ctx.close()} } }finally{await b.close();srv.close()}
console.log(bad?"FAIL":"PASS",label,engine,n-bad+"/"+n);
