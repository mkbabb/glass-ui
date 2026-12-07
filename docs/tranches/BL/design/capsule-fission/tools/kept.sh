#!/usr/bin/env bash
# kept.sh: sha256 (first 12) of three capsule.css blocks on rc.5 (tag base) and the cure
# (tag r1): the four cut-cap keyframes, the cut-cap rule block and the pill leading-corner
# rules. Equal hashes mean the cure carries them unchanged.
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/c1
for ref in base r1; do
  a=$(git -C "$T" show "$ref:src/components/dock/styles/capsule.css" | awk '/^@keyframes gl-dock-capsule-cap-inline-start/{p=1} p' | shasum -a 256 | cut -c1-12)
  b=$(git -C "$T" show "$ref:src/components/dock/styles/capsule.css" | awk '/THE CUT CAP ON THE DOCK/{p=1} p&&/^    }$/{print; exit} p' | sed '1d' | shasum -a 256 | cut -c1-12)
  c=$(git -C "$T" show "$ref:src/components/dock/styles/capsule.css" | awk '/shape-pill\[data-morphing\]:not\(.vertical\)/{p=1} p{print; n++} n==12{exit}' | shasum -a 256 | cut -c1-12)
  echo "$ref keyframes $a cut-cap-rules $b pill-corners $c"
done
