# tables.py <record/r3>: prints ROOT.md's round-3 tables (Markdown) from the records.
#   python3 -I harness/r3/tables.py record/r3
import json, os, sys

R = sys.argv[1]
E = ["chromium", "webkit"]
G = ["dark-busy", "dark-plain", "light-busy", "light-plain"]
HOLD = ["btn-toggle", "btn-toggle-icon", "btn-toggle-primary"]
PRESS = ["primary", "btn-destructive", "icon", "btn-secondary"]


def load(n):
    p = os.path.join(R, n)
    return json.load(open(p)) if os.path.exists(p) else None


def rng(v, fmt="{:g}"):
    v = [x for x in v if isinstance(x, (int, float))]
    if not v:
        return "-"
    a, b = min(v), max(v)
    return fmt.format(a) if a == b else f"{fmt.format(a)} to {fmt.format(b)}"


def sgn(v):
    return f"{v:+.2f}".replace("-", "−")


def btn():
    print("\n### BTN_TABLE\n")
    print("| Cell | " + " | ".join(f"v11.1.1, {e.title() if e != 'webkit' else 'WebKit'} | Cure, {e.title() if e != 'webkit' else 'WebKit'}" for e in E if load(f"btn-{e}.json")) + " |")
    cols = [e for e in E if load(f"btn-{e}.json")]
    print("|---|" + "---|---|" * len(cols))
    rows = {}
    def put(name, e, t, val):
        rows.setdefault(name, {})[(e, t)] = val
    for e in cols:
        d = load(f"btn-{e}.json")
        for t in ("base", "cure"):
            on = [d["grounds"][g][t]["hold"]["on"][w] for g in G for w in HOLD]
            fi = [d["grounds"][g][t]["hold"]["fadeIn"][w] for g in G for w in HOLD]
            fo = [d["grounds"][g][t]["hold"]["fadeOut"][w] for g in G for w in HOLD]
            mn = [d["grounds"][g][t]["menu"] for g in G]
            tc = [d["grounds"][g][t]["touch"] for g in G]
            put("held, at rest", e, t, rng([o["atRest"]["opacity"] for o in on]))
            put("held, hovered", e, t, rng([o["hovered"]["opacity"] for o in on]))
            put("held, pressed", e, t, rng([o["pressed"]["opacity"] for o in on]))
            put("held, after", e, t, rng([o["after"]["opacity"] for o in on]))
            put("state on: frames (60 Hz frames); largest per 60 Hz frame", e, t, f"{rng([s['frames'] for s in fi])} ({rng([s['frames60'] for s in fi])}); {rng([s['largestShare60'] for s in fi], '{:.3f}')}")
            put("state off: frames (60 Hz frames); largest per 60 Hz frame", e, t, f"{rng([s['frames'] for s in fo])} ({rng([s['frames60'] for s in fo])}); {rng([s['largestShare60'] for s in fo], '{:.3f}')}")
            put("highest value read while the state turns on", e, t, rng([s["max"] for s in fi], "{:.2f}"))
            put("menu trigger open (`aria-expanded`), settled", e, t, rng([m["openSettled"]["opacity"] for m in mn]))
            put("menu opening: frames (60 Hz); largest per 60 Hz frame", e, t, f"{rng([m['open']['frames'] for m in mn])} ({rng([m['open']['frames60'] for m in mn])}); {rng([m['open']['largestShare60'] for m in mn], '{:.3f}')}")
            put("menu closing: frames (60 Hz); largest per 60 Hz frame", e, t, f"{rng([m['close']['frames'] for m in mn])} ({rng([m['close']['frames60'] for m in mn])}); {rng([m['close']['largestShare60'] for m in mn], '{:.3f}')}")
            put("menu closed, settled", e, t, rng([m["closedSettled"]["opacity"] for m in mn]))
            put("touch: the held Button tapped, 0.9 s later", e, t, rng([x["afterTap"]["opacity"] for x in tc]))
        hrd = [d["grounds"][g]["heldRestDiff"][w] for g in G for w in HOLD]
        rows.setdefault("_diff", {})[e] = hrd
        lift = [d["grounds"][g][t]["hold"]["on"][w]["boxMaxLift"] for g in G for t in ("base", "cure") for w in HOLD]
        px = [d["grounds"][g][t]["hold"]["on"][w]["boxPixelsOver4"] for g in G for t in ("base", "cure") for w in HOLD]
        rows.setdefault("_lift", {})[e] = (lift, px)
    for name, v in rows.items():
        if name.startswith("_"):
            continue
        print(f"| {name} | " + " | ".join(f"{v.get((e, 'base'), '-')} | {v.get((e, 'cure'), '-')}" for e in cols) + " |")
    print()
    for e in cols:
        print(f"{e}: held at rest, base against cure, pixels: {rows['_diff'][e]}; lift {rng(rows['_lift'][e][0])}, px over 4 {rng(rows['_lift'][e][1])}")


def press():
    print("\n### PRESS_TABLE\n")
    cols = [e for e in E if load(f"btn-{e}.json")]
    head = " | ".join(f"v11.1.1, {'WebKit' if e == 'webkit' else 'Chromium'} | Cure, {'WebKit' if e == 'webkit' else 'Chromium'}" for e in cols)
    print(f"| Ground | {head} |")
    print("|---|" + "---|---|" * len(cols))
    for g in G:
        cells = []
        for e in cols:
            d = load(f"btn-{e}.json")
            for t in ("base", "cure"):
                x = d["grounds"][g][t]["press-reduce"]
                cells.append(", ".join(sgn(x[w]["heldMinusHover"]) for w in PRESS))
        print(f"| {g.replace('-', ' ')} | " + " | ".join(cells) + " |")
    for e in cols:
        d = load(f"btn-{e}.json")
        for t in ("base", "cure"):
            hv = [d["grounds"][g][t]["press-reduce"][w]["hoverMinusRest"] for g in G for w in PRESS]
            npf = [abs(d["grounds"][g][t]["press-no-preference"][w]["heldMinusHover"]) for g in G for w in PRESS]
            rung = sorted({(d["grounds"][g][t]["press-no-preference"][w]["held"]["rung"], d["grounds"][g][t]["press-no-preference"][w]["hover"]["rung"]) for g in G for w in PRESS})
            print(f"{e} {t}: hover minus rest {rng(hv)}; no-preference |held-hovered| {rng(npf)}; no-pref held/hover rung {rung}")


def state():
    print("\n### STATE_TABLE\n")
    cols = [e for e in E if load(f"state-{e}.json")]
    print("| Cell | " + " | ".join(f"v11.1.1, {'WebKit' if e == 'webkit' else 'Chromium'} | Cure, {'WebKit' if e == 'webkit' else 'Chromium'}" for e in cols) + " |")
    print("|---|" + "---|---|" * len(cols))
    def cell(d, t, k):
        s = [d["grounds"][g][t][k] for g in G]
        if max(x["frames"] for x in s) == 0:
            return f"no fade: {rng([x['to'] for x in s])} from the first frame"
        return f"{rng([x['frames'] for x in s])} frames; {rng([x['largestShare60'] for x in s], '{:.3f}')} per 60 Hz frame"
    for k, label in (("select-away", "select, pointer away"), ("deselect-away", "deselect, pointer away"), ("deselect-on", "deselect, pointer on the other seat"), ("card", "the plain Card gains `aria-selected`")):
        print(f"| {label} | " + " | ".join(f"{cell(load(f'state-{e}.json'), 'base', k)} | {cell(load(f'state-{e}.json'), 'cure', k)}" for e in cols) + " |")
    for label, fn in (("highest value read during a select", lambda d, t: rng([d['grounds'][g][t]['select-away']['max'] for g in G], '{:.2f}')),
                      ("the transition paused at its start", lambda d, t: f"opacity {rng([float(d['grounds'][g][t]['flash']['opacityAtStart']) for g in G])}"),
                      ("a selected seat mounted by Vue", lambda d, t: f"{rng([d['grounds'][g][t]['mount']['to'] for g in G])} from its first frame"),
                      ("touch: the selected seat tapped, 0.9 s later", lambda d, t: rng([float(d['grounds'][g][t]['touch']['after']) for g in G]))):
        print(f"| {label} | " + " | ".join(f"{fn(load(f'state-{e}.json'), 'base')} | {fn(load(f'state-{e}.json'), 'cure')}" for e in cols) + " |")


def rest():
    print("\n### REST_TABLE\n")
    print("| Page | Engine | dark busy | dark plain | light busy | light plain |")
    print("|---|---|---|---|---|---|")
    for sp, name in (("1", "round 2's page"), ("3", "round 3's page")):
        for e in E:
            d = load(f"restdiff-sp{sp}-{e}.json")
            if not d:
                continue
            cells = []
            for g in G:
                r = d["grounds"][g]
                cells.append("0" if r["changed"] == 0 else f"{r['changed']:,} ({', '.join(f'{k} {v:,}' for k, v in r['perW'].items())})")
            print(f"| {name} | {'WebKit' if e == 'webkit' else 'Chromium'} | " + " | ".join(cells) + " |")


def gate3():
    print("\n### GATE3_TABLE\n")
    print("| Ground | Seat, page | Page ground: icon, primary (off the seat) | Seat, dock | Dock plate: icon, primary (off the seat) |")
    print("|---|---|---|---|---|")
    for e in E:
        d = load(f"gate3-{e}.json")
        if not d:
            continue
        for g in G:
            r = d["grounds"][g]["cure"]
            c = []
            for lay in ("ground", "dock"):
                s = r[lay]["seat"]["delta"]; i = r[lay]["icon"]["delta"]; p = r[lay]["primary"]["delta"]
                c.append((f"{s:+.1f}", f"{i:+.1f}, {p:+.1f} ({i - s:+.2f}, {p - s:+.2f})"))
            print(f"| {'WebKit' if e == 'webkit' else 'Chromium'} {g.replace('-', ' ')} | {c[0][0]} | {c[0][1]} | {c[1][0]} | {c[1][1]} |")


def witness():
    print("\n### WITNESS_TABLE\n")
    cols = [e for e in E if load(f"witness-cure-{e}-dark-busy.json")]
    print("| Host, property | Clock | " + " | ".join(f"v11.1.1, {'WebKit' if e == 'webkit' else 'Chromium'} | Cure, {'WebKit' if e == 'webkit' else 'Chromium'}" for e in cols) + " |")
    print("|---|---|" + "---|---|" * len(cols))
    clocks = {"seat": "0.2 s", "icon": "180 ms", "primary": "180 ms", "stateLight": "0.2 s", "sliderFill": "0.2 s", "spectrumThumb": "0.2 s", "select": "180 ms", "tile": "180 ms"}
    names = {"seat": "dock seat (reference)", "icon": "icon Button", "primary": "primary Button", "stateLight": "selected seat's state light", "sliderFill": "Slider fill", "spectrumThumb": "spectrum thumb", "select": "Select trigger", "tile": "toggle tile"}
    keys = []
    acc = {}
    for e in cols:
        for g in G:
            for t in ("base", "cure"):
                d = load(f"witness-{t}-{e}-{g}.json")
                for host, props in d["grounds"][g].get("frames", {}).items():
                    for p, io in props.items():
                        if (host, p) not in keys:
                            keys.append((host, p))
                        for k in ("in", "out"):
                            acc.setdefault((host, p, e, t), []).append(io[k])
    def cell(v, e):
        v = [s for s in v if s["change"]]
        if not v:
            return "no change"
        f = [s["frames"] for s in v]
        f60 = f if e == "webkit" else [int(s["ms"] / 16.667) + 1 for s in v]
        b = [s["largest60"] for s in v]
        if max(f) <= 1:
            return "1 frame (a cut)"
        return f"{rng(f)} ({rng(f60)}); {rng(b, '{:.3f}')}"
    for host, p in keys:
        print(f"| {names.get(host, host)}, `{p}` | {clocks.get(host, '')} | " + " | ".join(f"{cell(acc.get((host, p, e, 'base'), []), e)} | {cell(acc.get((host, p, e, 'cure'), []), e)}" for e in cols) + " |")


def cards():
    print("\n### CARD_TABLE\n")
    cols = [e for e in E if load(f"witness-cure-{e}-dark-busy.json")]
    hosts = {"card": "Card", "card-atlas": "atlas's story card (quiet, opaque)", "card-ha": "Home Assistant's plate (resting, static)", "pane": "bare `.glass-resting` pane"}
    print("| Card | " + " | ".join(f"v11.1.1 dark, {'WebKit' if e == 'webkit' else 'Chromium'} | v11.1.1 light, {'WebKit' if e == 'webkit' else 'Chromium'}" for e in cols) + " | Cure, every ground |")
    print("|---|" + "---|---|" * len(cols) + "---|")
    for h, label in hosts.items():
        cells = []
        cure = []
        for e in cols:
            for mode in ("dark", "light"):
                band = []; px = []
                for g in G:
                    if not g.startswith(mode):
                        continue
                    c = load(f"witness-base-{e}-{g}.json")["grounds"][g]["card"][h]
                    band.append(c["ratio"] * 100); px.append(c["centralChanged"])
                cells.append(f"{rng(band, '{:+.2f}')}%; {rng(px, '{:,}')} px")
            for g in G:
                c = load(f"witness-cure-{e}-{g}.json")["grounds"][g]["card"][h]
                cure.append((c["ratio"], c["centralChanged"]))
        cv = "0.00%, 0 px" if all(abs(r) < 1e-9 and n == 0 for r, n in cure) else str(cure)
        print(f"| {label} | " + " | ".join(cells) + f" | {cv} |")


btn(); press(); state(); rest(); gate3(); witness(); cards()
