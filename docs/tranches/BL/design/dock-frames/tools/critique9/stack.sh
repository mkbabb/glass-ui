#!/usr/bin/env bash
# stack.sh <cure.patch>: the round-8 critic's copy of round 8's check (tools/round8/stack.sh), on its own trees. Each step runs on a scratch copy of a base
# tree with git held to that copy (GIT_CEILING_DIRECTORIES: inside glass-ui's work tree,
# `git apply` reads a `diff --git` patch's paths from that repository's root and skips them
# all, so its check passes unread), then `patch -p1 --verbose`, whose output names fuzz and
# offsets. Two bases:
#   trees/c10-base  v11.1.1 (git archive v11.1.1, docs/ left out);
#   trees/c10-rel   release/11.1.2's head (git archive of ~/Programming/.glass-release-1112's
#                  HEAD, docs/ left out), which already carries colour-mix's and overflow's
#                  cures as landed.
# The lanes: colour-mix, phone-scroll and overflow's cure.patch, and repin-leave's, with
# repin-leave's release variant (cure-release-11.1.2.patch) over the head.
export GIT_CEILING_DIRECTORIES="$(cd "$(dirname "$0")/../.." && pwd)/trees"
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
BL="$(cd "$REC/../.." && pwd)"
CURE="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
X="$REC/trees/c10-x"
CM="$BL/design/colormix-crash/cure.patch"
PS="$BL/audit/phone-scroll/cure.patch"
OV="$BL/design/overflow/cure.patch"
RL="$BL/design/repin-leave/cure.patch"
RLR="$BL/design/repin-leave/cure-release-11.1.2.patch"   # repin-leave's variant against release/11.1.2
BASE=""
fresh() { rm -rf "$X"; mkdir -p "$X"; (cd "$BASE" && tar -cf - --exclude node_modules --exclude slim --exclude slim-dist src tests tests-visual scripts) | tar -xf - -C "$X"; }
step() { # <label> <patch>: git apply --check held to the copy, then patch -p1 --verbose
  local chk out notes
  chk=$(cd "$X" && git apply --check "$2" 2>&1 | head -2 | tr '\n' ';')
  out=$(cd "$X" && patch -p1 --verbose --no-backup-if-mismatch < "$2" 2>&1)
  notes=$(echo "$out" | grep -iE 'fuzz|offset|failed' | sed -E 's/^Hunk //' | head -8 | tr '\n' ';')
  local nfuzz nfail nign; nfuzz=$(echo "$out" | grep -ci 'fuzz'); nfail=$(echo "$out" | grep -ci 'failed')
  nign=$(echo "$out" | grep -ciE 'ignored|reversed')
  local gitv="git apply --check clean"; [ -n "$chk" ] && gitv="git apply --check FAILS ($chk)"
  local pv="patch -p1 clean"; [ -n "$notes" ] && pv="patch -p1: $notes"
  echo "  $1: $gitv; $pv [whole output: $nfuzz fuzz, $nfail failed, $nign ignored or reversed]"
  find "$X" -name '*.rej' -delete
  echo "$out" | grep -qi 'failed' && return 1 || return 0
}
chain() { # <title> <label:patch>...
  echo "$1"; shift; fresh
  for lp in "$@"; do step "${lp%%:*}" "${lp#*:}" || { echo "  (stopped)"; return; }; done
}
echo "== on v11.1.1 (trees/c10-base)"; BASE="$REC/trees/c10-base"
chain "cure alone" "cure:$CURE"
for lane in "colour-mix:$CM" "phone-scroll:$PS" "overflow:$OV" "repin-leave:$RL"; do
  chain "cure then ${lane%%:*}" "cure:$CURE" "$lane"
  chain "${lane%%:*} then cure" "$lane" "cure:$CURE"
done
chain "colour-mix, phone-scroll, overflow, repin-leave, then cure" "colour-mix:$CM" "phone-scroll:$PS" "overflow:$OV" "repin-leave:$RL" "cure:$CURE"
chain "colour-mix, phone-scroll, overflow, then cure" "colour-mix:$CM" "phone-scroll:$PS" "overflow:$OV" "cure:$CURE"
chain "colour-mix, overflow, repin-leave, then cure" "colour-mix:$CM" "overflow:$OV" "repin-leave:$RL" "cure:$CURE"
chain "phone-scroll, repin-leave, then cure (the landing order)" "phone-scroll:$PS" "repin-leave:$RL" "cure:$CURE"
chain "lanes alone: phone-scroll then overflow" "phone-scroll:$PS" "overflow:$OV"
chain "lanes alone: phone-scroll then repin-leave" "phone-scroll:$PS" "repin-leave:$RL"
chain "lanes alone: overflow then repin-leave" "overflow:$OV" "repin-leave:$RL"
RELTREE="${RELTREE:-$REC/trees/c10-rel}"   # another archive of a later head, when the head moves
CUREREL="${CUREREL:-$CURE}"                # the cure's release variant, cut against that head
echo "== over release/11.1.2's head ($(basename "$RELTREE"))"; BASE="$RELTREE"
chain "cure alone" "cure:$CUREREL"
chain "phone-scroll then cure" "phone-scroll:$PS" "cure:$CUREREL"
chain "repin-leave then cure" "repin-leave:$RL" "cure:$CUREREL"
chain "cure then phone-scroll" "cure:$CUREREL" "phone-scroll:$PS"
chain "cure then repin-leave" "cure:$CUREREL" "repin-leave:$RL"
chain "phone-scroll, repin-leave, then cure (the landing order)" "phone-scroll:$PS" "repin-leave:$RL" "cure:$CUREREL"
chain "lanes alone: phone-scroll then repin-leave" "phone-scroll:$PS" "repin-leave:$RL"
chain "repin-leave's release variant then cure" "repin-leave-rel:$RLR" "cure:$CUREREL"
chain "cure then repin-leave's release variant" "cure:$CUREREL" "repin-leave-rel:$RLR"
chain "phone-scroll, repin-leave's release variant, then cure" "phone-scroll:$PS" "repin-leave-rel:$RLR" "cure:$CUREREL"
chain "lanes alone: phone-scroll then repin-leave's release variant" "phone-scroll:$PS" "repin-leave-rel:$RLR"
force() { # <label> <patch>: patch -p1 applying what it can; the hunks it rejects are listed, not kept
  local out; out=$(cd "$X" && patch -p1 --verbose --no-backup-if-mismatch -f < "$2" 2>&1)
  echo "$out" > "$HERE/readings/stack-force-$1.log"
  echo "  $1 (applied as far as it goes; whole output in readings/stack-force-$1.log): $(echo "$out" | grep -iE 'failed|ignored|reversed' | tr '\n' ';')"
  find "$X" -name '*.rej' -delete
}
echo "== the landing order over the head, repin-leave's release variant with its rejected hunk set aside"
BASE="$RELTREE"; fresh
step "phone-scroll" "$PS" || true
force "repin-leave-rel" "$RLR"
step "cure" "$CUREREL" || echo "  (cure fails here)"
echo "== negative control: the cure with one run.css context line changed, on v11.1.1"
BASE="$REC/trees/c10-base"; NEG="$REC/trees/c10-neg.patch"
awk '/^diff --git/{f=($0 ~ /styles\/run\.css/)} f && !d && /^ ./ {sub(/^ /," /*x*/ "); d=1} {print}' "$CURE" > "$NEG"
chain "negative control" "neg:$NEG"
rm -f "$NEG"; rm -rf "$X"
