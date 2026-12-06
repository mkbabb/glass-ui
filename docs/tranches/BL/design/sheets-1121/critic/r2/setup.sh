#!/usr/bin/env bash
# trees/k2: a git archive of release/11.2.0 as it stands, without top-level docs/, its own git
# root, node_modules linked. Branches: rel, one per row patch, three (cure-without-d15.patch),
# cure (cure.patch), seq3 (the three rows in turn), seq4 (seq3 + the stacked hand-over).
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/critic/r2/lib.sh
[ -e "$K" ] && { echo "$K exists" >&2; exit 1; }
HEAD=$(git -C "$REL" rev-parse release/11.2.0)
echo "$(date '+%F %T') release/11.2.0 $HEAD; ls-remote $(git -C "$REL" ls-remote origin refs/heads/release/11.2.0 | cut -f1); v11.2.0 tag: '$(git -C "$REL" ls-remote origin refs/tags/v11.2.0 | cut -f1)'"
mkdir -p "$K"
git -C "$REL" archive "$HEAD" -- . ':(exclude,top)docs' | tar -x -C "$K"
ln -s "$MAIN/node_modules" "$K/node_modules"
git -C "$K" init -q -b rel
[ "$(git -C "$K" rev-parse --show-toplevel)" = "$K" ]
printf 'node_modules\ndist\n' >> "$K/.git/info/exclude"
k "$K" add -A
k "$K" commit -q -m "release/11.2.0 at $HEAD"
echo "rel $(k "$K" rev-parse --short=12 'HEAD^{tree}')"
mk() {
  local name=$1; shift
  k "$K" checkout -q -f -B "$name" rel
  for p in "$@"; do
    if ! k "$K" apply --check "$REC/$p" 2>/dev/null; then echo "$name: $p does not apply"; k "$K" checkout -q -f rel; return; fi
    k "$K" apply "$REC/$p"
  done
  k "$K" add -A
  k "$K" commit -q -m "$name"
  echo "$name $(k "$K" rev-parse --short=12 "$name^{tree}")"
}
mk wheel rows/sheet-wheel.patch
mk armed rows/armed-ctx.patch
mk offscrim rows/off-scrim.patch
mk handover rows/d15-handover.patch
mk three cure-without-d15.patch
mk seq3 rows/sheet-wheel.patch rows/armed-ctx.patch rows/off-scrim.patch
mk seq4 rows/sheet-wheel.patch rows/armed-ctx.patch rows/off-scrim.patch rows/d15-handover-stacked.patch
mk cure cure.patch
mk hand-armed rows/armed-ctx.patch rows/d15-handover.patch
mk r1armed rows/r1/armed-ctx.patch
k "$K" checkout -q -f rel
k "$K" status --short | head -3
du -sh "$K" | cut -f1
