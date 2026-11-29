#!/usr/bin/env bash
# stack-check.sh <row.patch>...: in trees/check (release/11.1.2's head), for each sibling
# lane's current patch that shares a file with the row, reads `git apply --check` both
# ways: the row over the sibling (the landing order), and the sibling over the row. A
# sibling that does not apply whole on the head is applied for the shared files only
# (--include), and the line says so. One line per pair into stdout. TREE=<dir> and
# SIBS="<path under BL>..." check another tree (its checked-out branch) or sibling list.
set -uo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
TREE="${TREE:-$HERE/trees/check}"
BL="$(cd "$HERE/../.." && pwd)"
SIBS="${SIBS:-design/carousel/cure.patch design/repin-ink/cure.patch design/specular/cure.patch design/dock-frames/cure-11.1.2.patch audit/phone-scroll/cure.patch design/repin-leave/cure.patch}"
ROWS=()
for row in "$@"; do ROWS+=("$(cd "$(dirname "$row")"; pwd)/$(basename "$row")"); done
cd "$TREE"
files_of() { grep -E '^\+\+\+ b/' "$1" | sed 's#^+++ b/##' | sort -u; }
for rowf in "${ROWS[@]}"; do
    row="$rowf"
    for s in $SIBS; do
        sp="$BL/$s"
        shared=$(comm -12 <(files_of "$rowf") <(files_of "$sp") | tr '\n' ' ')
        [ -z "$shared" ] && continue
        git reset -q --hard; git clean -qfd -e node_modules
        inc=""; whole="whole"
        if ! git apply --check "$sp" 2>/dev/null; then
            whole="shared files only"
            for f in $shared; do inc="$inc --include=$f"; done
        fi
        if git apply $inc "$sp" 2>/dev/null; then
            a=$(git apply --check "$rowf" 2>&1 && echo ok || echo FAIL)
        else a="sibling does not apply on the head"; fi
        git reset -q --hard; git clean -qfd -e node_modules
        git apply "$rowf"
        b=$(git apply --check $inc "$sp" 2>&1 && echo ok || echo FAIL)
        git reset -q --hard; git clean -qfd -e node_modules
        echo "$(basename "$row") | $s ($whole) | shared: $shared| row over sibling: $(echo $a | tr '\n' ' ' | cut -c1-160) | sibling over row: $(echo $b | tr '\n' ' ' | cut -c1-160)"
    done
done
