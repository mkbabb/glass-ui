#!/bin/bash
# the sites and the refs read, newest first by commit time
P=/Users/mkbabb/Programming
for r in atlas sci-report value.js keyframes.js fourier-analysis daraksha gaggle hassio-config slides wedding speedtest parkway; do
  d=$P/$r; [ -d "$d" ] || { echo "MISSING $r"; continue; }
  echo "== $r $(git -C $d remote get-url origin 2>/dev/null)"
  git -C $d for-each-ref --sort=-committerdate --count=8 --format='%(committerdate:format:%m-%d %H:%M) %(objectname:short) %(refname:short)' refs/heads refs/remotes
done
ls -d $P/gregg $P/color 2>/dev/null
