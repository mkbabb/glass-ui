#!/usr/bin/env bash
# MEASURE-10 H8 (RU-138, RU-137): ink9 on the tip's build in Chromium, each run holding the seat. Run 1 is the whole
# composition set at the build's own steps, taken in four page groups so a WebKit batch can take the seat between them,
# then merged into one log (m10-h8-ink1). Runs 2 and 3 read again the pages whose mark lies within 0.006 of 1.2 (one
# 8-bit level), for the median of three. Then nav and dials on the warm field at a dark current step of 8 and 9 %.
set -u; cd "$(dirname "$0")/../.."; G=~/.claude/guard/guarded; L=../logs
run() { local name="$1" mins="$2"; shift 2; echo "$(date '+%T') $name"; python3 m10/seat10.py $G --timeout "$mins" -- ./m10/at10.sh "$name.chromium" "$@"; local rc=$?; echo "$(date '+%T') $name rc=$rc"; [ $rc = 75 ] && { echo "guard REFUSED"; exit 75; }; return 0; }
merge() { # merge <tag> <part tags...>: the parts' cells in one log, the first part's header
  local tag="$1"; shift
  node -e '
const fs=require("fs"); const [out,...parts]=process.argv.slice(1);
const logs=parts.map(p=>JSON.parse(fs.readFileSync(`../logs/m9-ink-${p}.chromium.json`)));
const o={...logs[0], label: logs[0].label, parts, cells: logs.flatMap(l=>l.cells), summary: Object.fromEntries(logs.map((l,i)=>[parts[i], l.summary]))};
fs.writeFileSync(`../logs/m9-ink-${out}.chromium.json`, JSON.stringify(o));
console.log(`merged ${parts.length} parts into m9-ink-${out}: ${o.cells.length} cells`);' "$tag" "$@"
}
if [ ! -s $L/m9-ink-m10-h8-ink1.chromium.json ]; then
  i=0
  for g in nav,chrome,rail figure-tools,dials,canvas-tools transport,pager,corner-controls action-row,loose; do
    i=$((i+1)); [ -s $L/m9-ink-m10-h8-ink1-p$i.chromium.json ] || run h8-ink1-p$i 20 node m9/ink9.mjs 5591 m10-h8-ink1-p$i --engine chromium --pages "$g"
  done
  merge m10-h8-ink1 m10-h8-ink1-p1 m10-h8-ink1-p2 m10-h8-ink1-p3 m10-h8-ink1-p4
fi
near=$(node -e '
const o=JSON.parse(require("fs").readFileSync("../logs/m9-ink-m10-h8-ink1.chromium.json"));
const pages=new Set();
for (const c of o.cells) for (const m of (c.marks??[])) if (typeof m.mark==="number" && Math.abs(m.mark-1.2)<=0.006) pages.add(c.page);
console.log([...pages].join(","));')
echo "marks within 0.006 of 1.2 on: ${near:-none}"
if [ -n "$near" ]; then
  [ -s $L/m9-ink-m10-h8-ink2.chromium.json ] || run h8-ink2 20 node m9/ink9.mjs 5591 m10-h8-ink2 --engine chromium --pages "$near"
  [ -s $L/m9-ink-m10-h8-ink3.chromium.json ] || run h8-ink3 20 node m9/ink9.mjs 5591 m10-h8-ink3 --engine chromium --pages "$near"
fi
for st in 8 9; do [ -s $L/m9-ink-m10-h8-cstep$st.chromium.json ] || run h8-cstep$st 20 node m9/ink9.mjs 5591 m10-h8-cstep$st --engine chromium --pages nav,dials --grounds field --cstep $st; done
