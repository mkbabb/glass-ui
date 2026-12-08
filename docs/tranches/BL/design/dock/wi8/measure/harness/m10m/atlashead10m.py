# atlashead10m.py <json>...: MEASURE-10 part M, the summary of m9m/atlashead.mjs's cells (w-atlas-preset in the head row):
# per face (handle span, glyph), the folded boxes against the promised one, the folded overlap with the title, the open
# and lingering overlaps with the legend, its link and the plot, and the largest neighbour shift on every read.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f)); cs = d["cells"]
    for face in ("handle", "glyph"):
        rows = {k: c for k, c in cs.items() if k.startswith(face + "-")}
        if not rows: continue
        box = sorted({(c["folded"]["dock"][2] - c["folded"]["dock"][0], c["folded"]["dock"][3] - c["folded"]["dock"][1]) for c in rows.values()})
        prom = sorted({c["geom"]["promised"] for c in rows.values()})
        ft = max(c["folded"]["overlapPx2"]["title"] for c in rows.values())
        fw = max(c["folded"]["overlapPx2"]["titleText"] for c in rows.values())
        op = max(max(c[r]["overlapPx2"][k] for k in ("legend", "link", "body")) for c in rows.values() for r in ("openRest", "openLinger"))
        sh = max(max(c[r]["maxShift"] for r in ("folded", "openRest", "openLinger")) for c in rows.values())
        wo = max(max(c["whileOpening"]["max"].values()) for c in rows.values())
        past = max(c[r]["seatsPastPlateOrFigure"] for c in rows.values() for r in ("folded", "openRest", "openLinger"))
        print(f"{d.get('engine')} {face}: {len(rows)} cells; folded box {box} (promised {prom}); folded over the title box max {ft} px2, "
              f"over its words max {fw} px2; open and lingering over the legend, its link and the plot max {op} px2; "
              f"largest neighbour shift {sh} px at the reads, {wo} px over the open's frames; seats past the plate {past}")
