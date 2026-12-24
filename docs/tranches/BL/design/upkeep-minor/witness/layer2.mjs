// layer under Reduce Motion; an open dialog's re-open while closing; focusability and hit-test of a shut one; a popover in a transformed parent
import { launch, serve, build, eng, sleep } from "./lib.mjs"; import path from "node:path";
const HERE=path.dirname(new URL(import.meta.url).pathname); const s=await serve(`${HERE}/../trees/out-${build}/w`); const b=await launch();
try{ for (const rm of ["no-preference","reduce"]){ const c=await b.newContext({viewport:{width:1000,height:800},reducedMotion:rm}); const p=await c.newPage(); await p.goto(`http://127.0.0.1:${s.address().port}/?t=light&s=layer`); await sleep(600);
 const r=await p.evaluate(async()=>{const out={};const f=()=>new Promise(r=>requestAnimationFrame(r));const pop=document.querySelector("#pop"),dlg=document.querySelector("#dlg");
  const st=e=>{const k=getComputedStyle(e),q=e.getBoundingClientRect();return `${k.display}/${k.visibility}/${k.position}/z${k.zIndex}/o${(+k.opacity).toFixed(2)}/s${k.scale} ${q.x|0},${q.y|0} ${q.width|0}x${q.height|0}`};
  out.shut0=[st(pop),st(dlg)]; out.scrollBefore=[document.documentElement.scrollWidth,document.documentElement.scrollHeight];
  const run=async(e,open)=>{const t=performance.now();const a=[];open?(e.matches("dialog")?e.showModal():e.showPopover()):(e.matches("dialog")?e.close():e.hidePopover());while(performance.now()-t<600){const k=getComputedStyle(e);a.push([Math.round(performance.now()-t),+(+k.opacity).toFixed(2),k.scale,k.visibility,k.display]);await f()}return a.filter((x,i)=>i%6===0||i===a.length-1).map(x=>x.join(" "))};
  out.dlgOpen=await run(dlg,1); out.dlgOpenState=st(dlg); out.dlgClose=await run(dlg,0); out.dlgShut=st(dlg);
  out.popOpen=await run(pop,1); out.popClose=await run(pop,0);
  // non modal
  dlg.show(); await new Promise(r=>setTimeout(r,500)); out.nonModalOpen=st(dlg); dlg.close(); await f(); out.nonModalClosing=st(dlg); await new Promise(r=>setTimeout(r,500));
  // moved popover in a transformed host
  const h=document.createElement("div");h.style.cssText="transform:translate(200px,200px);width:50px;height:50px;overflow:hidden";document.body.append(h);h.append(pop);pop.showPopover();await new Promise(r=>setTimeout(r,500));out.hostOpen=st(pop);pop.hidePopover();await f();out.hostClosing=st(pop);return out});
 console.log(eng,build,rm,JSON.stringify(r,null,1)); await c.close();}
}finally{await b.close();s.close();}
