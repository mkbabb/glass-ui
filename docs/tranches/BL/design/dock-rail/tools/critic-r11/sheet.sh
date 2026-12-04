#!/usr/bin/env bash
# sheet.sh (the round-11 critic, a copy of tools/r11/sheet.sh): the sheet lane's cure.patch, now cut over the surfaces lane's r203, with GM-12
# over and under it, in a scratch index over trees/cr11-base, so no tree is written.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
BASE=$D/dock-rail/trees/cr11-base
TMP=$(mktemp -d /private/tmp/claude-504/s/988127592248/scratchpad/cr11sheet.XXXX); trap 'rm -rf "$TMP"' EXIT
g() { GIT_INDEX_FILE="$TMP/index" git -C "$BASE" "$@"; }
S=$D/sheet-rows/cure.patch; R=$D/surfaces-1112/r203.patch; M=$D/dock-rail/rows/GM-12.patch
chk() { g read-tree HEAD; for p in "$@"; do if ! g apply --cached "$p" 2>"$TMP/err"; then echo "  fails at ${p#$D/}: $(head -1 "$TMP/err")"; return 0; fi; done
  printf '  applies:'; for p in "$@"; do printf ' %s' "${p#$D/}"; done; echo; }
echo "base: $(git -C "$BASE" log -1 --format='%h')"
echo "  $(shasum -a 256 "$S" | cut -c1-8) sheet-rows/cure.patch; $(shasum -a 256 "$R" | cut -c1-8) surfaces-1112/r203.patch; $(shasum -a 256 "$M" | cut -c1-8) dock-rail/rows/GM-12.patch"
echo "== alone, over r203, and with GM-12 in each place"
chk "$S"; chk "$R" "$S"; chk "$R" "$S" "$M"; chk "$M" "$R" "$S"; chk "$R" "$M" "$S"
echo "== the surfaces lane's four, the sheet lane's, then GM-12"
chk $D/surfaces-1112/r85.patch $D/surfaces-1112/r203.patch $D/surfaces-1112/r68.patch $D/surfaces-1112/r167.patch "$S" "$M"
chk $D/surfaces-1112/r203.patch "$S" $D/surfaces-1112/r85.patch $D/surfaces-1112/r68.patch $D/surfaces-1112/r167.patch "$M"
echo "== files the sheet lane's patch shares with GM-12"
comm -12 <(grep '^+++ b/' "$S" | sed 's|+++ b/||' | sort -u) <(grep '^+++ b/' "$M" | sed 's|+++ b/||' | sort -u) | sed 's/^/  /'; echo "  (end)"
