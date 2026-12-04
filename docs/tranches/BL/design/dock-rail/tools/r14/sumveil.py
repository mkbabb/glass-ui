# sumveil.py (round 14) <json>...: probe-veil.mjs's reads, per place. Per read, from the two frames before the fold:
# the trailing seat at the place it left (the real seat until the fold, its copy from then; what it paints), at the
# place it reaches (nothing until the fold, the real seat from then), the plate's glass at the folded box (the plate
# until the fold, then the copy that holds the overlap there, or else the glass copy there, while the fade runs; the
# plate after), and the shadow there from the fold on (the largest colour alpha of the root's box-shadow, plus each
# glass copy's at the folded box times what that copy paints; before the fold the root's shadow is at the open box). Then
# the largest one-frame step of each, with the frame's time from the jump and its length in ms.
import json, re, sys

def alpha(shadow):
    if not shadow or shadow == "none": return 0.0
    vals = [float(a) for a in re.findall(r"rgba\([^)]*,\s*([\d.]+)\)", shadow)]
    vals += [1.0 for _ in re.findall(r"rgb\((?![^)]*/)[^)]*\)", shadow)]
    vals += [float(a) for a in re.findall(r"/\s*([\d.]+)\)", shadow)]
    return max(vals) if vals else 0.0

def big(seq):
    best = (0.0, None, None)
    for (t0, a), (t1, b) in zip(seq, seq[1:]):
        if abs(b - a) > best[0]: best = (round(abs(b - a), 3), t1, t1 - t0)
    return best

for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"], d.get("env"))
    for key, c in d["cells"].items():
        if "error" in c: print(" ", key, "ERROR", c["error"]); continue
        marks = {m["n"]: round(m["t"]) for m in c["marks"]}
        rows = c["rows"]
        ci = next((i for i, r in enumerate(rows) if r["collapsed"]), None)
        if ci is None: print(" ", key, "no fold"); continue
        last = rows[-1]
        px, pw = last["plate"][0], last["plate"][1]
        left, reach, glass, shade = [], [], [], []
        for r in rows[max(0, ci - 2):]:
            t = round(r["t"])
            real = [s[2] for s in r["seats"] if s[0] == "real"]
            copy = max([s[2] for s in r["seats"] if s[0] == "copy"], default=0.0)
            g = [x[3] for kind in ("hold", "glass") for x in r["copies"] if x[0] == kind and abs(x[1] - px) <= 1 and abs(x[2] - pw) <= 1]
            sh = alpha(r["shadow"]) + sum(x[3] * alpha(x[4]) for x in r["copies"] if x[0] == "glass" and abs(x[1] - px) <= 1 and abs(x[2] - pw) <= 1)
            if r["collapsed"]:
                left.append((t, copy)); reach.append((t, real[0] if real else 0.0))
                glass.append((t, g[0] if g else r["plate"][2])); shade.append((t, round(sh, 3)))
            else:
                left.append((t, real[0] if real else 0.0)); reach.append((t, 0.0))
                glass.append((t, r["plate"][2]))
        print(f"  {key} {marks} | largest step (size, at ms, frame ms): left {big(left)} reached {big(reach)} glass {big(glass)} shadow {big(shade)}")
        for name, seq in (("left   ", left), ("reached", reach), ("glass  ", glass), ("shadow ", shade)):
            print(f"     {name}", " ".join(f"{t}:{v}" for t, v in seq[:20]))
