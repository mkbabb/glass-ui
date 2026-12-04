# sum.py <cells.json>: prints each cell of the critic's round-3 probe, one build per line
# (the critic's sum.py, with taphover and thirdtap added).
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), d["at"])
L = list(d["cells"])
def lg(l): return f"upd={len(l['update'])} commit={l['commit']} grab={l['grab']} rel={l['release']}"
for cell in ["tapfocus","taphover","swipe","tap","vjs","twofinger","twoslide","catchup","holdtwo","thirdtap"]:
    print(f"\n## {cell}")
    for lab in L:
        c = d["cells"][lab].get(cell)
        if c is None: continue
        if "error" in c or "skipped" in c: print(f"  {lab}: {c}"); continue
        if cell == "twofinger":
            print(f"  {lab}: during now={c['duringBMoves']['now']} held={c['duringBMoves']['held']} {lg(c['duringBMoves']['log'])} | after now={c['afterBoth']['now']} held={c['afterBoth']['held']} {lg(c['afterBoth']['log'])} | tap now={c['thenTap']['now']} held={c['thenTap']['held']} {lg(c['thenTap']['log'])}")
        elif cell == "twoslide":
            print(f"  {lab}: aSliding={c['aSliding']['now']} duringB={c['duringB']['now']} afterA={c['afterALifts']['now']} {lg(c['afterALifts']['log'])} held={c['afterALifts']['held']}")
        elif cell == "catchup":
            print(f"  {lab}: " + " | ".join(f"{k}: max {v['maxStepPx']} @{v['atFrame']} moved {v['framesMoved']} end {v['end']} {lg(v['log'])}" for k, v in c.items()))
        elif cell == "swipe":
            print(f"  {lab}: scrollY={c['scrollY']} now={c['now']} {lg(c['log'])}")
        elif cell == "tap":
            print(f"  {lab}: {c['first']['now']} {c['first']['log']['commit']} | {c['second']['now']} {lg(c['second']['log'])}")
        elif cell == "vjs":
            print(f"  {lab}: " + " | ".join(f"{s}: taps {v['taps']} range {v['rangeTaps']} v0c {v['v0']['commit']} g{v['v0']['grab']}r{v['v0']['release']}" for s, v in c.items()))
        elif cell == "holdtwo":
            for part, v in c.items():
                print(f"  {lab} {part}: " + " | ".join(f"{k}: held={s['held']} veil={s['veil']} lens={s['lens']} fv={s['fv']} now={s['now']} {lg(s['log'])}" for k, s in v.items()))
        elif cell == "tapfocus":
            for k in ("track", "thumb"):
                print(f"  {lab} {k}: now={c[k]['now']} active={c[k]['active']} ring={c[k]['ring']} ev={c[k]['ev']}")
        elif cell == "taphover":
            for ctx, v in c.items():
                if ctx == "now": continue
                print(f"  {lab} {ctx}: (hover: hover)={v['rest']['mq']} " + " | ".join(f"{k}: hover={v[k]['hover']} strength={v[k]['strength']}" for k in ("rest", "t60", "t660", "t2160")))
        elif cell == "thirdtap":
            print(f"  {lab}: " + " | ".join(f"{k}: now={v['now']} held={v['held']} {lg(v['log'])}" for k, v in c.items()))
