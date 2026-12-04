#!/bin/bash
# del.sh <reason> <path>...: deletes this lane's own trees or caches and logs each line.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
REASON=$1; shift
for p in "$@"; do
    case "$p" in "$L"/trees/?*|"$L"/cache/vite-?*) ;; *) echo "refused: $p"; continue ;; esac
    test -e "$p" || continue
    size=$(du -sh "$p" | cut -f1)
    rm -rf "$p"
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "$REASON" >> ~/.dev-logs/disk-reclaim/DELETED.tsv
    echo "deleted $p ($size)"
done
