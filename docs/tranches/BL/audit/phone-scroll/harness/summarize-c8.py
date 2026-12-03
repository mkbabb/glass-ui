"""summarize-c8.py: the round-8 critic's tables, from harness/data/c8/ (summarize-k8.py pointed
at it, with the slide tree's column read as c1112 and this critic's floor lane beside it).

    python3 -I summarize-c8.py [section ...]

Three trees: plain (release/11.1.1 at 82d8691c8), cure (it with cure.patch) and c1112
(release/11.1.2 at 697e7b750 with cure.patch); the floor lane also reads fix (cure with this
critic's one-line trial in SheetContent.vue). Sections: held, halo, exits, rtl, edge, strip,
lands, refit, floor. With none, all of those.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
K7 = os.path.join(HERE, "data", "c8")
R8 = K7
TREES = ("plain", "cure", "c1112")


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
                print(f"| {cell} | {eng} | {tree} | {r['atRelease']}; {r['fewestAfter']} | {pxs} (rest {rest}), {round(float(a['detentT']), 3) if a['detentT'] not in (None, '') else a['detentT']}, {'yes' if a['gripInReach'] else 'no'} | {r['framesBackToRest']}; {r['standsOnTheWayBack']} | {scr} | {click} | {a['asks']} |")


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
                r = cells("halo", eng, tree).get(cell)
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
    return rows(os.path.join(K7, f"exits-all-{eng}-{tree}.json"))


def section_exits():
    for eng in ("chromium", "webkit"):
        sets = {t: exits_rows(eng, t) for t in TREES}
        if not any(sets.values()):
            continue
        print(f"\n### exits by cell, {eng}\n")
        print("| cell (routes) | plain: first frame px; last frame seen at most; exit frames; largest fall; scrim | cure | c1112 |")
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
    return rows(os.path.join(K7, f"witness-r7-{tag}-{eng}-{tree}.json"))


def section_frames():
    print("\n### frames by cell (three runs each)\n")
    print("| cell | engine | tree | open's first frame px | box along the axis, open / close | largest rise / fall between two frames | last frame px (seen) | gaps over 40 ms |")
    print("|---|---|---|---|---|---|---|---|")
    renderer = set()
    for eng in ("chromium", "webkit"):
        for tree in TREES:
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
    "exits": section_exits,
    "frames": section_frames,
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



from collections import defaultdict


def rtl():
    d = {}
    print("| dir | surface | engine | tree | before: centre, root box, clientLeft, pad L/R | open | after |")
    print("|---|---|---|---|---|---|---|")
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            for r in rows(os.path.join(K7, f"witness-r7-rtl-{eng}-{tree}.json")):
                if r.get("error"):
                    print(f"| {r.get('id')} | | {eng} | {tree} | error {r['error'][:80]} |")
                    continue
                def f(x):
                    return f"{x['centre']}, {x['rootBox'][0]}-{x['rootBox'][1]}, {x['clientLeft']}, {x['padLeft']}/{x['padRight']}"
                print(f"| {r['dir']} | {r['surface']} | {eng} | {tree} | {f(r['before'])} | {f(r['open'])} | {f(r['after'])} |")


def load(name, engine, tree):
    p = os.path.join(K7, f"{name}-{engine}-{tree}.json")
    if not os.path.exists(p):
        return None
    with open(p) as f:
        return json.load(f)


def heldAt(seq):
    """Frames after the release that stand where the plate was let go."""
    n = 0
    for x in seq[1:]:
        if x != seq[0]:
            break
        n += 1
    return n


def hist():
    print("| cell | engine | tree | host's delay ms | rises (runs) | climb above its lowest px (runs) | frames held where it was let go (runs) | gone after ms (runs) |")
    print("|---|---|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("critic-r6-hist", engine, tree)
            if not d:
                continue
            by = defaultdict(list)
            for k, v in d["cells"].items():
                by[k.rsplit("/", 1)[0]].append(v)
            for cell, vs in by.items():
                if any("error" in v for v in vs):
                    print(f"| {cell} | {engine} | {tree} | error | | | |")
                    continue
                delay = ", ".join(str(v["hostDelayMs"]) for v in vs)
                rises = ", ".join(str(v["rises"]) for v in vs)
                climb = ", ".join(str(v["climbAfterLowest"]) for v in vs)
                held = ", ".join(str(heldAt(v["onScreen"])) for v in vs)
                gone = ", ".join(str(v["goneAfterMs"]) for v in vs)
                print(f"| {cell} | {engine} | {tree} | {delay} | {rises} | {climb} | {held} | {gone} |")


def fling():
    print("| cell | engine | tree | px at release | fewest after | frames at 0 px | least --detent-t | px 1.5 s after |")
    print("|---|---|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("critic-r6-fling", engine, tree)
            if not d:
                continue
            for k, v in d["cells"].items():
                if "error" in v:
                    print(f"| {k} | {engine} | {tree} | error {v['error'][:60]} | | | | |")
                    continue
                print(f"| {k} | {engine} | {tree} | {v['atRelease']} | {v['fewest']} | {v['framesAtZero']} | {v['leastDetentT']} | {v['endPx']} |")


def idle():
    print("| run | engine | tree | anims at rest | close: timeline, page clock, start, current | first frames after Escape (ms, px) | gone after ms |")
    print("|---|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("critic-r6-idle", engine, tree)
            if not d:
                continue
            for k, v in d["cells"].items():
                if "error" in v:
                    print(f"| {k} | {engine} | {tree} | error {v['error'][:60]} | | | |")
                    continue
                c = v.get("close") or {}
                a = (c.get("animations") or [{}])
                a0 = a[0] if a else {}
                cl = f"{c.get('timeline')}, {round(c.get('perfNow', 0), 1)}, {a0.get('startTime')}, {a0.get('currentTime')}"
                ff = " ".join(f"{t}:{p}" for t, p in v["firstFrames"][:5])
                print(f"| {k} | {engine} | {tree} | {v.get('ambient', '')} | {cl} | {ff} | {v['goneAfterMs']} |")


def held():
    print("| cell | engine | tree | px at release; fewest after | 1.5 s after: px, --detent-t | rises shown; gone after ms |")
    print("|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("witness-r8-held", engine, tree)
            if not d:
                continue
            cells = d.get("cells", d)
            for k, v in cells.items():
                if not isinstance(v, dict):
                    continue
                if "error" in v:
                    print(f"| {k} | {engine} | {tree} | error | | |")
                    continue
                a = v.get("after", {})
                print(f"| {k} | {engine} | {tree} | {v.get('atRelease')}; {v.get('fewestAfter')} | {a.get('onScreenPx')}, {a.get('detentT')} | {v.get('risesWhileShown')}; {v.get('goneAfterMs')} |")


def settle():
    print("| cell | engine | tree | frames around the Escape (the bar marks it), px on screen (run 1) | frames standing before the first fall (runs) |")
    print("|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("critic-r6-settle", engine, tree)
            if not d:
                continue
            by = defaultdict(list)
            for k, v in d["cells"].items():
                by[k.rsplit("/", 2)[0]].append(v)
            for cell, vs in by.items():
                if any("error" in v for v in vs):
                    print(f"| {cell} | {engine} | {tree} | error | |")
                    continue
                seq = " ".join("\\|" if x == "|" else str(x) for x in vs[0]["aroundTurn"][:9])
                print(f"| {cell} | {engine} | {tree} | {seq} | {', '.join(str(v['standsBeforeFall']) for v in vs)} |")


def histcpu():
    print("| tree | input | host's delay ms (8 runs) | climb above its lowest px (8 runs) | frames held where it was let go (8 runs) |")
    print("|---|---|---|---|---|")
    for tree in TREES:
        d = load("critic-r6-histcpu", "chromium", tree)
        if not d:
            continue
        for dev in ["phone", "phone-mouse"]:
            vs = [v for k, v in d["cells"].items() if k.startswith(f"back/{dev}/")]
            print(f"| {tree} | {dev} | {', '.join(str(v.get('hostDelayMs')) for v in vs)} | {', '.join(str(v.get('climbAfterLowest')) for v in vs)} | {', '.join(str(heldAt(v['onScreen'])) for v in vs)} |")



def histbrief():
    """hist's cells the record prints: Back and the 30 and 50 ms answers."""
    names = {"back/phone": "Back, a finger", "lag30/phone": "a 30 ms answer, a finger",
             "lag50/phone": "a 50 ms answer, a finger", "back/phone-mouse": "Back, a mouse",
             "lag30/phone-mouse": "a 30 ms answer, a mouse", "lag50/phone-mouse": "a 50 ms answer, a mouse"}
    print("| cell | engine | tree | host's delay ms (runs) | climb px (runs) | frames held where it was let go (runs) | gone after ms (runs) |")
    print("|---|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for cell, label in names.items():
            for tree in TREES:
                d = load("critic-r6-hist", engine, tree)
                if not d:
                    continue
                vs = [v for k, v in d["cells"].items() if k.rsplit("/", 1)[0] == cell and "error" not in v]
                if not vs:
                    continue
                j = lambda f: ", ".join(str(f(v)) for v in vs)
                print(f"| {label} | {engine} | {tree} | {j(lambda v: v['hostDelayMs'])} | {j(lambda v: v['climbAfterLowest'])} | {j(lambda v: heldAt(v['onScreen']))} | {j(lambda v: v['goneAfterMs'])} |")


SECTIONS.update({"upright": section_upright, "rtl": rtl, "hist": hist, "histcpu": histcpu, "settle": settle, "histbrief": histbrief})

def critic(lane, eng, tree):
    d = load(f"critic-q7-{lane}", eng, tree)
    return (d or {}).get("cells", {})


def edge():
    print("| cell | engine | tree | open's first frame: plate px/sampler px (runs) | close's last frame: plate px/sampler px (runs) | largest gap between the two edges | scrim cuts (runs) |")
    print("|---|---|---|---|---|---|---|")
    for base in ("right-det", "right-det-free", "left-det", "right-det-rm", "right-det-free-rm"):
        for eng in ("chromium", "webkit"):
            for tree in ("plain", "cure"):
                runs = [v for k, v in critic("edge", eng, tree).items() if k.split("#")[0] == base]
                if not runs:
                    continue
                if any("error" in r for r in runs):
                    print(f"| {base} | {eng} | {tree} | error | | | |")
                    continue
                first = ", ".join(f"{r['first']['plate']}/{r['first']['halo']}" for r in runs)
                last = ", ".join(f"{r['last']['plate']}/{r['last']['halo']}" for r in runs)
                gap = max(r["largestGap"] for r in runs)
                cuts = "; ".join(", ".join(r["scrimCuts"]) or "none" for r in runs)
                print(f"| {base} | {eng} | {tree} | {first} | {last} | {gap} | {cuts} |")


def strip():
    print("| cell | engine | tree | at the release: px, --detent-t | px on the frames after the release (first 6) | last frame px; frames to the unmount | largest step | scrim after the release (first 4), last |")
    print("|---|---|---|---|---|---|---|---|")
    for cell in ("strip-mouse-modal0", "strip-touch-modal0", "strip-mouse-modal1", "strip-touch-modal1"):
        for eng in ("chromium", "webkit"):
            for tree in ("plain", "cure"):
                r = critic("strip", eng, tree).get(cell)
                if r is None:
                    continue
                if "error" in r:
                    print(f"| {cell} | {eng} | {tree} | error | | | | |")
                    continue
                a = r["atRelease"]
                sc = "none" if r["scrim"] and r["scrim"][0] is None else f"{r['scrim'][:4]}, {r['lastScrim']}"
                print(f"| {cell} | {eng} | {tree} | {a['plate']}, {round(float(a['t']), 4)} | {r['px'][:6]} | {r['lastPx']}; {r['exitFrames']} | {r['largestStep']} | {sc} |")


def lands():
    print("| engine | tree | plate px and scrim before the close | the frames around the close: [px, scrim] | last scrim before it goes; cuts |")
    print("|---|---|---|---|---|")
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            r = critic("lands", eng, tree).get("lands")
            if r is None:
                continue
            if "error" in r:
                print(f"| {eng} | {tree} | error | | |")
                continue
            print(f"| {eng} | {tree} | {r['beforeClose']} | {r['aroundClose'][:6]} | {r['lastScrimBeforeGone']}; {r['cuts']} |")


def refit():
    print("| cell | engine | tree | first scrim | largest scrim step between two frames (runs) | at frame (runs) | scrim on the frames around the write, run 1 | scrim at rest (runs) |")
    print("|---|---|---|---|---|---|---|---|")
    for base in ("to-0.3-at-6", "to-0.3-at-12", "to-0.45-at-12"):
        for eng in ("chromium", "webkit"):
            for tree in ("plain", "cure", "c1112"):
                runs = [v for k, v in critic("refit", eng, tree).items() if k.split("#")[0] == base]
                if not runs:
                    continue
                if any("error" in r for r in runs):
                    print(f"| {base} | {eng} | {tree} | error | | | | |")
                    continue
                j = lambda f: ", ".join(str(f(r)) for r in runs)
                around = " ".join(str(s) for _, s in runs[0]["aroundWrite"])
                print(f"| {base} | {eng} | {tree} | {runs[0]['firstScrim']} | {j(lambda r: r['largestScrimStep'])} | {j(lambda r: str(r['largestStepAt']) + ' (write ' + str(r['aimAt']) + ')')} | {around} | {j(lambda r: r['restScrim'])} |")


def floor():
    print("| cell | engine | tree | first scrim | largest scrim step (runs) | largest rise after the close (runs) | cuts | largest plate step px; plate/sampler gap | at the end: px on screen, scrim, data-past-edge, --detent-t (runs) |")
    print("|---|---|---|---|---|---|---|---|---|")
    FT = TREES + ("fix",)
    d = {(e, t): (load("critic-c8-floor", e, t) or {}).get("cells", {}) for e in ("chromium", "webkit") for t in FT}
    bases = []
    for cs in d.values():
        for k in cs:
            b = k.split("#")[0]
            if b not in bases:
                bases.append(b)
    for base in bases:
        for eng in ("chromium", "webkit"):
            for tree in FT:
                runs = [v for k, v in d[(eng, tree)].items() if k.split("#")[0] == base]
                if not runs:
                    continue
                if any("error" in r for r in runs):
                    print(f"| {base} | {eng} | {tree} | error | | | | | |")
                    continue
                j = lambda f: ", ".join(str(f(r)) for r in runs)
                cuts = "; ".join(", ".join(r["cuts"]) or "none" for r in runs)
                end = "; ".join(f"{r['atEnd']['px']}, {r['atEnd']['scrim']}, {r['atEnd']['pastEdge']}, {r['atEnd'].get('t')}" for r in runs)
                print(f"| {base} | {eng} | {tree} | {runs[0]['firstScrim']} | {j(lambda r: r['largestScrimStep'])} | {j(lambda r: r['riseAfterClose'])} | {cuts} | {j(lambda r: r['largestPlateStep'])}; {j(lambda r: r['largestPlateSamplerGap'])} | {end} |")


SECTIONS.update({"halo": section_halo, "edge": edge, "strip": strip, "lands": lands, "refit": refit, "floor": floor})


def compact(r):
    """A probe cell in a few words (summarize-r5.py's): the swipes that moved the page, or
    'held'; whether the list scrolled; the root's overflow and the layer while open."""
    if r is None:
        return "not read"
    if r.get("error"):
        return "error (" + r["error"][:40].replace("|", "/") + ")"
    moved = []
    listed = False
    skipped = 0
    for w in r.get("swipes", []):
        if w.get("skipped"):
            skipped += 1
            continue
        d = w["post"]["scrollY"] - w["pre"]["scrollY"]
        tag = f"{w['where']}{'v' if w['dy'] > 0 else '^'}"
        if d:
            moved.append(f"{tag} {d:+d}")
        pl, ql = w["pre"].get("list") or {}, w["post"].get("list") or {}
        if w["where"] == "list" and w["dy"] < 0 and pl.get("present") and ql.get("scrollTop", 0) - pl.get("scrollTop", 0) > 0:
            listed = True
        if w.get("cancelled") or w.get("prevented"):
            moved.append(f"{tag} cancelled")
    o = r.get("afterOpen") or {}
    b = r.get("before") or {}
    c = r.get("afterClose") or {}
    if o and b and o.get("scrollY") != b.get("scrollY"):
        moved.append(f"open {o['scrollY'] - b['scrollY']:+d}")
    if c and r.get("beforeClose") and c.get("scrollY") is not None and c["scrollY"] != r["beforeClose"]["scrollY"]:
        moved.append(f"close {c['scrollY'] - r['beforeClose']['scrollY']:+d}")
    head = ("**" + ", ".join(moved) + "**") if moved else ("held" if not skipped else "no swipe")
    if listed:
        head += ", list scrolls"
    gone = (c.get("plate") or {}).get("present") is False
    st = (c.get("plate") or {}).get("state")
    shut = "" if (gone or st == "closed" or not c) else "; **open after the close**"
    return f"{head} ({o.get('rootOverflow')}, {o.get('layer')}){shut}"


def probe():
    for lane, size in (("chromium", "390x844"), ("chromium", "844x390"), ("webkit-touch", "390x844"), ("webkit-wheel", "390x844")):
        cols = []
        for tree in TREES:
            d = load(f"probe-all-{size}", lane, tree)
            if d:
                cols.append((tree, d))
        if not cols:
            continue
        print(f"\n### probe, {lane} at {size}\n")
        print("| cell | " + " | ".join(c[0] for c in cols) + " |")
        print("|---|" + "---|" * len(cols))
        keys, idx = [], {}
        for name, d in cols:
            for r in d[1:]:
                k = f"{r['surface']}:{r['n']}"
                if k not in keys:
                    keys.append(k)
                idx[(name, k)] = r
        for k in keys:
            print(f"| {k} | " + " | ".join(compact(idx.get((c[0], k))) for c in cols) + " |")


SECTIONS["probe"] = probe

if __name__ == "__main__":
    for name in sys.argv[1:] or ["held", "halo", "exits", "rtl", "edge", "strip", "lands", "refit", "floor", "probe"]:
        if name in ("hist", "histcpu", "settle", "histbrief"):
            print(f"\n### {name}\n")
        SECTIONS[name]()
