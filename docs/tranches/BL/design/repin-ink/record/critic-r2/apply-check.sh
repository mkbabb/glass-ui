#!/usr/bin/env bash
# apply-check.sh <tree>: the round-2 critic's apply check, in a scratch index (no working
# file is touched). Each case starts from the tree's v11.1.1 commit; patches apply in
# order with `git apply --cached`; a refusal is retried with `--3way --cached`, which
# names the paths it leaves unmerged.
set -uo pipefail
T="$(cd "$1"; pwd)"; BASE=$(git -C "$T" rev-list --max-parents=0 HEAD)
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
MINE=$BL/design/repin-ink/cure.patch
pp() { case "$1" in
 colormix) echo $BL/design/colormix-crash/cure.patch;; ps-cure) echo $BL/audit/phone-scroll/cure.patch;;
 ps-scrim) echo $BL/audit/phone-scroll/scrim.patch;; overflow) echo $BL/design/overflow/cure.patch;;
 dock-frames) echo $BL/design/dock-frames/cure-11.1.2.patch;; carousel) echo $BL/design/carousel/cure.patch;;
 atlas-rows) echo $BL/design/atlas-rows-1112/cure.patch;; repin-leave) echo $BL/design/repin-leave/cure.patch;;
 specular) echo $BL/design/specular/cure.patch;; mine) echo $MINE;; esac; }
IDX=$(mktemp -t critic-idx); trap 'rm -f "$IDX" "$IDX.lock"' EXIT
try() {
  local label="$1"; shift; GIT_INDEX_FILE=$IDX git -C "$T" read-tree "$BASE"
  local n out
  for n in "$@"; do
    if ! out=$(GIT_INDEX_FILE=$IDX git -C "$T" apply --cached --whitespace=nowarn "$(pp $n)" 2>&1); then
      local refused=$(echo "$out" | grep -oE 'patch failed: [^:]+' | sed 's/patch failed: //' | sort -u | tr '\n' ' ')
      if out=$(GIT_INDEX_FILE=$IDX git -C "$T" apply --3way --cached --whitespace=nowarn "$(pp $n)" 2>&1); then
        echo "$label: $n refused at $refused; 3-way merged clean"; continue
      fi
      echo "$label: CONFLICT at $n: refused $refused; 3-way: $(echo "$out" | grep -iE 'conflict|error' | head -3 | tr '\n' ' ')"; return
    fi
  done
  echo "$label: ok"
}
try alone mine
for s in colormix ps-cure ps-scrim overflow dock-frames carousel atlas-rows repin-leave specular; do
  try "$s, then mine" $s mine; try "mine, then $s" mine $s
done
try "ps-cure, colormix, overflow, dock-frames, carousel, atlas-rows, then mine" ps-cure colormix overflow dock-frames carousel atlas-rows mine
try "ps-cure, colormix, dock-frames, carousel, atlas-rows, then mine" ps-cure colormix dock-frames carousel atlas-rows mine
try "ps-scrim, colormix, overflow, dock-frames, carousel, atlas-rows, then mine" ps-scrim colormix overflow dock-frames carousel atlas-rows mine
