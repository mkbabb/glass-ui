cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness && cat > chain-c8.sh <<'EOF'
#!/usr/bin/env bash
# chain-c8.sh <chromium|webkit|webkit-rest>: the round-8 critic's browser lanes for one engine,
# one browser at a time inside one guarded run:
#   guarded [--exclusive webkit] --timeout 75 -- ./chain-c8.sh <engine>
# plain = release/11.1.1 at 82d8691c8, cure = it with cure.patch, c1112 = release/11.1.2 at
# its head (697e7b750) with cure.patch, fix = cure with this critic's one-line trial in
# SheetContent.vue (the floor reconciled with the ladder at a reopen mid-exit). This critic's
# floor lane first, then the record's lanes read again on these trees. `webkit-rest` runs the
# WebKit lanes the owner's pause of 2026-11-29 22:40 stopped (the floor lane on the fix tree,
# held on c1112, exits, rtl and the touch and wheel probes); the earlier lanes' data stand.
cd "$(dirname "$0")"
E="$1"
THREE="plain:c8-plain:6181 cure:c8-cure:6182 c1112:c8-1112:6183"
FIX="fix:c8-fixb:6184"
echo "chain-c8 $E start $(date +%T)"
if [ "$E" = webkit-rest ]; then
    C8_TREES="$FIX" ./batch-c8.sh webkit critic-c8.mjs floor
    C8_TREES="c1112:c8-1112:6183" ./batch-c8.sh webkit witness-r8.mjs held
    C8_TREES="$THREE" ./batch-c8.sh webkit exits.mjs
    ./batch-c8.sh webkit witness-r7.mjs rtl
    C8_TREES="$THREE" ./batch-c8.sh webkit-touch probe.mjs all 390x844
    ./batch-c8.sh webkit-wheel probe.mjs all 390x844
    echo "chain-c8 $E done $(date +%T)"
    exit 0
fi
C8_TREES="$THREE $FIX" ./batch-c8.sh "$E" critic-c8.mjs floor
./batch-c8.sh "$E" critic-q7.mjs edge
./batch-c8.sh "$E" witness-r8.mjs halo
C8_TREES="$THREE" ./batch-c8.sh "$E" critic-q7.mjs refit
./batch-c8.sh "$E" critic-q7.mjs strip
./batch-c8.sh "$E" critic-q7.mjs lands
C8_TREES="$THREE" ./batch-c8.sh "$E" witness-r8.mjs held
C8_TREES="$THREE" ./batch-c8.sh "$E" exits.mjs
./batch-c8.sh "$E" witness-r7.mjs rtl
if [ "$E" = chromium ]; then
    C8_TREES="$THREE" ./batch-c8.sh chromium probe.mjs all 390x844
    C8_TREES="$THREE" ./batch-c8.sh chromium probe.mjs all 844x390
fi
echo "chain-c8 $E done $(date +%T)"
EOF
cat > run-c8.sh <<'EOF'
#!/usr/bin/env bash
# run-c8.sh: the round-8 critic's heavy runs, one guarded run at a time: the fix tree's page
# build, the WebKit lanes the pause stopped (under the WebKit lock), then the Chromium chain.
# A refusal (rc 75) is logged and the script stops; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/c8/run.log
T="$(cd .. && pwd)/trees"
mkdir -p logs/c8 data/c8
step() { local name="$1"; shift; local t0=$SECONDS; "$@"; local rc=$?
  echo "$name rc=$rc $((SECONDS - t0))s $(date +%T) free=$(df -g /Users | awk 'NR==2{print $4}')G" >> "$L"
  if [ "$rc" = 75 ]; then echo "refused: stopping after $name" >> "$L"; exit 75; fi; }
echo "run-c8 resumed $(date '+%F %T') free=$(df -g /Users | awk 'NR==2{print $4}')G" >> "$L"
if [ ! -d "$T/c8-fixb/dist-demo" ]; then
  step "build c8-fixb" bash -c "$G --timeout 20 -- ./build-c8.sh $T/c8-fixb > logs/c8/build-c8-fixb.log 2>&1"
fi
step "chain-c8 webkit-rest" bash -c "$G --exclusive webkit --timeout 75 -- ./chain-c8.sh webkit-rest > logs/c8/chain-webkit-rest.log 2>&1"
step "chain-c8 chromium" bash -c "$G --timeout 75 -- ./chain-c8.sh chromium > logs/c8/chain-chromium.log 2>&1"
echo "run-c8 done $(date +%T)" >> "$L"
EOF
chmod +x chain-c8.sh run-c8.sh; grep -n "webkit-wheel\|fine-" probe.mjs | head -5; ls ../trees/c8-plain/dist-demo ../trees/c8-cure/dist-demo ../trees/c8-1112/dist-demo | head; grep -c . ~/.claude/guard/keep-ports; lsof -nP -iTCP:6181-6184 -sTCP:LISTEN 2>/dev/null | head