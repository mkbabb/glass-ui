#!/usr/bin/env bash
# embed111.sh (repin-leave round 7): keyframes' embed (trees/r7-kf, kf62g 4519dce8) built on the
# glass its branch pins, 11.1.1 as installed in its worktree (copied, package.json and dist),
# and read by probe-embed.mjs, beside bytes7.sh's 11.1.3 and landing-form reads. Run under the
# guard, through seat.sh.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
T="$(cd ../../trees && pwd)"; REC="$(pwd)/logs/budget"
SRC=/Users/mkbabb/Programming/keyframes.js/.worktrees/kf62g/node_modules/@mkbabb/glass-ui
G="$T/r7-kf/node_modules/@mkbabb/glass-ui"
rm -rf "$G"; mkdir -p "$G"; cp "$SRC/package.json" "$G/"; cp -R "$SRC/dist" "$G/dist"
(cd "$T/r7-kf" && rm -rf dist/gh-pages/embed && node node_modules/vite/bin/vite.js build --mode gh-pages-embed --logLevel warn) > "$REC/kf-embed-v1111.log" 2>&1 || { echo "embed build failed"; exit 1; }
node ./probe-embed.mjs "$T/r7-kf/dist/gh-pages" "v11.1.1" "$REC/embed.jsonl" >> "$REC/kf-embed-v1111.log" 2>&1 || echo "embed read failed"
tail -1 "$REC/embed.jsonl" | cut -c1-160
