"""summarize-r7.py: the seventh pass's tables (round 5 of the cure).

    python3 -I summarize-r7.py [section ...]

The earlier batteries print through summarize-r6.py's sections (and through it
summarize-r5.py's), with the cured tree's files from data/r7/ and the plain tree's where
those passes read them (data/r5/, data/r6/; the plain tree's src and tests are unchanged).
This pass's own lanes read both trees from data/r7/: exits (every cell, the inset cells
included), frames, stall, video, rtl, kf. Sections: swipe, modal, cuts, nested, g4, atlas,
strip, chord (the earlier passes'), and exits, frames, stall, video, rtl, kf. With none, all.
"""
import json
import os
import sys
import types

HERE = os.path.dirname(os.path.abspath(__file__))
R6 = os.path.join(HERE, "data", "r6")
R7 = os.path.join(HERE, "data", "r7")

_src = open(os.path.join(HERE, "summarize-r6.py")).read().split('\nif __name__ == "__main__":')[0]
s6 = types.ModuleType("s6")
s6.__file__ = os.path.join(HERE, "summarize-r6.py")
exec(compile(_src, s6.__file__, "exec"), s6.__dict__)
s5 = s6.s5


def read(path):
    if not os.path.exists(path):
        return None
    with open(path) as f:
        return json.load(f)


_load6 = s6.load


def load(name):
    """The cured files from this pass; the plain ones as the earlier passes read them."""
    if "-cure" in name:
        return read(os.path.join(R7, name))
    return _load6(name)


s5.load = load


def w6(lane, eng, tree):
    d = read(os.path.join(R7 if tree == "cure" else R6, f"w6-{lane}-{eng}-{tree}.json")) or []
    return d[1:]


s6.w6 = w6


def rows(name):
    d = read(os.path.join(R7, name)) or []
    return [r for r in d[1:] if isinstance(r, dict) and "meta" not in r]


def pct(v):
    return f"{v * 100:.2f} %"


def section_exits():
    for eng in ("chromium", "webkit"):
        p = rows(f"exits-all-{eng}-plain.json")
        c = {r["id"]: r for r in rows(f"exits-all-{eng}-cure.json")}
        if not p and not c:
            continue
        print(f"\n### exits, {eng}\n")
        print("| Cell:route | plain: first frame px, last frame seen (px), exit frames, largest fall | cure: the same | scrim plain: first / last / cuts | scrim cure |")
        print("|---|---|---|---|---|")

        def f(r):
            if not r:
                return "not read"
            if r.get("skipped"):
                return "not read (" + r["skipped"] + ")"
            if r.get("error"):
                return "error " + r["error"][:60]
            if not r.get("closed"):
                return "**did not close**"
            lf = r["lastFrame"]
            of = (r.get("openFirst") or {}).get("onScreen")
            first = f"{of[0]}x{of[1]}" if of else "-"
            seen = pct(lf["seen"])
            seen = f"**{seen}**" if lf["seen"] > 0.01 else seen
            drop = r.get("maxDrop")
            drop = f"**{drop}**" if drop is not None and drop > 0.2 else drop
            return f"{first}, {seen} ({lf['onScreen'][0]}x{lf['onScreen'][1]}), {r['exitFrames']}, {drop}"

        def s(r):
            sc = (r or {}).get("scrim")
            if not sc:
                return "none"
            cuts = ", ".join(f"{x['kind']} {x.get('to', x.get('from'))}" for x in sc["cuts"]) or "no cut"
            return f"{sc['first']} / {sc['lastBeforeGone']} / {('**' + cuts + '**') if sc['cuts'] else cuts}"

        for rp in p:
            rc = c.get(rp["id"])
            print(f"| {rp['id']} | {f(rp)} | {f(rc)} | {s(rp)} | {s(rc)} |")


def section_frames():
    for eng, tag in (("chromium", "frames-gpu"), ("webkit", "frames")):
        print(f"\n### frames, {eng}{' (GPU lane)' if 'gpu' in tag else ''}\n")
        print("| cell | tree | run | open: first frame px on screen, box size min-max | open: largest rise (from, ms) | close: box size min-max | close: largest fall (from, ms) | last frame px, seen | exit frames, gaps |")
        print("|---|---|---|---|---|---|---|---|---|")
        renderer = set()
        for tree in ("plain", "cure"):
            for r in rows(f"witness-r7-{tag}-{eng}-{tree}.json"):
                if r.get("error"):
                    print(f"| {r['id']} | {tree} | {r['run']} | error {r['error'][:80]} |")
                    continue
                renderer.add(r.get("renderer"))
                o, ri, fa, lf = r["openFirst"], r["openRise"], r.get("closeFall") or {}, r.get("lastFrame") or {}
                fall = fa.get("by", 0)
                print(f"| {r['id']} | {tree} | {r['run']} | {o['on']}, {r['openSize'][0]}-{r['openSize'][1]} | {ri['by']} ({ri['from']}, {ri['dt']}) | {r['closeSize'][0]}-{r['closeSize'][1]} | {('**' + str(fall) + '**') if fall > 0.2 else fall} ({fa.get('from')}, {fa.get('dt')}) | {lf.get('on')}, {pct(lf.get('seen', 0))} | {r.get('exitFrames')}, {r.get('exitGaps')} |")
        print(f"\nrenderer: {', '.join(sorted(str(x) for x in renderer))}")


def section_stall():
    print("\n### stall (Chromium, GPU lane, screencast frames, a 200 ms hold)\n")
    print("| cell | leg | tree | frames in the hold | distinct edges in the hold | largest move between two frames (from, to, gap ms, at ms) | frames |")
    print("|---|---|---|---|---|---|---|")
    for tree in ("plain", "cure"):
        for r in rows(f"witness-r7-stall-gpu-chromium-{tree}.json"):
            if r.get("error"):
                print(f"| {r['id']} | {r['leg']} | {tree} | error {r['error'][:80]} |")
                continue
            m = r["largestMove"]
            print(f"| {r['id']} | {r['leg']} | {tree} | {r['framesInHold']} | {r['edgesInHold']} | {m.get('by')} ({m.get('from')}, {m.get('to')}, {m.get('dt')}, {m.get('atMs')}) | {r['frames']} |")


def section_video():
    for eng, tag in (("chromium", "video-gpu"), ("webkit", "video")):
        d = rows(f"witness-r7-{tag}-{eng}-plain.json") + rows(f"witness-r7-{tag}-{eng}-cure.json")
        if not d:
            continue
        print(f"\n### video, {eng} (the recorder's frames, a 200 ms hold)\n")
        print("| cell | leg | tree | longest still run mid-travel (frames, edge) | largest move (from, to) | frames, fps | travel px |")
        print("|---|---|---|---|---|---|---|")
        for tree in ("plain", "cure"):
            for r in rows(f"witness-r7-{tag}-{eng}-{tree}.json"):
                if r.get("error"):
                    print(f"| {r['id']} | {r['leg']} | {tree} | error {r['error'][:80]} |")
                    continue
                st, m = r["longestStillMidTravel"], r["largestMove"]
                print(f"| {r['id']} | {r['leg']} | {tree} | {st.get('run')}, {st.get('edge')} | {m.get('by')} ({m.get('from')}, {m.get('to')}) | {r['videoFrames']}, {round(r['fps'], 1)} | {r['full']} |")


def section_rtl():
    print("\n### rtl (1280x800, mouse, the root's bar styled)\n")
    print("| dir | surface | engine | tree | before: centre, root box (left-right), clientLeft, pad L/R | open | after |")
    print("|---|---|---|---|---|---|---|")

    def c(x):
        return f"{x['centre']}, {x['rootBox'][0]}-{x['rootBox'][1]}, {x['clientLeft']}, {x['padLeft']}/{x['padRight']}"

    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            for r in rows(f"witness-r7-rtl-{eng}-{tree}.json"):
                if r.get("error"):
                    print(f"| {r.get('dir')} | {r.get('surface')} | {eng} | {tree} | error {r['error'][:80]} |")
                    continue
                print(f"| {r['dir']} | {r['surface']} | {eng} | {tree} | {c(r['before'])} | {c(r['open'])} | {c(r['after'])} |")


def section_kf():
    for eng in ("chromium", "webkit"):
        d = read(os.path.join(R7, f"kf-site-{eng}.json")) or []
        for r in d:
            print(json.dumps(r)[:1500])


def section_exits_brief():
    """The exits table by cell, its routes folded: the open's first painted frame, the most
    seen on a last frame, the exit frames, the largest fall, and whether the scrim cut."""
    for eng in ("chromium", "webkit"):
        p = rows(f"exits-all-{eng}-plain.json")
        c = rows(f"exits-all-{eng}-cure.json")
        if not p and not c:
            continue
        print(f"\n### exits by cell, {eng}\n")
        print("| cell (routes) | plain: first frame px, last frame seen at most, exit frames, largest fall, scrim | cure: the same |")
        print("|---|---|---|")
        order = []
        for r in p + c:
            cell = r["id"].split(":")[0]
            if cell not in order:
                order.append(cell)

        def fold(rs):
            rs = [r for r in rs if r.get("closed") and not r.get("error") and not r.get("skipped")]
            if not rs:
                return "not read"
            first = sorted({f"{r['openFirst']['onScreen'][0]}x{r['openFirst']['onScreen'][1]}" for r in rs if r.get("openFirst")})
            seen = max(r["lastFrame"]["seen"] for r in rs)
            fr = [r["exitFrames"] for r in rs]
            drop = max(r["maxDrop"] for r in rs)
            sc = [r.get("scrim") for r in rs if r.get("scrim")]
            scrim = "none" if not sc else ("**cuts**" if any(x["cuts"] for x in sc) else "no cut")
            seen_s = pct(seen)
            seen_s = f"**{seen_s}**" if seen > 0.01 else seen_s
            drop_s = f"**{drop}**" if drop > 0.2 else str(drop)
            return f"{', '.join(first)}; {seen_s}; {min(fr)}-{max(fr)}; {drop_s}; {scrim}"

        for cell in order:
            rp = [r for r in p if r["id"].split(":")[0] == cell]
            rc = [r for r in c if r["id"].split(":")[0] == cell]
            routes = sorted({r["id"].split(":")[1] for r in rp + rc})
            unclosed = [r["id"] for r in rp + rc if not r.get("closed") and not r.get("skipped")]
            note = f" (did not close: {', '.join(unclosed)})" if unclosed else ""
            print(f"| {cell} ({', '.join(routes)}){note} | {fold(rp)} | {fold(rc)} |")


def section_frames_brief():
    """The frames lane by cell, its three runs folded."""
    print("\n### frames by cell (three runs each)\n")
    print("| cell | engine | tree | open's first frame px | box along the axis, open / close | largest rise / fall between two frames | last frame px (seen) | gaps over 40 ms |")
    print("|---|---|---|---|---|---|---|---|")
    for eng, tag in (("chromium", "frames-gpu"), ("webkit", "frames")):
        for tree in ("plain", "cure"):
            rs = rows(f"witness-r7-{tag}-{eng}-{tree}.json")
            cells = []
            for r in rs:
                if r["id"] not in cells:
                    cells.append(r["id"])
            for cell in cells:
                g = [r for r in rs if r["id"] == cell and not r.get("error")]
                if not g:
                    print(f"| {cell} | {eng} | {tree} | error |")
                    continue
                first = sorted({r["openFirst"]["on"] for r in g})
                o = (min(r["openSize"][0] for r in g), max(r["openSize"][1] for r in g))
                c = (min(r["closeSize"][0] for r in g), max(r["closeSize"][1] for r in g))
                rise = max(r["openRise"]["by"] for r in g)
                fall = max(r["closeFall"]["by"] for r in g)
                last = sorted({(r["lastFrame"]["on"], r["lastFrame"]["seen"]) for r in g})
                gaps = sum(r["exitGaps"] for r in g)
                b = lambda v, red: f"**{v}**" if red else str(v)
                print(f"| {cell} | {eng}{' GPU' if 'gpu' in tag else ''} | {tree} | {b(', '.join(map(str, first)), max(first) > 0)} | {o[0]}-{o[1]} / {b(f'{c[0]}-{c[1]}', c[0] != c[1])} | {rise} / {b(fall, fall > 0.2)} | {b(', '.join(f'{a} ({pct(s_)})' for a, s_ in last), any(s_ > 0.01 for _, s_ in last))} | {gaps} |")


SECTIONS = {
    "swipe": s5.section_swipe,
    "modal": s5.section_modal,
    "cuts": s5.section_cuts,
    "nested": s5.section_nested,
    "g4": s6.section_g4,
    "atlas": s6.section_atlas,
    "strip": s6.section_strip,
    "chord": s6.section_chord,
    "exits": section_exits,
    "exits-brief": section_exits_brief,
    "frames": section_frames,
    "frames-brief": section_frames_brief,
    "stall": section_stall,
    "video": section_video,
    "rtl": section_rtl,
    "kf": section_kf,
}

if __name__ == "__main__":
    for name in sys.argv[1:] or list(SECTIONS):
        SECTIONS[name]()
