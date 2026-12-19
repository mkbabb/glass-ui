# copy-probes.py: round 2's copies of the round 1 critic's three probes, each writing its
# readings to readings/r2/. readout.mjs gains the `cutcard` case. Run once with python3 -I.
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140"

s = open(f"{L}/critique-r1/r1b/tools/bm5/critic-readout.mjs").read()
head = s.split("import { createServer }")[0]
s = s.replace(head, """// readout.mjs <chromium|webkit|firefox> <states>: round 2's witness for the readout's row, from
// the round 1 critic's critic-readout.mjs. A readout wider than its slider where the slider's
// nearest longer ancestor is a padded cell, a card narrower than the readout, or a card longer
// than the readout that the screen's right edge cuts. `cellpad`: a 126 px cell with 8 px of
// padding at the end of a 358 px row with a 16 px margin; `cards`: three cards across that row,
// the slider in the last; `cutcard`: two cards, the second cut by the screen's edge. At 0 and at
// 100, light and dark, at 390 and 1440. The readout must stay on the screen. One browser per
// run, a context per cell, both closed in `finally`; the server stops on exit.
""")
old = '    : [["cellpad", {}], ["cards", {}]];'
assert s.count(old) == 1
s = s.replace(old, '    : [["cellpad", {}], ["cards", {}], ["cutcard", {}]];')
lines = [l for l in s.split("\n") if "page.screenshot" not in l]
s = "\n".join(lines)
s = s.replace("await writeFile(`${L}/critique-r1/r1b/readings/readout-", "await writeFile(`${L}/readings/r2/readout-")
assert "critique-r1" not in s
open(f"{L}/tools/bm5/readout.mjs", "w").write(s)

d = open(f"{L}/critique-r1/r1b/tools/critic-dip.mjs").read()
old = "// critic-dip.mjs <chromium|webkit> [--gaps 120,180,240,320]: two presses"
assert d.count(old) == 1
d = d.replace(old, "// dip.mjs <chromium|webkit> [--gaps 120,180,240,320] [--dist <name>]: round 2's witness for the\n// dip's moving, the round 1 critic's critic-dip.mjs but for its paths. Two presses")
d = d.replace("writeFileSync(`${L}/critique-r1/r1b/readings/dip-", "writeFileSync(`${L}/readings/r2/dip-")
assert "critique-r1" not in d
open(f"{L}/tools/r2/dip.mjs", "w").write(d)

p = open(f"{L}/critique-r1/r1b/tools/critic-player.mjs").read()
old = "// critic-player.mjs <chromium|webkit> <label>: the settle player"
assert p.count(old) == 1
p = p.replace(old, "// player.mjs <chromium|webkit> <label>: round 2's witness for the reduced fade, the round 1\n// critic's critic-player.mjs but for its paths. The settle player")
p = p.replace("writeFileSync(`${L}/critique-r1/r1b/readings/player-", "writeFileSync(`${L}/readings/r2/player-")
assert "critique-r1" not in p
open(f"{L}/tools/r2/player.mjs", "w").write(p)
print("written")
