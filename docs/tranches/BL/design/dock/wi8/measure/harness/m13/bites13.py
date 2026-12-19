# bites13.py <logs-dir> [plant ...]: MEASURE-13 part H.1, RU-331. m12m/bites12m.py keyed on the logs' own words, and
# nothing else changed: its source is read and run with two edits.
#   - A failing line is also one that states its reading in the words the cell writes: pwords' "short again" and a
#     count `"bad":<n>` over zero (`s12-heldall`, RU-282's plant: the counter's FAIL pattern never matched them, so it
#     printed "does not bite" where the plant reads 4 bad widths in each engine and the tip 0).
#   - `s12-heldall`'s claim adds those words ("short again", "bad").
# Then `--plate2` (RU-278 as amended M8), which has no plant-and-tip log pair: inv12's plate2 run against the tip's own
# g10 run (logs/m12m-inv12.<engine>.json), the overlap clause's ratio against the rest plate's ink (bound 1.02) per
# frozen frame, both engines. Out: logs/m13-bites.txt.
import json, os, re, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(H, "m12m", "bites12m.py")).read()
old_fail = '''FAIL = re.compile(r'FAIL|"pass":\\s*false|'''
assert src.count(old_fail) == 1, "bites12m's FAIL pattern moved"
src = src.replace(old_fail, '''FAIL = re.compile(r'short again|"bad":\\s*[1-9]|FAIL|"pass":\\s*false|''')
old_claim = '"s12-heldall": "pwords|fit|disagree|FAIL"'
assert src.count(old_claim) == 1, "bites12m's heldall claim moved"
src = src.replace(old_claim, '"s12-heldall": "pwords|fit|disagree|FAIL|short again|bad"')
exec(compile(src, "bites12m.py (as bites13 keys it)", "exec"), {"__name__": "__main__"})

L = sys.argv[1]
print("\n== --plate2 (RU-278 M8): inv12's overlap clause, the live and static plates frozen per frame, against the rest plate's ink (bound 1.02)")
for eng in ("chromium", "webkit"):
    for lab, f in (("plant --plate2", f"{L}/m12m-inv12-plate2.{eng}.json"), ("tip", f"{L}/m12m-inv12.{eng}.json")):
        if not os.path.exists(f): print(f"  {eng:8} {lab:15} no log"); continue
        rows = [r for r in json.load(open(f)) if r.get("cell") == "g10" and "againstRest" in r]
        over = [r for r in rows if r["againstRest"] > 1.02]
        worst = max((r["againstRest"] for r in rows), default=None)
        at = "; ".join(f"{r['bd']} {r['act']} +{r['at']} {r['againstRest']}" for r in over[:6])
        print(f"  {eng:8} {lab:15} {len(rows)} frames, {len(over)} over 1.02 (largest {worst}){': ' + at if at else ''}")
