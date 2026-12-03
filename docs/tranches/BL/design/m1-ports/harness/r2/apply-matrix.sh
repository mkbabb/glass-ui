#!/usr/bin/env bash
# apply-matrix.sh <tree>: round 2 (BASE_REF names the base commit when the tree has no `base`
# branch). For each stack (other lanes' patches applied in order
# into a scratch index over the tree's base branch), runs `git apply --cached --check` for
# each row patch. Never touches the tree's worktree or HEAD; the scratch index is removed.
set -euo pipefail
T="$1"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-ports
AM=$BL/design/atlas-minor/rows
P=$BL/design/ports-1112/patches
DF=$BL/design/dock-frames/cure-release-11.1.2.patch
DR=$BL/design/dock-rail/cure.patch
PH=$BL/audit/phone-scroll/cure.patch
RL=$BL/design/repin-leave/cure-release-11.1.2.patch
M13=$BL/design/m1-asks/M-13.patch
M13X=$BL/design/m1-asks/M-13.over-M-10.patch
M14=$BL/design/m1-asks/M-14.patch
IDX=$(mktemp "${TMPDIR:-/tmp}/m1-idx.XXXXXX")
trap 'rm -f "$IDX"' EXIT
BASE=$(git -C "$T" rev-parse "${BASE_REF:-base}")
ROWS=(M-8 M-9 M-9.over-dock-frames M-10 M-10.over-dock-frames M-10.over-M-13 M-11 M-11-dialog M-12 M-12.over-ports-45 M-25)
# A stack's own patches may include a row of this lane (M-x) to read what follows it.
stack() {
  local label="$1"; shift
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$BASE"
  for s in "$@"; do
    [ -f "$s" ] || s="$M/$s.patch"
    if ! out=$(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$s" 2>&1); then
      echo "[$label] under: $(basename "$s") does not apply: $(echo "$out" | grep -m1 error)"; return 0
    fi
  done
  local line="[$label]"
  for r in "${ROWS[@]}"; do
    if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$M/$r.patch" >/dev/null 2>&1; then line+=" $r=ok"; else line+=" $r=no"; fi
  done
  echo "$line"
}
echo "base $(git -C "$T" log -1 --format="%h %s" "$BASE")"
for f in "$M"/M-*.patch "$DF" "$DR" "$PH" "$RL" "$M13" "$M13X" "$M14" "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/5-M-4.patch" "$AM/5-M-4.over-phone.patch" "$P/45-select-command-coarse-floor.patch" "$P/146-range-end-and-command-field-rings.patch" "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch"; do
  printf '  %s %s\n' "$(shasum -a 256 "$f" | cut -c1-8)" "${f#$BL/}"
done
# A chain applies each patch in turn and says where each one lands.
chain() {
  local label="$1"; shift
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$BASE"
  local line="[$label]"
  for s in "$@"; do
    local f="$s"; [ -f "$f" ] || f="$M/$s.patch"
    if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$f" >/dev/null 2>&1; then line+=" $(basename "$f" .patch)=ok"; else line+=" $(basename "$f" .patch)=no"; echo "$line"; return 0; fi
  done
  echo "$line"
}
stack base
chain "chain: the six rows, on release/11.2.0" M-8 M-9 M-10 M-11 M-12 M-25
chain "chain: phone, the stand-in, M-5, M-4 over phone, then every row" "$PH" "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-8 M-9 M-10 M-11 M-11-dialog M-12 M-25
chain "chain: the six rows, then the stand-in, M-5, M-4 and M-11's Dialog half" M-8 M-9 M-10 M-11 M-12 M-25 "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/5-M-4.patch" M-11-dialog
chain "chain: dock-frames, dock-rail, the rows with the dock over-cuts, the asks" "$DF" "$DR" M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25 "$M13X" "$M14"
chain "chain: ports 45, 54, 57, then the rows with M-12 over 45" "$P/45-select-command-coarse-floor.patch" "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch" M-8 M-9 M-10 M-11 M-12.over-ports-45 M-25
chain "chain: the other order of the asks, M-13 then M-10 over it" "$M13" M-10.over-M-13 "$M14"
stack "atlas-minor M-5, M-4 (with the stand-in)" "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/5-M-4.patch"
stack "atlas-minor M-5, M-4, then M-11" "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/5-M-4.patch" M-11
stack "M-11, then atlas-minor M-5, M-4" M-11 "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/5-M-4.patch"
stack "phone" "$PH"
stack "phone, M-5, M-4 over phone" "$PH" "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch"
stack "phone, M-5, M-4 over phone, M-11" "$PH" "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-11
stack "dock-frames" "$DF"
stack "dock-frames, M-9 over it" "$DF" M-9.over-dock-frames
stack "dock-frames, dock-rail" "$DF" "$DR"
stack "dock-frames, dock-rail, M-9 and M-10 over dock-frames" "$DF" "$DR" M-9.over-dock-frames M-10.over-dock-frames
stack "dock-frames, phone, repin-leave" "$DF" "$PH" "$RL"
stack "repin-leave" "$RL"
stack "M-13" "$M13"
stack "M-10, M-13 over M-10, M-14" M-10 "$M13X" "$M14"
stack "dock-frames, dock-rail, M-9 and M-10 over dock-frames, M-13 over M-10, M-14" "$DF" "$DR" M-9.over-dock-frames M-10.over-dock-frames "$M13X" "$M14"
stack "ports 45" "$P/45-select-command-coarse-floor.patch"
stack "ports 146" "$P/146-range-end-and-command-field-rings.patch"
stack "ports 54, 57" "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch"
stack "M-12 over 45, then ports 146" "$P/45-select-command-coarse-floor.patch" M-12.over-ports-45 "$P/146-range-end-and-command-field-rings.patch"
