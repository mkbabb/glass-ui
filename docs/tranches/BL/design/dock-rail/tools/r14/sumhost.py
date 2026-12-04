# sumhost.py (round 14) <json>...: probe-veil.mjs's reads from 15:15 (each row with `host`), per frame from the
# fold: the frame's animation time from the jump (tl), what the trailing seat paints where the dock goes (seat),
# the host's own opacity on its region (region) and on the plate (plate), the fade's strength on its face (k), and
# seat / region. Then per read: the largest step of the seat and of the host's region over the same frames, and the
# largest gap between seat and region x k from the fold on.
import json, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"], d.get("env"))
    for key, c in d["cells"].items():
        if "error" in c: print(" ", key, "ERROR", c["error"]); continue
        rows = c["rows"]
        ci = next((i for i, r in enumerate(rows) if r["collapsed"]), None)
        if ci is None or "host" not in rows[ci]: print(" ", key, "no fold or no host"); continue
        marks = {m["n"]: round(m["t"]) for m in c["marks"]}
        w = next(m["t"] for m in c["marks"] if m["n"] == "jump")
        seq = []
        for r in rows[ci - 1:]:
            h = r["host"]
            real = [s[2] for s in r["seats"] if s[0] == "real"]
            seat = real[0] if (real and r["collapsed"]) else 0.0
            seq.append((round(h["tl"] - w, 1), seat, h["region"], h["plate"], h["k"]))
        step = lambda i: max((abs(b[i] - a[i]), b[0], round(b[0] - a[0], 1)) for a, b in zip(seq, seq[1:]))
        gap = max(abs(x[1] - x[2] * x[4]) for x in seq[1:])
        print(f"  {key} {marks} | seat step {step(1)} host region step {step(2)} | largest |seat - region*k| {round(gap, 3)}")
        print("     tl:seat/region/k", " ".join(f"{x[0]}:{x[1]}/{x[2]}/{x[4]}" for x in seq[:22]))
