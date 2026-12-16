# plant12m.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-12 part M. m12/plant12.py's table
# (every earlier plant) on the twelfth tip 01bbb68e7 (src 5fe1aa045), with:
#   - the plants whose site S1 to S4 moved, re-anchored on the tip with the same behaviour taken out (each says so);
#   - one plant per cure S1 to S4 built, the cure's own hunk reverted on the tip (`s12-` names: the behaviour the
#     cure took out put back), so each clause the cure answers has a plant that bites it on this build.
# Applied to .m10-tip only, never the worktree; apply keeps each touched file's original under <tree>/.s9-orig/<name>/.
import importlib.util, io, contextlib, os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_argv = sys.argv; sys.argv = [_argv[0], "-", "none"]
spec = importlib.util.spec_from_file_location("plant12", os.path.join(H, "m12", "plant12.py"))
p12 = importlib.util.module_from_spec(spec)
with contextlib.redirect_stdout(io.StringIO()):
    try: spec.loader.exec_module(p12)
    except SystemExit: pass
sys.argv = _argv
P = p12.P; add = p12.add
D = "src/components/dock/"
B = D + "composables/useDockBody.ts"
RUN = D + "composables/useDockRun.ts"
RCSS = D + "styles/run.css"
DCSS = D + "styles/dock.css"
CAP = D + "styles/capsule.css"
GDV = D + "GlassDock.vue"
def again(name, why, edits):
    P[name] = (P[name][0] + f" [re-anchored on 01bbb68e7: {why}]", edits)
    p12.m9.pm.P.pop(name, None)   # plant9's stage reads pm's table first; the re-anchored entry is read from P

# ---- re-anchored: the site moved, the behaviour taken out is the same --------------------------------------------------
again("ru238-onefr", "S3's reducedClock(r)", [(B, '            const clock = postureTravel ? null : reducedClock(r);',
      '            const clock = postureTravel || true ? null : reducedClock(r);\n            clockMissing = true;')])
again("ru214-2pct", "S4's 6 %", [(DCSS, '            --_dock-press-step: 6%;', '            --_dock-press-step: 2%;')])
again("g14-press", "before [data-reserve]:has(.glass-dock)", [(DCSS, '    [data-reserve]:has(.glass-dock) {',
      '    .glass-dock[data-morphing] .dock-run {\n        pointer-events: none;\n    }\n    [data-reserve]:has(.glass-dock) {')])
_g3 = P["g3-hold"][1]
again("g3-hold", "S1's layoutShed line after `const L = layout;`", [_g3[0], (B, '        const L = layout;\n        const S = layoutShed;',
      _g3[1][2].replace("        const insetOf", "        const S = layoutShed;"))])
again("ru210-nodip", "S3's dip condition", [(B, '            if (reduce && !seated && !postureChanged && posture) {',
      '            if (false && reduce && !seated && !postureChanged && posture) {')])
again("rex-8ae5c93d2", "S3 keyed the race on [data-morphing] alone", [(CAP,
      '    .glass-dock[data-capsule][data-press-race][data-morphing]\n        > .dock-controls\n        > .dock-capsule {\n        pointer-events: none;\n    }\n',
      '    .glass-dock[data-capsule][data-press-race][data-morphing]\n        > .dock-controls\n        > .dock-capsule {\n        /* MEASURE-12 PLANT rex-8ae5c93d2: the race lets the press through */\n    }\n')])
again("rex-790b07b54", "S3 already keys the race CSS on [data-morphing]; the race mark's guards out", [P["rex-790b07b54"][1][1]])
_dc = P["rex-dcb0fa0c6"][1]
again("rex-dcb0fa0c6", "M0's deepActive() in `lost`", [_dc[0], ("src/components/_shared/overlay/leaving-popper.ts",
      '    const lost = (active = deepActive()) => active === document.body || !!own(active);\n    const hand = (to: HTMLElement) =>\n        to.focus({ preventScroll: true, focusVisible: o.quiet?.() ? false : undefined });\n',
      '    const lost = (active = deepActive()) => active === document.body || !!own(active);\n')] + list(_dc[2:]))
again("ru224-even", "S1 counts odd on every pointer", [(B, '        if (k >= 3 && k % 2 === 0) k -= 1;\n', '        if (false && k >= 3 && k % 2 === 0) k -= 1;\n')])
again("ru213-cross", "S4's min(var(--radius-dock), ...)", [(RCSS,
      '    .glass-dock.shape-pill:not([data-dock-lines]) {\n        --dock-cap-rest: min(var(--radius-dock), calc(var(--dock-plate-cross-px, var(--dock-cross)) / 2));\n    }\n', '')])

again("g8-trigger", "the scrim's stamp is a multi-line v-bind; the quiet-return half has no site on the tip (useDockState no longer reads quietReturn)",
      [("src/components/sheet/SheetContent.vue", '        <ModalOverlay\n            v-bind="dock.portalAttrs.value"\n            :weight="props.scrim"', '        <ModalOverlay\n            :weight="props.scrim"'),
       ("src/components/dialog/DialogContent.vue", '        <ModalOverlay\n            v-bind="dock.portalAttrs.value"\n            veil', '        <ModalOverlay\n            veil')])
again("ru198-trig0", "the comment under the gap moved", [(D + "styles/controls/triggers.css", "        gap: var(--icon-label-gap);\n        /* Under the tab's padding", "        gap: 0;\n        /* Under the tab's padding")])

# ---- the S cures reverted, one plant each ------------------------------------------------------------------------------
# S1 RU-280: the root's parent observation back.
add("s12-parent", "RU-280 (S1): the root's parent observation back (useDockBody's ro.observe(el.parentElement))",
    [(B, '        if (el) ro.observe(el);\n        for (const { el: r } of o.regions()) if (r) ro.observe(r);\n',
      '        if (el) ro.observe(el);\n        if (el?.parentElement) ro.observe(el.parentElement);\n        for (const { el: r } of o.regions()) if (r) ro.observe(r);\n')])
# S1 RU-310: the window odd on a coarse pointer only (the matchMedia condition back).
add("s12-coarse", "RU-310 (S1): the whole-seat window odd only on a coarse pointer (the matchMedia read back)",
    [(B, '        if (k >= 3 && k % 2 === 0) k -= 1;\n',
      '        const coarse = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;\n        if (coarse && k >= 3 && k % 2 === 0) k -= 1;\n')])
# S1 RU-281 (i): the glass sheds no leftover (the shed written 0: the plate as long as the root).
add("s12-noshed", "RU-281 form (i) (S1): the glass sheds nothing at the outer ends (--_dock-shed never written)",
    [(B, '["--_dock-shed", plan.shed ? `${plan.shed}px` : ""]', '["--_dock-shed", ""]')])
# S1 RU-282: the held-size guard answers from every region size, read or not (the old guard).
add("s12-heldall", "RU-282 (S1): the held-size guard answers from region sizes no sync read (regionsHeld always true)",
    [(B, '        if (regionsHeld) for (const t of regions.values())', '        for (const t of regions.values())')])
# S1 RU-279: the open seat read through getClientRects again.
add("s12-rects", "RU-279 (S1): openIndexOf reads a box again (getClientRects on the current element)",
    [(RUN, '            return current != null && current !== "false" && !seat.contains(el.closest("[inert]"));',
      '            return current != null && current !== "false" && !seat.contains(el.closest("[inert]")) && el.getClientRects().length > 0;')])
# S1 RU-287: the halt holds the carrier's own offset (the loop's fraction kept).
add("s12-halt", "RU-287 (S1): the halt holds scrollRest + d (the loop's fraction), not the offset the engine shows",
    [(B, '        scrollRest = readScroll(r);\n        scrollQ.d = scrollQ.v = 0;', '        scrollRest += scrollQ.d;\n        scrollQ.d = scrollQ.v = 0;')])
# S1 RU-286: legFloor crosses the rest no sooner than the floor (the half-pixel band out).
add("s12-legcross", "RU-286 (S1): the leg floored to its crossing, not to its landing within half a pixel",
    [(B, '    const band = Math.sign(d) * 0.5 * Math.exp(ZETA * OMEGA * LEG_FLOOR_S);\n', '    const band = 0;\n')])
# S2 RU-271: the regions read after the first layout is held.
add("s12-regionslate", "RU-271 (S2): the first sync reads the regions after it holds a layout",
    [(B, '            readRegions();\n            layout = glass;\n            layoutShed = shed;\n            rFrom = rTo = rNext;\n            restR[posture ? 1 : 0] = rNext;\n            restR[posture ? 0 : 1] = rNext;\n',
      '            layout = glass;\n            layoutShed = shed;\n            rFrom = rTo = rNext;\n            restR[posture ? 1 : 0] = rNext;\n            restR[posture ? 0 : 1] = rNext;\n            readRegions();\n')])
# S2 RU-272: the posture faces registered only at the first posture change.
add("s12-facesunset", "RU-272 (S2): the posture faces not registered at mount",
    [(GDV, 'onMounted(() => body.postureFaces(fullEl.value, summaryEl.value));\n', '')])
# S2 RU-270: a one-line pill's rest read through the cross written before (the RU-270 guard out).
add("s12-crossbefore", "RU-270 (S2): a one-line pill's rest corner read through the cross the sync before wrote",
    [(B, '        if (el.matches(".shape-pill:not([data-dock-lines])") && Math.abs(', '        if (false && el.matches(".shape-pill:not([data-dock-lines])") && Math.abs(')])
# S3 RU-276/278: under reduced motion the plate seated in one frame (no eased edges).
add("s12-oneframe", "RU-276, RU-278 (S3): under reduced motion the plate's edges seated in one frame (no reduced ease)",
    [(B, '                const clock = reduce && !seated ? reducedClock(el) : null;', '                const clock = reduce && !seated && false ? reducedClock(el) : null;')])
# S4 RU-254/311: a static dock folds on --glass-border-floating (its hairline out of the folded end).
add("s12-floatend", "RU-254, RU-311 (S4): a static single-knob dock's folded end on --glass-border-floating",
    [(D + "styles/adaptive-legibility.css", '        --_dock-edge-collapsed-ink: var(--glass-border-dock);\n', '')])
# S4 RU-283: a finger's press on a tab cut to its content box.
add("s12-tabclip", "RU-283 (S4): a finger's press on a non-current tab keeps the inset clip",
    [(DCSS, '        background-clip: border-box;\n    }\n', '        background-clip: content-box;\n    }\n')])
# S4 RU-307: `type` stamped on every host (an anchor host takes type="button").
add("s12-typeall", "RU-307 (S4): `type` stamped on every host, an `as=\"a\"` seat included",
    [(D + "DockControl.vue", 'const hostAttrs = computed(() => (attrs.as === undefined || attrs.as === "button" ? { type: props.type } : {}));',
      'const hostAttrs = computed(() => ({ type: props.type, "data-s12-attrs": Object.keys(attrs).length }));')])

# A diagnostic, not a plant: the default shape back to `pill`, v11.3.0's default. It separates G-14's failures that the
# owner's order of 2026-12-15 made (a dock with no `shape` rests at --radius-card, S4) from faults of the pill itself.
add("diag-pill", "diagnostic: the default shape back to pill (v11.3.0's), to read the published specs on the pill",
    [(D + "composables/useDockShellProps.ts", 'const shape = computed(() => props.shape ?? "rounded");',
      'const shape = computed(() => props.shape ?? "pill");')])

import json, shutil
m9 = p12.m9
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
