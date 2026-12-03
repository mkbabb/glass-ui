#!/usr/bin/env bash
# builds.sh (the round-7 critic): the demos this seat reads.
#   trees/c7-r114 (11.1.4, dc0b47007): the base to dist-demo-base, then the landing form
#     applied and committed, to dist-demo;
#   trees/c7-rc3 (11.2.0-rc.3, d515ec44b, the landing form): dist-demo.
# Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
RL="$(cd "$HERE/.." && pwd)"
A="$RL/trees/c7-r114"; B="$RL/trees/c7-rc3"
[ -d "$A/.git" ] && [ -d "$B/.git" ]
[ "$(git -C "$A" log --oneline | wc -l | tr -d ' ')" = 1 ] || { echo "c7-r114 is not at its base" >&2; exit 2; }
"$HERE/build.sh" "$A" dist-demo-base
git -C "$A" apply --whitespace=nowarn "$RL/landing.patch"
git -C "$A" add src tests
git -C "$A" -c user.name=rl -c user.email=rl@local commit -q -m "apply landing.patch"
"$HERE/build.sh" "$A"
"$HERE/build.sh" "$B"
git -C "$A" log --oneline; git -C "$B" log --oneline
