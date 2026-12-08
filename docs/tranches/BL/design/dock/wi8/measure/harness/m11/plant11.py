# plant11.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-11 part H's plants, applied to the
# tenth's tree (.m10-tip, src `fd6dc77cc`) only, never the worktree. m10/plant10.py's table (every earlier plant) with
# the eleventh's added below, each named for its ruling; apply keeps each touched file's original under
# <tree>/.s9-orig/<name>/ (plant10's form, so pm/clean.py still checks the tree). A `diag-` entry is not a plant: it
# writes a reading into the DOM for a cause read and changes no behaviour.
import importlib.util, json, os, shutil, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("plant10", os.path.join(H, "m10", "plant10.py"))
p10 = importlib.util.module_from_spec(spec); spec.loader.exec_module(p10)
P = p10.P; m9 = p10.m9; add = p10.add
D = "src/components/dock/"
B = D + "composables/useDockBody.ts"

# H2 (RU-208's cause read): each region track's `fresh` flag written on the root as it is read, so a probe's rows (or a
# DOM read) say which regions the carrier counts as mounted in this travel.
add("diag-fresh", "H2 diagnostic: the region tracks' fresh flags on the root (data-h2-fresh), written where readRegions ends",
    [(B, "        for (const k of [...regions.keys()]) if (!seen.has(k)) regions.delete(k);\n    }",
         "        for (const k of [...regions.keys()]) if (!seen.has(k)) regions.delete(k);\n        root()?.setAttribute(\"data-h2-fresh\", [...regions.values()].map((t) => `${t.key}:${t.fresh ? 1 : 0}`).join(\" \"));\n    }")])

# H2 (RU-208): S7's yield removed. The boundary is the one before S7 (the run yields to its neighbour; a region mounted
# in this travel does not yield to the run), which brings back the 15 px cut read6's held clause read.
add("ru208-nofresh", "RU-208 plant: S7's yield removed (the carrier's boundary without `fresh`)",
    [(B, "            a.key === \"layers\" ? (b.fresh ? Math.max(lo(b), hi(a)) : lo(b)) : a.fresh ? Math.min(hi(a), lo(b)) : hi(a);",
         "            a.key === \"layers\" ? lo(b) : hi(a);")])

# H2 (RU-209): R-4's hold removed. The leaving face is carried with its region (no counter-translate), so it moves by
# its region's carry in its first row.
add("ru209-nohold", "RU-209 plant: R-4's hold removed (the leaving face carried with its region)",
    [(B, "                if (t) face.el.style.translate = `${(-(t.tx - (face.d0x ?? 0))).toFixed(3)}px ${(-(t.ty - (face.d0y ?? 0))).toFixed(3)}px`;",
         "                void t;")])

# H3 (RU-190): the five lines whose red states were read only on the ninth tip, each planted on the eleventh's build.
DEN = D + "styles/density.css"
add("ru190-ends12", "RU-190 plant (concentric ends): the default end padding back at 12 px (RU-139's horizontal rule out)",
    [(DEN, "    .glass-dock:not(.vertical) {\n        --dock-padding-inline: var(--dock-padding-block);\n    }", "")])
add("ru190-snap", "RU-190 plant (hard cell 4): S2's crossing taken back to the near-and-slow test (SNAP_PX 0.25, SNAP_V 8)",
    [(B, "                if (reduce || q.d * d0 <= 0) q.d = q.v = 0;", "                void d0;\n                if (reduce || (Math.abs(q.d) < 0.25 && Math.abs(q.v) < 8)) q.d = q.v = 0;")])
add("ru190-segpress", "RU-190 plant (the segment's press): S7's .segmented-tab and indicator press layer removed",
    [(D + "styles/dock.css", "    .glass-dock :is(.dock-icon-button, .dock-tab-button, .dock-trigger, .segmented-tab):active:not(:disabled):not([aria-disabled=\"true\"]),\n    .glass-dock .segmented-tabs:not(.segmented-tabs--underline) .segmented-indicator:active {",
      "    .glass-dock :is(.dock-icon-button, .dock-tab-button, .dock-trigger):active:not(:disabled):not([aria-disabled=\"true\"]) {"),
     (D + "styles/dock.css", "    .glass-dock :is(.dock-icon-button, .dock-tab-button, .dock-trigger, .segmented-tab):active:not(:disabled)", "    .glass-dock :is(.dock-icon-button, .dock-tab-button, .dock-trigger):active:not(:disabled)")])
add("ru190-platedock", "RU-190 plant (PlateDock's seat): S6's two lines out (inline-size: max-content and its cap)",
    [(DEN, "        position: absolute;\n        inline-size: max-content;\n        max-inline-size: calc(100vw - 2 * var(--dock-corner-inset));", "        position: absolute;")])
add("ru190-o427", "RU-190 plant (O-427's HA form): S7's run-trigger rule removed (triggers.css's .dock-run .dock-trigger block)",
    [(D + "styles/controls/triggers.css", """    .glass-dock .dock-run .dock-trigger {
        position: relative;
        gap: 0;
        padding: var(--dock-tab-padding-block, 0.375rem) var(--dock-tab-padding-inline, 0.75rem);
        font-size: var(--type-small);
        line-height: 1;
        & > :is(svg, img, picture):not(.dock-select-trigger__chevron) {
            width: 1.5em;
            height: 1.5em;
        }
        & > .dock-select-trigger__chevron {
            position: absolute;
            inset-inline-end: 0;
            width: var(--dock-tab-padding-inline, 0.75rem);
        }
    }
""", "")])

# H3 (RU-221): the dwell row's plant, the fold before its wait ends (the wait halved); bites under either answer to q32.
add("dwell-half", "RU-221 plant (the dwell row): the fold before its wait ends, every wait halved",
    [(D + "composables/useDockState.ts", "        }, tokenMs(\"--dock-linger\", collapseDelay));", "        }, tokenMs(\"--dock-linger\", collapseDelay) / 2);")])

# H3 (RU-207): the indicator landing's plant, the landing's commit removed (the pill glides from its 0 px seed).
add("ind-flush", "RU-207 plant (11.2.0's first placement): the landing's commit removed, so the pill glides from its seed",
    [("src/composables/motion/morph/useSelectionIndicator.ts", "                void indicatorRef.value?.offsetWidth; // commit the un-transitioned frame\n", "")])

# H3 (RU-251): w-ha's seat declared at three pitches (11.2.0's open seat) for the symmetric fill's clause.
add("ha3pitch", "RU-251 plant: a run's current seat declared three pitches wide (11.2.0's open seat), nested on the root's rule",
    [(D + "styles/run.css", "        --dock-open-seat: calc(\n            var(--dock-open-pitches) * var(--dock-pitch) - var(--dock-run-gap)\n        );\n",
      "        --dock-open-seat: calc(\n            var(--dock-open-pitches) * var(--dock-pitch) - var(--dock-run-gap)\n        );\n        & :where(.dock-layers) > .dock-run > [aria-current]:not([aria-current=\"false\"]) { inline-size: var(--dock-open-seat); }\n")])

# H3 (RU-194, RU-218): hc3 as the stale-box read removed; on the tip that is S7's font listener (`loadingdone`) removed.
add("hc3-font", "RU-218 plant (hard cell 3): the stale-box read removed; on the tip, S7's font listener (loadingdone) removed",
    [(B, "        document.fonts?.addEventListener(\"loadingdone\", onWindowResize);\n", ""),
     (B, "        document.fonts?.removeEventListener(\"loadingdone\", onWindowResize);\n", "")])

# H3 (RU-195): the shadow-root press cell's plant, `contains(target)` back in pressIsInside (a press's target read in the
# document tree, so a press in an open shadow root reads as outside the dock).
add("ru195-contains", "RU-195 plant: pressIsInside by contains(target) again, in place of the composed path",
    [(D + "composables/useDockState.ts", "        return !!root && e.composedPath().includes(root);", "        return !!root && e.target instanceof Node && root.contains(e.target);")])

# H5 (RU-207's cause read): which condition sends w-flow's indicator down the landing path, written to a page array
# (window.__indic: each landing's three flags and its time). A diagnostic: no behaviour changes.
add("diag-indic", "H5 diagnostic: the indicator's landing conditions (!placed, !inView, landing) recorded on window.__indic",
    [("src/composables/motion/morph/useSelectionIndicator.ts", "        if (!placed || !inView || landing) {\n",
      "        if (!placed || !inView || landing) {\n            ((globalThis as unknown as { __indic?: unknown[] }).__indic ??= []).push({ t: performance.now(), notPlaced: !placed, notInView: !inView, landing });\n")])

# H4 (RU-195's insertion cell): one `:has(:empty)` rule back (v11.1.1's `morph.css:277` form), with a declaration that
# paints nothing, so an insertion anywhere can invalidate the dock's style again.
add("ru195-hasempty", "RU-195 plant: one :has(:empty) rule back over the folded dock's layers (v11.1.1 morph.css:277's selector)",
    [(D + "styles/morph.css", "    .glass-dock .dock-layer--summary {\n        min-width: auto;",
      "    .glass-dock.collapsed:has(.dock-layer--summary:empty) > .dock-controls > .dock-layers {\n        --m11-plant-hasempty: 1;\n    }\n    .glass-dock .dock-layer--summary {\n        min-width: auto;")])

# The second resume (RU-193 as amended, hard cell 1's second plant): 10.1.2's mechanism, the dock's box held at its open
# width until landing. On a fold the root's inline size is held at the width it had open (read before the posture
# class changes, where the carrier reads the leaving face) and let go when the travel lands (the carrier's onSettle,
# registered after the posture sync has started the travel). With the films' lift keyed on [data-expanded] alone it
# must wrap the 390 row until the landing, as 10.1.2 did on atlas's films.
GDV = D + "GlassDock.vue"
add("films-held", "RU-193 plant (hard cell 1, the second): the dock's box held at its open width until landing (10.1.2's)",
    [(GDV, """        dockEl.value?.setAttribute("data-morphing", "");
        outerLeavingLayer.value = outerCurrentLayer.value;""",
      """        if (!open && dockEl.value) dockEl.value.style.minInlineSize = `${dockEl.value.getBoundingClientRect().width}px`;
        dockEl.value?.setAttribute("data-morphing", "");
        outerLeavingLayer.value = outerCurrentLayer.value;"""),
     (GDV, """watch(visualExpanded, () => body.sync("posture"), { flush: "post" });""",
      """watch(visualExpanded, (open) => {
    body.sync("posture");
    if (!open) body.onSettle(() => dockEl.value?.style.removeProperty("min-inline-size"));
}, { flush: "post" });""")])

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
