# r2.sh: build the witness page over the cure and over the tag, in the one tree.
set -euo pipefail
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material/witness; T=$W/../trees/mm
test -d "$T/.git"
git -C "$T" add -A; git -C "$T" -c user.name=seat -c user.email=seat@local commit --no-verify -qm "cure $(date +%H:%M)" || true
B=$(git -C "$T" rev-parse --abbrev-ref HEAD)
node "$W/build.mjs" "$T" cure
if [ "${1:-}" = base ]; then trap 'git -C "$T" checkout -q "$B"' EXIT; git -C "$T" checkout -q --detach base; node "$W/build.mjs" "$T" base; fi
