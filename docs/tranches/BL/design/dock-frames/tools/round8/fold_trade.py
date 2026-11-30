"""fold_trade.py <base-tree> <cure-tree>: keyframes' fold trade (dock-swap.css:133-165 at 67654b86)
against the dock glide it rides, engine-free. The glide is the dock spring on --vt-duration (the dock
clock). The trade is linear over its clock, the old image held at 1 to 25 % and eased out on
--ease-out to 0 at 65 %, the live dock held at 0 to 30 % and eased in on --ease-out to 1 at 70 %.
Rows: v11.1.1 (both on 0.21 s), 11.1.2 as keyframes stands (both on 0.43 s), and 11.1.2 with the
trade on a clock of keyframes' own at 0.21 s (the glide on 0.43 s)."""
import importlib.util, os, sys
spec = importlib.util.spec_from_file_location("fit", os.path.join(os.path.dirname(__file__), "..", "round7", "fit.py"))
src = open(spec.origin).read().replace("\nmain()\n", "\n")
fit = {}; exec(compile(src, spec.origin, "exec"), fit)
base, cure = fit["stops"](sys.argv[1])["dock"], fit["stops"](sys.argv[2])["dock"]
eo = fit["bez"](0, 0, 0.2, 1)
def old(x): return 1.0 if x <= 0.25 else 0.0 if x >= 0.65 else 1 - eo((x - 0.25) / 0.4)
def new(x): return 0.0 if x <= 0.30 else 1.0 if x >= 0.70 else eo((x - 0.30) / 0.4)
rows = [("v11.1.1", base, 210, 210), ("11.1.2 as it stands", cure, 430, 430), ("11.1.2, the trade on 0.21 s", cure, 430, 210)]
print("| case | glide at half: t, old, new | glide at 0.9: t, old, new | glide at 0.98: t, old, new | the trade ends (live at 1) |")
print("| --- | --- | --- | --- | --- |")
for name, pts, G, C in rows:
    g = lambda t: fit["lin"](pts, min(1, t / G))
    cells = []
    for lv in (0.5, 0.9, 0.98):
        t = next(k / 2 for k in range(0, 2000) if g(k / 2) >= lv)
        cells.append(f"{t:.0f} ms, {old(t / C):.2f}, {new(t / C):.2f}")
    print(f"| {name} | " + " | ".join(cells) + f" | {0.7 * C:.0f} ms |")
