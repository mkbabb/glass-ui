#!/usr/bin/env bash
# stack.sh: proves this lane's patches over each stack named in LANDING.md, in a scratch git
# index over the base tree's commit (trees/r2-base: release/11.2.0's archive), so no tree is
# written. Each chain applies its patches in order with `git apply --cached`; then each of
# this lane's patches is checked on top. A failure names the first file and line.
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="${BASE:-$LANE/trees/r2-base}"
IDX="$(mktemp -d)/index"
D="$BL/design"
RC3=("$D/m1-ports/M-8.patch" "$D/m1-ports/M-9.over-dock-frames.patch" "$D/m1-ports/M-10.over-dock-frames.patch" "$D/m1-ports/M-11.patch" "$D/m1-ports/M-12.patch" "$D/m1-ports/M-25.patch" "$D/m1-asks/M-13.over-M-10.patch" "$D/slider-tint/G-RC1-7.patch")
HOVER="$D/dock-hover/cure.patch"; IDLE="$D/dock-hover/press-idle.patch"; RL="$D/repin-leave/landing.patch"
MINE=("$LANE/cure.patch" "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "$LANE/rows/GM-4b.patch" "$LANE/rows/GM-8.patch")
echo "base: $(git -C "$BASE" log -1 --format='%h %s')"
shasum -a 256 "${RC3[@]}" "$HOVER" "$IDLE" "$RL" "${MINE[@]}" | sed "s#$BL/##" | cut -c1-16,65-
g() { GIT_INDEX_FILE="$IDX" git -C "$BASE" "$@"; }
chain() { # chain <label> <patch...>: fresh index, the patches in order
    echo "== $1"; shift
    g read-tree HEAD
    for p in "$@"; do
        if ! out=$(g apply --cached "$p" 2>&1); then echo "  under: ${p#"$BL"/}: DOES NOT APPLY: $(echo "$out" | head -2 | tr '\n' ' ')"; return 1; fi
    done
    return 0
}
check() { for p in "${MINE[@]}"; do if out=$(g apply --cached --check "$p" 2>&1); then echo "  ${p#"$LANE"/}: applies"; else echo "  ${p#"$LANE"/}: FAILS: $(echo "$out" | head -2 | tr '\n' ' ')"; fi; done; }
after_mine() { # after_mine <label> <patch...>: mine first, then each other patch in turn
    echo "== $1"; shift
    for m in "${MINE[@]}"; do
        g read-tree HEAD; g apply --cached "$m"
        local ok=1
        for p in "$@"; do if ! out=$(g apply --cached "$p" 2>&1); then ok=0; echo "  ${m#"$LANE"/} then ${p#"$BL"/}: FAILS: $(echo "$out" | head -1)"; break; fi; done
        [ $ok = 1 ] && echo "  ${m#"$LANE"/}, then every patch: applies"
    done
}
chain "release/11.2.0 alone" && check
chain "the rc.3 stack (m1-ports' six, M-13.over-M-10, G-RC1-7)" "${RC3[@]}" && check
chain "the rc.3 stack, then press-idle" "${RC3[@]}" "$IDLE" && check
chain "the rc.3 stack, then the hover lane's cure" "${RC3[@]}" "$HOVER" && check
chain "the hover lane's cure and press-idle (11.1.4), no rc.3" "$HOVER" "$IDLE" && check
chain "repin-leave's landing.patch" "$RL" && check
chain "the rc.3 stack, then repin-leave's landing.patch" "${RC3[@]}" "$RL" && check
after_mine "this lane first, then the rc.3 stack" "${RC3[@]}"
after_mine "this lane first, then press-idle" "$IDLE"
after_mine "this lane first, then the hover lane's cure and press-idle (11.1.4)" "$HOVER" "$IDLE"
echo "== the phone lane: landed on release/11.1.2 as cec95c8e5 and merged forward"
if g read-tree HEAD && g apply --cached --check -R "$BL/audit/phone-scroll/landing-1112.patch" 2>/dev/null; then echo "  landing-1112.patch reverse-applies on the base: it is in it"; fi
echo "== dock-frames: landed as 0f76cef5b"
git -C /Users/mkbabb/Programming/.glass-release-1120 show 0f76cef5b -- . ':!docs' | git patch-id --stable | cut -c1-16 | sed 's/^/  landed commit patch-id /'
git patch-id --stable < "$D/dock-frames/cure-release-11.1.2.patch" | cut -c1-16 | sed 's/^/  cure-release-11.1.2.patch patch-id /'
python3 "$(dirname "$0")/shared.py" "$LANE/cure.patch" "${RC3[@]}" "$HOVER" "$IDLE" "$RL"
rm -f "$IDX"
