#!/usr/bin/env bash
# bytes.sh: the dock's shipped size at each of rc.5's dock rows, in trees/d1 on a branch
# `bytes` cut from the base (24cb192d1 without docs/). From rc.4 each state is reached by
# applying the release branch's own diff (docs/ left out), so each row's figure is the
# step from the state before it, other rows that landed between included and named.
# Then the stack (the three sibling cures) and this lane's cure. Each state: the library
# build (guarded), size.mjs, and npm pack --dry-run (scripts off). The tree returns to
# master at the end.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
R=/Users/mkbabb/Programming/.glass-release-1120
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not clean"; exit 1; }
OUT="$D/readings/r1/bytes.tsv"
printf 'state\tjs_raw\tjs_gz\tmin_raw\tmin_gz\tcss_raw\tcss_gz\tcss_files\tpack_size\tpack_unpacked\n' > "$OUT"
measure() {
  local label="$1"
  ( cd "$T" && ~/.claude/guard/guarded --timeout 15 -- node node_modules/vite/bin/vite.js build --logLevel error > "$D/readings/r1/bytes-build-$label.log" 2>&1 )
  local line pack
  line=$(cd "$T" && node "$D/tools/r1/size.mjs" "$T/dist" "$label")
  pack=$(cd "$T" && npm pack --dry-run --json --ignore-scripts 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s)[0];console.log(j.size+"\t"+j.unpackedSize)})')
  printf '%s\t%s\n' "$line" "$pack" | tee -a "$OUT"
}
BASE=$(git -C "$T" rev-list --max-parents=0 master)
BACK=$(git -C "$T" rev-parse --abbrev-ref HEAD)
git -C "$T" checkout -q -B bytes "$BASE"
cur=24cb192d1
step() { # step <release-sha> <label>
  git -C "$R" diff --binary "$cur" "$1" -- . ':(exclude)docs' | git -C "$T" apply --index
  git -C "$T" -c user.name=lane -c user.email=lane@local commit -q --allow-empty -m "state $2 ($1)"
  cur="$1"; measure "$2"
}
step v11.2.0-rc.4 rc4
step a763218bb gm12-fade
step a3201a55f m26-capsule
step 90cb12268 touch-press
step bd36094db run-mark
step 24cb192d1 rc5
git -C "$T" checkout -q stack; measure stack
git -C "$T" checkout -q master; measure cure
git -C "$T" checkout -q "$BACK"
git -C "$T" log -1 --format='back on %h %s'
