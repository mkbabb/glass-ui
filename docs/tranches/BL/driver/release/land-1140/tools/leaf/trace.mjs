import fs from "node:fs"; import path from "node:path";
const T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/t";
const res=(from,s)=>{let p=s.startsWith("@glass/")?path.join(T,"src",s.slice(7)):s.startsWith(".")?path.resolve(path.dirname(from),s):s.startsWith("@demo/")?path.join(T,"demo",s.slice(6)):null;if(!p)return null;p=p.split("?")[0];for(const e of ["",".ts",".vue",".mts","/index.ts"]){const q=p+e;if(fs.existsSync(q)&&fs.statSync(q).isFile())return q;}return null;};
const seen=new Map([[path.join(T,"demo/main.ts"),null]]);const q=[...seen.keys()];
while(q.length){const f=q.shift();const s=fs.readFileSync(f,"utf8");for(const m of s.matchAll(/^\s*(?:import|export)\s+(?!type\b)(?:[^"';]*?from\s+)?["']([^"']+)["']/gms)){const r=res(f,m[1]);if(m[1].includes("value.js"))console.log("VALUE",m[1],"in",f.replace(T,""));if(r&&!seen.has(r)){seen.set(r,f);q.push(r);}}}
for(const t of process.argv.slice(2)){let f=path.join(T,t);if(!seen.has(f)){console.log(t,"not statically reached");continue;}const c=[];while(f){c.push(f.replace(T,""));f=seen.get(f);}console.log(c.join("\n   <- "));}
