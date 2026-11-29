# witness-table.py <witness.json>: the first round's witness on the fourier repro, one row
# per tree and cell, in ROOT.md's table form.
import json, sys

d = json.load(open(sys.argv[1]))

def fd(x):
    return "–" if not x or x.get("ms") is None else f"{x['ms']:.0f} / {x['maxStep17']}"

print("| cell | tree | pop | leaving fade, open | entering fade, close | both faces, open / close | tail, open / close (ms) | open, close (ms) | entering seats' drift, open | press: move | key: move | tooltip open at the end |")
print("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for c in d["cells"]:
    pages = {p["page"]: p for p in c["pages"]}
    f = pages.get("fourier-dock", {})
    if "error" in f:
        print(f"| {c['w']} {c['scheme']} | {c['tree']} | error: {f['error'][:60]} |")
        continue
    tip = pages.get("tip-dock", {}).get("tip")
    pr, ky = f.get("press") or {}, f.get("key") or {}
    t = lambda k: "–" if f.get(k) is None else f"{f[k]:.0f}"
    print(f"| {c['w']} {c['scheme']} | {c['tree']} | {f.get('popOpen')} | {fd(f.get('fadeOutOpen'))} | {fd(f.get('fadeInClose'))} | {f.get('bothOpen')} / {f.get('bothClose')} | {t('tailOpenMs')} / {t('tailCloseMs')} | {t('openMs')}, {t('closeMs')} | {f.get('driftOpen')} | {pr.get('move', '–')} | {ky.get('move', '–')} | {'–' if tip is None else tip.get('openAtEnd')} |")
for e in d.get("extra", []):
    if e.get("cell") == "reduced":
        print(f"\nReduced motion ({e['tree']}): width steps open {e.get('openWidthSteps')}, close {e.get('closeWidthSteps')}; entering fade open {fd(e.get('fadeInOpen'))}, close {fd(e.get('fadeInClose'))}.")
    elif e.get("cell") == "vertical":
        print(f"\nVertical ({e['tree']}): drift open {e.get('driftOpen')}, tail open/close {e.get('tailOpenMs')} / {e.get('tailCloseMs')}, persistent seat at the settle {e.get('persSettleJump')}.")
