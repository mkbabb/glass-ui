#!/bin/bash
# The library build of the cure (trees/a) against the tag's (trees/m), JS and CSS, plain and gzipped.
set -e
F=$(cd "$(dirname "$0")/.." && pwd); [ "$(git -C "$F/trees/m" rev-parse --show-toplevel)" = "$F/trees/m" ]
git -C "$F/trees/m" checkout -q --detach e498233
for t in m a; do (cd "$F/trees/$t" && ~/.claude/guard/guarded --timeout 20 -- node_modules/.bin/vite build --logLevel error >/dev/null 2>&1
python3 - "$t" <<'P'
import gzip,pathlib,sys
for x in ("js","css"):
    b=[p.read_bytes() for p in sorted(pathlib.Path("dist").rglob("*."+x))]; print(sys.argv[1],x,sum(map(len,b)),sum(len(gzip.compress(y,mtime=0)) for y in b))
P
); done
