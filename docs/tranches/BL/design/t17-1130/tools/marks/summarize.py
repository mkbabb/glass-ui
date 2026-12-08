"""summarize.py <marks readings dir> <run>...: the marks gates' figures, one line per gate
and engine, from each run's sheet, fold, scroll and stall readings (runs: cure, cure3, base)."""
import json
import sys
from pathlib import Path

root = Path(sys.argv[1])


def load(run, name):
    p = root / run / name
    return json.loads(p.read_text()) if p.exists() else None


def ink_max(lines, key):
    return max((ln.get(key, 0) for ln in lines), default=0)


for run in sys.argv[2:]:
    for eng in ("chromium", "webkit"):
        sheet = load(run, f"sheet-{eng}.json")
        fold = load(run, f"{eng}-final.json")
        if not sheet and not fold:
            continue
        print(f"== {run} {eng}")
        if sheet:
            for c in sheet["cells"]:
                past = [
                    (ln.get("pastLeft", 0), ln.get("pastRight", 0))
                    for m in c["marks"].values()
                    for ln in m.get("lines", [])
                    if ln.get("marked")
                ]
                props = sorted({p for a in c["animations"]["list"] for p in a["props"]})
                durs = sorted({a["duration"] for a in c["animations"]["list"]})
                print(
                    f"  sheet {c['vp']} {c['shape']}: marks {len(c['marks'])}, "
                    f"most past the words {max((max(p) for p in past), default=0)} px, "
                    f"animated {props} {durs} ms, reads in the draw window {sum(c['ledger'].get('inDrawWindow', {}).values()) if isinstance(c['ledger'].get('inDrawWindow'), dict) else c['ledger'].get('inDrawWindow')}"
                )
            for s in sheet["still"]:
                for mode in ("reduced", "print"):
                    m = s[mode]
                    cov = set(m["coverageFrame0VsRest"].values())
                    print(
                        f"  still {s['shape']} {mode}: running {m['frame0']['running']}, "
                        f"drawn {m['frame0']['drawn']}, coverage at frame 0 {sorted(cov)}"
                    )
                print(f"  still {s['shape']} forced: active {s['forced'].get('active')}")
                ns = s.get("noscript")
                if ns:
                    print(f"  still {s['shape']} no script: {json.dumps(ns)[:160]}")
            for v in sheet["inview"]:
                print(f"  in view: below the fold after 1 s {v['belowFoldAfter1s']}, scrolled in {v['afterScrollIntoView']}")
        if fold:
            cells = fold["cells"]
            for shape in ("underline", "highlight"):
                comp = cells.get(f"comp-{shape}")
                if comp:
                    sw = comp["swap"]
                    worst = max(sw.items(), key=lambda kv: kv[1]["pixels"])
                    print(
                        f"  swap {shape}: px per fixture "
                        + ", ".join(f"{k} {v['pixels']}" for k, v in sw.items())
                        + f"; worst {worst[0]}"
                    )
                late = cells.get(f"late-{shape}")
                if late:
                    print(f"  late face {shape}: landed vs rest {late['swapLandedVsRest']}, after the face {late['afterFaceVsRest']}")
                far = cells.get(f"far-{shape}")
                if far:
                    print(f"  far {shape}: at load {far['atLoad']}, after 1 s {far['after1s']}, landed vs rest {far['swapLandedVsRest']}")
                clip = cells.get(f"clipped-{shape}")
                if clip:
                    print(f"  clipped {shape}: magenta {json.dumps(clip['magenta'])[:200]}")
            for mode in ("sel-light", "sel-dark", "sel-forced"):
                c = cells.get(mode)
                if not c:
                    continue
                rows = c["rows"]
                out = []
                for k in ("ref", "final", "bite"):
                    r = rows.get(k)
                    if r:
                        out.append(f"{k} text px {r['plain']['textColourPx']} -> {r['selected']['textColourPx']} selected")
                print(f"  {mode}: " + "; ".join(out))
            for mode in ("static-skip", "static-fold", "static-misc"):
                c = cells.get(mode)
                if not c:
                    continue
                rows = c["rows"].values()
                cross = max((r.get("crossDevicePx", 0) for r in rows), default=0)
                pieces = sorted({r.get("pieces") for r in rows if "pieces" in r})
                print(f"  {mode}: {len(c['rows'])} rows, most ink crossed {cross} device px, pieces {pieces}")
    sc = load(run, "scroll-chromium.json")
    if sc:
        for c in sc["cells"]:
            print(f"  scroll {c['cand']}: running 100 ms after the stop {c['runningAt100msAfterStop']}, at 1 s {c['runningAt1s']}")
    st = load(run, "stall-chromium.json")
    if st:
        for c in st["cells"]:
            print(
                f"  stall {c['cell']}: animated {c['animatedProperties']}, running at the task {c['runningAtTask']}, "
                f"progress at the task's start {c['progressAtTaskStart']}, moved inside the task {c['controlMovedInsideTask']}"
            )
