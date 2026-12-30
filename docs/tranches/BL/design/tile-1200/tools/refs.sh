#!/bin/bash
# refs.sh: the newest refs of each site, by commit time
P=/Users/mkbabb/Programming
for r in atlas sci-report value.js color keyframes.js fourier-analysis daraksha gaggle hassio-config slides wedding speedtest parkway gregg; do
  [ -d "$P/$r" ] || { echo "== $r: none"; continue; }
  echo "== $r"; git -C "$P/$r" for-each-ref --sort=-committerdate --count=${1:-7} --format='%(refname:short) %(objectname:short) %(committerdate:format:%m-%d %H:%M)' refs/heads refs/remotes 2>&1 | head -8
done
