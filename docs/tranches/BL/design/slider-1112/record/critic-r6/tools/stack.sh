#!/usr/bin/env bash
# stack.sh: the round-6 critic's apply checks. Each order on a scratch index seeded from a
# critic tree's `base` (an archive of the head without docs/), with git apply --cached, so
# no working tree and no release checkout is touched. Writes record/critic-r6/stack.txt.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
D=$GU/docs/tranches/BL/design/slider-1112
DS=$GU/docs/tranches/BL/design
P=$D/patches PP=$DS/ports-1112/patches
T20=$D/trees/crit6-20 T12=$D/trees/crit6-12
for t in "$T20" "$T12"; do [ -d "$t/.git" ] && [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ] || { echo "refused $t"; exit 9; }; done
S=${SCRATCH:?set SCRATCH}
OUT=$D/record/critic-r6/stack.txt
: > "$OUT"
say() { echo "$*" >> "$OUT"; }
seed() { export GIT_INDEX_FILE=$S/idx-$1; git -C "$2" read-tree base; }
done_() { unset GIT_INDEX_FILE; }
try() { # tree patch label
  local msg
  if git -C "$1" apply --cached --check "$2" 2>/dev/null; then git -C "$1" apply --cached "$2"; say "  $3: applies"; return 0; fi
  msg=$(git -C "$1" apply --cached --check "$2" 2>&1 | head -2 | sed 's/^/      /' || true)
  cp "$GIT_INDEX_FILE" "$GIT_INDEX_FILE.pre"
  if git -C "$1" apply --cached -3 "$2" >/dev/null 2>&1; then
    if git -C "$1" ls-files -u | grep -q .; then say "  $3: -3 LEAVES CONFLICTS"; else say "  $3: applies with -3, clean"; fi
  else cp "$GIT_INDEX_FILE.pre" "$GIT_INDEX_FILE"; say "  $3: DOES NOT APPLY"; say "$msg"; fi
}
mine20="149-touch-intent 219-no-carriers-disabled-press M-15-touch-target"
mine12="149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press"
say "release/11.2.0 $(git -C /Users/mkbabb/Programming/.glass-release-1112 rev-parse --short release/11.2.0), release/11.1.2 $(git -C /Users/mkbabb/Programming/.glass-release-1112 rev-parse --short release/11.1.2), read $(date '+%F %T')"
for f in $P/*.patch; do say "  $(shasum -a 256 "$f" | cut -c1-8) $(basename "$f")"; done
say "== 11.2.0 in order"; seed a "$T20"; for m in $mine20; do try "$T20" "$P/$m.1120.patch" "$m"; done
[ "$(git -C "$T20" write-tree)" = "$(git -C "$T20" rev-parse cure^{tree})" ] && say "  = the critic's cure tree" || say "  DIFFERS from the critic's cure tree"; done_
say "== 11.2.0 each alone"; for m in $mine20; do seed x "$T20"; try "$T20" "$P/$m.1120.patch" "$m alone"; done_; done
say "== 11.2.0: M-15 over 149 alone"; seed b "$T20"; try "$T20" "$P/149-touch-intent.1120.patch" 149; try "$T20" "$P/M-15-touch-target.1120.patch" M-15; done_
say "== 11.2.0: the landed three reverse"; seed c "$T20"
for m in 150-held-fill-shape 148-thumb-first-frame 152-cross-axis-floor-and-chip; do git -C "$T20" apply --cached -R "$P/$m.1120.patch" 2>/dev/null && say "  $m reverses" || say "  $m DOES NOT REVERSE"; done; done_
say "== 11.1.x bare, in order"; seed d "$T12"; for m in $mine12; do try "$T12" "$P/$m.1112.patch" "$m"; done
[ "$(git -C "$T12" write-tree)" = "$(git -C "$T12" rev-parse cure^{tree})" ] && say "  = the critic's cure tree" || say "  DIFFERS from the critic's cure tree"; done_
say "== 11.1.x each alone"; for m in $mine12; do seed y "$T12"; try "$T12" "$P/$m.1112.patch" "$m alone"; done_; done
say "== 11.1.x: 219 over 149 alone"; seed z "$T12"; try "$T12" "$P/149-touch-intent.1112.patch" 149; try "$T12" "$P/219-no-carriers-disabled-press.1112.patch" 219; done_
say "== 11.1.x over ports' 11.1.x order"
seed e "$T12"
for p in 44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer; do try "$T12" "$PP/$p.patch" "ports $p"; done
for m in 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112; do try "$T12" "$P/$m.patch" "$m"; done; done_
pair() { # label tree rel other...
  local label=$1 tree=$2 rel=$3; shift 3
  local list; list=$([ "$rel" = 1120 ] && echo "$mine20" || echo "$mine12")
  say "== $label: [$(for o in "$@"; do printf '%s ' "${o#$DS/}"; done)] then this lane"
  seed f "$tree"; for o in "$@"; do try "$tree" "$o" "${o#$DS/}"; done; for m in $list; do try "$tree" "$P/$m.$rel.patch" "$m"; done; done_
  say "== $label: this lane then [$(for o in "$@"; do printf '%s ' "${o#$DS/}"; done)]"
  seed g "$tree"; for m in $list; do try "$tree" "$P/$m.$rel.patch" "$m"; done; for o in "$@"; do try "$tree" "$o" "${o#$DS/}"; done; done_
}
pair 11.2.0 "$T20" 1120 "$DS/sheet-rows/cure.patch"
pair 11.2.0 "$T20" 1120 "$DS/sheet-rows/rows/mb-08.patch" "$DS/sheet-rows/rows/r203.over-mb-08.patch"
pair 11.2.0 "$T20" 1120 "$DS/surfaces-1112/r203.patch" "$DS/sheet-rows/rows/mb-08.over-r203.patch"
pair 11.2.0 "$T20" 1120 "$DS/surfaces-1112/r167.patch" "$DS/surfaces-1112/r203.patch" "$DS/surfaces-1112/lf2.patch"
pair 11.2.0 "$T20" 1120 $(for r in 85 67 65 71 68 203 167 218 86; do echo "$DS/surfaces-1112/r$r.patch"; done)
pair 11.2.0 "$T20" 1120 "$DS/dock-rail/cure.patch"
pair 11.2.0 "$T20" 1120 "$DS/dock-rail/rows/GM-12.patch"
pair 11.2.0 "$T20" 1120 $(for r in 124 127a 127c 127d-test 209; do echo "$DS/blob-1112/row-$r.patch"; done)
pair 11.1.x "$T12" 1112 "$DS/surfaces-1112/lf2.patch"
pair 11.1.x "$T12" 1112 "$DS/phone-register/cure.patch"
echo "wrote $OUT"
