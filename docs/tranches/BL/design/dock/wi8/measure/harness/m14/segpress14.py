# segpress14.py <label=ink9.json>...: MEASURE-14 part H.1 (RU-383): the segment's press read on ink9's PRESS rows (the cells
# with `extra: press`), not on G-15's level cells: per engine and scheme, the current seat held against itself hovered
# (`heldAgainstHovered`) for dials' segmented current seat (5Y) and for nav's current page (Reports); RU-179's clause:
# the two within 0.01. Run over the tip's and the plant's (ru190-segpress) ink9 logs: the tip within, the plant out
# (RED, "bites"). A log with no press rows prints NOT READ.
import json, sys
for arg in sys.argv[1:]:
    lab, f = arg.split("=", 1)
    try: d = json.load(open(f))
    except Exception as e: print(f"{lab}: NOT READ ({e})"); continue
    rows = [c for c in d["cells"] if c.get("press")]
    if not rows: print(f"{lab} {d.get('engine')}: NOT READ: no press rows"); continue
    for sch in ("light", "dark"):
        v = {c["page"]: c["press"]["current"].get("heldAgainstHovered") for c in rows if c["scheme"] == sch and c["press"].get("current")}
        nav, dials = v.get("nav"), v.get("dials")
        verdict = "NOT READ" if nav is None or dials is None else ("within 0.01" if round(abs(nav - dials), 3) <= 0.01 else f"OUT by {abs(nav - dials) - 0.01:.3f}")
        print(f"{lab:6} {d.get('engine'):8} {sch:5}: held against hovered, nav {nav}, dials {dials} -> {verdict}")
