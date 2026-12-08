# jumps.py <json>...: for each hlFrames reading, the largest one-frame change of each row's highlight alpha, from the
# last frame after ArrowDown through the frames after the query.
import json, re, sys
for f in sys.argv[1:]:
    cells = json.load(open(f))["cells"]
    if "hlFrames" not in cells: continue
    for lab, v in cells["hlFrames"].items():
        if "error" in v: print(f, lab, v["error"][:80]); continue
        seq = [v["afterArrow"][-1]] + v["frames"]
        rows = {}
        for fr in seq:
            for m in re.finditer(r"(\S+ ?\S*?)\*?=([\d.]+)", fr):
                pass
            for part in re.findall(r"([A-Za-z ]+?)\*?=([\d.]+)", fr):
                rows.setdefault(part[0].strip(), []).append(float(part[1]))
        worst = {k: round(max(abs(b - a) for a, b in zip(s, s[1:])), 3) for k, s in rows.items()}
        print(f.split("/")[-1], lab, worst)
