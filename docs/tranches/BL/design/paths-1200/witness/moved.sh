#!/bin/bash
# Two source files moved in a scratch commit: which files of dist change. moved.sh [name for its readings]
set -euo pipefail; S="${1:+-$1}"
T="$(cd "$(dirname "$0")/../trees/t" && pwd)"; O="$(cd "$(dirname "$0")/../readings" && pwd)"; G="$HOME/.claude/guard/guarded"; g() { git -C "$T" "$@"; }
cd "$T"; [ -z "$(g status --porcelain)" ] || { echo "the tree has uncommitted work"; exit 2; }
AT="$(g rev-parse --abbrev-ref HEAD)"
sums() { (cd "$T/dist" && /usr/bin/find . -type f | LC_ALL=C sort | xargs shasum -a 256); }
"$G" --timeout 12 -- npx vite build > /dev/null 2>&1; sums > "$O/moved$S-before.txt"
g switch -q -c scratch-move; trap 'g switch -q -f "$AT"; g branch -q -D scratch-move' EXIT
mkdir -p src/components/pager-dots/rail src/composables/dom/touch
g mv src/components/pager-dots/PagerDots.vue src/components/pager-dots/rail/PagerDots.vue; g mv src/composables/dom/useTouchGate.ts src/composables/dom/touch/useTouchGate.ts
sed -i '' -E 's#"\.\./(_shared|tooltip|deck)#"../../\1#; s#"\./worm"#"../worm"#' src/components/pager-dots/rail/PagerDots.vue; sed -i '' 's#"\./PagerDots.vue"#"./rail/PagerDots.vue"#' src/components/pager-dots/index.ts
sed -i '' 's#"\.\./reactive#"../../reactive#' src/composables/dom/touch/useTouchGate.ts; sed -i '' 's#"\./useTouchGate"#"./touch/useTouchGate"#' src/composables/dom/index.ts
g add -A; g -c user.name=lane -c user.email=lane@localhost commit -q -m "two files moved"
"$G" --timeout 12 -- npx vite build > "$T/../moved.log" 2>&1 || { tail -20 "$T/../moved.log"; exit 1; }
sums > "$O/moved$S-after.txt"; diff "$O/moved$S-before.txt" "$O/moved$S-after.txt" | sed -nE 's/^([<>]) [0-9a-f]{64}  (.*)/\1 \2/p' | tee "$O/moved$S.txt" || true
echo "$(grep -cv '\.d\.ts$' "$O/moved$S.txt" || true) of the changed lines are not declarations"
