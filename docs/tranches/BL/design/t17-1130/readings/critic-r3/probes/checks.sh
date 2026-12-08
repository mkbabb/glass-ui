#!/usr/bin/env bash
# The round-3 critic's checks in trees/critic3: the cure's library and demo builds, the full
# suite, the typecheck; then the base's library and demo builds for the controls.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/critic3
O=$D/readings/critic-r3
R=/Users/mkbabb/Programming/glass-ui
GU=~/.claude/guard/guarded
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
cd "$T" || exit 1
log() { echo "$(date '+%Y-%m-%d %H:%M:%S') $*" >> "$O/log.txt"; }
DOCS="docs/audits/overfitting-audit.md docs/design/affordance-map.md docs/design/tunable-anim.md docs/tranches/BJ/addenda/2026-07-21-convergent-hardening/GATE-SEMANTIC-ROSTER-C20.json docs/tranches/BJ/addenda/2026-07-24-refinement/TERMINAL-ROSTER.md docs/tranches/BJ/coordination/glass-outbound-2026-08-08-easing-consumer-addenda.md docs/tranches/BJ/waves/BAND-FEEDBACK-MOTION.md docs/tranches/BK/execution/2026-08-03-row9-register/SEAT-BINDING.json"
git -C "$R" archive --format=tar 73a944ce8 -- $DOCS | tar -x -C "$T"
OUT=$D/trees/critic3-out; mkdir -p "$OUT"
for ref in ${REFS:-cure base}; do
  git -C "$T" checkout -q -f "$ref" || exit 1
  rm -rf -- "$T/dist" "$T/dist-demo"
  log "$ref $(git -C "$T" rev-parse --short HEAD)"
  "$GU" --timeout 20 -- npx vite build > "$O/lib-build-$ref.txt" 2>&1; log "$ref lib build exit $?"
  "$GU" --timeout 20 -- npx vite build --config demo/vite.demo-dist.config.ts > "$O/demo-build-$ref.txt" 2>&1; log "$ref demo build exit $?"
  if [ "$ref" = cure ]; then
    "$GU" --timeout 45 -- npx vitest run --maxWorkers=2 > "$O/vitest-full-cure.txt" 2>&1; log "cure vitest exit $?"
    "$GU" --light --timeout 15 -- npm run typecheck > "$O/typecheck-cure.txt" 2>&1; log "cure typecheck exit $?"
  else
    "$GU" --light --timeout 10 -- npx vitest run tests/gates/boot-graph.test.ts > "$O/boot-graph-$ref.txt" 2>&1; log "$ref boot-graph exit $?"
  fi
  rm -rf -- "$OUT/lib-$ref" "$OUT/demo-$ref"; mv "$T/dist" "$OUT/lib-$ref"; mv "$T/dist-demo" "$OUT/demo-$ref"
done
git -C "$T" checkout -q -f cure
log "checks done"
