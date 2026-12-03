cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness && cat > extra-c8.sh <<'EOF'
#!/usr/bin/env bash
# extra-c8.sh: the round-8 critic's second batch, after run-c8.sh, one guarded run at a time.
#  1. builds p1112 (release/11.1.2 at 697e7b750 as it is);
#  2. WebKit, under the lock: the detented exits again on cure, p1112, c1112 and cure, to read
#     whether the half-rate exits run-c8's chain saw on c1112 follow the tree or the moment;
#  3. Chromium and WebKit: the record's ring-room lane (witness-r6.mjs sheet: a body a little
#     wider than the sheet, swiped sideways by touch and turned by the wheel) on plain and cure.
# A refusal (rc 75) is logged and the script stops; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/c8/run.log
T="$(cd .. && pwd)/trees"
step() { local name="$1"; shift; local t0=$SECONDS; "$@"; local rc=$?
  echo "$name rc=$rc $((SECONDS - t0))s $(date +%T) free=$(df -g /Users | awk 'NR==2{print $4}')G" >> "$L"
  if [ "$rc" = 75 ]; then echo "refused: stopping after $name" >> "$L"; exit 75; fi; }
echo "extra-c8 start $(date '+%F %T') free=$(df -g /Users | awk 'NR==2{print $4}')G" >> "$L"
[ -d "$T/c8-p1112/dist-demo" ] || step "build c8-p1112" bash -c "$G --timeout 20 -- ./build-c8.sh $T/c8-p1112 > logs/c8/build-c8-p1112.log 2>&1"
DET=det-tall,pdrawer,right-det,left-det,det-free,pdrawer-bar,right-det-free
step "exits det again webkit" bash -c "$G --exclusive webkit --timeout 40 -- env C8_TREES='cure:c8-cure:6182 p1112:c8-p1112:6185 c1112:c8-1112:6183' ./batch-c8.sh webkit exits.mjs $DET > logs/c8/extra-exits-webkit.log 2>&1 && $G --exclusive webkit --timeout 20 -- env C8_TREES='cure2:c8-cure:6182' ./batch-c8.sh webkit exits.mjs $DET >> logs/c8/extra-exits-webkit.log 2>&1"
step "g4 chromium" bash -c "$G --timeout 20 -- ./batch-c8.sh chromium witness-r6.mjs sheet > logs/c8/extra-g4-chromium.log 2>&1"
step "g4 webkit" bash -c "$G --exclusive webkit --timeout 20 -- ./batch-c8.sh webkit witness-r6.mjs sheet > logs/c8/extra-g4-webkit.log 2>&1"
echo "extra-c8 done $(date +%T)" >> "$L"
EOF
chmod +x extra-c8.sh; grep -n "lane === \"sheet\"" -A4 witness-r6.mjs | head; grep -n "6185" batch-c8.sh serve.sh 2>/dev/null; cat serve.sh | head -20