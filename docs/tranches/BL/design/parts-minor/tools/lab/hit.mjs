import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/");
const pw = require("playwright");
const eng = process.argv[2] ?? "chromium";
const html = `<!doctype html><style>
body{margin:20px;font:16px/1.5 sans-serif}
.row{display:flex;gap:8px;overflow:auto;width:200px;height:24px;margin-bottom:60px}
.row>i{flex:0 0 180px;background:#eee}
button{all:unset;box-sizing:border-box;position:relative;width:20px;height:24px;flex:none;background:#8af}
.hit::after{content:"";position:absolute;inset-inline:min(0px,(100% - 44px)/2);inset-block:min(0px,(100% - 44px)/2)}
.cl{contain:layout}
.kid>b{position:absolute;inset:0;contain:layout}
.kid>b::after{content:"";position:absolute;inset-inline:min(0px,(100% - 44px)/2);inset-block:min(0px,(100% - 44px)/2)}
.base{display:flex;align-items:baseline}
.base button{display:inline-flex;width:auto;height:44px;align-items:center}
</style>
${["none","hit","hit cl","kid"].map((c,k)=>`<div class=row id=r${k}><i></i><button class="${c}">${c==="kid"?"<b></b>":""}</button></div>`).join("")}
${["none","hit cl","kid"].map((c,k)=>`<div class="base" id=b${k}><span>Label</span><button class="${c}">Go${c==="kid"?"<b></b>":""}</button></div>`).join("")}`;
const b = await pw[eng].launch();
try { const c = await b.newContext({viewport:{width:600,height:900}}); try { const p = await c.newPage(); await p.setContent(html);
 console.log(eng, JSON.stringify(await p.evaluate(()=>{const o={};
 for(let k=0;k<4;k++){const r=document.getElementById("r"+k);const sw=r.scrollWidth,sh=r.scrollHeight;const base=[sw,sh];r.style.overflow="visible";const b=r.querySelector("button");const q=b.getBoundingClientRect();const x=q.x+q.width/2,y=q.y+q.height/2;const hits=[[21,0],[-21,0],[0,21],[0,-21]].map(([a,c])=>document.elementFromPoint(x+a,y+c)?.closest("button")===b);r.style.overflow="auto";o[["none","hit","contain","kid"][k]]={sw,sh,cw:r.clientWidth,ch:r.clientHeight,hits};}
 for(let k=0;k<3;k++){const r=document.getElementById("b"+k);const s=r.firstElementChild.getBoundingClientRect(),q=r.lastElementChild.getBoundingClientRect();o["base"+k]=[s.top-q.top,r.offsetHeight];}
 return o;}),null,1)); } finally { await c.close(); } } finally { await b.close(); }
