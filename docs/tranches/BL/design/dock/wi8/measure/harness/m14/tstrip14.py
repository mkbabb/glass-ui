# tstrip14.py <shot-dir> <out.png>: MEASURE-14 part H.4 (RU-393): the page toggle's four frames (m14/tshot14.mjs), today's
# face beside the step, light above dark, each frame named and nothing else.
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
d, out = sys.argv[1:3]; meta = json.load(open(os.path.join(d, "toggle.json")))
f = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 22)
ims = {(m["scheme"], m["step"]): Image.open(m["file"]).convert("RGB") for m in meta}
w, h = next(iter(ims.values())).size; pad, lab = 16, 34
can = Image.new("RGB", (2 * w + 3 * pad, 2 * (h + lab) + 3 * pad), "white"); g = ImageDraw.Draw(can)
names = {"today": "today", "step": "one step of its own colour"}
for i, sch in enumerate(("light", "dark")):
    for j, st in enumerate(("today", "step")):
        x, y = pad + j * (w + pad), pad + i * (h + lab + pad)
        g.text((x, y), f"{sch}, {names[st]}", fill="black", font=f); can.paste(ims[(sch, st)], (x, y + lab))
can.save(out); print(out, can.size)
