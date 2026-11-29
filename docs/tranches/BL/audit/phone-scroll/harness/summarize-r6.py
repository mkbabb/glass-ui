"""summarize-r6.py: the sixth pass's tables (round 4 of the cure).

    python3 -I summarize-r6.py [section ...]

The lanes the fifth pass read print through summarize-r5.py's own sections, with the
plain tree's files from data/r5/ (the plain tree and those cells are unchanged) and the
cured tree's from data/r6/; the exits table adds this pass's new cells on both trees.
Sections: swipe, modal, fine, exits, nested, cuts, compact (summarize-r5's), and g4,
atlas, strip, chord, gutter, gl11, detopen (this pass's). With none, all of them.
"""
import json
import os
import sys
import types

HERE = os.path.dirname(os.path.abspath(__file__))
R5 = os.path.join(HERE, "data", "r5")
R6 = os.path.join(HERE, "data", "r6")

# summarize-r5.py runs its sections at the foot of the file; its definitions are taken
# without that loop.
_src = open(os.path.join(HERE, "summarize-r5.py")).read().split("\nfor name in sys.argv[1:] or SECTIONS:")[0]
s5 = types.ModuleType("s5")
s5.__file__ = os.path.join(HERE, "summarize-r5.py")
exec(compile(_src, s5.__file__, "exec"), s5.__dict__)


def read(path):
    if not os.path.exists(path):
        return None
    with open(path) as f:
        return json.load(f)


def load(name):
    """Plain files from the fifth pass, cured files from this one; the exits file of
    each tree joins this pass's new cells."""
    if name.startswith("exits-") and name.endswith("-plain.json"):
        base = read(os.path.join(R5, name)) or []
        new = read(os.path.join(R6, name.replace("-plain.json", "-plain-new.json"))) or []
        return (base[:1] or new[:1]) + base[1:] + new[1:] if (base or new) else None
    if "-cure" in name:
        return read(os.path.join(R6, name))
    return read(os.path.join(R5, name))


s5.load = load


def swipe_cell(r):
    """summarize-r5's cell, for a surface a swipe can close: a swipe after which the plate
    is gone reads 'closed by it', and the swipes after it are marked as on the bare page."""
    if r is None or r.get("error"):
        return s5_swipe_cell(r)
    sw = r.get("swipes", [])
    for i, w in enumerate(sw):
        pre, post = w.get("pre") or {}, w.get("post") or {}
        if (pre.get("plate") or {}).get("present") and (post.get("plate") or {}).get("present") is False:
            head = dict(r, swipes=sw[:i])
            tail = dict(r, swipes=sw[i:])
            for x in tail["swipes"]:
                if not (x["post"].get("list") or {}).get("present"):
                    x["post"] = dict(x["post"], list={"present": False})
                    x["pre"] = dict(x["pre"], list={"present": False})
            first = s5_swipe_cell(head).split(" | ")[0]
            rest = s5_swipe_cell(tail)
            closer = f"{w['where']}{'v' if w['dy'] > 0 else '^'}"
            return f"{first}; **closed by {closer}**, then {rest}"
    return s5_swipe_cell(r)


s5_swipe_cell = s5.swipe_cell
s5.swipe_cell = swipe_cell


def compact(r):
    """summarize-r5's compact cell, with a swipe that closed the surface named: the swipes
    after it are on the bare page."""
    if r is None or r.get("error"):
        return s5_compact(r)
    sw = r.get("swipes", [])
    for i, w in enumerate(sw):
        pre, post = w.get("pre") or {}, w.get("post") or {}
        if (pre.get("plate") or {}).get("present") and (post.get("plate") or {}).get("present") is False:
            held = s5_compact(dict(r, swipes=sw[:i], afterClose={}, beforeClose=None))
            closer = f"{w['where']}{'v' if w['dy'] > 0 else '^'}"
            after = [x for x in sw[i + 1:] if x["post"]["scrollY"] != x["pre"]["scrollY"]]
            tail = ", ".join(f"{x['where']}{'v' if x['dy'] > 0 else '^'} {x['post']['scrollY'] - x['pre']['scrollY']:+d}" for x in after)
            head, _, rest = held.partition(" (")
            return f"{head}, **closed by {closer}**" + (f", then on the bare page {tail}" if tail else "") + f" ({rest}"
    return s5_compact(r)


s5_compact = s5.compact
s5.compact = compact


def w6(lane, eng, tree):
    d = read(os.path.join(R6, f"w6-{lane}-{eng}-{tree}.json")) or []
    return [r for r in d[1:]]


def section_g4():
    print("\n### G-4: the detented body (390x844, touch)\n")
    print("| arm | engine | tree | region overflow-x, scrollWidth/clientWidth, script reaches | body overflow-x, scrollWidth/clientWidth, script reaches | edge x (header x) | swipe: region, body | wheel: region, body | ring whole |")
    print("|---|---|---|---|---|---|---|---|---|")
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            for r in w6("sheet", eng, tree):
                if r.get("cell") != "g4":
                    continue
                arm = ("scroll" if r["scroll"] else "no scroll") + (", body padded 16" if r["pad"] else "")
                if r.get("error"):
                    print(f"| {arm} | {eng} | {tree} | error {r['error'][:80]} |")
                    continue
                g = r["read"]
                rg, bd = g["region"], g["body"]
                sw = r.get("afterSwipe")
                wh = r.get("afterWheel")
                ring = r.get("ring") or {}
                print(
                    f"| {arm} | {eng} | {tree} | {rg['overflowX']}, {rg['scrollWidth']}/{rg['clientWidth']}, {rg['reached']} "
                    f"| {bd['overflowX']}, {bd['scrollWidth']}/{bd['clientWidth']}, {bd['reached']} "
                    f"| {g['edgeX']} ({g['headerX']}) "
                    f"| {f'{sw['region']}, {sw['body']}' if sw else 'not driven'} "
                    f"| {f'{wh['region']}, {wh['body']}' if wh else '-'} "
                    f"| {ring.get('whole')} ({ring.get('ringLeft')} against {ring.get('clipLeft')}) |"
                )


def section_atlas():
    print("\n### atlas's drawer body (390x844, touch)\n")
    print("| override | engine | tree | child overflow-x | child scrollWidth/clientWidth | script reaches | body past the clip | head x, first row x |")
    print("|---|---|---|---|---|---|---|---|")
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            for r in w6("sheet", eng, tree):
                if r.get("cell") != "g4atlas":
                    continue
                if r.get("error"):
                    print(f"| {r['dd3']} | {eng} | {tree} | error {r['error'][:80]} |")
                    continue
                g = r["read"]
                c = g["child"]
                print(f"| {'with' if r['dd3'] else 'without'} | {eng} | {tree} | {c['overflowX']} | {c['scrollWidth']}/{c['clientWidth']} | {c['reached']} | {g['bodyPastClip']} | {g['headX']}, {g['rowX']} |")


def section_strip():
    print("\n### The strip above atlas's phone drawer (390x844, touch)\n")
    print("| outside press | engine | tree | scrims | at the strip | strip pixels the same | root | tap on the press target: pressed, drawer open |")
    print("|---|---|---|---|---|---|---|---|")
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            for r in w6("sheet", eng, tree):
                if r.get("cell") != "strip":
                    continue
                if r.get("error"):
                    print(f"| {'reka' if r['free'] else 'prevented'} | {eng} | {tree} | error {r['error'][:80]} |")
                    continue
                o, a = r["open"], r["afterTap"]
                print(f"| {'reka' if r['free'] else 'prevented'} | {eng} | {tree} | {o['scrims']} | {o['atStrip']} | {r['stripPixelsSame']} | {o['rootOverflow']} | {a['pressed']}, {a['open']} |")


def section_chord():
    print("\n### atlas's entity sheet: the next-mark tap (390x844, touch)\n")
    print("| engine | tree | after the open | a tap on the figure: open, runs | the same with a clear layer under the sheet: open, runs |")
    print("|---|---|---|---|---|")
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            for r in w6("sheet", eng, tree):
                if r.get("cell") != "chord":
                    continue
                if r.get("error"):
                    print(f"| {eng} | {tree} | error {r['error'][:80]} |")
                    continue
                print(f"| {eng} | {tree} | open {r['opened']['open']}, root {r['opened']['rootOverflow']} | {r['afterFigureTap']['open']}, {r['afterFigureTap']['viz']} | {r['withLayer']['open']}, {r['withLayer']['viz'] - r['afterFigureTap']['viz']} |")


def g(p):
    return f"{p['rootWidth']}/{p['clientWidth']} c {p['centre']} f {p['fixedRight']} pad {p['rootPadEnd']}"


def section_gutter():
    print("\n### The page's width under the lock (1280x800, mouse)\n")
    print("| bars | root bar | surface | engine | tree | before: root box/clientWidth, centre, fixed right, root padding | open | after Escape |")
    print("|---|---|---|---|---|---|---|---|")
    for lane, bars in (("gutter", "overlay"), ("gutter-legacy", "classic")):
        for eng in ("chromium", "webkit"):
            for tree in ("plain", "cure"):
                for r in w6(lane, eng, tree):
                    if r.get("cell") != "gutter":
                        continue
                    if r.get("error"):
                        print(f"| {bars} | {r['bar']} | {r['surface']} | {eng} | {tree} | error {r['error'][:80]} |")
                        continue
                    print(f"| {bars} | {r['bar']} | {r['surface']} | {eng} | {tree} | {g(r['before'])} | {g(r['open'])} | {g(r['after'])} |")


def section_gl11():
    print("\n### GL-11 with the styled bar (1280x800, mouse)\n")
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            for r in w6("gutter", eng, tree):
                if r.get("cell") == "gl11-wheel":
                    print(f"{eng} {tree} wheel modal={r['modal']}: page {r['before']['scrollY']} -> {r.get('afterWheel', {}).get('scrollY')} region os {r['open'].get('regionOverscroll')} root {r['open']['rootOverflow']}{' ERROR ' + r['error'][:80] if r.get('error') else ''}")
                elif r.get("cell") == "gl11-close":
                    print(f"{eng} {tree} close modal={r['modal']} {r['route']}: page {r['before']['scrollY']} -> {r['open']['scrollY']} -> {r['after']['scrollY']}, closed {not r['after']['open']}, centre {r['before']['centre']} -> {r['open']['centre']}")


def section_detopen():
    d = read(os.path.join(R6, "detopen-chromium-cure.json")) or []
    print("\n### The side detented sheet's open at 1440 (Chromium, cure, five opens)\n")
    for r in d[1:]:
        print(json.dumps(r)[:400])


SECTIONS = {
    "swipe": s5.section_swipe,
    "modal": s5.section_modal,
    "fine": s5.section_fine,
    "exits": s5.section_exits,
    "nested": s5.section_nested,
    "cuts": s5.section_cuts,
    "compact": s5.section_compact,
    "g4": section_g4,
    "atlas": section_atlas,
    "strip": section_strip,
    "chord": section_chord,
    "gutter": section_gutter,
    "gl11": section_gl11,
    "detopen": section_detopen,
}

if __name__ == "__main__":
    for name in sys.argv[1:] or list(SECTIONS):
        SECTIONS[name]()
