#!/usr/bin/env bash
# order-check.sh <tree> <patch>...: on a scratch branch from base, git apply --check then
# apply each patch in the order given, one commit each; prints one line per patch.
source "$(dirname "$0")/lib.sh"
P="$1"; shift
br="$1"; shift
t "$P" checkout -q -f -B "$br" base
for f in "$@"; do
    if t "$P" apply --check "$PD/$f" 2>"$P/.apply.err"; then
        t "$P" apply --index "$PD/$f"
        t "$P" commit -q -m "$f"
        echo "ok    $f"
    else
        echo "FAIL  $f"; cat "$P/.apply.err" || true
    fi
done
t "$P" checkout -q -f base
