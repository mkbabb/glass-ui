# plant12.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-12 part H (the twelfth pass, W-I.8,
# RULINGS-11's final order H.2 and H.4). m11m/plant11m.py's table (every earlier plant, anchored on the eleventh tip
# 51be9b238, which is the current build's src: the branch's tip 56e443d95 changed only docs/) with the twelfth's entries
# added below. Applied to .m10-tip only, never the worktree; apply keeps each touched file's original under
# <tree>/.s9-orig/<name>/ (pm/clean.py still checks the tree).
#   proto-  a prototype a ruling asks H to read before any source item (RU-281's form (i)); never a cure on the branch.
#   diag-   writes readings into the page (window.__h12) for a cause read; changes no behaviour.
#   other   a plant: the behaviour its ruling names taken out or put back, read on a build.
import importlib.util, json, os, shutil, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("plant11m", os.path.join(H, "m11m", "plant11m.py"))
p11m = importlib.util.module_from_spec(spec); spec.loader.exec_module(p11m)
P = p11m.P; m9 = p11m.m9; add = p11m.add
D = "src/components/dock/"
B = D + "composables/useDockBody.ts"
RUN = D + "composables/useDockRun.ts"
ST = D + "composables/useDockState.ts"
RCSS = D + "styles/run.css"
DCSS = D + "styles/dock.css"
GDV = D + "GlassDock.vue"
LOG = "((globalThis as unknown as { __h12?: unknown[] }).__h12 ??= []).push"

# ---------------------------------------------------------------------------------------------------------------------
# H.4 (RU-280): the parent observation S1 added, out alone (ro-loop's cause read).
PARENT = ("        // RU-224: a run that sheds its leftover leaves the root as long as what it shows, so a\n"
          "        // host that gives it more room is read by its own box.\n"
          "        if (el?.parentElement) ro.observe(el.parentElement);\n")
add("ru280-noparent", "RU-280 (H.4): the root's parent observation (S1, useDockBody.ts:1442-1444) out alone", [(B, PARENT, "")])

# H.4 (RU-310): the odd count on every pointer (the coarse condition out).
ODD = ("        const coarse = typeof matchMedia === \"function\" && matchMedia(\"(pointer: coarse)\").matches;\n"
       "        if (coarse && k >= 3 && k % 2 === 0) k -= 1;\n")
add("ru310-odd", "RU-310 (H.4 with form (i)): the whole-seat window odd on every pointer (the matchMedia condition out)",
    [(B, ODD, "        if (k >= 3 && k % 2 === 0) k -= 1;\n")])

# H.4 (RU-281, ORCH-LINES-11 item 1): FORM (i), PROTOTYPED. The root keeps the room its host gives (11.2.2's: under a
# whole-seat window it takes the stretch-fit size an overflowing shrink-to-fit box takes, capped by the host), its
# content is centred in it and the layers stop flexing, so the run takes the window's length and the leftover, under one
# pitch (two where the odd count dropped a seat), lies at the dock's two outer ends. The carrier draws the glass from the
# content and the reserve: its layout box is the root's less the shed at each end (`--_dock-shed`, written with the
# window on the deciding frame), the plates' travel insets count it, and at rest each plate sheds it by margin. The
# leftover takes no pointer (the root passes pointers, its children take them). The parent observation goes with it
# (RU-280), since a root that keeps its room is told when the room changes.
SHED_CSS = """
    /* MEASURE-12 H.4 PROTOTYPE (RU-281 form (i)): the root keeps its host's room under a whole-seat window. Two
       ghosts, one at each end of the root's row, carry the seats the window leaves out as their basis, so the root's
       max-content is 11.2.2's and the host gives it the same room; the row overflows, the ghosts alone shrink, and
       each ends as the leftover at its outer end. The layers stop flexing, so the run takes the window's length. */
    .glass-dock.expanded:not(.vertical):has(> .dock-controls > .dock-layers > .dock-run[data-run-whole]) {
        pointer-events: none;
    }
    .glass-dock.expanded:not(.vertical):has(> .dock-controls > .dock-layers > .dock-run[data-run-whole])::before,
    .glass-dock.expanded:not(.vertical):has(> .dock-controls > .dock-layers > .dock-run[data-run-whole])::after {
        content: "";
        flex: 0 1 auto;
        min-inline-size: 0;
        inline-size: var(--_dock-ghost, 0px);
        block-size: 1px;
        pointer-events: none;
    }
    .glass-dock.expanded:not(.vertical):has(> .dock-controls > .dock-layers > .dock-run[data-run-whole]) > * {
        pointer-events: auto;
    }
    .glass-dock.expanded:not(.vertical) > .dock-controls > .dock-layers:has(> .dock-run[data-run-whole]) {
        flex: 0 0 auto;
    }
    .glass-dock.expanded:not(.vertical):not([data-morphing]):has(> .dock-controls > .dock-layers > .dock-run[data-run-whole]) > .dock-plate {
        margin-inline: var(--_dock-shed, 0px);
    }
    .glass-dock.expanded:not(.vertical):not([data-morphing]):has(> .dock-controls > .dock-layers > .dock-run[data-run-whole]) > .dock-controls > .dock-capsule-plate {
        margin-inline: calc(-1 * var(--_dock-shed, 0px)) var(--_dock-shed, 0px);
    }
"""
SHED_ANCHOR = ("    /* An even window (two seats where three do not fit, or an even count on a fine pointer)\n")
add("proto-shed", "RU-281 form (i) PROTOTYPE (H.4): the root keeps its room, the glass sheds the leftover at the outer ends, no pointer there; the parent observation out",
    [(B, "    /** RU-224: the whole-seat window's content length, written on the run, so the run (and the\n     *  plate with it) is as long as what it shows. */\n    window: string;\n}",
         "    /** RU-224: the whole-seat window's content length, written on the run, so the run (and the\n     *  plate with it) is as long as what it shows. */\n    window: string;\n    /** MEASURE-12 proto: the leftover at each outer end, shed by the glass. */\n    shed: number;\n}"),
     (B, "        const whole = window !== null;\n        const room = v && fits ? `${Math.floor(((port - span) / 2) * 100) / 100}px` : \"\";\n        return { run, fits, whole, room, span, n, window: window ?? \"\" };",
         "        const whole = window !== null;\n        const room = v && fits ? `${Math.floor(((port - span) / 2) * 100) / 100}px` : \"\";\n        const res = Number.parseFloat(getComputedStyle(run).paddingInlineStart) || 0;\n        const shed = whole ? Math.max(0, Math.round(((port - 2 * res - Number.parseFloat(window!)) / 2) * 100) / 100) : 0;\n        if (whole) root()?.style.setProperty(\"--_dock-ghost\", `${Math.max(0, n - protoK) * pitch / 2 + 1}px`);\n        else root()?.style.removeProperty(\"--_dock-ghost\");\n        return { run, fits, whole, room, span, n, window: window ?? \"\", shed };"),
     (B, "        if (coarse && k >= 3 && k % 2 === 0) k -= 1;\n", "        if (coarse && k >= 3 && k % 2 === 0) k -= 1;\n        protoK = k;\n"),
     (B, "    function windowOf(run: HTMLElement, port: number, pitch: number, gap: number): string | null {", "    let protoK = 0;\n    function windowOf(run: HTMLElement, port: number, pitch: number, gap: number): string | null {"),
     (B, "        const value = `${plan.fits ? 1 : 0} ${plan.room}`;\n        if (!el || value === fitPublished) return moved;",
         "        if (el && el.style.getPropertyValue(\"--_dock-shed\") !== (plan.shed ? `${plan.shed}px` : \"\")) {\n            if (plan.shed) el.style.setProperty(\"--_dock-shed\", `${plan.shed}px`);\n            else el.style.removeProperty(\"--_dock-shed\");\n            moved = true;\n        }\n        const value = `${plan.fits ? 1 : 0} ${plan.room}`;\n        if (!el || value === fitPublished) return moved;"),
     (B, "        const next = rectOf(el);\n        if (layout) {\n            const keep",
         "        const next = rectOf(el);\n        const nextShed = o.expanded() && !o.vertical() && runEl()?.hasAttribute(\"data-run-whole\") ? Number.parseFloat(el.style.getPropertyValue(\"--_dock-shed\")) || 0 : 0;\n        next.l += nextShed;\n        next.r -= nextShed;\n        if (layout) {\n            const keep"),
     (B, "        if (!layout) {\n            layout = next;\n            rFrom = rTo = rNext;",
         "        if (!layout) {\n            layout = next;\n            layoutShed = nextShed;\n            rFrom = rTo = rNext;"),
     (B, "                rFrom = currentRadius(pw, ph);\n                rTo = rNext;\n                layout = next;",
         "                rFrom = currentRadius(pw, ph);\n                rTo = rNext;\n                layout = next;\n                layoutShed = nextShed;"),
     (B, "    // Layout of the row (the root's border box) and its painted deltas.\n    let layout: Box | null = null;",
         "    // Layout of the row (the root's border box) and its painted deltas.\n    let layout: Box | null = null;\n    let layoutShed = 0;"),
     (B, "        const L = layout;\n        const insetOf = (b: Box) => `${b.t - L.t}px ${L.r - b.r}px ${L.b - b.b}px ${b.l - L.l}px`;",
         "        const L = layout;\n        const S = layoutShed;\n        const insetOf = (b: Box) => `${b.t - L.t}px ${L.r + S - b.r}px ${L.b - b.b}px ${b.l - (L.l - S)}px`;"),
     (B, "        if (el === root() && layout) return { w: layout.r - layout.l, h: layout.b - layout.t };",
         "        if (el === root() && layout) return { w: layout.r - layout.l + 2 * layoutShed, h: layout.b - layout.t };"),
     (B, PARENT, ""),
     (RCSS, SHED_ANCHOR, SHED_CSS + "\n" + SHED_ANCHOR)])

# ---------------------------------------------------------------------------------------------------------------------
# H.4 diagnostics on the carrier (RU-270, RU-272, RU-275, RU-276, RU-286, RU-287, RU-314): one log, window.__h12.
#   sync    each sync's reason, time, whether readLines ran, the face it walked (null or not), its leaves and the flag,
#           the corner restRadius read with the --dock-plate-cross-px it read through and the box that sync holds,
#           and the cross the sync writes later (writeOutputs);
#   write   each written frame: the painted plate box, each region's translate, each placed leaving face's translate;
#   aim     aimScroll's from, to, d and v before and after legFloor; halt: the offset written and the offset shown;
#   dip     the seats the reduced dip holds, at the sync that starts it.
add("diag-carrier", "H.4 diagnostic: the carrier's syncs, writes, aims, halts and dips on window.__h12 (no behaviour)",
    [(B, "        if (postureChanged || !layout || pendingLeaves.length) readLines(el, posture);\n        const rNext = restRadius(el, w, h);",
         "        const h12Lines = postureChanged || !layout || pendingLeaves.length;\n        if (h12Lines) readLines(el, posture);\n        const rNext = restRadius(el, w, h);\n        " + LOG + "({ k: \"sync\", t: performance.now(), reason, lines: !!h12Lines, faceNull: (posture ? openFace : closedFace) === null, flag: el.hasAttribute(\"data-dock-lines\"), leaves: h12Leaves, rNext, cap, crossVar: getComputedStyle(el).getPropertyValue(\"--dock-plate-cross-px\").trim(), w, h, posture, postureChanged, prev: prevPainted, next: { ...next }, pending: pendingLeaves.length });\n        h12Leaves = null;"),
     (B, "        walk(face);\n        el.toggleAttribute(\"data-dock-lines\", spans.some(([a, b]) => b <= lo + 0.5 || a >= hi - 0.5));",
         "        walk(face);\n        h12Leaves = { n: spans.length, tallest: [lo, hi], spans: spans.slice(0, 24) };\n        el.toggleAttribute(\"data-dock-lines\", spans.some(([a, b]) => b <= lo + 0.5 || a >= hi - 0.5));"),
     (B, "    function readLines(el: HTMLElement, open: boolean): void {",
         "    let h12Leaves: unknown = null;\n    function readLines(el: HTMLElement, open: boolean): void {"),
     (B, "        put(posture ? \"--dock-expanded-px\" : \"--dock-collapsed-px\", v ? h : w);\n        put(\"--dock-plate-cross-px\", v ? w : h);",
         "        put(posture ? \"--dock-expanded-px\" : \"--dock-collapsed-px\", v ? h : w);\n        put(\"--dock-plate-cross-px\", v ? w : h);\n        " + LOG + "({ k: \"out\", t: performance.now(), cross: v ? w : h });"),
     (B, "            face.el.style.opacity = op.toFixed(4);\n        }\n",
         "            face.el.style.opacity = op.toFixed(4);\n        }\n        " + LOG + "({ k: \"write\", t: performance.now(), P: { ...P }, R, e, u, regions: [...regions.values()].map((g) => [g.key, +g.tx.toFixed(3), +g.ty.toFixed(3), g.fresh]), faces: faces.filter((f) => f.role === \"leave\" && f.region !== undefined).map((f) => [f.region, f.el.style.translate]), ret: faces.filter((f) => f.q).map((f) => [f.home ?? \"layers\", +f.q.x.d.toFixed(3), +f.q.y.d.toFixed(3), f.el.style.translate]), stay: faces.filter((f) => f.role === \"enter\" && !f.q).map((f) => [f.el.className.toString().split(\" \")[0], f.el.style.translate]), edge: [edge.l.d, edge.r.d, edge.l.v, edge.r.v].map((x) => +x.toFixed(3)), scroll: scrollRest === null ? null : +(scrollRest + scrollQ.d).toFixed(3) });\n"),
     (B, "        scrollQ.d = from - to;\n        // RU-211: from the current place and velocity, one whole leg.\n        scrollQ.v = legFloor(scrollQ.d, scrollQ.v);",
         "        scrollQ.d = from - to;\n        const h12v0 = scrollQ.v;\n        // RU-211: from the current place and velocity, one whole leg.\n        scrollQ.v = legFloor(scrollQ.d, scrollQ.v);\n        " + LOG + "({ k: \"aim\", t: performance.now(), from, to, d: scrollQ.d, v0: h12v0, v1: scrollQ.v });"),
     (B, "        scrollRest += scrollQ.d;\n        scrollQ.d = scrollQ.v = 0;\n        scrollEase = null;\n        scrollLand = null;\n        writeScroll(r, scrollRest);",
         "        scrollRest += scrollQ.d;\n        scrollQ.d = scrollQ.v = 0;\n        scrollEase = null;\n        scrollLand = null;\n        writeScroll(r, scrollRest);\n        " + LOG + "({ k: \"halt\", t: performance.now(), written: scrollRest, shown: readScroll(r) });"),
     (B, "                dip = { seats: new Map(), ms: 0 };",
         "                dip = { seats: new Map(), ms: 0 };\n                " + LOG + "({ k: \"dip\", t: performance.now(), seats: [...dipping.keys()].map((s) => s.getAttribute(\"data-testid\") || s.getAttribute(\"aria-label\") || s.textContent?.trim().slice(0, 12)) });")])

# H.4 (RU-282): w-pwords per sync, on the M0, S1, S3 and S7 builds (anchors present at 44fbb2e03, a8eeea00e,
# 4ab6fa333, b9383313f and 51be9b238): each observer delivery (whether it returned at the held-size guard, and on which
# entry), each sync's reason, and each fit read (port, span, fits) with the window written.
add("diag-fit", "H.4 diagnostic (RU-282): observer deliveries, the held-size guard, each fit read, on window.__h12",
    [(B, "        if (synced && entries.every(heldSize)) return;",
         "        " + LOG + "({ k: \"ro\", t: performance.now(), synced, entries: entries.map((en) => [en.target === root() ? \"root\" : (en.target as HTMLElement).className?.toString().split(\" \")[0] || \"?\", +(en.borderBoxSize?.[0]?.inlineSize ?? -1).toFixed(2), +(en.borderBoxSize?.[0]?.blockSize ?? -1).toFixed(2), heldSize(en)]) });\n        if (synced && entries.every(heldSize)) return;"),
     (B, "        const fits = span > 0 && span <= port;",
         "        const fits = span > 0 && span <= port;\n        " + LOG + "({ k: \"fit\", t: performance.now(), port, span, n, fits });"),
     (B, "    function sync(reason: string): void {\n",
         "    function sync(reason: string): void {\n        " + LOG + "({ k: \"syncin\", t: performance.now(), reason });\n")])

# ---------------------------------------------------------------------------------------------------------------------
# H.2: the twelfth's plants that change source (applied to the tree, built, reverted; never the worktree). A plant whose
# state is the tip's own form (its cure not built: the parent observation, the root shrunk to the window, the posture
# faces unset until the first posture change, the rest corner read before the cross is written, getClientRects in the
# open-seat predicate, the tip's region clip on ringd, `type` on every host, the run's port unclipped beside a
# four-seat capsule, the coarse condition on the odd count, the static folded end on --glass-border-floating, the plate
# seated in one frame under Reduce Motion) has no entry: the current build is that plant, and its bite is the current
# build's red on the cell (MEASURE-12 part H, H.2).
SEATDOCK = D + "styles/run.css"
add("ru255-noportal", "RU-255 plant: the portal hold out (an open menu, select or popover of the dock's own holds nothing); with g8-nohold it is both holds out",
    [(ST, "    const portalOpen = () =>\n        !!dockId &&", "    const portalOpen = () =>\n        false && !!dockId &&")])
add("ru291-lf14", "RU-291 plant: LF-14's seat (11.2.0's open seat): a run's current seat three pitches wide with its content at its start",
    [(D + "styles/run.css", "        --dock-open-seat: calc(\n            var(--dock-open-pitches) * var(--dock-pitch) - var(--dock-run-gap)\n        );\n",
      "        --dock-open-seat: calc(\n            var(--dock-open-pitches) * var(--dock-pitch) - var(--dock-run-gap)\n        );\n        & :where(.dock-layers) > .dock-run > [aria-current]:not([aria-current=\"false\"]) { inline-size: var(--dock-open-seat); justify-content: flex-start; }\n")])
add("ru273-squaremark", "RU-273 plant (M15): the run's mark with square corners (--dock-run-mark-r: 0)",
    [(D + "styles/run.css", "        border-radius: var(--dock-run-mark-r);", "        border-radius: 0;")])
add("ru273-squarefill", "RU-273 plant (M15): every seat, button and tab in the run a filled square (its own background at 10 % ink, no corner)",
    [(D + "styles/run.css", None, "\n@layer components {\n    .glass-dock :where(.dock-layers) > .dock-run :is([data-glass-dock-seat], button, .segmented-tab) { border-radius: 0 !important; background-color: rgb(0 0 0 / 0.1) !important; }\n}\n")])
add("ru311-mixtokens", "RU-311 plant: glass's two edge tokens (--glass-border-floating, --glass-border-dock) each written as a color-mix()",
    [("src/styles/tokens/glass.css", "    --glass-border-floating: rgb(from var(--foreground) r g b / var(--glass-edge-floating));",
      "    --glass-border-floating: color-mix(in srgb, rgb(from var(--foreground) r g b / var(--glass-edge-floating)) 100%, transparent);"),
     ("src/styles/tokens/glass.css", "    --glass-border-dock:     rgb(from var(--foreground) r g b / var(--glass-edge-dock));",
      "    --glass-border-dock:     color-mix(in srgb, rgb(from var(--foreground) r g b / var(--glass-edge-dock)) 100%, transparent);")])
add("ru275-late", "RU-275 plant: a placed leaving face's displacement read a frame late (the region's translate from the frame before)",
    [(B, "        for (const t of order) {\n            t.tx = t.x.d;", "        const h12Late = new Map(order.map((t) => [t.key, [t.tx, t.ty]]));\n        for (const t of order) {\n            t.tx = t.x.d;"),
     (B, "                if (t) face.el.style.translate = `${(-(t.tx - (face.d0x ?? 0))).toFixed(3)}px ${(-(t.ty - (face.d0y ?? 0))).toFixed(3)}px`;",
         "                const lt = h12Late.get(face.region) ?? [t?.tx ?? 0, t?.ty ?? 0];\n                if (t) face.el.style.translate = `${(-(lt[0] - (face.d0x ?? 0))).toFixed(3)}px ${(-(lt[1] - (face.d0y ?? 0))).toFixed(3)}px`;")])
add("ru257-margin", "RU-257 plant: row 198's form, a seat whose popover, menu or select is open takes a 4 px margin (its box changes on open)",
    [(DCSS, None, "\n@layer components {\n    .glass-dock [data-glass-dock-seat][data-state=\"open\"], .glass-dock [data-glass-dock-seat][aria-expanded=\"true\"] { margin-inline-start: 4px; }\n}\n")])
add("ru314-late", "RU-314 plant: the new target taken one frame after the content record (the content sync deferred a frame)",
    [(B, "            mo = new MutationObserver((recs) => {\n                onRunRecords(recs);\n                sync(\"content\");\n            });",
         "            mo = new MutationObserver((recs) => {\n                onRunRecords(recs);\n                requestAnimationFrame(() => sync(\"content\"));\n            });")])
add("ru312-marks", "RU-312 plant: MARKS forced true (the hold build's trace marks written in every build)",
    [(B, "const MARKS = import.meta.env.VITE_DOCK_HOLD === \"1\";", "const MARKS = true;")])
add("ru297-second", "RU-297/RU-222 plant: a second writer of the run's offset beside the carrier (11.2.2's own loop's form: each frame of an aim it writes scrollLeft a fifth of the way to the target, from __h12SecondWriter)",
    [(B, "        scrollRest = to;\n        scrollQ.d = from - to;",
         "        scrollRest = to;\n        { const rr = r; let n = 0; const __h12SecondWriter = () => { const cur = o.vertical() ? rr.scrollTop : rr.scrollLeft; const nx = cur + (to - cur) * 0.2; if (o.vertical()) rr.scrollTop = nx; else rr.scrollLeft = nx; if (++n < 40 && Math.abs(to - nx) > 0.5) requestAnimationFrame(__h12SecondWriter); }; requestAnimationFrame(__h12SecondWriter); }\n        scrollQ.d = from - to;")])

# H.2 (RU-293 as amended M17): g4-scroll and ru140-out planted on every path that carries their behaviour (H.4's reading).
# The current seat is brought to the centre on this build by five paths: followCurrent's centreCurrent (aria-current
# moved; g4-scroll's one call), hold() (the geometry changed under a resting run), the carrier's restingScroll (a seat-set
# change under an open run, S1), the focus reach (a seat that takes focus), and the open's centreCurrent (readPosture).
# The open's is left (the cells read a run already open). The folded face's zero inline padding (RU-140) is carried for
# a one-glyph face by its floor too: (layer height - glyph) / 2 a side is exactly the floor, so the padding alone moves
# nothing there; the plant takes the floor out with it.
add("ru293-g4all", "RU-293 plant (M17): every path that centres the current seat in an open run out (followCurrent, hold, the carrier's restingScroll, the focus reach)",
    [(RUN, "        if (currentSeatOf(run) !== current) centreCurrent(true);", "        if (false && currentSeatOf(run) !== current) centreCurrent(true);"),
     (RUN, "        if (Math.abs(to - scrollPos(run)) >= 0.5) seatAt(run, to);", "        if (false && Math.abs(to - scrollPos(run)) >= 0.5) seatAt(run, to);"),
     (RUN, "        return seat && !strayed ? centreFor(run, seat) : clamped;", "        return seat && false ? centreFor(run, seat) : clamped;"),
     (RUN, "            engineScroll(run);\n        }\n        reach(seat, ring);\n    }", "            engineScroll(run);\n        }\n        void ring;\n    }")])
add("ru293-ru140all", "RU-293 plant (M17): the folded face's computed inline padding (S1's form) with its inline floor out (both paths of RU-140's zero padding)",
    [(D + "styles/morph.css", "        inline-size: max-content;\n        min-inline-size: var(--dock-layer-height, 2.5rem);\n        padding-inline: 0;",
      "        inline-size: max-content;\n        padding-inline: calc((var(--dock-layer-height, 2.5rem) - var(--dock-control-glyph-size)) / 2 + 4px);")])

# ---------------------------------------------------------------------------------------------------------------------
# H.2 (RU-313, round 2): each of RU-262's twelve cells takes its row's published 11.2.1 commit reverted on the merged
# tree, as RU-260's arms plant is applied. The commit's own diff over src (m12/rev/<sha>.patch, `git diff <sha>^ <sha>
# -- src`) is turned hunk by hunk into replacements (the hunk's new side back to its old side); each reverse-applied
# cleanly on the current tree (`git apply -R --check`, 2026-12-15).
def _hunks(path):
    # Each run of changed lines in a hunk is one replacement: its added lines back to its removed lines (the context is
    # left out, since later commits rewrote it). A run with no added line is anchored on the context line before it.
    out, f, prev, plus, minus = [], None, None, [], []
    def flush():
        nonlocal plus, minus
        if f and (plus or minus):
            pre = prev if (prev is not None and os.environ.get("REV_CTX", "1") == "1") else ""
            if plus: out.append((f, pre + "".join(plus), pre + "".join(minus)))
            elif prev is not None: out.append((f, prev, prev + "".join(minus)))
        plus, minus = [], []
    for line in open(path):
        if line.startswith("+++ b/"): flush(); f = line[6:].strip(); prev = None; continue
        if line.startswith(("--- a/", "--- /dev/null", "diff --git", "index ", "new file", "deleted file")): continue
        if line.startswith("@@"): flush(); prev = None; continue
        if line.startswith("\\"): continue
        tag, body = line[:1], line[1:]
        if tag == " ": flush(); prev = body
        elif tag == "-": minus.append(body)
        elif tag == "+": plus.append(body)
    flush()
    return out
REV = {
    "8ae5c93d2": "a press where a hover opened the dock reaches no capsule seat (rows: hold, long, menupress, expandpress, pressprobe, dblpress)",
    "790b07b54": "the same under reduced motion, and a finger's long press (rows: hold, long, menupress, expandpress, pressprobe, dblpress)",
    "6414dddec": "a capsule seat pressed while the dock opens waits for it (rows: hold, long, menupress, expandpress, pressprobe, dblpress)",
    "811cee56e": "a folded card or rounded capsule dock's cast takes its plates' corner (row: restcorner)",
    "0f8134cdf": "every focus ring at full strength (row: rings)",
    "dcb0fa0c6": "a scroller's and a tab's ring whole; a pointer pick leaves no ring (rows: rings, pick)",
    "5dc0a0a45": "a drag or double press on the dock selects no text (rows: drag4, cedit4, capgap)",
}
for _sha, _what in REV.items():
    add(f"rev-{_sha}", f"RU-313 plant: 11.2.1's {_sha} reverted on the merged tree ({_what})", _hunks(os.path.join(H, "m12", "rev", f"{_sha}.patch")))

# ---------------------------------------------------------------------------------------------------------------------
# MEASURE-12 part H, the resume.
# H.2 (RU-260): 11.2.2's arms re-expressed on the merged tree, read on its build. v11.2.2's run.css (:985-997, :1092-1152)
# drew the plate's two leading corners by a scroll-driven animation on the run's timeline (`--dock-run`, which the tip
# still names on the active run and scopes on the root): over the first pitch of travel the leading corners cut from the
# rest corner to `--dock-cap-cut`, over the last pitch the trailing ones, each holding its end outside its range. The
# tip deleted the keyframes, the cut tokens and the rule (RU-13); they come back here as 11.2.2 wrote them, less the
# capsule's three private values (`--_dock-cap-lead`, `-seam`, `-m`: the carrier now draws the capsule's plates) and
# under the same motion and support gates. An animation outranks the carrier's inline corner, as 11.2.2's outranked its
# measure's.
ARMS = """
    /* MEASURE-12 H.2 PLANT ru260-arms: 11.2.2's cut-cap arms re-expressed (run.css :985-997, :1092-1152 at v11.2.2). */
    .glass-dock { --dock-cap-cut: var(--radius-card); }
    .glass-dock.shape-rounded { --dock-cap-cut: var(--radius-xs); }
    .glass-dock.shape-card { --dock-cap-cut: var(--radius-lg); }
    @media (prefers-reduced-motion: no-preference) {
        @supports (animation-timeline: --dock-run) {
            .glass-dock .dock-plate:not(.dock-capsule-plate) {
                animation: gl-dock-cap-inline-start linear both, gl-dock-cap-inline-end linear both;
                animation-timeline: --dock-run, --dock-run;
                animation-range: 0 var(--dock-pitch), calc(100% - var(--dock-pitch)) 100%;
                animation-direction: normal, reverse;
            }
            .glass-dock.vertical .dock-plate:not(.dock-capsule-plate) {
                animation: gl-dock-cap-block-start linear both, gl-dock-cap-block-end linear both;
                animation-timeline: --dock-run, --dock-run;
                animation-range: 0 var(--dock-pitch), calc(100% - var(--dock-pitch)) 100%;
                animation-direction: normal, reverse;
            }
        }
    }
    @keyframes gl-dock-cap-inline-start {
        from { border-start-start-radius: var(--dock-cap-rest); border-end-start-radius: var(--dock-cap-rest); }
        to { border-start-start-radius: var(--dock-cap-cut); border-end-start-radius: var(--dock-cap-cut); }
    }
    @keyframes gl-dock-cap-inline-end {
        from { border-start-end-radius: var(--dock-cap-rest); border-end-end-radius: var(--dock-cap-rest); }
        to { border-start-end-radius: var(--dock-cap-cut); border-end-end-radius: var(--dock-cap-cut); }
    }
    @keyframes gl-dock-cap-block-start {
        from { border-start-start-radius: var(--dock-cap-rest); border-start-end-radius: var(--dock-cap-rest); }
        to { border-start-start-radius: var(--dock-cap-cut); border-start-end-radius: var(--dock-cap-cut); }
    }
    @keyframes gl-dock-cap-block-end {
        from { border-end-start-radius: var(--dock-cap-rest); border-end-end-radius: var(--dock-cap-rest); }
        to { border-end-start-radius: var(--dock-cap-cut); border-end-end-radius: var(--dock-cap-cut); }
    }
"""
CARD = "    .glass-dock.shape-card {\n        --dock-cap-rest: var(--dock-card-radius, var(--radius-dock-card));\n    }\n"
add("ru260-arms", "RU-260 plant: 11.2.2's gl-dock-cap-* keyframes and cut tokens re-applied to the merged tree (the arms)",
    [(RCSS, CARD, CARD + ARMS)])

# H.2 (RU-297, RU-223): the capsule's plate by scale (11.2.x's form, G-12's fault): while the dock travels the capsule plate
# takes `scale: T 1` from its outer end, on top of the box the carrier draws.
CAPCSS = D + "styles/capsule.css"
add("ru297-capscale", "RU-297 plant: the capsule plate drawn by scale on the morph axis while the dock travels (RU-223's fault)",
    [(CAPCSS, "@layer components {\n", "@layer components {\n    /* MEASURE-12 PLANT ru297-capscale */\n    .glass-dock[data-morphing] > .dock-controls > .dock-capsule-plate { scale: max(var(--dock-expand-t, 1), 0.05) 1; transform-origin: 100% 50%; }\n")])

# H.4 (RU-294 as amended R4): the unchanged-write skip, the cost reading's "in": `--dock-expand-t` and `--dock-morph-t` are
# written only when their value differs from the carrier's last write of them.
SKIP_E = '        el.style.setProperty("--dock-expand-t", e.toFixed(4));\n'
SKIP_M = '        if (postureTravel) el.style.setProperty("--dock-morph-t", (lastPosture ? e : 1 - e).toFixed(4));\n'
add("ru294-skip", "RU-294 (R4) cost reading: the carrier skips a write of --dock-expand-t or --dock-morph-t whose value equals its last write",
    [(B, SKIP_E, '        { const v = e.toFixed(4); if ((globalThis as unknown as { __m12e?: string }).__m12e !== v) { (globalThis as unknown as { __m12e?: string }).__m12e = v; el.style.setProperty("--dock-expand-t", v); } }\n'),
     (B, SKIP_M, '        if (postureTravel) { const v = (lastPosture ? e : 1 - e).toFixed(4); if ((globalThis as unknown as { __m12m?: string }).__m12m !== v) { (globalThis as unknown as { __m12m?: string }).__m12m = v; el.style.setProperty("--dock-morph-t", v); } }\n')])

# H.2 (RU-313), the resume: the four 11.2.1 commits whose added lines the tree rewrote, each re-expressed on its reading
# (RU-313: "re-expressed where the hunk no longer applies"), as `rex-<sha>`; the three that apply stay `rev-<sha>`.
CAPRACE = ("    .glass-dock[data-capsule][data-press-race]:is([data-morphing], [data-fading])\n"
           "        > .dock-controls\n"
           "        > .dock-capsule {\n"
           "        pointer-events: none;\n"
           "    }\n")
CI = D + "composables/useDockClickIntegrity.ts"
add("rex-8ae5c93d2", "RU-313 plant, re-expressed: 8ae5c93d2 reverted (a hover-opened dock's capsule takes the press of its race: the race rule's pointer-events out; the mark stays and does nothing)",
    [(D + "styles/capsule.css", CAPRACE, CAPRACE.replace("        pointer-events: none;\n", "        /* MEASURE-12 PLANT rex-8ae5c93d2: the race lets the press through */\n"))])
add("rex-790b07b54", "RU-313 plant, re-expressed: 790b07b54 reverted to 8ae5c93d2's form (the race on the morph alone, not the Reduce Motion fade; a finger's long press and a capsule-less dock marked too)",
    [(D + "styles/capsule.css", "    .glass-dock[data-capsule][data-press-race]:is([data-morphing], [data-fading])\n", "    .glass-dock[data-capsule][data-press-race][data-morphing]\n"),
     (CI, "        markRace(\n            !flipByPress &&\n                !!flipAt &&\n                !pointerAtTouch &&\n                rootEl.value?.hasAttribute(\"data-capsule\") === true,\n        );\n", "        markRace(!flipByPress && !!flipAt);\n")])
_r0f = [h for h in _hunks(os.path.join(H, "m12", "rev", "0f8134cdf.patch")) if not h[0].endswith("command/styles.css")]
add("rex-0f8134cdf", "RU-313 plant, re-expressed: 0f8134cdf reverted in every file but the command palette's styles (rewritten since; not a dock ring): the rings at 48 % again, the dock's included",
    _r0f)
_rdc = [h for h in _hunks(os.path.join(H, "m12", "rev", "dcb0fa0c6.patch")) if h[0].endswith(("leaving-popper.ts", "SelectContent.vue"))]
add("rex-dcb0fa0c6", "RU-313 plant, re-expressed: dcb0fa0c6 reverted on the dock's paths (the select arm records no pointer open; a Select's pointer pick hands focus back with its ring; a segmented tab's ring the browser's own, outside); FadingScroll's ring (base-misc.css) not reverted",
    _rdc + [(D + "DockTrigger.vue", "    openInput?.mark(\"pointer\");\n", ""),
            ("src/components/tabs/styles/segmented.css", "    .segmented-tab:focus-visible {\n        outline: var(--focus-ring-width) solid var(--focus-ring-color);\n        outline-offset: calc(-1 * var(--focus-ring-width));\n    }\n", "    .segmented-tab:focus-visible {\n        outline: revert;\n        outline-offset: revert;\n    }\n")])

# H.4 (RU-268 (a)): the arrival walker out (0f76cef5b's summary observer still stamps `data-summary`, and no longer fades
# what arrives on the folded face), read against 11.1.2's own arrival cells (dock-frames' critique3 and round4 probes).
add("ru268-nowalk", "RU-268 (a) reading: the arrival walker out (the summary observer fades nothing that arrives on the folded face)",
    [(GDV, '        if (outerCurrentLayer.value === "summary") fadeIn(arrivals(records, summary));\n', "")])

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
