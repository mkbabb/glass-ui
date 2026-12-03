# table-c3.py: prints round 3's critic readings (critic3/readings/<engine>-<probe>-<label>.json).
import json, pathlib, sys
R = pathlib.Path(__file__).resolve().parent / "readings"
for f in sorted(R.glob("*.json")):
    d = json.loads(f.read_text())
    for cell, vs in d["cells"].items():
        for k, v in vs.items():
            if "error" in v and "verdict" not in v:
                print(f.stem, cell, k, "ERROR", v["error"][:160]); continue
            keep = {kk: vv for kk, vv in v.items() if kk not in ("sample", "frames_", "dots", "errors", "closing", "opening")}
            s = json.dumps(keep)[:420]
            print(f.stem, cell, k, v.get("verdict"), s)
