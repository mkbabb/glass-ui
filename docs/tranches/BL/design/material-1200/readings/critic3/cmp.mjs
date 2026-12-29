import fs from "node:fs"; const L=(l)=>JSON.parse(fs.readFileSync(new URL(`./${l}-chromium.json`,import.meta.url)));
const c=L("cure"),b=L("base"); const k=(r)=>[r.motion,r.theme,r.ground,r.scene,r.n,r.state].join("|"); const B=new Map(b.rows.map(r=>[k(r),r])); let n=0; const by={};
for(const r of c.rows){ if(r.out)continue; const q=B.get(k(r)); if(q&&q.low>=4.5&&r.low<4.5){n++; const s=`${r.theme} ${r.ground} ${r.scene} ${r.n} ${r.state}`; by[s]=`${q.low} -> ${r.low} ${r.motion}`;} }
console.log("passed on the base, fails on the cure:",n); for(const s in by) console.log(s,by[s]);
const kk=(s)=>[s.motion,s.theme,s.ground,s.k,s.s].join("|"); const S=new Map(b.stand.map(s=>[kk(s),s])); let o=0; const seen={};
for(const s of c.stand){const q=S.get(kk(s)); if(!s.ok&&q?.ok&&s.motion==="reduce"&&!s.k.startsWith("popover")){o++; console.log("order lost",s.theme,s.ground,s.k,s.s,"base",q.p,q.q,"cure",s.p,s.q,s.ph,s.qh);}} console.log("order lost",o, "cure bad", c.stand.filter(s=>!s.ok&&!s.k.startsWith("popover")).length, "base bad", b.stand.filter(s=>!s.ok&&!s.k.startsWith("popover")).length);
for(const l of [b,c]) console.log(l.rows.filter(r=>r.scene.startsWith("opaquemenu")&&r.ground==="paper"&&r.theme==="dark"&&r.state==="highlighted"&&r.motion==="reduce").map(r=>r.n+" "+r.low+" a"+r.a).join(", "));
