"""summarize-r8.py: the eighth pass's tables (round 6 of the cure).

    python3 -I summarize-r8.py [section ...]

witness-r8's lanes read four trees from data/r8/: plain (release/11.1.1 at 82d8691c8), r5
(it with round 5's patch, cure-round5.patch), cure (it with cure.patch) and c1112
(release/11.1.2 at 952126cf2 with cure.patch). G-2's lanes (exits, frames, stall) read the
cure and c1112 from data/r8/ and 11.1.1 from data/r7/, whose plain tree is this one's src
and tests, file for file. Sections: held, turn, reaim, halo, exits, frames, stall. With
none, all.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
R7 = os.path.join(HERE, "data", "r7")
R8 = os.path.join(HERE, "data", "r8")
TREES = ("plain", "r5", "cure", "c1112")


def read(path):
    if not os.path.exists(path):
        return None
    with open(path) as f:
        return json.load(f)


def cells(lane, eng, tree, gpu=False):
    d = read(os.path.join(R8, f"witness-r8-{lane}{'-gpu' if gpu else ''}-{eng}-{tree}.json"))
    return (d or {}).get("cells", {})


def pct(v):
    return f"{v * 100:.2f} %"


def section_held():
    print("\n### held: a release toward the edge, the host keeping the sheet open (1.5 s after)\n")
    print("| cell | engine | tree | px at release; fewest after | 1.5 s after: px on screen, --detent-t, grip in reach | frames back to rest; stands on the way | scrim: fewest after; 1.5 s after (pointer events) | a click on the page's button: lands on, acts | asks |")
    print("|---|---|---|---|---|---|---|---|---|")
    for cell in ("rail-peek", "rail-open", "rail-peek-touch", "held", "kf-upright", "kf-upright-now"):
        for eng in ("chromium", "webkit"):
            for tree in TREES:
                r = cells("held", eng, tree).get(cell)
                if r is None:
                    continue
                if r.get("error"):
                    print(f"| {cell} | {eng} | {tree} | error {r['error'][:90]} |")
                    continue
                a = r["after"]
                if not a.get("mounted"):
                    print(f"| {cell} | {eng} | {tree} | {r['atRelease']}; {r['fewestAfter']} | gone {r.get('goneAfterMs')} ms after the release; rises shown {r.get('risesWhileShown')} | | | | {a.get('asks')} |")
                    continue
                px = a["onScreenPx"]
                rest = r["rest"]["onScreenPx"]
                pxs = f"**{px}**" if abs(px - rest) > 1 else str(px)
                sc = a.get("scrim")
                scr = "none" if not sc else f"{r.get('scrimFewestAfter')}; {sc['opacity']} ({sc['pointerEvents']})"
                click = "-" if "pageButtonActed" not in r else f"{a.get('pressLandsOn')}, {'acts' if r['pageButtonActed'] else 'does not act'}"
                print(f"| {cell} | {eng} | {tree} | {r['atRelease']}; {r['fewestAfter']} | {pxs} (rest {rest}), {a['detentT']}, {'yes' if a['gripInReach'] else 'no'} | {r['framesBackToRest']}; {r['standsOnTheWayBack']} | {scr} | {click} | {a['asks']} |")


def stalls(seq):
    """Frames on which the box stood still between two moves the same way: a zero step
    whose nearest moves before and after go the same way (a zero step between moves that
    go opposite ways is the apex of a turn, not a stall)."""
    v = [x for x in seq if isinstance(x, (int, float))]
    d = [b - a for a, b in zip(v, v[1:])]
    n = 0
    for i, x in enumerate(d):
        if x != 0:
            continue
        before = next((y for y in reversed(d[:i]) if y != 0), 0)
        after = next((y for y in d[i + 1:] if y != 0), 0)
        if before and after and (before > 0) == (after > 0):
            n += 1
    return n


def section_turn():
    print("\n### turn: a leg that replaces a running one (three runs each)\n")
    print("| cell | engine | tree | frames around the turn (the bar marks it), px on screen (run 1) | frames stalled around the turn (runs) | first frame the new way (runs) | frames on the old way first (runs) | largest step |")
    print("|---|---|---|---|---|---|---|---|")
    for cell in ("right-escape", "right-reopen", "tall-escape"):
        for eng in ("chromium", "webkit"):
            for tree in TREES:
                cs = cells("turn", eng, tree, gpu=eng == "chromium")
                runs = [cs.get(f"{cell}#{k}") for k in (1, 2, 3)]
                runs = [r for r in runs if r]
                if not runs:
                    continue
                ok = [r for r in runs if not r.get("error")]
                if not ok:
                    print(f"| {cell} | {eng} | {tree} | error {runs[0]['error'][:90]} |")
                    continue
                stands = [stalls(r["aroundTurn"]) for r in ok]
                st = ", ".join(map(str, stands))
                st = f"**{st}**" if max(stands) > 0 else st
                around = " ".join("\\|" if v == "|" else str(v) for v in ok[0]["aroundTurn"])
                print(f"| {cell} | {eng}{' GPU' if eng == 'chromium' else ''} | {tree} | {around} | {st} | {', '.join(str(r['firstFrameNewWay']) for r in ok)} | {', '.join(str(r['oldWayFrames']) for r in ok)} | {max(r['largestStep'] for r in ok)} |")


def section_reaim():
    print("\n### reaim: a rung the host writes during the open (two runs each)\n")
    print("| cell | engine | tree | frames around the write (the bar marks it), px on screen (run 1) | stalls around the write (runs); stands mid-travel in the open (runs) | frames moving back (runs) | largest step |")
    print("|---|---|---|---|---|---|---|")
    for cell in ("to-0.42-at-3", "to-1-at-3", "to-0.42-at-12", "to-1-at-12"):
        for eng in ("chromium", "webkit"):
            for tree in TREES:
                cs = cells("reaim", eng, tree, gpu=eng == "chromium")
                runs = [cs.get(f"{cell}#{k}") for k in (1, 2)]
                ok = [r for r in runs if r and not r.get("error")]
                if not ok:
                    if any(runs):
                        print(f"| {cell} | {eng} | {tree} | error {[r for r in runs if r][0].get('error', '')[:90]} |")
                    continue
                stands = [r["standsMidTravel"] for r in ok]
                st = ", ".join(map(str, stands))
                sl = [stalls(r["aroundAim"]) for r in ok]
                st = f"{', '.join(map(str, sl))}; {st}"
                st = f"**{st}**" if max(stands) > 0 or max(sl) > 0 else st
                print(f"| {cell} | {eng}{' GPU' if eng == 'chromium' else ''} | {tree} | {' '.join(chr(92) + '|' if v == '|' else str(v) for v in ok[0]['aroundAim'])} | {st} | {', '.join(str(r['framesMovingBack']) for r in ok)} | {max(r['largestStep'] for r in ok)} |")


def section_halo():
    print("\n### halo: the frost sampler's leading edge against the plate's, every frame\n")
    print("| cell | engine | tree | open: frames, largest gap px, frames over 1 px | at rest | close: frames, largest gap px, frames over 1 px |")
    print("|---|---|---|---|---|---|")
    for cell in ("right-det", "det-tall"):
        for eng in ("chromium", "webkit"):
            for tree in TREES:
                r = cells("halo", eng, tree, gpu=eng == "chromium").get(cell)
                if r is None:
                    continue
                if r.get("error"):
                    print(f"| {cell} | {eng} | {tree} | error {r['error'][:90]} |")
                    continue
                o, c = r["open"], r["close"]
                print(f"| {cell} | {eng} | {tree} | {o['frames']}, {o['largest']}, {o['over1px']} | {r['atRest']} | {c['frames']}, {c['largest']}, {c['over1px']} |")


def rows(path):
    d = read(path) or []
    return [r for r in d[1:] if isinstance(r, dict) and "meta" not in r]


def exits_rows(eng, tree):
    if tree == "plain":
        return rows(os.path.join(R7, f"exits-all-{eng}-plain.json"))
    return rows(os.path.join(R8, f"exits-all-{eng}-{tree}.json"))


def section_exits():
    for eng in ("chromium", "webkit"):
        sets = {t: exits_rows(eng, t) for t in ("plain", "cure", "c1112")}
        if not any(sets.values()):
            continue
        print(f"\n### exits by cell, {eng}\n")
        print("| cell (routes) | 11.1.1 (data/r7): first frame px; last frame seen at most; exit frames; largest fall; scrim | cure | 11.1.2 with the cure |")
        print("|---|---|---|---|")
        order = []
        for rs in sets.values():
            for r in rs:
                cell = r["id"].split(":")[0]
                if cell not in order:
                    order.append(cell)

        def fold(rs):
            if not rs:
                return "not read"
            unclosed = [r["id"].split(":")[1] for r in rs if not r.get("closed") and not r.get("skipped") and not r.get("error")]
            errs = [r["id"].split(":")[1] for r in rs if r.get("error")]
            rs = [r for r in rs if r.get("closed") and not r.get("error") and not r.get("skipped")]
            if not rs:
                return "not read" + (f" (did not close: {', '.join(unclosed)})" if unclosed else "") + (f" (error: {', '.join(errs)})" if errs else "")
            first = sorted({f"{r['openFirst']['onScreen'][0]}x{r['openFirst']['onScreen'][1]}" for r in rs if r.get("openFirst")})
            seen = max(r["lastFrame"]["seen"] for r in rs)
            fr = [r["exitFrames"] for r in rs]
            drop = max(r["maxDrop"] for r in rs)
            sc = [r.get("scrim") for r in rs if r.get("scrim")]
            scrim = "none" if not sc else ("**cuts**" if any(x["cuts"] for x in sc) else "no cut")
            seen_s = pct(seen)
            seen_s = f"**{seen_s}**" if seen > 0.01 else seen_s
            drop_s = f"**{drop}**" if drop > 0.2 else str(drop)
            extra = (f" (did not close: {', '.join(unclosed)})" if unclosed else "") + (f" (error: {', '.join(errs)})" if errs else "")
            return f"{', '.join(first)}; {seen_s}; {min(fr)}-{max(fr)}; {drop_s}; {scrim}{extra}"

        for cell in order:
            g = {t: [r for r in rs if r["id"].split(":")[0] == cell] for t, rs in sets.items()}
            routes = sorted({r["id"].split(":")[1] for rs in g.values() for r in rs})
            print(f"| {cell} ({', '.join(routes)}) | {fold(g['plain'])} | {fold(g['cure'])} | {fold(g['c1112'])} |")


def frames_rows(eng, tree):
    tag = "frames-gpu" if eng == "chromium" else "frames"
    if tree == "plain":
        return rows(os.path.join(R7, f"witness-r7-{tag}-{eng}-plain.json"))
    return rows(os.path.join(R8, f"witness-r7-{tag}-{eng}-{tree}.json"))


def section_frames():
    print("\n### frames by cell (three runs each)\n")
    print("| cell | engine | tree | open's first frame px | box along the axis, open / close | largest rise / fall between two frames | last frame px (seen) | gaps over 40 ms |")
    print("|---|---|---|---|---|---|---|---|")
    renderer = set()
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure", "c1112"):
            rs = frames_rows(eng, tree)
            order = []
            for r in rs:
                if r["id"] not in order:
                    order.append(r["id"])
            for cell in order:
                g = [r for r in rs if r["id"] == cell and not r.get("error")]
                if not g:
                    print(f"| {cell} | {eng} | {tree} | error |")
                    continue
                renderer.update(r.get("renderer") for r in g)
                first = sorted({r["openFirst"]["on"] for r in g})
                o = (min(r["openSize"][0] for r in g), max(r["openSize"][1] for r in g))
                c = (min(r["closeSize"][0] for r in g), max(r["closeSize"][1] for r in g))
                rise = max(r["openRise"]["by"] for r in g)
                fall = max(r["closeFall"]["by"] for r in g)
                last = sorted({(r["lastFrame"]["on"], r["lastFrame"]["seen"]) for r in g})
                gaps = sum(r["exitGaps"] for r in g)
                b = lambda v, red: f"**{v}**" if red else str(v)
                print(f"| {cell} | {eng}{' GPU' if eng == 'chromium' else ''} | {tree} | {b(', '.join(map(str, first)), max(first) > 0)} | {o[0]}-{o[1]} / {b(f'{c[0]}-{c[1]}', c[0] != c[1])} | {rise} / {b(fall, fall > 0.2)} | {b(', '.join(f'{a} ({pct(s_)})' for a, s_ in last), any(s_ > 0.01 for _, s_ in last))} | {gaps} |")
    print(f"\nrenderer: {', '.join(sorted(str(x) for x in renderer))}")


def section_stall():
    print("\n### stall (Chromium, GPU lane, screencast frames, a 200 ms hold)\n")
    print("| cell | leg | tree | frames in the hold, distinct edges | largest move between two frames (from, to, gap ms) |")
    print("|---|---|---|---|---|")
    for tree, base in (("plain", R7), ("cure", R8)):
        for r in rows(os.path.join(base, f"witness-r7-stall-gpu-chromium-{tree}.json")):
            if r.get("error"):
                print(f"| {r['id']} | {r['leg']} | {tree} | error {r['error'][:80]} |")
                continue
            m = r["largestMove"]
            print(f"| {r['id']} | {r['leg']} | {tree} | {r['framesInHold']}, {r['edgesInHold']} | {m.get('by')} ({m.get('from')}, {m.get('to')}, {m.get('dt')}) |")


SECTIONS = {
    "held": section_held,
    "turn": section_turn,
    "reaim": section_reaim,
    "halo": section_halo,
    "exits": section_exits,
    "frames": section_frames,
    "stall": section_stall,
}



def section_upright():
    print("\n### kf-upright: px on screen and opacity per frame after the release\n")
    for eng in ("chromium", "webkit"):
        for tree in TREES:
          for cell in ("kf-upright", "kf-upright-now"):
            r = cells("held", eng, tree).get(cell)
            if not r or r.get("error"):
                continue
            print(f"- {cell}, {eng} {tree}: rises while more than 0.1 shows {r['risesWhileShown']}; gone {r['goneAfterMs']} ms after the release")
            print(f"  - px: {' '.join(map(str, r['onScreen'][:24]))}")
            print(f"  - opacity: {' '.join(map(str, r['opacity'][:24]))}")


SECTIONS["upright"] = section_upright

if __name__ == "__main__":
    for name in sys.argv[1:] or list(SECTIONS):
        SECTIONS[name]()
