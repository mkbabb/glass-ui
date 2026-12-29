#!/usr/bin/env bash
# show.sh: reads "repo ref file from,to" lines on stdin and prints them with line numbers.
while read -r r f p l; do [ -n "$r" ] || continue; echo "--- $r $p"; git -C "/Users/mkbabb/Programming/$r" show "$f:$p" | awk -v a="${l%,*}" -v b="${l#*,}" 'NR>=a&&NR<=b{printf "%d  %s\n",NR,substr($0,1,210)}'; done
