#!/usr/bin/env bash
# The demo's eager boot graph on the scratch tree: v11.4.0, then with each row's src added.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141; W=/Users/mkbabb/Programming/.glass-release-1141; T=$D/trees/base
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
rm -f "$D/readings/boot-rows.jsonl"
git -C "$T" checkout -q --detach v1140; cd "$T"
for c in 380ec2b57 baa0e63c0 631de632b 87ade0e80 a77b4ab3f 8a549c0f5; do
    for f in $(git -C "$W" diff --name-only 380ec2b57 "$c" -- src); do git -C "$W" show "$c:$f" > "$T/$f"; done
    npm run demo:dist:build > "$D/readings/boot-rows.log" 2>&1
    node "$D/tools/eager.mjs" "$T/dist-demo" "$c" >> "$D/readings/boot-rows.jsonl"
done
git -C "$T" checkout -q -- src; rm -r "$T/dist-demo"; git -C "$T" status --short | head -3
