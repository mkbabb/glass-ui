# sum.py <c-3.json>: prints each cell of the critic r3 probe, one build per line.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), d["at"])
L = list(d["cells"])
def lg(l): return f"upd={len(l['update'])} commit={l['commit']} grab={l['grab']} rel={l['release']}"
for cell in ["twofinger","twoslide","catchup","glide","swipe","tap","vjs","engage","veil","holdtwo","tapfocus","stillglide","rangeglide","vglide"]:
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
        elif cell == "glide":
            print(f"  {lab}: " + " | ".join(f"{k}: max {v['maxStepPx']} afterLift {v['maxStepAfterLiftPx']} now {v['now']} commits {v['log']['commit']}" for k, v in c.items()))
        elif cell == "swipe":
            print(f"  {lab}: scrollY={c['scrollY']} now={c['now']} {lg(c['log'])}")
        elif cell == "tap":
            print(f"  {lab}: {c['first']['now']} {c['first']['log']['commit']} | {c['second']['now']} {lg(c['second']['log'])}")
        elif cell == "vjs":
            print(f"  {lab}: " + " | ".join(f"{s}: taps {v['taps']} range {v['rangeTaps']} v0c {v['v0']['commit']} g{v['v0']['grab']}r{v['v0']['release']}" for s, v in c.items()))
        elif cell == "engage":
            print(f"  {lab}: " + " | ".join(f"{k}: held={v['held']} bg={v['bg']} tf={v['transform']} carriers={v['carriers']}" for k, v in c.items()))
        elif cell == "veil":
            print(f"  {lab}: " + " | ".join(f"{k}: held={v['held']} after={[(a['ms'], a['veil'], a['lens'], a['fv']) for a in v['after']]}" for k, v in c.items()))
        elif cell == "holdtwo":
            for part, v in c.items():
                print(f"  {lab} {part}: " + " | ".join(f"{k}: held={s['held']} veil={s['veil']} lens={s['lens']} fv={s['fv']} now={s['now']} {lg(s['log'])}" for k, s in v.items()))
        elif cell == "tapfocus":
            for k in ("track", "thumb"):
                print(f"  {lab} {k}: now={c[k]['now']} active={c[k]['active']} ring={c[k]['ring']} ev={c[k]['ev']}")
        elif cell == "stillglide":
            print(f"  {lab}: max {c['maxStepPx']} moving {c['movingFrames']} settled {c['settledMsAfterSecondMove']} ms thumb-finger {c['afterStill']} {lg(c['log'])} steps {c['steps'][:24]}")
        elif cell == "rangeglide":
            print(f"  {lab}: " + " | ".join(f"{k}: hit={v['hit']} maxHi {v['maxStepHiPx']} maxLo {v['maxStepLoPx']} hiTravel {v['hiTravel']} loTravel {v['loTravel']} now {v['now']} {lg(v['log'])}" for k, v in c.items()))
        elif cell == "vglide":
            print(f"  {lab}: max {c['maxStepPx']} travel {c['travel']} scrolled {c['scrolled']} now {c['now']} {lg(c['log'])}")
