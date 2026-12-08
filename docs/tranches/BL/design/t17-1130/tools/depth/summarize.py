"""summarize.py <readings json>...: the depth gates' figures from gates.mjs's readings, one
line per cell, page and scene."""
import json
import statistics
import sys
from collections import defaultdict


# The demo scroller's `scroll-padding-block-end` (5.75rem, the dock's clearance; no safe area
# headless), which the scene's view timeline takes as its end inset.
INSET = 92


def f(x, n=3):
    return "-" if x is None else round(x, n)


for path in sys.argv[1:]:
    rec = json.load(open(path))
    print(f"== {path.rsplit('/', 1)[-1]} ({rec['engine']} {rec.get('version', '')})")
    cost = defaultdict(lambda: defaultdict(list))
    for key, cell in rec["cells"].items():
        part, vp = key.split("·", 1)
        if isinstance(cell, dict) and "failed" in cell:
            print(f"  {key}: FAILED {cell['failed'][:200]}")
            continue
        if part == "cover":
            for page, pr in cell.items():
                for sc in pr["scenes"]:
                    for run_i, run in enumerate(sc["offsets"][0]["runs"]):
                        rows = [o["runs"][run_i] for o in sc["offsets"]]
                        if run["depth"] == "behind":
                            print(
                                f"  cover {vp} {page} {sc['scene']} behind '{run['text'][:16]}': "
                                f"line {f(max(r['lineMax'] for r in rows))}, word {f(max(r['wordMax'] for r in rows))}, "
                                f"letter {f(max(r['letterMax'] for r in rows))} ('{max(rows, key=lambda r: r['letterMax'])['worstLetter']}'), "
                                f"contrast min {f(min(r['cMin'] for r in rows), 2)}"
                            )
                        else:
                            print(
                                f"  cover {vp} {page} {sc['scene']} front '{run['text'][:16]}': "
                                f"covered {f(max(r['cover'] for r in rows))}, on the figure {f(min(r['onFigure'] for r in rows))}-{f(max(r['onFigure'] for r in rows))}, "
                                f"contrast min {f(min(r['cMin'] for r in rows), 2)}, share under 4.5:1 {f(max(r['lowShare'] for r in rows))}"
                            )
                if pr.get("errors"):
                    print(f"  cover {vp} {page} errors {pr['errors'][:3]}")
        elif part == "scroll":
            for page, pr in cell.items():
                fl = pr["flow"]
                print(f"  flow {vp} {page}: page wider {fl['docWider']}, scroller wider {fl['scrollerWider']}, view timelines {pr['supportsViewTimeline']}")
                for sc in pr["scenes"]:
                    if not sc["lag"]:
                        print(f"  rate {vp} {page} {sc['scene']}: no lag, text {sc['textRate']}, scene {sc['sceneRate']}")
                        continue
                    # The view timeline is inset by the scroller's scroll padding (view-timeline-inset
                    # auto): the demo's scroller keeps INSET px at its end for the dock.
                    s_eff = sc["S"] - INSET
                    exp = 100 * (1 - 2 * sc["T"] / (s_eff + sc["H"]))
                    start = max(-sc["T"], min(sc["T"], sc["T"] * (2 * (s_eff - sc["topAtStart"]) / (s_eff + sc["H"]) - 1)))
                    print(
                        f"  rate {vp} {page} {sc['scene']} ({sc['lag']}): lag {sc['lagRate']} per 100 against {f(exp)} "
                        f"(the formula without the inset {f(sc['lagExpected'])}), text {sc['textRate']}, largest jump over the rate {f(sc['maxJumpOverRate'])}, "
                        f"offset at the start {f(sc['offsetAtStart'])} against {f(start)}, wholly below {sc['offsetWhollyBelow']}, wholly above {sc['offsetWhollyAbove']} (T {sc['T']}), "
                        f"figure outside its scene {sc['figureOutsideScenePx']} px"
                    )
        elif part == "still":
            for page, pr in cell.items():
                for mode in ("motion", "reduced"):
                    for sc in pr[mode]:
                        pic = sc.get("picture")
                        print(
                            f"  still {vp} {page} {mode} {sc['scene']}: height {sc['h']}, animations {sc['anims']}, translate {sc['translate']}"
                            + (f", picture {pic['pic']} in a window {pic['win']}" if pic else "")
                        )
        elif part == "name":
            for page, scenes in cell.items():
                for sc in scenes:
                    print(
                        f"  name {vp} {page}: {sc['aria'][:60]!r}, repeated strings {sc['dupStrings']}, hidden text {sc['ariaHiddenText']}, "
                        f"drag {sc['drag']!r}, triple {sc['triple']}"
                    )
        elif part == "restraint":
            for page, pr in cell.items():
                for sc in pr["per"]:
                    print(
                        f"  restraint {vp} {page} {sc['scene']}: lags {sc['lags']}, a lag that is text or holds it {sc['lagIsTextOrHoldsText']}, "
                        f"a lag in a stage {sc['lagInStage']}, figure shadow {sc['figureShadow']['box']}, presses under runs {sc['pressInFigureUnderRuns']}"
                    )
                print(f"  restraint {vp} {page}: most moving scenes in view {pr['mostMovingScenesInView']}, title or stage scenes {pr['mostTitleOrStageScenesInView']}")
        elif part == "leak":
            print(f"  leak {vp}: " + "; ".join(f"{k} {v['position']} z {v['zIndex']} anim {v['animation'][:20]}" for k, v in cell.items()))
        elif part == "cost":
            for k, v in cell.items():
                page, variant = k.split("·")[0], k.split("·")[1]
                if "trace" not in v:
                    # WebKit: no trace; the animations, style writes and frame pacing.
                    anims = sorted({f"{a['name']}:{'+'.join(a['props'])}:{a['timeline']}" for sc in v.get("animations", []) for a in sc})
                    pc = v.get("pacing", {})
                    print(f"  cost {vp} {k}: animations {anims}, style writes {v.get('styleWrites')}, frames {pc.get('frames')} p50 {pc.get('p50')} p95 {pc.get('p95')} max {pc.get('max')} over 33 ms {pc.get('over33')}")
                    continue
                t = v["trace"]
                cost[(vp, page)][variant].append(
                    (t["layouts"], t.get("layoutRoots"), t["paints"], t["mainMsPerStep"], v["styleWrites"], v["pacing"].get("p95"))
                )
                if variant == "built":
                    lis = v["listeners"]
                    cost[(vp, page)]["_listeners"] = [lis.get("scroller"), lis.get("scenes")]
    for (vp, page), vs in cost.items():
        for variant, rows in vs.items():
            if variant.startswith("_"):
                print(f"  cost {vp} {page} listeners on the scroller and scenes {rows}")
                continue
            ms = [r[3] for r in rows]
            print(
                f"  cost {vp} {page} {variant}: layouts {[r[0] for r in rows]} rooted {[r[1] for r in rows][0]}, paints {[r[2] for r in rows]}, "
                f"main ms per step {[round(m, 1) for m in ms]} (median {round(statistics.median(ms), 1)}), style writes {[r[4] for r in rows]}, p95 frame {[r[5] for r in rows]}"
            )
