# plant10.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-10 part H's plants and candidates,
# applied to the tenth's tree of the ninth tip (.m10-tip) only, never the worktree. m9m/plantm.py's table (every plant
# of parts H, S and M before it, re-anchored where S moved them) with the tenth's added below; apply keeps each touched
# file's original under <tree>/.s9-orig/<name>/ (the same form, so pm/clean.py still checks the tree).
# On the tip no cure of RU-128, RU-133, RU-139 or RU-140 is built, so the tip is each one's plant state and the cure is
# read as a `cand-` (the rulings' text, the smallest form that builds it).
import importlib.util, json, os, shutil, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("plantm", os.path.join(H, "m9m", "plantm.py"))
pm9 = importlib.util.module_from_spec(spec); spec.loader.exec_module(pm9)
P = pm9.P; m9 = pm9.m9
D = "src/components/dock/"
B = D + "composables/useDockBody.ts"

def add(name, what, reps):
    P[name] = (what, reps)
    m9.pm.P[name] = P[name]

# H1 (RU-123): the positive control. RU-38's guard (an observer delivery whose every entry is the box the last sync
# held returns without a sync) removed, so every delivery syncs and reads layout inside the observer callback.
add("noguard", "RU-123 control: RU-38's guard removed (useDockBody.ts:1237, onResize's early return)",
    [(B, "        if (synced && entries.every(heldSize)) return;\n        sync(\"ro\");", "        void synced;\n        sync(\"ro\");")])

# H2 (RU-168): O-268's writer back. The carrier reads boxes in page coordinates whatever the layer, so a dock in a fixed
# layer reads as moved on every sync while the page scrolls (S6's cure, `readLayer`, made inert).
add("o268", "RU-168 plant: O-268's writer back (rectOf in page coordinates inside a fixed layer)",
    [(B, "        FIXED = fixedLayer;\n    }", "        FIXED = false;\n    }")])

# H2 (RU-168, RU-143): the landing at the first crossing, read as a candidate (S2 builds it). Each carried quantity lands
# when its new displacement has the other sign from its last or lies inside the threshold, in place of "near and slow".
# The tip is RU-143's plant state. The seat's clip width (`cw`) keeps its own rule.
add("cand-ru143", "RU-143 candidate: a carried quantity lands on the first frame it crosses zero or falls inside SNAP_PX",
    [(B, "                [q.d, q.v] = step(q.d, q.v, dt);\n                if (Math.abs(q.d) < SNAP_PX && Math.abs(q.v) < SNAP_V) (q.d = 0), (q.v = 0);",
         "                const d0 = q.d;\n                [q.d, q.v] = step(q.d, q.v, dt);\n                if (q.d * d0 <= 0 || Math.abs(q.d) < SNAP_PX) (q.d = 0), (q.v = 0);"),
     (B, "            [scrollQ.d, scrollQ.v] = step(scrollQ.d, scrollQ.v, dt);\n            if (Math.abs(scrollQ.d) < SNAP_PX && Math.abs(scrollQ.v) < SNAP_V) (scrollQ.d = 0), (scrollQ.v = 0);",
         "            const s0 = scrollQ.d;\n            [scrollQ.d, scrollQ.v] = step(scrollQ.d, scrollQ.v, dt);\n            if (scrollQ.d * s0 <= 0 || Math.abs(scrollQ.d) < SNAP_PX) (scrollQ.d = 0), (scrollQ.v = 0);"),
     (B, "                [t.x.d, t.x.v] = step(t.x.d, t.x.v, dt);\n                [t.y.d, t.y.v] = step(t.y.d, t.y.v, dt);\n                if (Math.abs(t.x.d) < SNAP_PX && Math.abs(t.x.v) < SNAP_V) (t.x.d = 0), (t.x.v = 0);\n                if (Math.abs(t.y.d) < SNAP_PX && Math.abs(t.y.v) < SNAP_V) (t.y.d = 0), (t.y.v = 0);",
         "                const x0 = t.x.d, y0 = t.y.d;\n                [t.x.d, t.x.v] = step(t.x.d, t.x.v, dt);\n                [t.y.d, t.y.v] = step(t.y.d, t.y.v, dt);\n                if (t.x.d * x0 <= 0 || Math.abs(t.x.d) < SNAP_PX) (t.x.d = 0), (t.x.v = 0);\n                if (t.y.d * y0 <= 0 || Math.abs(t.y.d) < SNAP_PX) (t.y.d = 0), (t.y.v = 0);"),
     (B, "                [f.q.x.d, f.q.x.v] = step(f.q.x.d, f.q.x.v, dt);\n                [f.q.y.d, f.q.y.v] = step(f.q.y.d, f.q.y.v, dt);\n                if (reduce || (Math.abs(f.q.x.d) < SNAP_PX && Math.abs(f.q.x.v) < SNAP_V)) (f.q.x.d = 0), (f.q.x.v = 0);\n                if (reduce || (Math.abs(f.q.y.d) < SNAP_PX && Math.abs(f.q.y.v) < SNAP_V)) (f.q.y.d = 0), (f.q.y.v = 0);",
         "                const fx0 = f.q.x.d, fy0 = f.q.y.d;\n                [f.q.x.d, f.q.x.v] = step(f.q.x.d, f.q.x.v, dt);\n                [f.q.y.d, f.q.y.v] = step(f.q.y.d, f.q.y.v, dt);\n                if (reduce || f.q.x.d * fx0 <= 0 || Math.abs(f.q.x.d) < SNAP_PX) (f.q.x.d = 0), (f.q.x.v = 0);\n                if (reduce || f.q.y.d * fy0 <= 0 || Math.abs(f.q.y.d) < SNAP_PX) (f.q.y.d = 0), (f.q.y.v = 0);")])

# H3 (RU-129, RU-128): RU-128's cure read as a candidate (S4 builds it). Inside a dock, DockCrossfade neither observes nor
# measures: `dockBody` is read above the measure, `measurePeak` returns at once when it exists, and the resize observer
# is registered only outside a dock. The tip, which has no guard, is RU-128's plant state.
X = D + "DockCrossfade.vue"
add("cand-ru128", "RU-128 candidate: inside a dock, DockCrossfade neither observes nor measures",
    [(X, "const peak = ref(0);\n", "const dockBody = useOptionalDockBody();\nconst peak = ref(0);\n"),
     (X, "function measurePeak(): void {\n    let max = 0;", "function measurePeak(): void {\n    if (dockBody) return;\n    let max = 0;"),
     (X, "useResizeObserver(rootEl, () => measurePeak());", "if (!dockBody) useResizeObserver(rootEl, () => measurePeak());"),
     (X, "const dockBody = useOptionalDockBody();\nif (dockBody) {", "if (dockBody) {")])

# H5 (RU-145): the plants of hard cells 3 and 6 (5's are s6-nogate and g4-scroll; 1's is a page plant, `&reserve=live`).
# 3: 5afae24e9's anchored-edge hold, on this branch the carrier's: every region but the trailing one carried by the
# root's anchored edge, and a region with no box riding the root's anchored point. Removed: each region rides its own
# start edge, and an empty one the centre.
add("hc3", "RU-145 hard cell 3 plant: the anchored-edge hold removed (the carrier's form of 5afae24e9's)",
    [(B, "            if (key !== \"persistent-end\") {\n                if (anchorX) sx = anchorX;\n                if (anchorY) sy = anchorY;\n            }",
         "            void anchorX;"),
     (B, "                const ax = at(anchorX, edge.l, edge.r);\n                const ay = at(anchorY, edge.t, edge.b);",
         "                const ax = at(0, edge.l, edge.r);\n                const ay = at(0, edge.t, edge.b);")])
# 6: an overlay opened from a face closes on the edge that hides its trigger. Removed: the close on the collapse edge.
add("hc6", "RU-145 hard cell 6 plant: the close on the hiding edge removed (participation.ts's collapse watch)",
    [("src/components/_shared/overlay/participation.ts", "            if (was && !expanded) close();", "            void was, void expanded;")])
# H5 (RU-176, RU-140): RU-140's cure read as a candidate (S3 builds it): the folded face's inline padding goes and the
# face takes its floor on the block axis too. The tip carries S1's padding, so the tip is RU-140's plant state.
add("cand-ru140", "RU-140 candidate: the folded face gets no inline padding; its floor on both axes",
    [(D + "styles/morph.css", "        min-inline-size: var(--dock-layer-height, 2.5rem);\n        padding-inline: calc((var(--dock-layer-height, 2.5rem) - var(--dock-control-glyph-size)) / 2);",
         "        min-inline-size: var(--dock-layer-height, 2.5rem);\n        min-block-size: var(--dock-layer-height, 2.5rem);\n        padding-inline: 0;")])

# H5 (RU-182): g3-hold reads a posture reversal only (`reason === "posture"`); the return run's turn is the sync that
# follows DockCrossfade's swap (`sync("exchange")`, DockCrossfade.vue:153). The plant of its form on the return
# mid-exchange: when exchange() inverts a running exchange (R-3's return), the sync after it is read 85 ms late, so the
# plate goes on along its old travel for 85 ms, then turns.
add("g3-return", "RU-182 plant: the turn on a return mid-exchange read 85 ms late (g3-hold's form on the return path)",
    [(B, "                u = 1 - u;\n                uv = -uv;\n                return;",
         "                u = 1 - u;\n                uv = -uv;\n                (window as unknown as { __g3ret?: number }).__g3ret = 1;\n                return;"),
     (B, "    function sync(reason: string): void {\n        const el = root();",
         "    function sync(reason: string): void {\n        const g3r = window as unknown as { __g3ret?: number };\n        if (reason === \"exchange\" && g3r.__g3ret === 1) { g3r.__g3ret = 2; window.setTimeout(() => { g3r.__g3ret = 0; sync(\"exchange\"); }, 85); return; }\n        const el = root();")])
# H5 (RU-178): the eighth tip's selector back in the more-contrast bracket (575084358's a11y-fallback.css:38-41): an
# unlayered `:root .glass-dock` that beats the layered static arm, so a static dock under more contrast reads 0.3.
add("s3-moresel", "RU-178 plant: the eighth tip's `:root .glass-dock` back in the more-contrast bracket",
    [("src/styles/glass/a11y-fallback.css", "    :root {\n        --glass-level: 0.3;", "    :root,\n    :root .glass-dock {\n        --glass-level: 0.3;")])

# H5 (RU-182), 2026-12-07: g3-return delays the sync after the swap, but the return's turn is exchange()'s own inversion
# (`u = 1 - u`, R-3), which the frame loop carries at once, so r30m reads the turn on time under it (20 of 20 at 3 rows
# against a bound of 4, Chromium). g3-return2 is g3-hold's form on that path: the inversion is read 85 ms late (the
# plate goes on along its old travel), every sync in the window returns, then the exchange inverts and syncs.
add("g3-return2", "RU-182 plant: a return mid-exchange inverted 85 ms late (g3-hold's form on exchange()'s R-3 inversion)",
    [(B, "            faces.filter((f) => f.el.parentElement === group).length === 2\n        ) {\n            const f0 = clamp01(1 - u);",
         "            faces.filter((f) => f.el.parentElement === group).length === 2\n        ) {\n            const g3 = window as unknown as { __g3ret?: number };\n            if (!g3.__g3ret) { g3.__g3ret = 1; if (leave && place) pendingLeaves.pop(); window.setTimeout(() => { g3.__g3ret = 2; exchange(leave, enter, region, place); g3.__g3ret = 0; sync(\"exchange\"); }, 85); return; }\n            const f0 = clamp01(1 - u);"),
     (B, "    function sync(reason: string): void {\n        const el = root();",
         "    function sync(reason: string): void {\n        if ((window as unknown as { __g3ret?: number }).__g3ret === 1) return;\n        const el = root();"),
     # as g3-hold's second edit: in the window the plate's inset is written against the root's box as it now is
     (B, "        plate.style.inset = `${P.t - layout.t}px ${layout.r - P.r}px ${layout.b - P.b}px ${P.l - layout.l}px`;",
         "        const LB = (window as unknown as { __g3ret?: number }).__g3ret === 1 ? rectOf(el) : layout;\n        plate.style.inset = `${P.t - LB.t}px ${LB.r - P.r}px ${LB.b - P.b}px ${P.l - LB.l}px`;")])

# H8 (RU-181): RU-128's guard applied outside a dock too: the peak is never measured, so the reserve is 0 and an outside
# DockCrossfade's host takes each face's width.
add("xf-outguard", "RU-181 plant: RU-128's guard applied outside a dock too (the reserve 0)",
    [(X, "function measurePeak(): void {\n    let max = 0;", "function measurePeak(): void {\n    if (registry) return;\n    let max = 0;")])

# The tenth pass's source seat, S4 (RU-130, RU-54): the fit memory removed whole, so every sync decides the fit afresh
# (the key, its hit and its re-read of the room); read against the S4 build on G-11's frames and fit7's cells.
add("fitmem-out", "RU-130 reading: RU-54's fit memory removed (fitKey, its hit, the room's re-read)",
    [(B, "        const { ext, sibs } = roomOf(el);\n        if (fitKey && fitHeld && fitKey.run === run && fitKey.span === span && fitKey.n === n && fitKey.ext === ext && fitKey.sibs === sibs) {\n            return { run, fits: fitHeld.fits, whole: fitHeld.whole, room: fitHeld.room, span, n };\n        }\n", ""),
     (B, "        fitKey = { run, span, n, ext, sibs };\n        fitHeld = { fits, whole, room };\n", "")])

# MEASURE-10 part M (the final tip, fd6dc77cc). The plants whose sites M0 and S1 to S8 moved, re-anchored on the tip with
# the same change; and the plants of S's own cures, each the cure taken back (the tip is each one's cure state).
GD = D + "GlassDock.vue"; ST = D + "composables/useDockState.ts"; MC = D + "styles/morph.css"; DC = D + "styles/dock.css"
add("g2-touch", "G-2 (no folded face under touch): the rule removed (re-anchored on restsOpen)",
    [(GD, "const restsOpen = computed(() => noHover.value && !slots.collapsed);", "const restsOpen = computed(() => false && noHover.value && !slots.collapsed);")])
add("g14-touch", "G-14 touch: every dock rests open under (hover: none), with a folded face or not (re-anchored)",
    [(GD, "const restsOpen = computed(() => noHover.value && !slots.collapsed);", "const restsOpen = computed(() => noHover.value);")])
add("g8-hold", "G-8: the hold count consulted on a press outside (re-anchored)",
    [(ST, "        if (isTeleportedTarget(e, dockId)) return;\n\n        collapse();", "        if (isTeleportedTarget(e, dockId)) return;\n        if (isHeld.value) return;\n\n        collapse();")])
add("g8-exempt", "G-8 (RU-72): a press on the trigger of an open surface folds the dock (the trigger exemption removed; re-anchored on pressIsInside)",
    [(ST, "        if (!rootEl.value || pressIsInside(e)) return;", "        if (!rootEl.value || (pressIsInside(e) && !(e.target as Element).closest?.(\"[aria-expanded='true'], [data-state='open']\"))) return;")])
add("g10-rm", "G-10: reduced motion's seat removed (geometry glides on the spring; re-anchored on the three R-11 reads)",
    [(B, "            if (reduce || seated) {", "            if (seated) {"),
     (B, "                if (reduce || q.d * d0 <= 0) q.d = q.v = 0;", "                if (q.d * d0 <= 0) q.d = q.v = 0;"),
     (B, "            if (reduce) {\n                // R-11: the coordinate runs as a linear clock, whole at 100 ms.", "            if (false) {\n                // R-11: the coordinate runs as a linear clock, whole at 100 ms.")])
add("g6-overflow", "G-6 / RU-52: the cure removed (a fitting run a scroll port again, reach spending its reserve; re-anchored)",
    [(D + "styles/run.css", "    .glass-dock[data-run-fits] :where(.dock-layers) > .dock-run {\n        overflow: visible;\n    }", ""),
     (D + "composables/useDockRun.ts", "        if (run.closest(\".glass-dock\")?.hasAttribute(\"data-run-fits\")) {\n            stopGlide();\n            return;\n        }\n", "")])
add("g14-press", "G-14 press: the run takes no pointer events while [data-morphing] is set (re-anchored before [data-reserve])",
    [(DC, "    [data-reserve] {", "    .glass-dock[data-morphing] .dock-run {\n        pointer-events: none;\n    }\n    [data-reserve] {")])
add("touchcure", "RU-72 (S6): the two touch cures removed (DockTrigger's close on a touch press, the scrim's tap answer; re-anchored)",
    [("src/components/dialog/ModalScrim.vue", "        @click=\"answerTap\"\n", ""),
     (D + "DockTrigger.vue", "        @pointerdown=\"onSelectPointerdown\"\n        @pointerup=\"onSelectPointerup\"\n", "")])
add("s1-facepad", "RU-112 plant: the folded face's inline padding 0.5rem (re-anchored on S3's padding 0)",
    [(MC, "        min-inline-size: var(--dock-layer-height, 2.5rem);\n        padding-inline: 0;", "        min-inline-size: var(--dock-layer-height, 2.5rem);\n        padding-inline: 0.5rem;")])
add("s4-press2", "RU-92 plant: a press is 2 % over a bare seat (no hover step under a finger; re-anchored with .segmented-tab)",
    [(DC, "    .glass-dock :is(.dock-icon-button, .dock-tab-button, .dock-trigger, .segmented-tab):active:not(:disabled):not([aria-disabled=\"true\"]):not(.is-active, .active, [aria-current=\"page\"], [aria-pressed=\"true\"], [aria-expanded=\"true\"], [data-active]) {\n        background-color: var(--dock-control-hover-bg);\n    }\n", "")])
add("hc6", "RU-145 hard cell 6 plant: the close on the hiding edge removed (participation.ts's face watch; re-anchored)",
    [("src/components/_shared/overlay/participation.ts", "            if (face === \"expanded\" ? was && !expanded : !was && expanded) close();", "            void face, void was, void expanded;")])
add("xf-outguard", "RU-181 plant: RU-128's guard applied outside a dock too (the reserve 0; re-anchored on S4's guard)",
    [(X, "function measurePeak(): void {\n    if (dockBody) return;\n    let max = 0;", "function measurePeak(): void {\n    if (dockBody || registry) return;\n    let max = 0;")])
add("ru128-out", "RU-128 plant (S4's cure taken back): DockCrossfade measures and observes inside a dock again",
    [(X, "function measurePeak(): void {\n    if (dockBody) return;\n    let max = 0;", "function measurePeak(): void {\n    let max = 0;"),
     (X, "if (!dockBody) useResizeObserver(rootEl, () => measurePeak());", "useResizeObserver(rootEl, () => measurePeak());")])
add("ru140-out", "RU-140 plant (S3's cure taken back): the folded face's computed inline padding (S1's form) in place of 0",
    [(MC, "        min-inline-size: var(--dock-layer-height, 2.5rem);\n        padding-inline: 0;", "        min-inline-size: var(--dock-layer-height, 2.5rem);\n        padding-inline: calc((var(--dock-layer-height, 2.5rem) - var(--dock-control-glyph-size)) / 2);")])
add("ru127-hold", "RU-127 plant (S5's crossing taken back): R-2's rest holds the imperative pair (expand() and collapse() pin under restsOpen)",
    [(ST, "    function collapse() {\n        if (getAlwaysExpanded()) {", "    function collapse() {\n        if (isQuiet()) {"),
     (ST, "    function expand() {\n        if (getAlwaysExpanded()) {", "    function expand() {\n        if (isQuiet()) {")])

# Part M's resume (2026-12-07): g15-baked re-anchored. The ninth read it from m7's table, keyed on the "/* W-I.8 RU-56:"
# comment, which S's commits folded into the R-1 comment, so on fd6dc77cc it had no site (KeyError at 20:30:28). Its
# form here: the dock's own-ink fills (RU-56, RU-94) removed from `.glass-dock`, so the `:root`-baked plates of
# tokens/sizing.css reach inside the dock, as RU-56's block cut did.
add("g15-baked", "G-15 / RU-56 (re-anchored on fd6dc77cc): the dock's own-ink fills removed inside the dock, the :root-baked plates there",
    [(D + "styles/dock.css",
      "        --dock-control-hover-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) var(--dock-hover-step), transparent);\n"
      "        --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) 10%, transparent);\n"
      "        --glass-capsule-fill: var(--dock-control-active-bg);\n", "")])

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
