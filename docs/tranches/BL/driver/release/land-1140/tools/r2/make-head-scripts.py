# make-head-scripts.py: round 2's copies of round 1's head scripts, reading the head built
# from `land` (labels land and rows-land) and writing every reading to readings/r2/, so round
# 1's readings stay as they were taken. Run once with python3 -I.
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140"


def edit(src, dst, pairs, head):
    s = open(f"{L}/{src}").read()
    for old, new in pairs:
        assert old in s, (src, old)
        s = s.replace(old, new)
    lines = s.split("\n")
    # Keep the shebang, then the round 2 note, then the rest.
    out = [lines[0], head] + lines[1:] if lines[0].startswith("#!") else [head] + lines
    open(f"{L}/{dst}", "w").write("\n".join(out))


edit("tools/head.sh", "tools/r2/head.sh", [
    ("R=$L/readings\n", "R=$L/readings/r2\n"),
], "# Round 2's copy of tools/head.sh: the same steps, readings in readings/r2/.")

edit("tools/head-lanes.sh", "tools/r2/head-lanes.sh", [
    ("R=$L/readings;", "R=$L/readings/r2;"),
    ("trees/dist-rows-head --engine $E --label head --cells", "trees/dist-rows-land --engine $E --label r2-land --cells"),
    ("trees/dist-rows-head --engine $E --label head-2f --cells", "trees/dist-rows-land --engine $E --label r2-land-2f --cells"),
    ("trees/dist-rows-head --engine $E --label rows-head-fix --out $R", "trees/dist-rows-land --engine $E --label r2-rows-land-fix --out $R"),
    ("node tools/bm3-player.mjs $E head --tag $E-head", "node tools/bm3-player.mjs $E land --tag r2-$E-land"),
    ("node tools/bm13/run-fit.mjs $E", "node tools/r2/run-fit.mjs $E"),
    ("node probe4.mjs $e --states head --out ../../readings/head-bm5-r4-$e.json && node probe-land.mjs $e --states head --out ../../readings/head-bm5-land-$e.json",
     "node probe4.mjs $e --states land --out ../../readings/r2/head-bm5-r4-$e.json && node probe-land.mjs $e --states land --out ../../readings/r2/head-bm5-land-$e.json && node readout.mjs $e land"),
    ("node probe.mjs $E --states head --out ../../readings/head-bm5-r3-$E.json", "node probe.mjs $E --states land --out ../../readings/r2/head-bm5-r3-$E.json"),
    ('"$L/tools/bm6-run.sh" land $E head ', '"$L/tools/bm6-run.sh" land $E r2-head '),
    ('"$L/tools/exits/part4.sh" $p', '"$L/tools/r2/part4.sh" $p'),
], "# Round 2's copy of tools/head-lanes.sh: the head built from `land` (trees/dist-rows-land, the\n# player and BM-5's page labelled land), readings in readings/r2/.")

edit("tools/bm13/run-fit.mjs", "tools/r2/run-fit.mjs", [
    ("writeFileSync(`${L}/readings/bm13-fit-${E}.json`", "writeFileSync(`${L}/readings/r2/bm13-fit-${E}.json`"),
], "// Round 2's copy of tools/bm13/run-fit.mjs: the reading goes to readings/r2/.")

edit("tools/exits/part4.sh", "tools/r2/part4.sh", [
    ("log=$L/readings/exits4-$project.log", "log=$L/readings/r2/exits4-$project.log"),
    ('tee -a "$L/readings/exits4-summary.txt"', 'tee -a "$L/readings/r2/exits4-summary.txt"'),
], "# Round 2's copy of tools/exits/part4.sh: logs in readings/r2/.")
print("written")
