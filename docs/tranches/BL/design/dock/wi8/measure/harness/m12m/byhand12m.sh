#!/usr/bin/env bash
# byhand12m.sh: MEASURE-12 part M, M3 (the fourth attempt, 2026-12-17). The plants bites12m.py marks "does not bite"
# or whose tip side is another log, read by hand with each clause's own reader on the banked rows and logs (no browser):
# endsjudge12 on the ends plants, turn12m on ru314-late's rows, rmedge12 on s12-oneframe's, leg12 on s12-legcross's,
# law10's retarget legs on ru211-floor, press12's takes on the halt plant, the head row on ru140-out, PlateDock's root on
# ru190-platedock, and every G-14 spec plant's report by project. Log: logs/m12m-bites-hand.txt.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; cd "$H"
{
echo "# M3 by hand, $(date '+%F %T'), on the banked logs and rows of 01bbb68e7's one build"
echo "== the run's ends (m12/endsjudge12.py), tip against plant"
for p in ru224-even ru224-keep s12-coarse s12-noshed; do for e in chromium webkit; do for s in tip-$p $p; do
  printf '%-16s %-8s ' "$s" "$e"; python3 m12/endsjudge12.py "$L/m12m-plant-$s.ends.$e.json" | grep -E '^(chromium|webkit) st (long|phone|site):' | sed -E 's/^(chromium|webkit) st //' | tr '\n' ' '; echo
done; done; done
echo "== the swap's turn (m12m/turn12m.py) on ru314-late's rows"
for s in tip-ru314-late ru314-late; do for e in chromium webkit; do TURN_ROWS="m12m-plant-$s" python3 m12m/turn12m.py "$e" | grep -v ' files$'; done; done
echo "== the plate's edges under Reduce Motion (s12/rmedge12.py) on s12-oneframe's rows"
for s in tip-s12-oneframe s12-oneframe; do for e in chromium webkit; do echo "-- $s $e"; python3 s12/rmedge12.py "$R"/m12m-plant-$s/*.wi8.$e.*.rows.json.gz | tail -1; done; done
echo "== the retarget within 0.5 px (s12/leg12.py) on s12-legcross's rows"
for s in tip-s12-legcross s12-legcross; do for e in chromium webkit; do echo "-- $s $e"; python3 s12/leg12.py "$R"/m12m-plant-$s/*.wi8.$e.*.rows.json.gz; done; done
echo "== the retarget's leg (law10) on ru211-floor"
for f in tip-ru211-floor ru211-floor tip-ru211-floor.webkit ru211-floor.webkit; do echo "-- $f"; grep -E '(retarget|twice) seat#0\.x' "$L/m12m-plant-$f.txt" | sed -E 's/ \| hard cell 4.*//'; done
echo "== the press variant on the halt plant (m12/press12.mjs on wdist-s12-halt)"
for e in chromium webkit; do f="$L/m12m-plant-halt-press.$e.txt"; echo "$e: $(grep -cE 'halt glide.*-> FAIL' "$f") FAIL of $(grep -cE 'halt glide' "$f") takes, $(grep -cE 'down on a gap' "$f") downs in a gap; moved $(grep -oE 'pressed seat moved [0-9.]+' "$f" | awk '{print $4}' | sort -n | tr '\n' ' ')"; done
echo "== the head row (ru140-out, ru293-ru140all): the title under the folded face, the folded box"
for p in ru140-out ru293-ru140all; do for x in .txt .webkit.txt; do for s in tip-$p $p; do f="$L/m12m-plant-$s$x"; echo "$s$x: titles $(grep -oE '"title":[0-9.]+' "$f" | sort | uniq -c | tr '\n' ' ')| folded $(grep -oE '"foldedBox":\[[0-9.,]+\]' "$f" | sort | uniq -c | tr '\n' ' ')"; done; done; done
echo "== PlateDock's root (ru190-platedock)"
for s in tip-ru190-platedock ru190-platedock tip-ru190-platedock.webkit ru190-platedock.webkit; do echo "-- $s"; grep 'atlas head row' "$L/m12m-plant-$s.txt" | sed -E 's/^(atlas head row[^:]*):.*\| root \{"el":"[^"]*","display":"[^"]*","position":"[^"]*","w":([0-9.]+).*/\1: root w \2/'; done
echo "== steps against the travel after the rest (ru190-snap)"
for s in tip-ru190-snap ru190-snap tip-ru190-snap.webkit ru190-snap.webkit; do echo "$s: $(grep -oE '[0-9]+ step\(s\) against the travel after reaching the rest' "$L/m12m-plant-$s.txt" | sort | uniq -c | tr '\n' ' ')"; done
echo "== G-14's spec plants (Playwright reports, logs/m10-pw/m12m-g14p.*.json)"
python3 - "$L/m10-pw" <<'EOF'
import json, glob, collections, sys
def walk(s, acc):
    for sp in s.get("specs", []):
        for t in sp.get("tests", []):
            st = [r.get("status") for r in t.get("results", [])]
            v = "skip" if t.get("status") == "skipped" else ("pass" if t.get("status") in ("expected", "flaky") or (st and st[-1] == "passed") else "FAIL")
            acc.append((t.get("projectName"), f"{sp.get('file', '').split('/')[-1]}:{sp.get('line')}", v))
    for c in s.get("suites", []): walk(c, acc)
for f in sorted(glob.glob(sys.argv[1] + "/m12m-g14p.*.json")):
    acc = []
    for s in json.load(open(f)).get("suites", []): walk(s, acc)
    c = collections.Counter((p, v) for p, _, v in acc)
    print(f.split("m12m-g14p.")[1], dict(c), "FAIL:", " ".join(sorted({f"{n}@{p}" for p, n, v in acc if v == "FAIL"})))
EOF
} > "$L/m12m-bites-hand.txt" 2>&1
echo "written $L/m12m-bites-hand.txt"
