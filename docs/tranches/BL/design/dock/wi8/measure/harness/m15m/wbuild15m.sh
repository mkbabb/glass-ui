#!/usr/bin/env bash
# wbuild15m.sh: MEASURE-15 part M (m14/wbuild14.sh with m15m/plant15mm.py and its logs in logs/m15m). wbuild14.sh <label> [plant]: MEASURE-14 part H.4. The invitation-form page's m14 variant (m14/wpage: `mount=false` mounts a
# GlassDock with :collapse="false") laid beside the tree as <tree>/wpage14 and built over its src into the one reused
# directory wdist-plant13 (its build empties it), with m15m/plant15mm.py's <plant> applied before and reverted after, the
# tree checked equal to its ref, and the build's stamp written (plant14.txt: BUILT <label>). Log: logs/m15m/build.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; log="$H/../logs/m15m/build.log"; LAB="$1"; PL="${2:-}"
mkdir -p "$T/wpage14/mounts"; cp "$H/m14/wpage/index.html" "$H/m14/wpage/main.ts" "$H/m14/wpage/vite.page.config.ts" "$T/wpage14/"; cp "$H/m14/wpage/mounts/w.vue" "$T/wpage14/mounts/"
[ -n "$PL" ] && { python3 -I "$H/m15m/plant15mm.py" "$T" "$PL" apply >> "$log" 2>&1 || exit 2; }
(cd "$T" && PAGE_OUT=wdist-plant13 ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config wpage14/vite.page.config.ts --logLevel warn >> "$log" 2>&1); rc=$?
[ -n "$PL" ] && python3 -I "$H/m15m/plant15mm.py" "$T" "$PL" revert >> "$log" 2>&1
CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" >> "$log" 2>&1 || { echo "TREE NOT CLEAN" | tee -a "$log"; exit 3; }
[ $rc = 0 ] && echo "BUILT $LAB $(date +%s)" > "$T/wdist-plant13/plant14.txt"; echo "-- wbuild14 $LAB ${PL:+($PL) }rc=$rc" >> "$log"; exit $rc
