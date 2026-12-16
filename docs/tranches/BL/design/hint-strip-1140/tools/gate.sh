#!/usr/bin/env bash
# gate.sh <tag>: the lane's gate in the lane's one tree. Records the corners lane's and
# BM-6's cure.patch as they stand (time, bytes, sha256), makes branch shape-<tag> (the
# stack and the corners patch) and gate-<tag> (that and this lane's cure.patch, --check
# then --3way), and checks BM-6's patch is in whole by a reverse --check. Writes
# readings/gate/apply-<tag>.txt.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140
T="$L/trees/t"
D=/Users/mkbabb/Programming/glass-ui/docs/tranches
TAG="$1"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
OUT="$L/readings/gate/apply-$TAG.txt"
mkdir -p "$L/readings/gate"
SHAPE="$D/BL/design/shape-1140/cure.patch"
BM6="$D/BM/build/bm-6/cure.patch"
cp "$SHAPE" "$L/trees/shape-$TAG.patch"
{
    echo "read at $(date '+%Y-%m-%d %H:%M:%S')"
    for f in "$SHAPE" "$BM6" "$L/cure.patch"; do
        echo "$(stat -f '%Sm %z' -t '%Y-%m-%d %H:%M:%S' "$f") $(shasum -a 256 "$f" | cut -c1-16) $f"
    done
    git -C "$T" status --short
    git -C "$T" checkout -q stack
    git -C "$T" branch -f "shape-$TAG" stack
    git -C "$T" checkout -q "shape-$TAG"
    echo "== the corners patch on the stack: --check"
    (cd "$T" && git apply --check "$L/trees/shape-$TAG.patch") && echo ok
    (cd "$T" && git apply --index "$L/trees/shape-$TAG.patch")
    git -C "$T" -c user.name=hint-strip-1140 -c user.email=lane@local commit -q -m "shape-1140 cure.patch as read at $TAG"
    echo "== BM-6's patch, reversed, on the corners branch: --check"
    (cd "$T" && git apply --check -R "$BM6") && echo "in whole" || echo "NOT in whole"
    git -C "$T" branch -f "gate-$TAG" "shape-$TAG"
    git -C "$T" checkout -q "gate-$TAG"
    echo "== this lane on stack+corners: --check"
    (cd "$T" && git apply --check "$L/cure.patch") && echo ok || echo "check failed"
    echo "== this lane on stack+corners: --3way"
    if (cd "$T" && git apply --3way --index "$L/cure.patch" 2>&1); then echo "rc=0"; else echo "rc=$?"; fi
    git -C "$T" status --short
    git -C "$T" -c user.name=hint-strip-1140 -c user.email=lane@local commit -q -m "this lane, three-way on shape-$TAG"
    echo "== on this lane's files, gate against cure"
    git -C "$T" diff --stat cure "gate-$TAG" -- $(git -C "$T" diff --name-only stack cure) || true
    git -C "$T" log --oneline -3
} > "$OUT" 2>&1
rm "$L/trees/shape-$TAG.patch"
git -C "$T" checkout -q cure
cat "$OUT"
