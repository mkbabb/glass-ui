#!/usr/bin/env bash
# g16fix15m.sh: MEASURE-15 part M (m13m/g16fix13m.sh with its logs in logs/m15m). g16fix13m.sh <tree> <ref> <tag>: MEASURE-13 part M. pm/g16fix.sh's G-16 read on a tree already laid at <ref> (the one
# tree .s13-tree for the tip, .m13-1131 for v11.3.1), with no tree removed: the tree's src/ is checked equal to <ref>
# (pm/clean.py), the library is built into <tree>/dist and the fixture (m8/g16fix/, unchanged since 89466c11f) into
# <tree>/fixture-dist, each emptied by its own build and left in place. Output: logs/m15m/g16-<tag>.json (the same
# fields as pm/g16fix.sh's: the fixture's JS, the entry, its closure and the union closure, gzip 6 and 9).
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m15m"; G=~/.claude/guard/guarded
T="$1"; REF="$2"; TAG="$3"; mkdir -p "$L"
CLEAN_REF="$REF" python3 -I "$H/pm/clean.py" "$T" > "$L/g16-$TAG.clean.txt" 2>&1 || { cat "$L/g16-$TAG.clean.txt"; exit 3; }
(cd "$T" && $G --timeout 25 -- node node_modules/vite/bin/vite.js build --emptyOutDir > "$L/g16-$TAG.build.log" 2>&1) || { echo "library build failed"; tail -20 "$L/g16-$TAG.build.log"; exit 1; }
FIX="$T/fixture-dist"
(cd "$H/m8/g16fix" && GLASS_DIST="$T/dist" FIX_OUT="$FIX" $G --timeout 15 -- node /Users/mkbabb/Programming/glass-ui/node_modules/vite/bin/vite.js build --config vite.config.mjs > "$L/g16-$TAG.fix.log" 2>&1) || { echo "fixture build failed"; tail -20 "$L/g16-$TAG.fix.log"; exit 1; }
node -e '
const fs=require("fs"),z=require("zlib"),path=require("path");
const [dir,fix,tag,ref]=process.argv.slice(1);
const gz=(b,l)=>z.gzipSync(b,{level:l}).length;
const closure=(entries)=>{const seen=new Set();const q=[...entries];while(q.length){const f=q.shift();if(seen.has(f))continue;seen.add(f);const s=fs.readFileSync(path.join(dir,f),"utf8");for(const m of s.matchAll(/(?:^|\n)\s*import\s*(?:[^"\x27;]*?from\s*)?["\x27](\.\/[^"\x27]+\.js)["\x27]/g))q.push(path.normalize(m[1]));}let raw=0,g6=0,g9=0;for(const f of seen){const b=fs.readFileSync(path.join(dir,f));raw+=b.length;g6+=gz(b,6);g9+=gz(b,9);}return{files:seen.size,bytes:raw,gzip6:g6,gzip9:g9};};
const e=fs.readFileSync(path.join(dir,"dock.js"));
const js=[];const walk=(d)=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p);else if(p.endsWith(".js"))js.push(p);}};walk(fix);
let fr=0,f6=0,f9=0;for(const p of js){const b=fs.readFileSync(p);fr+=b.length;f6+=gz(b,6);f9+=gz(b,9);}
console.log(JSON.stringify({tag,ref,fixture:{files:js.length,bytes:fr,gzip6:f6,gzip9:f9},entry:{bytes:e.length,gzip6:gz(e,6),gzip9:gz(e,9)},closure:closure(["dock.js"]),union:closure(["dock.js","dock-trigger.js","menu.js","select.js","popover.js","tooltip.js"])}));
' "$T/dist" "$FIX" "$TAG" "$REF" > "$L/g16-$TAG.json"
cat "$L/g16-$TAG.json"
