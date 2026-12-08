#!/usr/bin/env bash
# checks.sh: round 3's checks on the 11.2.2 stack, one guarded run at a time, in trees/r1.
#   1. cure: the library build (kept in the tree as dist/, copied to tools/out/lib-1122-cure),
#      the demo build (dist-demo/ in the tree for boot-graph), the full suite with the eight
#      docs files CI checks out, the typecheck, and the packed size the bundle ratchet reads.
#   2. the library built on the stack and on round 2's rows carried to 11.2.2 (r3c), for
#      the browser witnesses, and their packed sizes.
#   3. the cure's unit witnesses run on the stack's sources and on r3c's.
# Each step's exit lands in readings/r3/log.txt.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
O=$D/readings/r3
R=/Users/mkbabb/Programming/glass-ui
GU=~/.claude/guard/guarded
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
mkdir -p "$O"
log() { echo "$(date '+%Y-%m-%d %H:%M:%S') $*" >> "$O/log.txt"; }
DOCS="docs/audits/overfitting-audit.md docs/design/affordance-map.md docs/design/tunable-anim.md docs/tranches/BJ/addenda/2026-07-21-convergent-hardening/GATE-SEMANTIC-ROSTER-C20.json docs/tranches/BJ/addenda/2026-07-24-refinement/TERMINAL-ROSTER.md docs/tranches/BJ/coordination/glass-outbound-2026-08-08-easing-consumer-addenda.md docs/tranches/BJ/waves/BAND-FEEDBACK-MOTION.md docs/tranches/BK/execution/2026-08-03-row9-register/SEAT-BINDING.json"
pack() { # name: the packed content's bytes and files, as the bundle ratchet counts them
  local S=$D/tools/out/pack-$1; mkdir -p "$S"; rm -f -- "$S"/*.tgz
  ( cd "$T" && npm pack --ignore-scripts --json --silent --pack-destination "$S" > "$S/pack.json" ) || { log "pack $1 failed"; return; }
  local bytes files
  bytes=$(tar -xOzf "$S"/*.tgz | wc -c | tr -d ' ')
  files=$(python3 -c "import json,sys;print(len(json.load(open(sys.argv[1]))[0]['files']))" "$S/pack.json")
  echo "$1 $(git -C "$T" rev-parse --short HEAD) datum $(tr -d '\n' < "$T/.bundle-ratchet") unpacked $bytes files $files" >> "$O/ratchet.txt"
  rm -f -- "$S"/*.tgz
}
STEPS=${STEPS:-cure stack r3c witness}
for step in $STEPS; do case $step in
cure)
  [ -e "$T/dist-demo" ] && { log "a dist-demo is in the tree"; exit 1; }
  git -C "$T" checkout -q -f cure || exit 1
  log "cure $(git -C "$T" rev-parse --short HEAD)"
  git -C "$R" archive --format=tar release/11.2.2 -- $DOCS | tar -x -C "$T"
  ( cd "$T" && "$GU" --timeout 20 -- npx vite build ) > "$O/lib-build-cure.txt" 2>&1; log "cure lib build exit $?"
  rm -rf -- "$D/tools/out/lib-1122-cure"; cp -R "$T/dist" "$D/tools/out/lib-1122-cure"
  pack cure
  ( cd "$T" && "$GU" --timeout 20 -- npx vite build --config demo/vite.demo-dist.config.ts ) > "$O/demo-build-cure.txt" 2>&1; log "cure demo build exit $?"
  ( cd "$T" && "$GU" --timeout 45 -- npx vitest run --maxWorkers=2 ) > "$O/vitest-cure.txt" 2>&1; log "cure vitest exit $?"
  ( cd "$T" && "$GU" --light --timeout 15 -- npm run typecheck ) > "$O/typecheck-cure.txt" 2>&1; log "cure typecheck exit $?"
  mv "$T/dist-demo" "$D/tools/out/demo-1122-cure-suite"
  ;;
stack|r3c)
  ref=$step; [ $step = stack ] && ref=refs/tags/stack1122
  git -C "$T" checkout -q -f "$ref" || exit 1
  log "$step $(git -C "$T" rev-parse --short HEAD)"
  ( cd "$T" && "$GU" --timeout 20 -- npx vite build ) > "$O/lib-build-$step.txt" 2>&1; log "$step lib build exit $?"
  pack "$step"
  n=$step; [ $step = r3c ] && n=r2; rm -rf -- "$D/tools/out/lib-1122-$n"; mv "$T/dist" "$D/tools/out/lib-1122-$n"
  ;;
witness)
  W=$(git -C "$T" diff --name-only --diff-filter=A refs/tags/stack1122 cure -- tests | grep -v '\.browser\.test\.ts$' | tr '\n' ' ')
  for base in stack r3c; do
    ref=$base; [ $base = stack ] && ref=refs/tags/stack1122
    git -C "$T" checkout -q -f "$ref" || exit 1
    for f in $W; do mkdir -p "$(dirname "$T/$f")"; git -C "$T" show "cure:$f" > "$T/$f"; done
    ( cd "$T" && "$GU" --light --timeout 10 -- npx vitest run --maxWorkers=2 $W ) > "$O/witnesses-on-$base.txt" 2>&1; log "witnesses on $base exit $?"
    git -C "$T" checkout -q -f cure
    for f in $W; do git -C "$T" ls-files --error-unmatch "$f" >/dev/null 2>&1 || rm -f -- "${T:?}/${f:?}"; done
  done
  git -C "$T" checkout -q -f cure
  [ -e "$T/dist" ] || cp -R "$D/tools/out/lib-1122-cure" "$T/dist"
  ( cd "$T" && "$GU" --light --timeout 10 -- npx vitest run --maxWorkers=2 $W ) > "$O/witnesses-on-cure.txt" 2>&1; log "witnesses on cure exit $?"
  ;;
esac; done
git -C "$T" checkout -q -f cure
log "checks done: $STEPS"
