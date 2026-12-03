"""table-rail.py <analyze-rail output>...: the rail figures as markdown rows, per tree and
cell (each share as "any frame (frames on time)"): the plate's largest one-frame share, its lowest alpha at the centre of the overlap,
the faces' largest share and largest move while shown, the seats' background share, and,
for a seat change, the seats' boxes along the axis (open and close relayout a face while it
is hidden, so their seat boxes are not a change anyone sees)."""
import json
import sys

def f(x):
    return "" if x in (None, 0) else (f"{x:.3f}" if isinstance(x, float) else str(x))

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"\n{d['engine']} {d.get('browser')}: {path.split('/')[-1]}\n")
    print("| tree, cell | plate | overlap alpha | faces | face moves | seat paint | seat boxes | longest frame | frames over 20 ms |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
    for key, v in d["cells"].items():
        if not key.startswith("rail/"):
            continue
        tree = key.split("/")[1]
        for cell, x in v.items():
            if cell == "errs" or not isinstance(x, dict) or "plate" not in x:
                continue
            on = lambda a, b: f"{f(a)} ({f(b) or '0'})" if a else ""
            faces = max((y["maxShare"] for y in x["faces"].values()), default=0)
            faces_on = max((y["onTime"] for y in x["faces"].values()), default=0)
            seats_on = max((y["onTime"] for y in x["seats"].values()), default=0)
            moves = max((y["moveWhileShown"] or 0 for y in x["faces"].values()), default=0)
            seats = max((y["maxShare"] for y in x["seats"].values()), default=0)
            geo = x["seatGeometry"]["maxShare"] if cell.endswith("seat") else None
            print(f"| {tree}, {cell} | {on(x['plate']['maxShare'], x['plate']['onTime'])} | {f(x['plate']['overlapMinAlpha'])} | {on(faces, faces_on)} | {f(moves) and f(moves) + ' px'} | {on(seats, seats_on)} | {on(geo, x['seatGeometry']['onTime']) if geo else ''} | {x['frames']['maxMs']} ms | {x['frames']['late']} of {x['frames']['n'] - 1} |")
        if v.get("errs"):
            print(f"\npage errors on {tree}: {v['errs']}")
