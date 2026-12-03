#!/usr/bin/env bash
# apply-lanes.sh: git apply --check of the paused lanes' hover patches on 11.1.3 (trees/r2-base, the archive of
# release/11.1.2) and on the cure (trees/r2-cure), each alone, and the lanes' two stacks on a small copy of each
# (the dock folders and the one visual spec the lanes touch, read with git archive into trees/r2-stack-*). The
# patches are read, never edited.
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
P10=$D/m1-ports; P13=$D/m1-asks
check() { # <dir> <patch...>: apply all but the last, --check the last
    local dir="$1"; shift
    local n=$#; local i=0
    for p in "$@"; do
        i=$((i + 1))
        if [ "$i" -lt "$n" ]; then (cd "$dir" && git apply "$p") || { echo "stack step did not apply: $p"; return 0; }
        else (cd "$dir" && git apply --check "$p" 2>&1) && echo OK; fi
    done
}
for tree in r2-base r2-cure; do
    for p in $P10/M-10.patch $P10/M-10.over-dock-frames.patch $P10/M-10.over-M-13.patch $P13/M-13.patch $P13/M-13.over-M-10.patch; do
        echo "## ${p#$D/} on $tree"
        (cd "$HERE/trees/$tree" && git apply --check "$p" 2>&1 && echo OK) || true
    done
done
for tree in r2-base r2-cure; do
    for stack in "$P10/M-10.over-dock-frames.patch $P13/M-13.over-M-10.patch" "$P13/M-13.patch $P10/M-10.over-M-13.patch"; do
        dir="$HERE/trees/r2-stack-$tree"
        [ ! -e "$dir" ] || { echo "exists, not replaced: $dir" >&2; exit 2; }
        mkdir -p "$dir"
        # the tree's working files as they stand (the cure is uncommitted there), the parts the lanes touch
        (cd "$HERE/trees/$tree" && tar -cf - src/components/dock tests/components/custom/dock tests-visual/dock-morph-family.spec.ts) | tar -xf - -C "$dir"
        git -C "$dir" init -q
        echo "## stack on $tree: $(for p in $stack; do printf '%s, then ' "${p#$D/}"; done | sed 's/, then $//') (--check of the last)"
        check "$dir" $stack || true
        rm -rf "$dir"
    done
done
