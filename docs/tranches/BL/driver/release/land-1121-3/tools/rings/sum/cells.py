# cells.py <reading.json>: the row cells (dialog, states, chips, inks, press), base / head.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), d["scheme"])
T = d["trees"]
def both(f):
    return " / ".join(str(f(T[t])) if True else "" for t in ("base", "head"))
def safe(f):
    def g(t):
        try: return f(t)
        except Exception as e: return "err"
    return g
if "dialog" in T["base"]:
    for k in ["title", "description", "muted", "separator", "body"]:
        print(f"141 dialog {k:12}", both(safe(lambda t: t["dialog"][k]["ink"])))
if "states" in T["base"]:
    for g in ["page", "card"]:
        for k in ["switch off", "switch on", "checkbox off", "checkbox on"]:
            print(f"142 {g} {k:13} moved% / dE", both(safe(lambda t: f'{t["states"][g][k]["movedPct"]}% {t["states"][g][k]["meanDE"]}')))
if "chips" in T["base"]:
    for g in ["page", "card"]:
        print(f"143/145 chips {g} words", both(safe(lambda t: " ".join(f'{k[2:]}={t["chips"][g][k]["words"]}' for k in ["k-off", "k-on", "k-tone"]))))
        print(f"143 icon-lg {g}", both(safe(lambda t: t["chips"][g]["icon-lg"])))
if "inks" in T["base"]:
    for g in ["page", "card"]:
        print(f"145 badge {g}", both(safe(lambda t: " ".join(t["inks"][g][f"badge-{s}"][:9] for s in ["sm", "md", "lg"]))))
        print(f"145 inks {g}", both(safe(lambda t: " ".join(f"{k}={t['inks'][g][k]}" for k in ["d-primary", "d-secondary", "d-destructive", "x-quiet", "x-text", "description", "marks"]))))
if "press" in T["base"]:
    for k in T["base"]["press"]:
        print(f"147 press {k:12} sec rest>press, hover>press", both(safe(lambda t: f'{t["press"][k]["secondary"]["restPress"]["dE"]}, {t["press"][k]["secondary"]["hoverPress"]["dE"]}')))
        if "quiet" in T["base"]["press"][k]:
            print(f"144 {k:12} quiet on/off dE, sort hover dE", both(safe(lambda t: f'{t["press"][k]["quiet"]["step"]["dE"]}, {t["press"][k]["sort"]["step"]["dE"]}')))
