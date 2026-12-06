#!/usr/bin/env bash
# bisect-build.sh <label>=<commit>...: builds the witness page at each named commit of r3-cure into
# r3-cure/w-dist-<label> (served by probe.mjs as `r3-cure~<label>`; with W_DEV=1 an unminified build into
# w-dev-<label>, served under W_DIST=w-dev), then returns the tree to master.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
T="$L/trees/r3-cure"
[ -d "$T/.git" ]
[ -z "$(git -C "$T" status --porcelain -- src tests)" ] || { echo "tree not clean"; exit 1; }
for pair in "$@"; do
  label=${pair%%=*}; c=${pair#*=}
  git -C "$T" checkout -q "$c"
  "$L/tools/r3/build.sh" r3-cure > /dev/null
  if [ -n "${W_DEV:-}" ]; then rm -rf "$T/w-dev-$label" && mv "$T/w-dev" "$T/w-dev-$label"
  else rm -rf "$T/w-dist-$label" && mv "$T/w-dist" "$T/w-dist-$label"; fi
  echo "$label=$c built"
done
git -C "$T" checkout -q master
"$L/tools/r3/build.sh" r3-cure > /dev/null
echo "back on master: $(git -C "$T" log --oneline -1)"
