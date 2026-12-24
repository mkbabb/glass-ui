#!/usr/bin/env bash
# lib.sh <ref> <label>: the package built at <ref>, its size and its written surface kept in readings/.
# Run under the guard: ~/.claude/guard/guarded --timeout 30 -- tools/lib.sh cure cure
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
git -C "$T" checkout -q "$1"
( cd "$T" && node node_modules/vite/bin/vite.js build --logLevel warn ) > "$S/readings/.lib-$2.log" 2>&1 || { tail -40 "$S/readings/.lib-$2.log"; exit 1; }
python3 - "$T/dist" "$S/readings/dist-$2.txt" <<'PY'
import gzip,os,sys
d,o=sys.argv[1:]; rows=[]; tot={}
for r,_,fs in os.walk(d):
    for f in fs:
        p=os.path.join(r,f); b=open(p,'rb').read(); e=f.rsplit('.',1)[-1]; g=len(gzip.compress(b,9,mtime=0))
        t=tot.setdefault(e,[0,0,0]); t[0]+=1; t[1]+=len(b); t[2]+=g
        rows.append((os.path.relpath(p,d),len(b),g))
with open(o,'w') as w:
    for e,(n,a,g) in sorted(tot.items()): w.write(f"total .{e}\t{n} files\t{a}\t{g} gzip\n")
    for r in sorted(rows):
        if r[0].endswith(('.css','.js')): w.write("%s\t%d\t%d\n"%r)
PY
tail -5 "$S/readings/.lib-$2.log"; head -8 "$S/readings/dist-$2.txt"
