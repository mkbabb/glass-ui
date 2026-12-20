# plant13.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: MEASURE-13 part H (the thirteenth pass,
# W-I.8, RULINGS-12's final order, items H1 to H5). The prototypes and plants the thirteenth's rulings ask H to read on
# the twelfth tip's build (01bbb68e7, src 5fe1aa045, laid in .m10-tip by m10/tree10.sh). Each entry is a list of exact
# replacements (file, old, new). `apply` writes each `new` where its `old` occurs once; `revert` writes each `old` back
# where its `new` occurs once. No copy of the tree is kept and nothing is removed (the session's permission check
# refuses tree removals in this worktree); m13/build13.sh checks the tree against its commit with pm/clean.py after.
#   proto13   the three prototypes H.4's strips are shot from (RU-359 as amended R6 and R4; RU-356 as amended R3):
#             - RU-353 (R6, C4): the current seat's 1 px inset edge on a selector of its own (an `aria-current` seat
#               or tab, `[data-active]`, `.is-active`, `.active`, the run's mark, the seat that paints in its place
#               under Reduce Motion, a selected segment in a dock), read as `var(--dock-active-shadow, <edge>)` with
#               the token's declared `none` dropped, so a site's value still reaches what it reaches and `none` takes
#               it off. Its ink is the dock's ink at a share (`--_h13-edge-share`): H13_EDGE_LIGHT and H13_EDGE_DARK at
#               the build (defaults 72 % and 48 %, 11.3.1's light share and the perimeter rung); H.3 names both
#               (m13/edge13.mjs: 64 % and 52 % in Chromium), and a reader may set it on the page.
#             - RU-342 (R4): the seats' corner relay, `max(var(--radius-md), dock corner - dock padding)`, the
#               default of `--dock-control-radius` in the three seat files; a Select trigger, a SegmentedTabs and
#               the run trigger in a dock take it too. `--radius-md` stands for `--radius-control` until 11.4.0's
#               merge (RU-342 R4). A pill dock's corner gives the seat a circle, as today.
#             - RU-356 (R1, C1, R2): B. A dock whose box, or the nearest wrapper it fills alone, lies in flow beside
#               an in-flow sibling on its line, read from layout at the open's start (after `[data-morphing]` is set,
#               so a host's own lift keyed on it has already taken the dock out of the row), keeps its folded box
#               in the row: a negative inline margin at the side away from the edge it rests against equals its
#               growth in every frame (a ResizeObserver on the root, which reports before paint). It paints over
#               the row (z-index 1 on its own stacking context). Nothing else changes; its shadow is the plate's.
import os, sys, json
EDGE_LIGHT = os.environ.get("H13_EDGE_LIGHT", "72%")
EDGE_DARK = os.environ.get("H13_EDGE_DARK", "48%")
D = "src/components/dock/"
DCSS, RCSS = D + "styles/dock.css", D + "styles/run.css"
IB, TB, TR = D + "styles/controls/icon-button.css", D + "styles/controls/tab-button.css", D + "styles/controls/triggers.css"
GDV = D + "GlassDock.vue"
EDGE = "inset 0 0 0 1px color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) var(--_h13-edge-share), transparent)"
P = {}
def add(name, why, edits): P[name] = (why, edits)

CAP_END = "        --glass-capsule-fill: var(--dock-control-active-bg);\n    }\n"
PROTO_CSS = CAP_END + f"""
    /* MEASURE-13 PROTOTYPE proto13 (RU-353): the current seat's edge, on a selector of its own. */
    .glass-dock {{
        --_h13-edge-share: {EDGE_LIGHT};
    }}
    :where(.dark) .glass-dock {{
        --_h13-edge-share: {EDGE_DARK};
    }}
    .glass-dock :is(.dock-icon-button, .dock-tab-button, .dock-trigger, .dock-select-trigger, .dock-dropdown-trigger):is([aria-current]:not([aria-current="false"]), [data-active], .is-active, .active) {{
        box-shadow: var(--dock-active-shadow, {EDGE});
    }}
    /* MEASURE-13 PROTOTYPE proto13 (RU-342): the seats' corner relay on the control floor. */
    .glass-dock {{
        --_h13-seat-corner: calc(var(--dock-control-size, var(--size-icon-btn)) / 2);
    }}
    .glass-dock.shape-rounded {{
        --_h13-seat-corner: max(var(--radius-md), calc(var(--radius-card) - var(--dock-padding-block)));
    }}
    .glass-dock.shape-card {{
        --_h13-seat-corner: max(var(--radius-md), calc(var(--dock-card-radius) - var(--dock-padding-block)));
    }}
    /* MEASURE-13 PROTOTYPE proto13 (RU-356): a dock opened over its row paints over it, at its own width: a flex row
       that shrank the dock would widen it as the margin frees room, a second resize the observer's loop limit holds
       to the next frame. */
    .glass-dock[data-dock-over] {{
        z-index: 1;
        flex-shrink: 0;
    }}
"""
SEAT_FALLBACK = "            calc(var(--dock-control-size, var(--size-icon-btn)) / 2)\n"
SEAT_RELAY = "            var(--_h13-seat-corner, calc(var(--dock-control-size, var(--size-icon-btn)) / 2))\n"
B_TS = """onMounted(() => body.postureFaces(fullEl.value, summaryEl.value));
/* MEASURE-13 PROTOTYPE proto13 (RU-356, B): a dock with a sibling beside it in its row keeps its folded box in the row
   and opens over the row from the edge it rests against, read from layout at the open's start. */
const h13Out = (s: CSSStyleDeclaration) => s.position === "absolute" || s.position === "fixed";
function h13Side(el: HTMLElement): "start" | "end" | null {
    let item: HTMLElement = el;
    for (let p = el.parentElement; p && p !== document.body; item = p, p = p.parentElement) {
        if (h13Out(getComputedStyle(item))) return null;
        const sibs = [...p.children].filter((c): c is HTMLElement => c !== item && c instanceof HTMLElement && getComputedStyle(c).display !== "none" && !h13Out(getComputedStyle(c)) && c.getBoundingClientRect().width > 0);
        if (!sibs.length) continue;
        const r = item.getBoundingClientRect(), rtl = getComputedStyle(item).direction === "rtl";
        let before = false, after = false;
        for (const s of sibs) {
            const b = s.getBoundingClientRect();
            if (b.bottom <= r.top + 1 || b.top >= r.bottom - 1) continue;
            if (b.right <= r.left + 1) { if (rtl) after = true; else before = true; }
            else if (b.left >= r.right - 1) { if (rtl) before = true; else after = true; }
        }
        if (!before && !after) return null;
        return before && !after ? "start" : !before && after ? "end" : el.dataset.anchor === "end" ? "start" : "end";
    }
    return null;
}
let h13Folded = 0, h13Pin: [number, number] = [0, 0];
/* The root's used inline margins and width at the open's start, read before anything of the open is written (a
   root centred by `margin: auto` in a row shares the row's free space with its siblings' auto margins, so both are
   pinned at their used values and only the growth is pulled from the side away from the edge it rests against). */
function h13Before() {
    const el = dockEl.value;
    if (!el || orientation.value === "vertical") return null;
    el.style.removeProperty("margin-inline-start"); el.style.removeProperty("margin-inline-end"); delete el.dataset.dockOver;
    const cs = getComputedStyle(el);
    return { w: el.getBoundingClientRect().width, s: parseFloat(cs.marginInlineStart) || 0, e: parseFloat(cs.marginInlineEnd) || 0 };
}
const h13Fit = () => {
    const el = dockEl.value, side = el?.dataset.dockOver;
    if (!el || !side) return;
    const g = Math.max(0, el.getBoundingClientRect().width - h13Folded);
    el.style.setProperty("margin-inline-start", `${side === "start" ? h13Pin[0] - g : h13Pin[0]}px`);
    el.style.setProperty("margin-inline-end", `${side === "end" ? h13Pin[1] - g : h13Pin[1]}px`);
};
const h13Ro = typeof ResizeObserver === "function" ? new ResizeObserver(h13Fit) : null;
function h13Read(pre: { w: number; s: number; e: number }) {
    const el = dockEl.value;
    if (!el) return;
    const side = h13Side(el);
    if (!side) return;
    h13Folded = pre.w; h13Pin = [pre.s, pre.e]; el.dataset.dockOver = side; h13Fit(); h13Ro?.observe(el);
}
onBeforeUnmount(() => h13Ro?.disconnect());
"""
add("proto13", "RU-353's edge (its own selector), RU-342's relay on the control floor and RU-356's B, prototyped (H.4)", [
    ("src/styles/tokens/sizing.css", "    --dock-active-shadow: none;\n", "    /* MEASURE-13 PROTOTYPE proto13: the declared none dropped (RU-353 C4) */\n"),
    (DCSS, CAP_END, PROTO_CSS),
    (DCSS, "    .glass-dock .segmented-tabs:not(.segmented-tabs--underline) .segmented-indicator {\n        box-shadow: none;\n    }\n",
           f"    .glass-dock .segmented-tabs:not(.segmented-tabs--underline) .segmented-indicator {{\n        box-shadow: var(--dock-active-shadow, {EDGE});\n    }}\n"),
    (DCSS, "        border-radius: var(--radius-stadium);\n", "        border-radius: var(--dock-control-radius, var(--_h13-seat-corner, var(--radius-stadium)));\n"),
    (RCSS, "        border-radius: var(--dock-run-mark-r);\n        background: var(--dock-control-active-bg);\n        pointer-events: none;\n",
           f"        border-radius: var(--dock-run-mark-r);\n        background: var(--dock-control-active-bg);\n        box-shadow: var(--dock-active-shadow, {EDGE});\n        pointer-events: none;\n"),
    (RCSS, "            background-color: var(--dock-control-active-bg);\n",
           f"            background-color: var(--dock-control-active-bg);\n            box-shadow: var(--dock-active-shadow, {EDGE});\n"),
    (IB, SEAT_FALLBACK, SEAT_RELAY),
    (TB, SEAT_FALLBACK, SEAT_RELAY),
    (TR, SEAT_FALLBACK, SEAT_RELAY),
    (TR, "        border-radius: var(--radius-stadium);\n", "        border-radius: var(--dock-control-radius, var(--_h13-seat-corner, var(--radius-stadium)));\n"),
    (GDV, "onMounted(() => body.postureFaces(fullEl.value, summaryEl.value));\n", B_TS),
    (GDV, "    (open) => {\n        readSummaryAtArm();\n", "    (open) => {\n        const h13Pre = open ? h13Before() : null;\n        readSummaryAtArm();\n"),
    (GDV, '        dockEl.value?.setAttribute("data-morphing", "");\n', '        dockEl.value?.setAttribute("data-morphing", "");\n        if (h13Pre) h13Read(h13Pre);\n'),
])

_diag = [(f, o, n) for f, o, n in P["proto13"][1]]
_diag = [(f, o, n.replace("    const g = Math.max(0, el.getBoundingClientRect().width - h13Folded);\n", "    const g = Math.max(0, el.getBoundingClientRect().width - h13Folded);\n    ((globalThis as unknown as { __h13?: unknown[] }).__h13 ??= []).push({ t: performance.now(), w: el.getBoundingClientRect().width, g, cs: getComputedStyle(el).marginInlineStart, cls: el.className.slice(0, 40), morph: el.hasAttribute(\"data-morphing\") });\n")
                     .replace("    h13Folded = pre.w; h13Pin = [pre.s, pre.e];", "    ((globalThis as unknown as { __h13?: unknown[] }).__h13 ??= []).push({ t: performance.now(), read: pre, side, wNow: el.getBoundingClientRect().width });\n    h13Folded = pre.w; h13Pin = [pre.s, pre.e];")) for f, o, n in _diag]
add("diag13-b", "proto13 with B's writes logged into window.__h13 (a cause read; no behaviour of its own)", _diag)

# diag13: readings for H.3's causes, written into window.__h12 (m12/probe12.mjs banks it with the rows); no behaviour of
# its own (each read the source already makes is kept, and timed). RU-341 (M1): each record list that reaches
# followCurrent and watchCurrent, and each currentSeatOf read's duration on that path (a read that lays out takes
# longer). RU-344 (M3): at a retarget's trigger, whether a frame is pending and the loop's `last`; at the next frame,
# `now` and its `dt`. RU-338: each face's role and placement before and after a reversal, and the returned face's box.
# The posture flip's time (GlassDock's pre-flush watch).
RUNTS, BODY = D + "composables/useDockRun.ts", D + "composables/useDockBody.ts"
LOG = "((globalThis as unknown as { __h12?: unknown[] }).__h12 ??= []).push"
TAG = "(n: Node) => ((n as Element).className?.toString?.() || n.nodeName).slice(0, 48)"
add("diag13", "H.3's cause readings (RU-341, RU-344, RU-338, the flip), logged into window.__h12; no behaviour", [
    (RUNTS, "            if (records.some((record) => record.type === \"childList\" || record.attributeName === \"aria-current\")) {\n                followCurrent();\n",
            "            if (records.some((record) => record.type === \"childList\" || record.attributeName === \"aria-current\")) {\n                { const tag = " + TAG + "; " + LOG + "({ k: \"mo\", t: performance.now(), open, recs: records.map((r) => ({ type: r.type, attr: r.attributeName, tgt: tag(r.target), add: [...r.addedNodes].map(tag), rem: [...r.removedNodes].map(tag) })) }); }\n                followCurrent();\n"),
    (RUNTS, "        if (currentSeatOf(run) !== current) centreCurrent(true);\n",
            "        const h13t = performance.now(); const h13s = currentSeatOf(run); " + LOG + "({ k: \"fc\", t: h13t, ms: performance.now() - h13t, changed: h13s !== current });\n        if (h13s !== current) centreCurrent(true);\n"),
    (RUNTS, "    function watchCurrent(run: HTMLElement): void {\n        const seat = currentSeatOf(run);\n",
            "    function watchCurrent(run: HTMLElement): void {\n        const h13t = performance.now();\n        const seat = currentSeatOf(run);\n        " + LOG + "({ k: \"wc\", t: h13t, ms: performance.now() - h13t, sizes: !!sizes });\n"),
    (BODY, "        if (raf === null) {\n            last = inFrame ? (document.timeline.currentTime as number | null) : null;\n",
           "        " + LOG + "({ k: \"trig\", t: performance.now(), pending: raf !== null, last, inFrame });\n        h13First = true;\n        if (raf === null) {\n            last = inFrame ? (document.timeline.currentTime as number | null) : null;\n"),
    (BODY, "    function frame(now: number): void {\n        raf = null;\n        const dt = last === null ? 0 : Math.min(now - last, MAX_DT * 1000) / 1000;\n",
           "    let h13First = false;\n    function frame(now: number): void {\n        raf = null;\n        const dt = last === null ? 0 : Math.min(now - last, MAX_DT * 1000) / 1000;\n        if (h13First) { " + LOG + "({ k: \"frame\", t: performance.now(), now, prevLast: last, dt }); h13First = false; }\n"),
    (BODY, "            if ((k < 0.999 || a > 0.999) && (m > 0.001 || b < 0.001)) {\n                const ret = place ? rectOf(enter) : undefined;\n",
           "            if ((k < 0.999 || a > 0.999) && (m > 0.001 || b < 0.001)) {\n                const h13b = faces.map((f) => [f.el.className.slice(0, 40), f.role, !!f.placed]);\n                const ret = place ? rectOf(enter) : undefined;\n"),
    (BODY, "                u = 1 - u;\n                uv = -uv;\n                return;\n",
           "                " + LOG + "({ k: \"rev\", t: performance.now(), enter: enter.className.slice(0, 40), leave: leave.className.slice(0, 40), before: h13b, after: faces.map((f) => [f.el.className.slice(0, 40), f.role, !!f.placed]), ret: ret ?? null, k, m });\n                u = 1 - u;\n                uv = -uv;\n                return;\n"),
    (GDV, '        dockEl.value?.setAttribute("data-morphing", "");\n', '        dockEl.value?.setAttribute("data-morphing", "");\n        ' + LOG + '({ k: "flip", t: performance.now(), open });\n'),
])

# RU-352 form (1) as amended R8: each plate casts the dock's one shadow and the root none. The capsule's plate is a
# second `.dock-plate` (capsule.css:218-223), so it already takes the plate's one cast (dock.css:96-98); the root's own
# cast on an open capsule dock (capsule.css:169-171) is the second, and the prototype takes it out.
CAPCSS = D + "styles/capsule.css"
add("proto13-cast", "RU-352 form (1): the root's cast on an open capsule dock out (capsule.css:169-171); each plate keeps the plate's cast", [
    (CAPCSS, "    .glass-dock[data-capsule]:not(.collapsed) {\n        box-shadow: var(--shadow-dock-override, var(--shadow-dock));\n    }\n",
             "    /* MEASURE-13 PROTOTYPE proto13-cast (RU-352 form (1)): the root casts none; each plate casts its own. */\n"),
])

# --- MEASURE-13 part H, the resumed seat (2026-12-19 evening): the plants and prototypes of H1's and H2's cells ---
B13 = D + "composables/useDockBody.ts"
# RU-339 (M13): ru314-late (m12/plant12.py's, unchanged: the content sync deferred a frame) bites clause (1); the target
# two frames late is clause (2)'s plant.
add("ru314-late", "RU-339 (1)'s plant: the new target taken one frame after the content record (the content sync deferred a frame)", [
    (B13, "            mo = new MutationObserver((recs) => {\n                onRunRecords(recs);\n                sync(\"content\");\n            });",
          "            mo = new MutationObserver((recs) => {\n                onRunRecords(recs);\n                requestAnimationFrame(() => sync(\"content\"));\n            });")])
add("ru339-late2", "RU-339 (2)'s plant: the new target taken two frames after the content record", [
    (B13, "            mo = new MutationObserver((recs) => {\n                onRunRecords(recs);\n                sync(\"content\");\n            });",
          "            mo = new MutationObserver((recs) => {\n                onRunRecords(recs);\n                requestAnimationFrame(() => requestAnimationFrame(() => sync(\"content\")));\n            });")])
# RU-337: the lane clip pulled 4 px inside the port at both ends of the layers region.
add("ru337-lane4", "RU-337's plant: the layers region's lane clip pulled 4 px inside at its inline ends", [
    (B13, "                l: box.l - left,\n                r: left + t.w - box.r,\n",
          "                l: box.l - left + (t.el.classList.contains(\"dock-layers\") ? 4 : 0),\n                r: left + t.w - box.r + (t.el.classList.contains(\"dock-layers\") ? 4 : 0),\n")])
# RU-354: the dock's fills on the control clock (the cure's one line, a prototype read beside the tip's 200 ms plant).
add("clock13", "RU-354 prototype: --dock-motion-fast reads --duration-control (120 ms)", [
    (D + "styles/index.css", "        --dock-motion-fast: var(--duration-fast) var(--ease-standard);\n", "        --dock-motion-fast: var(--duration-control) var(--ease-standard);\n")])
# RU-368: the dock's current step in dark at 8 % and at 7 % (a dark arm; light keeps 10 %).
for _pct in ("8", "7"):
    add(f"dark{_pct}", f"RU-368 prototype: the dock's current fill at {_pct} % in dark", [
        (DCSS, "    .glass-dock {\n        pointer-events: none;\n",
               f"    /* MEASURE-13 PROTOTYPE dark{_pct} (RU-368) */\n    .dark .glass-dock {{\n        --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) {_pct}%, transparent);\n    }}\n    .glass-dock {{\n        pointer-events: none;\n")])
# RU-353's plant on proto13: the edge on the old selector (`[aria-expanded="true"]` and a bare `[aria-pressed="true"]`).
add("edge-oldsel", "RU-353's plant (applied after proto13): the edge on icon-button.css's published selector, [aria-expanded=true] and a bare [aria-pressed=true]", [
    (DCSS, ":is([aria-current]:not([aria-current=\"false\"]), [data-active], .is-active, .active) {\n        box-shadow: var(--dock-active-shadow,",
           ":is([aria-current]:not([aria-current=\"false\"]), [data-active], .is-active, .active, [aria-expanded=\"true\"], [aria-pressed=\"true\"]) {\n        box-shadow: var(--dock-active-shadow,")])
# RU-342 (M7)'s plants on proto13: the seats at the floor whatever the dock, and the seats at the dock's own corner.
add("ru342-floor", "RU-342's plant (after proto13): the seats at the control floor whatever the dock", [
    (DCSS, "    .glass-dock.shape-rounded {\n        --_h13-seat-corner: max(var(--radius-md), calc(var(--radius-card) - var(--dock-padding-block)));\n    }\n",
           "    .glass-dock.shape-rounded {\n        --_h13-seat-corner: var(--radius-md);\n    }\n")])
add("ru342-dock", "RU-342's plant (after proto13): the seats at the dock's own corner, not less its padding", [
    (DCSS, "    .glass-dock.shape-rounded {\n        --_h13-seat-corner: max(var(--radius-md), calc(var(--radius-card) - var(--dock-padding-block)));\n    }\n",
           "    .glass-dock.shape-rounded {\n        --_h13-seat-corner: var(--radius-card);\n    }\n")])
# RU-346 (M8): (1)'s plant, the root shrunk to the window (the ghosts' track at zero); (2)'s, the ghosts given a definite
# basis (H's proto-shed form).
GH = "        grid-template-columns: minmax(0, var(--_dock-ghost, 0px));\n"
add("ru346-window", "RU-346 (1)'s plant: the root shrunk to the window (the end ghosts' track 0)", [(RCSS, GH, "        grid-template-columns: 0px;\n")])
add("ru346-ghosts", "RU-346 (2)'s plant: the end ghosts given a definite basis (proto-shed's form)", [(RCSS, GH, "        grid-template-columns: var(--_dock-ghost, 0px);\n        flex: 0 0 var(--_dock-ghost, 0px);\n")])

# RU-324 (CAPSULE-RADIUS)'s plant: each plate's outer corners inherited from the root (054a547f6's cure reverted).
CAP13 = D + "styles/capsule.css"
add("ru324-capinherit", "RU-324's CAPSULE-RADIUS plant: both plates' outer corners inherited from the root (054a547f6's cure reverted)", [
    (CAP13, "    .glass-dock[data-capsule]:not(.vertical) > .dock-plate {\n        border-radius: var(--_dock-capsule-lead);\n    }\n",
            "    .glass-dock[data-capsule]:not(.vertical) > .dock-plate {\n        border-radius: inherit;\n    }\n"),
    (CAP13, "        border-start-end-radius: var(--_dock-capsule-lead);\n        border-end-end-radius: var(--_dock-capsule-lead);\n        border-inline-start-color: var(--_dock-capsule-edge);\n",
            "        border-start-end-radius: inherit;\n        border-end-end-radius: inherit;\n        border-inline-start-color: var(--_dock-capsule-edge);\n")])

# RU-324's corner plants (the corners ruled on VEHICLES §1.2's table).
SHC = D + "styles/shell.css"
RND = "    .glass-dock:not(.vertical).shape-rounded {\n        border-radius: var(--radius-card);\n    }\n"
add("ru324-circle", "RU-324's rounded plant: S4's folded circle back (c0bd3a0ad's morph.css hunk: a folded finite dock drawn as a circle)", [
    (SHC, RND, RND + "    /* MEASURE-13 PLANT ru324-circle */\n    .glass-dock.collapsed:not(.vertical):not(.shape-pill) {\n        border-radius: var(--radius-circle);\n    }\n")])
add("ru324-literal", "RU-324's rounded host plant: the rest written as a literal 16 px, not the token", [
    (SHC, RND, "    .glass-dock:not(.vertical).shape-rounded {\n        border-radius: 16px;\n    }\n"),
    (RCSS, "    .glass-dock.shape-rounded {\n        --dock-cap-rest: var(--radius-card);\n    }\n", "    .glass-dock.shape-rounded {\n        --dock-cap-rest: 16px;\n    }\n")])
add("ru324-cardpill", "RU-324's card plant: S4's folded --radius-pill rest back (shell.css)", [
    (SHC, "    .glass-dock:not(.vertical).shape-card {\n        border-radius: var(--dock-card-radius);\n    }\n",
          "    .glass-dock:not(.vertical).shape-card {\n        border-radius: var(--dock-card-radius);\n    }\n    /* MEASURE-13 PLANT ru324-cardpill */\n    .glass-dock:not(.vertical).shape-card.collapsed {\n        border-radius: var(--radius-pill);\n    }\n")])
add("ru324-nomin", "RU-324's pill host plant: the one-row rule without min() (S4's restored bound reverted)", [
    (RCSS, "        --dock-cap-rest: min(var(--radius-dock), calc(var(--dock-cross) / 2));\n", "        --dock-cap-rest: calc(var(--dock-cross) / 2);\n")])

# RU-351: capsule.css:161-163 (811cee56e's folded capsule root corner) out; the race rule out (rex-8ae5c93d2, as S3 keys
# it); 6414dddec's click guard out (the capsule back inside the persistent pass).
add("ru351-caprule", "RU-351: capsule.css:161-163 out (the folded capsule root's corner, that hunk of 811cee56e)", [
    (CAP13, "    .glass-dock[data-capsule].collapsed:not([data-morphing]):not(.vertical):not(.shape-pill) {\n        border-radius: var(--_dock-capsule-lead);\n    }\n",
            "    /* MEASURE-13 PLANT ru351-caprule: the folded capsule root's corner rule out */\n")])
add("rex-8ae5c93d2", "RU-351's path out: the capsule's race rule lets the press through (8ae5c93d2 re-expressed as S3 keys it)", [
    (CAP13, "    .glass-dock[data-capsule][data-press-race][data-morphing]\n        > .dock-controls\n        > .dock-capsule {\n        pointer-events: none;\n    }\n",
            "    .glass-dock[data-capsule][data-press-race][data-morphing]\n        > .dock-controls\n        > .dock-capsule {\n        /* MEASURE-13 PLANT rex-8ae5c93d2: the race lets the press through */\n    }\n")])
add("rev-6414dddec", "RU-351: 6414dddec's click guard out (a press inside the capsule passes as any persistent seat's)", [
    (D + "composables/useDockClickIntegrity.ts", '            pressTarget.closest(".dock-persistent:not(.dock-capsule)") !== null;\n', '            pressTarget.closest(".dock-persistent") !== null;\n')])

# RU-347's plant (m12/plant12.py's, unchanged): LF-14's seat, three pitches wide with its content at its start.
add("ru291-lf14", "RU-347's plant: LF-14's seat (11.2.0's open seat), a run's current seat three pitches wide with its content at its start", [
    (RCSS, "        --dock-open-seat: calc(\n            var(--dock-open-pitches) * var(--dock-pitch) - var(--dock-run-gap)\n        );\n",
           "        --dock-open-seat: calc(\n            var(--dock-open-pitches) * var(--dock-pitch) - var(--dock-run-gap)\n        );\n        & :where(.dock-layers) > .dock-run > [aria-current]:not([aria-current=\"false\"]) { inline-size: var(--dock-open-seat); justify-content: flex-start; }\n")])

# RU-345 (M4): the halt's offset logged (the loop's with its fraction, the one written, the one shown after), no behaviour.
add("diag13-halt", "RU-345's cause read: the halt's offsets logged into window.__h12 (no behaviour)", [
    (B13, "        // The offset the engine shows, which drops the loop's fraction: a halt moves nothing.\n        scrollRest = readScroll(r);\n        scrollQ.d = scrollQ.v = 0;\n        eases.delete(scrollQ);\n        scrollLand = null;\n        writeScroll(r, scrollRest);\n",
          "        const h13loop = scrollRest + scrollQ.d;\n        // The offset the engine shows, which drops the loop's fraction: a halt moves nothing.\n        scrollRest = readScroll(r);\n        scrollQ.d = scrollQ.v = 0;\n        eases.delete(scrollQ);\n        scrollLand = null;\n        writeScroll(r, scrollRest);\n        " + LOG + "({ k: \"halt\", t: performance.now(), loop: h13loop, written: scrollRest, shown: readScroll(r) });\n")])

# RU-338's offset path: per frame, each region track's translate as written (its spring), beside the reversal's own log
# (diag13's `rev`, applied with it): which write gives the staying posture face its place in the reversal's first row.
add("diag13-face", "RU-338's offset path read: each region track's translate per frame (k reg), with the plate's painted box at each sync's start (k pp); no behaviour", [
    (B13, "        for (const t of order) {\n            t.tx = t.x.d;\n            t.ty = t.y.d;\n            t.el.style.translate = `${t.tx}px ${t.ty}px`;\n        }\n",
          "        for (const t of order) {\n            t.tx = t.x.d;\n            t.ty = t.y.d;\n            t.el.style.translate = `${t.tx}px ${t.ty}px`;\n            " + LOG + "({ k: \"reg\", t: performance.now(), key: t.key, cls: t.el.className.slice(0, 30), tx: t.tx, ty: t.ty, vx: t.x.v });\n        }\n"),
    (B13, "        const prevPainted = painted();\n", "        const prevPainted = painted();\n        " + LOG + "({ k: \"pp\", t: performance.now(), pp: prevPainted ? { ...prevPainted } : null });\n")])

# RU-339's plants on the path the swap's target takes: the crossfade's `exchange` sync (DockCrossfade.vue:156), which the
# built takes' marks name as the read that writes the new target (`dock:read` reason "exchange"); the content sync the
# twelfth's ru314-late defers is not on this path.
XF = D + "DockCrossfade.vue"
add("ru339-xlate1", "RU-339 (1)'s plant on the swap's own path: the exchange sync deferred one frame", [
    (XF, '    watch(activeId, () => dockBody.sync("exchange"), { flush: "post" });', '    watch(activeId, () => requestAnimationFrame(() => dockBody.sync("exchange")), { flush: "post" });')])
add("ru339-xlate2", "RU-339 (2)'s plant on the swap's own path: the exchange sync deferred two frames", [
    (XF, '    watch(activeId, () => dockBody.sync("exchange"), { flush: "post" });', '    watch(activeId, () => requestAnimationFrame(() => requestAnimationFrame(() => dockBody.sync("exchange"))), { flush: "post" });')])

def stage(tree, names):
    files, bad = {}, []
    for n in names:
        if n not in P: bad.append(f"no plant {n}"); continue
        for f, old, new in P[n][1]:
            s = files.get(f)
            if s is None: s = open(os.path.join(tree, f)).read()
            k = s.count(old)
            if k != 1: bad.append(f"{n}: {f}: {k} matches for {old[:48]!r}"); continue
            files[f] = s.replace(old, new)
    return files, bad

def unstage(tree, names):
    files, bad = {}, []
    for n in reversed(names):
        for f, old, new in reversed(P[n][1]):
            s = files.get(f)
            if s is None: s = open(os.path.join(tree, f)).read()
            k = s.count(new)
            if k != 1: bad.append(f"{n}: {f}: {k} matches for {new[:48]!r}"); continue
            files[f] = s.replace(new, old)
    return files, bad

if __name__ == "__main__":
    tree, name, act = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else "list")
    if act == "list" or name == "-":
        print(json.dumps({k: v[0] for k, v in P.items()}, indent=1)); sys.exit(0)
    names = name.split("+")
    if act in ("check", "apply"):
        files, bad = stage(tree, names)
        if act == "check" or bad:
            print(("OK   " if not bad else "BAD  ") + name + ("" if not bad else "  " + " | ".join(bad))); sys.exit(1 if bad else 0)
        for f, s in files.items(): open(os.path.join(tree, f), "w").write(s)
        print("applied", name, "-", " | ".join(P[n][0] for n in names))
    elif act == "revert":
        files, bad = unstage(tree, names)
        if bad: sys.exit(f"{name} not applied as written: " + " | ".join(bad))
        for f, s in files.items(): open(os.path.join(tree, f), "w").write(s)
        print("reverted", name)
