# endsum11.py <ends11 json>...: MEASURE-11 part H, one line per cell of m11/ends11.mjs: the whole seats that show, the
# plate beside each end seat (blankL/blankR), the seats cut at rest, the rest's kind, the dock's inset from the screen.
import json, sys
for f in sys.argv[1:]:
    for r in json.load(open(f)):
        c = r["cell"]; reads = r.get("reads", [])
        if not reads: print(r["engine"], r["label"], c, "ERROR", r.get("error")); continue
        s = " ".join(f'{x["current"]}:{x["wholeN"]}w b{x["blankL"]}/{x["blankR"]} cut{len(x["cuts"])} {x.get("kind")}' for x in reads)
        x0 = reads[0]
        print(f'{r["engine"]:8} {r["label"]:5} {c["form"]:5} w{c["width"]:4} dpr{c["dpr"]} cap{c["capn"]} {c["scheme"][0]} whole={x0["whole"]} seat{x0["seatW"]} port{x0["portW"]} in{x0["insetL"]}/{x0["insetR"]} {"GREEN" if r.get("green") else "RED"} | {s}')
