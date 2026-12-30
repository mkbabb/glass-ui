#!/usr/bin/env bash
# g16-16.sh: the size of a page that loads the dock (the measure's m8/g16fix fixture), gzip 6, over trees/t16's src. The method of
# the measure's m15m/g16fix15m.sh, whose own figure for ff630cb33 is 113,325 B.
set -euo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; T="$P/trees/t16"; H=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/harness; G=~/.claude/guard/guarded
(cd "$T" && $G --timeout 25 -- node node_modules/vite/bin/vite.js build --emptyOutDir) > "$P/readings/logs/g16-build.txt" 2>&1
(cd "$H/m8/g16fix" && GLASS_DIST="$T/dist" FIX_OUT="$T/fixture-dist" $G --timeout 15 -- node /Users/mkbabb/Programming/glass-ui/node_modules/vite/bin/vite.js build --config vite.config.mjs) > "$P/readings/logs/g16-fix.txt" 2>&1
node -e 'const fs=require("fs"),z=require("zlib"),p=require("path");let n=0,r=0,g=0;(function w(d){for(const f of fs.readdirSync(d)){const q=p.join(d,f);fs.statSync(q).isDirectory()?w(q):q.endsWith(".js")&&(n++,r+=fs.statSync(q).size,g+=z.gzipSync(fs.readFileSync(q),{level:6}).length)}})(process.argv[1]);console.log(JSON.stringify({files:n,raw:r,gzip6:g}))' "$T/fixture-dist" | tee "$P/readings/logs/g16.json"
