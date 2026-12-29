"""shadows.py: the elevation shadows and the Card's pads, base against the cures."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent / "readings"
d = {l: json.loads((R / f"{l}-parts-chromium.json").read_text())["cells"] for l in ("base", "cure", "ahead", "on1150")}
for k in d["base"]:
    if k.startswith("shadows"): print(k, {l: d[l][k]["reading"] == d["base"][k]["reading"] for l in d})
for k in ("cards 1440 light fine", "cards 390 light fine"): print(k, {l: {c: v["px"] for c, v in d[l][k]["reading"].items()} for l in d})
