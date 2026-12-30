#!/bin/bash
# at.sh <repo> <ref> <path:from-to>...: prints lines of a site's file at a ref
r=/Users/mkbabb/Programming/$1; ref=$2; shift 2
for a in "$@"; do f=${a%:*}; n=${a##*:}; echo "--- $f:$n"; git -C "$r" show "$ref:$f" | awk -v a="${n%-*}" -v b="${n#*-}" 'NR>=a&&NR<=b{printf "%d %s\n",NR,substr($0,1,200)}'; done
