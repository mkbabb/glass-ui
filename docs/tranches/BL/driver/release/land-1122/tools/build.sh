#!/usr/bin/env bash
# build.sh <tag> [<commit on release/11.2.2> [<patch of src>]]: the witness page (tools/page) built
# over a src in the scratch tree trees/t, into trees/t/wdist-<tag>. With a commit, the tree first
# takes that commit's src from the release worktree, with the patch applied over it when one is
# given (the worktree's uncommitted src), as tag <tag> (a commit on v1121 in the tree); without
# one, <tag> is a tag the tree already holds (v1121 is 11.2.1's src). The tree is left on <tag>.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
T=$L/trees/t
W=/Users/mkbabb/Programming/.glass-release-1122
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tracked files dirty in $T"; exit 1; }
if [ -n "${2:-}" ]; then
  git -C "$T" checkout -q --detach v1121
  git -C "$T" rm -rq src
  git -C "$W" archive "$2" -- src | tar -x -C "$T"
  if [ -n "${3:-}" ]; then git -C "$T" apply "$3"; fi
  git -C "$T" add -A src
  git -C "$T" -c user.name='Mike Babb' -c user.email=mike7400@gmail.com commit -q -m "src of $2" --allow-empty
  git -C "$T" tag -f "$1" >/dev/null
fi
git -C "$T" checkout -q --detach "$1"
mkdir -p "$T/wpage/mounts"
cp "$L/tools/page/index.html" "$L/tools/page/main.ts" "$L/tools/page/vite.page.config.ts" "$T/wpage/"
cp "$L/tools/page/mounts/w.vue" "$T/wpage/mounts/w.vue"
(cd "$T" && PAGE_OUT="wdist-$1" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config wpage/vite.page.config.ts --logLevel warn)
echo "built wdist-$1 over $(git -C "$T" rev-parse --short HEAD) (src $(git -C "$T" rev-parse --short HEAD:src))"
