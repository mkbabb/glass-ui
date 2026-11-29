# tables.py <probe-chromium.json> [probe-webkit.json]: ROOT.md's probe rows, one per cell.
import json, sys

def load(p):
    try:
        return json.load(open(p))
    except Exception:
        return None

C = load(sys.argv[1])
W = load(sys.argv[2]) if len(sys.argv) > 2 else None
NA = "not run"

def cell(d, tree, fn):
    if d is None:
        return NA
    c = d["cells"].get(tree)
    try:
        return fn(c)
    except Exception as e:
        return f"error ({str(e)[:40]})"

def clip(c):
    f = c["fold"]["clip"]["fold"]
    return f"starts {f['first']}, ends {f['last']}, rises {f['rises']} times"
def flip(c):
    f = c["fold"]["flip"]
    return f"plate {f['plate']:.0f} ms, word {f['word']:.0f} ms, glyph {f['glyph']:.0f} ms"
def fill(c):
    s = c["fold"]["summary"]["fill"]
    return f"first frame {s['firstShownOpacity']}, " + (f"full after {s['fadeMs']:.0f} ms" if s['fadeMs'] else "full at once")
def swap(c):
    s = c["fold"]["summary"]["swap"]["series"]
    return "drops to 0, fades in" if 0 in s else "stays at 1"
def reduced(c):
    r = c["reduced"]
    return f"open {r['open']['full']['ms']:.0f} ms, fold {r['fold']['full']['ms']:.0f} ms; width in {len(r['open']['widthSteps'])} step"
def pop(c):
    p = c["tips"]["popover"]
    return (f"{p['below']:.0f} px below, end {p['endAlign']:.0f} px" if p.get("inView") else f"off screen at ({p['rect'][0]:.0f}, {p['rect'][1]:.0f})")
def grace(c):
    g = c["tips"]["grace"]
    return f"opens after {g['twoOpensAtMs']:.0f} ms" if g["twoOpensAtMs"] is not None else "never opens"
def rail(c):
    r = c["rail"]
    return f"pill {r['r2-rail-pill']['insetEnd']:.0f}/{r['r2-rail-pill']['insetSide']:.0f}, rounded {r['r2-rail-rounded']['insetEnd']:.0f}/{r['r2-rail-rounded']['insetSide']:.0f}, own pad {r['r2-rail-own']['insetEnd']:.0f}/{r['r2-rail-own']['insetSide']:.0f}"
def row(c):
    r = c["rail"]["r2-row"]
    return f"{r['insetEnd']:.0f}/{r['insetSide']:.0f}"
def aurora(c):
    a = c["aurora"]["leave"]
    rel = [e for e in a if e["kind"] in ("loseContext", "device.destroy", "unconfigure")]
    rem = next((e for e in a if e["kind"] == "canvas-removed"), None)
    if not rel:
        return "no release seen"
    r = rel[0]
    return f"released at {r['t']:.0f} ms, canvas {'in' if r['connected'] else 'out of'} the page; canvas left at {rem['t']:.0f} ms" if rem else f"released at {r['t']:.0f} ms"
def entrance(c):
    e = c["aurora"]["entrance"]
    return f"first frame {e['firstOpacity']}" + (f", full after {e['msToFull']:.0f} ms" if e['msToFull'] else "")
def shadow(c):
    s = c["shadow"]
    a, o = s["afterSeat"], s["afterOutside"]
    return f"seat press: {'open' if a['expanded'] else 'folded'}, menu {a['menu']}; outside press: {'folded' if o['collapsed'] else 'open'}"
def geom(d):
    if d is None:
        return NA
    g0, g1 = d["cells"]["base"]["geom"], d["cells"]["cure"]["geom"]
    n = sum(1 for k in g0 if all(g0[k][f] == g1[k][f] for f in g0[k] if f != "summaryAttr"))
    return f"{n} of {len(g0)} docks identical"

ROWS = [
    ("2", "the active face's visible share through a fold", clip),
    ("9", "after the page's theme flips: plate, a word seat, the glyph reach their final colour", flip),
    ("10", "folded summary filled after empty: its opacity", fill),
    ("10", "folded summary's content swapped", swap),
    ("8", "reduced motion: each face's fade; the plate", reduced),
    ("11(b)", "Tooltip-wrapped popover trigger pressed: the content", pop),
    ("11(d)", "seat to seat at 700/300 ms: the second seat's tooltip", grace),
    ("rail end", "vertical dock, current seat's disc: px from the end / from the side", rail),
    ("rail end", "horizontal dock, the same (measured, not cured)", row),
    ("13(a)", "Aurora in a 600 ms leave: the context's release", aurora),
    ("13(b)", "Aurora shown: the root's opacity", entrance),
    ("LF-56", "dock in an open shadow root", shadow),
]
for item, what, fn in ROWS:
    print(f"| {item} | {what} | {cell(C,'base',fn)} | {cell(C,'cure',fn)} | {cell(W,'base',fn)} | {cell(W,'cure',fn)} |")
print(f"| 15 | eight folded docks' boxes, v11.1.1 against the cure | {geom(C)} | | {geom(W)} | |")
