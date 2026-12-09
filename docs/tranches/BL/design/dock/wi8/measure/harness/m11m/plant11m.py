# plant11m.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-11 part M's plants on the merged
# tip (51be9b238, src after M0 and S1 to S9), applied to .m10-tip only, never the worktree. m11/plant11.py's table (every
# earlier plant) with the ones whose site moved re-anchored on the merged tree, and the eleventh's cures each given the
# plant its ruling names (the tip was their plant state through part H). apply keeps each touched file's original under
# <tree>/.s9-orig/<name>/ (pm/clean.py still checks the tree).
import importlib.util, json, os, shutil, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("plant11", os.path.join(H, "m11", "plant11.py"))
p11 = importlib.util.module_from_spec(spec); spec.loader.exec_module(p11)
P = p11.P; m9 = p11.m9; add = p11.add
D = "src/components/dock/"
B = D + "composables/useDockBody.ts"
RUN = D + "composables/useDockRun.ts"
MARK = D + "composables/useDockRunMark.ts"
DEN = D + "styles/density.css"
IND = "src/composables/motion/morph/useSelectionIndicator.ts"

# --- re-anchored on the merged tree (the site moved; the plant is the same) ---------------------------------------
add("g2-lane", "G-2 (inside the plate): every lane corner rounded, as before (re-anchored: the lane is cut from Pd, S2)",
    [(B, "on(box[y], Pd[y]) && on(box[x], Pd[x]) ? rIn : 0);", "on(box[y], Pd[y]) && on(box[x], Pd[x]) ? rIn : rIn);")])
_g3 = P["g3-hold"][1]
add("g3-hold", "RU-104: a posture change mid-travel read 85 ms late (re-anchored: the inset is written in write() from L)",
    [_g3[0], (B, "        const L = layout;\n        const insetOf",
              "        const L = ((window as unknown as { __g3until?: number }).__g3until ?? 0) > 0 ? rectOf(el) : layout;\n        const insetOf")])
_g3r = P["g3-return2"][1]
add("g3-return2", "RU-182 plant: a return mid-exchange inverted 85 ms late (re-anchored on sync's head and write()'s L)",
    [_g3r[0], (B, "    function sync(reason: string): void {\n",
               "    function sync(reason: string): void {\n        if ((window as unknown as { __g3ret?: number }).__g3ret === 1) return;\n"),
     (B, "        const L = layout;\n        const insetOf",
         "        const L = (window as unknown as { __g3ret?: number }).__g3ret === 1 ? rectOf(el) : layout;\n        const insetOf")])
add("g4-scroll", "G-4 (the open seat changes in a scrolling run): the offset left where it stands (re-anchored: followCurrent centres nothing)",
    [(RUN, "        if (currentSeatOf(run) !== current) centreCurrent(true);", "        if (false && currentSeatOf(run) !== current) centreCurrent(true);")])
add("g4-snap2", "G-4 (the open seat changes in a scrolling run): the rest 9 px off its centre (re-anchored on centreFor)",
    [(RUN, "        return Math.min(Math.max(to, lo), hi);\n    }\n\n    /** The run's pitch", "        return Math.min(Math.max(to + 9, lo), hi);\n    }\n\n    /** The run's pitch")])
add("ru190-ends12", "RU-190 plant (concentric ends): a horizontal dock's end pad back at 12 px where no inline input is set (RU-139's rule out)",
    [(DEN, "        --dock-padding-inline: var(--_dock-pad-inline-input, var(--dock-padding-block));",
           "        --dock-padding-inline: var(--_dock-pad-inline-input, calc(0.75rem * var(--dock-scale)));")])
add("ind-flush", "RU-207 plant (11.2.0's first placement): the landing's un-transitioned frame removed (S7's form), so the pill glides from its seed",
    [(IND, "            singleSliderStyle.value = { ...next, transition: \"none\" };", "            singleSliderStyle.value = { ...next };")])
add("fill1", "RU-210/RU-218 plant: the mark's width written in one frame when the current seat's own box changes (S6's carry out)",
    [(MARK, "            if (!mark || (Math.abs(at.w - mark.w) <= 0.5 && Math.abs(at.x - mark.x) <= 0.5)) {", "            if (true) {")])
add("hc3", "RU-194/RU-218 plant (hard cell 3): the stale-box read removed (S3's readStale and sync's stale read)",
    [(B, "        if (stale && reason !== \"resize\" && raf === null && !travelling) {", "        if (false && stale && reason !== \"resize\" && raf === null && !travelling) {"),
     (B, "    function readStale(): void {\n        if (!stale || raf !== null || travelling) return;", "    function readStale(): void {\n        if (stale || !stale) return;")])

# --- the eleventh's cures, each with its ruling's plant ---------------------------------------------------------------
add("ru194-atrest", "RU-194 plant: the at-rest resize sync back (a window resize at rest syncs, the tip's form)",
    [(B, "        if (raf === null && !travelling) {\n            stale = true;\n            return;\n        }\n        resized = true;", "        resized = true;")])
add("ru224-keep", "RU-224 plant: the leftover kept inside the plate (the window's length not written; 11.2.2's end room back)",
    [(B, "            if (plan.window) plan.run.style.setProperty(\"--_dock-run-window\", plan.window);", "            if (false && plan.window) plan.run.style.setProperty(\"--_dock-run-window\", plan.window);")])
add("ru224-even", "RU-224 plant: the window not counted odd on a coarse pointer",
    [(B, "        if (coarse && k >= 3 && k % 2 === 0) k -= 1;", "        if (false && coarse && k >= 3 && k % 2 === 0) k -= 1;")])
add("ru237-ignore", "RU-237 plant: the inline density input ignored (the end pad from the block pad, the tip's rule)",
    [(DEN, "        --dock-padding-inline: var(--_dock-pad-inline-input, var(--dock-padding-block));", "        --dock-padding-inline: var(--dock-padding-block);")])
add("ru238-onefr", "RU-238 plant: under reduced motion the offset seated in one frame (no reduced ease)",
    [(B, "            const clock = postureTravel ? null : readExitClock(\"dock\", true, 1, r);", "            const clock = postureTravel || true ? null : readExitClock(\"dock\", true, 1, r);\n            clockMissing = true;")])
add("ru211-floor", "RU-211 plant: the retarget's leg floor taken out (a reach asked mid-glide keeps its velocity whole)",
    [(B, "        scrollQ.v = legFloor(scrollQ.d, scrollQ.v);", "        scrollQ.v = scrollQ.v + 0 * legFloor(0, 0);")])
add("ru239-stand", "RU-239 plant: the engine's focus scroll left standing (no retarget from where the run stood)",
    [(RUN, "    function engineScroll(run: HTMLElement): boolean {\n", "    function engineScroll(run: HTMLElement): boolean {\n        if (run) return false;\n")])
add("ru239-settle", "RU-239 plant: after a press that stopped a glide, the settle to the nearest seat (11.2.2's form) in place of the current seat's rest",
    [(RUN, "        if (settling && !glideSeat && !moved && currentSeatOf(run)) {", "        if (false && settling && !glideSeat && !moved && currentSeatOf(run)) {")])
add("ru222-nohold", "RU-222/RU-211 plant (B1): the press hold removed (a mouse or pen press no longer holds the run)",
    [(RUN, "    const holding = (): boolean => touching || pressing;", "    const holding = (): boolean => touching || (pressing && false);")])
add("ru210-nodip", "RU-210 plant: the reduced-motion dip off (seats a seat-set change moves are seated at once)",
    [(B, "            if (reduce && !seated && seatsMoved) {", "            if (false && reduce && !seated && seatsMoved) {")])
add("ru213-cross", "RU-213 plant: the corner back on the tokens alone (a one-line pill's capsule of its measured cross out)",
    [(D + "styles/run.css", "    .glass-dock.shape-pill:not([data-dock-lines]) {\n        --dock-cap-rest: calc(var(--dock-plate-cross-px, var(--dock-cross)) / 2);\n    }\n", "")])
add("ru214-2pct", "RU-214 plant: the press layer at 2 % under reduced motion",
    [(D + "styles/dock.css", "            --_dock-press-step: 8%;", "            --_dock-press-step: 2%;")])
add("ru198-trig0", "RU-198 plant: a run trigger's gap back at 0 (S7's form)",
    [(D + "styles/controls/triggers.css", "        gap: var(--icon-label-gap);\n        /* RU-198 (`:1386`)", "        gap: 0;\n        /* RU-198 (`:1386`)")])
add("ru198-tab0", "RU-198 plant: the tab's icon-to-label gap at 0",
    [(D + "styles/controls/tab-button.css", "        gap: var(--icon-label-gap);", "        gap: 0;")])
add("ru198-1386", "RU-198 plant (`:1386`): the run trigger's stadium of its own box removed",
    [(D + "styles/controls/triggers.css", "        border-radius: var(--radius-stadium);\n        padding: var(--dock-tab-padding-block", "        padding: var(--dock-tab-padding-block")])
add("ru201-inset", "RU-201 plant: the icon seat's safe inset back inside a dock (10 % of the seat a side)",
    [("src/styles/glass/glass-capsule.css", "        padding: var(--dock-icon-padding, 0);", "        padding: var(--dock-icon-padding, calc(var(--dock-control-size) * 0.1));")])

if __name__ == "__main__":
    tree, name, act = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else "list")
    if act == "list" or name == "-":
        print(json.dumps({k: v[0] for k, v in P.items()}, indent=1)); sys.exit(0)
    names = name.split("+"); base = os.path.join(tree, ".s9-orig"); orig = os.path.join(base, name)
    staged, bad = m9.stage(tree, names)
    if act == "check":
        print(("OK   " if not bad else "BAD  ") + name + ("" if not bad else "  " + " | ".join(bad))); sys.exit(1 if bad else 0)
    if act == "apply":
        if os.path.isdir(base) and os.listdir(base): sys.exit(f"a plant is already applied: {os.listdir(base)}")
        if bad: sys.exit(f"{name}: " + " | ".join(bad))
        for f in staged:
            os.makedirs(os.path.dirname(os.path.join(orig, f)), exist_ok=True)
            shutil.copyfile(os.path.join(tree, f), os.path.join(orig, f))
        for f, s in staged.items(): open(os.path.join(tree, f), "w").write(s)
        print("applied", name, "-", " | ".join(P[n][0] for n in names))
    elif act == "revert":
        if not os.path.exists(orig): sys.exit(f"{name} not applied")
        for root, _, files in os.walk(orig):
            for fn in files:
                src = os.path.join(root, fn); shutil.copyfile(src, os.path.join(tree, os.path.relpath(src, orig)))
        shutil.rmtree(orig); print("reverted", name)
