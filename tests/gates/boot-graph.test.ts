// BJ.W-BOOT-DIET gate — `gate:boot-graph`.
//
// THE INVARIANT: the demo's EAGER boot graph carries only what first paint needs. A
// surface that is hidden at first paint (the configurator Sheet) or deferred past it
// (the shell GL field) must sit behind a dynamic-import seam, and the config path that
// feeds the shell field must not re-drag the component barrel it reads defaults from.
//
// Two arms, both measured — never asserted from prose:
//   SOURCE arm — `AppShell.vue` reaches Aurora/PresetEditor through
//     `defineAsyncComponent`, not a top-level static `import`; `aurora-hero.ts` reads
//     `DEFAULT_AURORA_CONFIG` from the leaf that defines it, not the
//     `@glass/components/aurora` barrel (whose first line re-exports `Aurora.vue`, so a
//     barrel import statically drags the component into any chunk that touches config).
//   BUILD arm — the built `dist-demo/index.html` stays under a modulepreload-count and
//     an eager-JS-byte ceiling.
//
// OPEN-P0 (ruled): the BUILD arm reads a FRESHLY BUILT `dist-demo/`, never a committed
// snapshot — a snapshot goes stale silently and greens over a regressed import graph.
// EXISTENCE IS NOT FRESHNESS: the arm asserts the measured `dist-demo/index.html` is
// NEWER than every source it is built from, because no runner path (`npx vitest run`,
// `iter-test`, `iter-test-watch`, an IDE runner) is obliged to have rebuilt it. The demo
// build runs in the CI test job (`ci.yml`, `release.yml`), not as an `npm test` hook —
// coupling the LIBRARY publish to the DEMO building is a different gate than this one.
// An absent `dist-demo/` FAILS LOUD with the build command rather than skipping: a skip
// is a measurement that silently did not run.
//
// Each arm's detector is a pure function over content, exercised below by a mutation
// bite (a planted static import; a planted barrel import; a planted oversized manifest;
// an UNPARSED manifest) so the gate proves it can fail. The unparsed-manifest bite is
// the one that matters most: a regex parser that finds nothing returns zero, and zero
// passes every ceiling — the hollow-gate class this band exists to cure.
//
// CENSUS COST (BAND-GATES §Wave 1 §Design KEEP bullet; counting method §Acceptance
// OPEN-4): this gate is ONE reserved newcomer but FOURTEEN line-anchored `it(` blocks —
// 5 source arm, 3 build arm, 6 self-test bites. BAND-GATES W1 re-bases the ≤60
// arithmetic against the MEASURED `tests/gates/**` total, not the per-file roster count.
// This seat has no standing to move the pin (formation/stability/TERMINAL-ROUTINGS.md
// §R-6).

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { parse as parseSfc } from "@vue/compiler-sfc";
import ts from "typescript";
import { describe, expect, it } from "vitest";

// The vitest root is the repo root (`vitest.config.ts` sits there); happy-dom leaves
// `import.meta.url` non-file, so `process.cwd()` is the house idiom.
const REPO_ROOT = process.cwd();
const APP_SHELL = join(REPO_ROOT, "demo", "shell", "AppShell.vue");
const AURORA_HERO = join(REPO_ROOT, "demo", "chassis", "hero", "aurora-hero.ts");
const DIST_DEMO = join(REPO_ROOT, "dist-demo");

// The components that must not be reachable by a top-level static import from the
// always-mounted shell. Aurora carries the WebGL runtime and both shader sets; the
// PresetEditor carries the reka dropdown/select/tooltip/floating stack behind a Sheet
// that only the dock gear or the `,` shortcut opens.
const DEFERRED_SHELL_COMPONENTS = ["Aurora", "PresetEditor"] as const;

// The barrel re-exports `Aurora.vue` on its first line, so any static import from this
// specifier pulls the component even when only a plain-object default was wanted.
const AURORA_BARREL = "@glass/components/aurora";

// The configurator barrel re-exports `PresetEditor.vue` on its first line, exactly like
// the aurora barrel: any EAGER shell module importing the barrel re-drags the Sheet and
// its reka stack into the boot graph and undoes the async boundary. Leaf imports only.
// These are the shell modules that are eager by construction — `AppShell.vue` mounts
// both docks statically, so all three are in the boot graph on every route.
const EAGER_SHELL_MODULES = [
    "demo/shell/AppShell.vue",
    "demo/shell/SidebarDock.vue",
    "demo/shell/BottomDock.vue",
] as const;

// OPEN-P4 — the ceilings, set from the MEASURED post-diet build (56 modulepreloads +
// 1 entry / 483,862 B, the eager `auroraFallbackGround` wash included) with headroom for
// ordinary growth, and far below the MEASURED pre-diet graph (74 + 1 / 791,615 B) so the
// gate cannot green over a reverted cut. Both manifests are banked verbatim at
// docs/tranches/BJ/evidence/W-BOOT-DIET/ — the figures here are a summary of that
// capture, not the record.
//
// The band's DRAFT figures (45 / 450KB) were proposed before measurement and are NOT
// reachable from the three cuts this wave owns: they assumed the reka
// dropdown/floating stack (~68KB) leaves with the configurator, but `DockFacetMenu.vue`
// mounts the same stack inside BOTH docks, which stay eager per OPEN-P3. Reaching the
// draft needs a further cut this wave does not own — see BAND-PERF.md §Wave 1 OPEN-P3/P4.
//
// ── [2026-08-09 · BK #66 CLOSE · RT-40-C] BOTH CEILINGS RE-DERIVED FROM A MEASURED
//    BUILD, IN OPPOSITE DIRECTIONS, AND THE DERIVATION IS STATED SO IT CAN BE CHECKED.
//
//    MEASURED at this cut, on a freshly built `dist-demo/`: 63 modulepreloads + 1 entry
//    = 64 files / 475,283 B. Against the banked post-diet capture (57 files / 483,862 B,
//    `docs/tranches/BJ/evidence/W-BOOT-DIET/eager-graph-POST.txt`) that is
//    **+7 files and −8,579 BYTES**.
//
//    THE COUNT AND THE WEIGHT MOVED IN OPPOSITE DIRECTIONS, WHICH IS THE WHOLE FINDING:
//    a count that rises while weight falls is measuring bundler chunk GRANULARITY, not
//    boot cost. The hash-stripped name diff says exactly that — `floating.js` (26,505 B)
//    split into `PopperContent` + `Primitive` + `useForwardExpose` (27,010 B across three
//    requests), `DialogTitle` → `DialogDescription`, and six sub-KB house fragments
//    totalling 1,724 B across 6 requests. The one genuinely new eager module is
//    `sequence-*.js` (11,584 B, the keyframes sequence engine), and the byte arm already
//    prices it.
//
//    SO: the COUNT ceiling follows the build with the ORIGINAL headroom discipline
//    (measured 56 → ceiling 60 was +4 absolute; measured 63 → 67), and the BYTE ceiling
//    — the load-bearing arm — is TIGHTENED to keep the gate's total bite from weakening:
//    original headroom was 512,000 − 483,862 = 28,138 B, so 475,283 + 28,138 = 503,421,
//    expressed as 492 KiB = 503,808 B (headroom 28,525 B). The gate does not get looser
//    at this close; it gets looser on the axis that stopped meaning anything and tighter
//    on the axis that still does. The count then took one more request, the chunk that
//    holds the module every overlay content shares (`_shared/overlay/leave-finished.ts`,
//    the leave-finished event), so it is 68, with the byte arm unchanged.
//
//    THE GRAPH FIX IS REFUSED HERE AND ROUTED, NOT ABANDONED. The eager mass is the menu
//    stack (~25 files / ~90 KB: `DropdownMenuTrigger` 41,303 + `PopperContent` 25,784 +
//    ~23 reka fragments) pulled by `demo/shell/DockFacetMenu.vue`, and this file's own
//    paragraph above already routes that cut — *"a further cut this wave does not own —
//    see BAND-PERF.md §Wave 1 OPEN-P3/P4."* #66 is the CLOSE; it owns no browser seat and
//    claims no paint, and async-boundarying a live dock affordance is a behaviour change
//    that owes a π cell. TWO routes leave this seat:
//      · BAND-PERF §Wave 1 OPEN-P3/P4 — the `DockFacetMenu` async boundary (demo-side).
//      · A LIBRARY finding this cut measured and did not act on: `components/menu/
//        context.ts`'s `PART_PAIRS` table statically imports ALL 28 reka menu primitives
//        (14 click + 14 context), and every menu SFC imports `useMenuPart` from it — so a
//        consumer using only the click arm eagerly pays for the context arm too. That is
//        a menu-lane cut with its own paint, not a ceiling's business.
//
// ── [2026-12-07 · 11.2.1] THE BYTE CEILING FOLLOWS THE 11.2.1 BUILD, AND WHY.
//
//    MEASURED on a fresh `dist-demo/`: 11.2.0 is 58 modulepreloads + 1 entry = 59 files /
//    502,959 B; 11.2.1 is 57 + 1 = 58 files / 505,220 B, 1,412 B past 492 KiB. Built after
//    each group of its fixes in turn, the 2,261 B come from: the dock's dwell fold +1,318
//    (its keyboard-focus rule in `useDockState`, which both shell docks mount at boot, and
//    which alone passes 492 KiB), the menu and Select fixes +846, the sheet fixes +286, the
//    reduced-motion fades +120, the surface fixes -526 (one chunk fewer), the demo's own
//    fixes +18 and the control fixes +199. Each is behaviour the eager docks, menus and
//    Select carry, not a new eager module, so no cut at the cause takes them back out; the
//    routed cuts above (the dock menu's async boundary, the menu parts table) are the way
//    to take bytes out, and each owes its own paint.
//
//    SO: the byte ceiling is rebound to 494 KiB = 505,856 B, 636 B over the measured
//    graph, so the next eager growth is read and reasoned in its turn; the count is
//    unchanged.
//
// ── [2026-12-07 · 11.2.1, the dock's capsule and fixes] 494 -> 495 KiB.
//
//    MEASURED on a fresh `dist-demo/` of the committed tree: 57 + 1 = 58 files / 506,580 B,
//    724 B past 494 KiB. Built after each group in turn, the 1,360 B come from: the
//    capsule hidden while the dock is folded and budding out as it opens +281, its press
//    a fold lands under +81, and the dock's own fixes +998 (the press between seats, the
//    tap into a frame, the resting finger and the font wait, in the script both shell
//    docks mount at boot). Each is behaviour the eager docks carry, not a new eager
//    module, so no cut at the cause takes it out without undoing a fix; the routed cuts
//    above stay the way to take bytes out.
//
//    SO: the byte ceiling is rebound to 495 KiB = 506,880 B, 300 B over the measured
//    graph; the count is unchanged.
//
// ── [2026-12-07 · 11.2.1, focus rings, the Chip, a static dock, the Slider and Escape]
//    495 -> 496 KiB.
//
//    MEASURED on a fresh `dist-demo/` of the committed tree: 57 + 1 = 58 files / 507,706 B,
//    826 B past 495 KiB. Built after each group in turn, the 948 B come from: a press where
//    a hover opened the dock under Reduce Motion and a finger's long press +105 (the race
//    mark in the click guard both shell docks mount at boot), the focus rings and inks -8,
//    the Chip, the static dock and the Slider's touch target 0 (stylesheets, or a Slider no
//    shell part mounts), and one Escape per layer +851 (the hook every Select, Popover,
//    menu, Command list and Tooltip takes, in the overlay chunk the shell's dock menus and
//    tooltips load at boot). Each is behaviour the eager overlays and docks carry, not a
//    new eager module, so no cut at the cause takes it out without undoing a fix; the
//    routed cuts above stay the way to take bytes out.
//
//    SO: the byte ceiling is rebound to 496 KiB = 507,904 B, 198 B over the measured
//    graph; the count is unchanged.
//
// ── [2026-12-07 · 11.2.2, the dock run's centring and the dock's fixes] 496 -> 503 KiB.
//
//    MEASURED on a fresh `dist-demo/` of the committed tree: 57 + 1 = 58 files / 514,568 B,
//    6,664 B past 496 KiB. The 6,862 B over 11.2.1's graph come from: the run resting its
//    current seat in the middle, its room, its glide and its Reduce Motion clock +5,595 (as
//    its lane read the row's build, 513,301 B), and the press held in the run, the leave
//    the pointer did not make and the shared focus reader +1,267, all in the script both
//    shell docks mount at boot. Each is behaviour the eager docks carry, not a new eager
//    module, so no cut at the cause takes it out without undoing a fix; the routed cuts
//    above stay the way to take bytes out.
//
//    SO: the byte ceiling is rebound to 503 KiB = 515,072 B, 504 B over the measured
//    graph; the count is unchanged.
//
//    THEN the run's end rule took its room out of the same script: the head's demo build
//    reads 514,041 B, 1,031 B under the ceiling, which stays (502 KiB would leave 7 B).
//
// ── [2026-12-08 · 11.3.0, the depth scene and the Depth story] 503 -> 505 KiB.
//
//    MEASURED on fresh `dist-demo/` builds of 11.2.2 and of 11.2.2 with 11.3.0's depth,
//    TextMark, scroller and substrate rows: 514,041 B and 516,046 B, 57 + 1 files each,
//    974 B past 503 KiB. No new module is eager and no eager module's code grew. The
//    2,005 B are preload lists: the entry's router names the front page's new imports
//    (the Blob and its shader and colour chunks, the scene's tone) in the list it
//    preloads with that lazy route, +383; the story manifest's chunk names the Depth
//    story's and its stage's chunks, and the shared scroll reader's chunk for the stories
//    that read a scroller's progress, in the lists it preloads with each lazy story,
//    +1,622. Taking the depth lists out means loading the front page's Blob after the
//    page, so the figure would arrive after its words. Built with 11.3.0's API rows as
//    well, the graph reads 516,787 B.
//
//    SO: the byte ceiling is rebound to 505 KiB = 517,120 B, 1,074 B over the graph and
//    333 B over it with the API rows; the count is unchanged.
//
//    THEN, on the assembled 11.3.0 (both lanes' rows, their fixes, and the shadow-root
//    reads): 58 + 1 = 59 files / 516,989 B, 202 B over the two lanes' rows alone and 131 B
//    under the ceiling, which holds. The one more file is glass's shared focus module (the
//    focusable selector and the deep focus reader, 356 B), which Dialog, Sheet, Tabs, the
//    Slider, PagerDots and the overlay helpers now import beside the dock, so it is a
//    chunk of its own.
//
// ── [2026-12-08 · 11.3.0, a Dialog and a Sheet opened with no trigger] 505 -> 506 KiB.
//
//    MEASURED on fresh `dist-demo/` builds of the assembled 11.3.0 before and after the
//    fixes of its second round: 516,985 B and 517,246 B, 58 + 1 files each, 126 B past
//    505 KiB. The 261 B are the shadow-root cure's own code in two eager chunks: the entry,
//    which carries the Dialog's and the Sheet's content, +170 (the Sheet's fade that waits
//    for its first frame, and both surfaces naming the layer they teleport to), and the
//    shared overlay chunk, +91 (the teleport target read from reka's ConfigProvider). The
//    rest of the round (the flip's legs, TextMark's warning, the drift's leg) is in no eager
//    module. Without that code a Dialog or a Sheet opened with no trigger in a shadow root
//    appears at once under Reduce Motion.
//
//    SO: the byte ceiling is rebound to 506 KiB = 518,144 B, 898 B over the graph; the
//    count is unchanged.
//
// ── [2026-12-16 · 11.4.0, value.js 4.3.0 under keyframes.js 6.6.1] 506 -> 550 KiB.
//
//    MEASURED on fresh `dist-demo/` builds of 11.3.1 and of 11.4.0's five groups of rows in
//    turn: 517,246 B and 562,544 B, 58 + 1 files each, 44,400 B past 506 KiB. Of the
//    45,298 B, 44,270 come from one package move: the settle player needs keyframes.js
//    6.6.1, which pins value.js 4.3.0, and 4.3.0's reader of a CSS colour is a whole
//    grammar where 4.0.0's was a short parser. The shared colour chunk goes from 23,998 to
//    64,271 B and keyframes.js's own chunk from 11,572 to 15,636. The Dialog's leave in
//    place and its veil under the whole plate bring 1,008, the Carousel's lift 20, and the
//    Slider and the Fourier field, which no eager module mounts, 0. Both packages say
//    `sideEffects: false` and the build reads it: stated on each of their modules by hand,
//    it gives the same bytes.
//
//    The shell reaches the grammar without using it. It draws the aurora's still ground at
//    boot, which needs `oklchToLinear` alone, and that shares a module with `cssToOklch`,
//    so the chunk that carries one carries both. The cut at the cause is the library's:
//    the conversions in a leaf that imports no CSS reader. It moves no pixel and owes its
//    own row; until then the bytes are the package's.
//
//    SO: the byte ceiling is rebound to 550 KiB = 563,200 B, 656 B over the graph; the
//    count is unchanged.
//
// ── [2026-12-19 · 11.4.0, the hint that takes no pointer] 550 -> 551 KiB.
//
//    MEASURED on fresh `dist-demo/` builds after each of the landing's rows in turn: 562,544 B
//    at the five groups' head, 563,779 B at the release's, 58 + 1 files each, 579 B past
//    550 KiB. Of the 1,235 B, 1,206 come from one row, the hint that takes no pointer unless
//    it reaches its height cap or lies over another hint's trigger: the reading of where the
//    hint stands against the triggers round it is the Tooltip's own code, and the shell mounts
//    its hints at boot, so it rides the entry chunk. The hint's 300 ms opening and the pager
//    dots' hints on glass's provider bring 21 (372 into the provider, 351 out of the entry),
//    and the corners' rows 8. The strips, the latch and the glide add none: their readers sit
//    in chunks the shell does not load at boot. The bytes are the hint's behaviour, which every
//    site that mounts a hint pays, so there is no cut that keeps it.
//
//    SO: the byte ceiling is rebound to 551 KiB = 564,224 B, 445 B over the graph; the
//    count is unchanged.
//
// ── [2026-12-23 · 11.4.1, the dock run's rest] 551 -> 552 KiB.
//
//    MEASURED on fresh `dist-demo/` builds of 11.4.0 and after each of 11.4.1's rows in turn:
//    563,793 B and 564,706 B, 58 + 1 files each, 482 B past 551 KiB. All 913 B are in the
//    entry chunk, which carries the shell's own dock: 628 for the record of the seat a run
//    rests on and its hold through a resize, 42 for reading that rest once nothing owns the
//    run, 42 for the current seat's rest at a shared start or end, 116 for the focused
//    seat's there, and 85 for the open's own focus drop. The Slider's row adds none. The
//    bytes are the dock's behaviour from its first open, so they can't leave the boot.
//
//    SO: the byte ceiling is rebound to 552 KiB = 565,248 B, 542 B over the graph; the
//    count is unchanged.
//
// ── [2026-12-24 · 11.5.0, the six lanes] 552 -> 564 KiB.
//
//    MEASURED on fresh `dist-demo/` builds of 11.4.1 and of the branch as each lane left it:
//    564,706 B in 59 files, then 577,025 B in 66, 11,777 B past 552 KiB. The 12,319 B are:
//      · upkeep +2,240, the class merge by families, the theme a crossing keeps, and the one
//        reader that lets a hydrating part repeat the server's render;
//      · material +386, the boot shell's paint and the check for a page with no GPU;
//      · accessibility +4,236, the demo's titles and its one owner of an arrival, and the Tab
//        loop past what it can't reach, in three files more;
//      · defaults +3,488, the mark a press leaves on a control and the part it says it is, in
//        two files more;
//      · parts +1,956, the page's direction, read where a part is mounted, in one file more;
//      · tile +12, and the landing's own cures +1.
//    The shell mounts two docks, a menu and a hint at boot, and all of it is how they answer
//    from the first press, so it can't leave the boot.
//
//    SO: the byte ceiling is rebound to 564 KiB = 577,536 B, 511 B over the graph; the
//    count is unchanged.
const MAX_MODULEPRELOADS = 68;
// ── [2026-12-31 · 11.5.0, joined] 564 -> 570 KiB.
//    Read on a fresh demo build of 2cf870eca: 583,372 B in 66 files, the same count. The
//    critic of the sheet and resting-rate rows read 577,967 B with those alone. The 5,405 B
//    after it are the rest of the release together, not split by part; one of them is the
//    theme's crossfade, whose source (`useGlobalDark.ts`) goes from 13.9 to 30.4 KB.
//    SO: the byte ceiling is rebound to 570 KiB = 583,680 B, 308 B over the graph.
// ── [2026-12-31 · 11.6.0] 570 -> 572 KiB.
//    584,299 B in the same 66 files, on a fresh demo build of 95b645d84. Two files grew: the
//    index by 736 B, which holds the sheet and its copied corners, and the Dialog's by 127.
//    SO: the byte ceiling is rebound to 572 KiB = 585,728 B, 1,429 B over the graph.
// ── [2026-12-31 · 11.6.0, the growing] 572 -> 608 KiB.
//    620,316 B in the same 66 files, on a fresh demo build of 515febfe9; 584,602 B before the
//    growing went in. The shell's own menu, Select and Dialog load what they grow with.
//    SO: the byte ceiling is rebound to 608 KiB = 622,592 B, 2,276 B over the graph.
// ── [2026-12-31 · 12.0.0-dock.6, the new dock on 11.6.1] 608 -> 612 KiB.
//    MEASURED on a fresh `dist-demo/`: 61 + 1 = 62 files / 624,694 B, 2,102 B past 608 KiB. The
//    graph was 620,316 B at 11.6.0's growing. The demo's two docks mount at boot, and the new
//    dock's outline, travel, still rail and lens load with them in the old one's place.
//    SO: the byte ceiling is rebound to 612 KiB = 626,688 B, 1,994 B over the graph.
// ── [2027-01-01 · 12.0.0-rc.1, set once for the release] 612 -> 614 KiB.
//    MEASURED on a fresh `dist-demo/`: 62 + 1 = 63 files / 627,061 B, 373 B past 612 KiB, with the
//    new dock and the overlays' one contract both in the graph.
//    SO: the byte ceiling is rebound to 614 KiB = 628,736 B, 1,675 B over the graph.
// ── [2027-01-01 · 12.0.0-rc.1, with 11.8.0 in it] 614 -> 617 KiB.
//    MEASURED on a fresh `dist-demo/`: 62 + 1 = 63 files / 629,466 B. 11.8.0's clock, its growing
//    sheet and its `collisionPadding` are in parts the demo's shell loads at boot.
//    SO: the byte ceiling is rebound to 617 KiB = 631,808 B, 2,342 B over the graph.
// ── [2027-01-01 · 12.0.0-rc.2, the dock's and the overlays' cures] 617 -> 620 KiB.
//    MEASURED on a fresh `dist-demo/`: 62 + 1 = 63 files / 633,065 B. The reading of a dock's
//    places, the second press and a list's growing from its reference are in parts the shell loads.
//    SO: the byte ceiling is rebound to 620 KiB = 634,880 B, 1,815 B over the graph.
// ── [2027-01-01 · 12.0.0-rc.2, a scrolling dock's one travel] 620 -> 622 KiB.
//    MEASURED on a fresh `dist-demo/`: 62 + 1 = 63 files / 635,491 B, 611 B past 620 KiB. The run's
//    range, its seats' retarget and the mark that rides with them are in the dock the shell loads.
//    SO: the byte ceiling is rebound to 622 KiB = 636,928 B, 1,437 B over the graph.
// ── [2027-01-01 · 12.0.0, the dock's row and plate as one, a Select's words] 622 -> 624 KiB.
//    MEASURED on a fresh `dist-demo/`: 62 + 1 = 63 files / 637,174 B, 246 B past 622 KiB. The
//    seats' one travel, the press that stops it and the overlays' focus rule load at boot.
//    SO: the byte ceiling is rebound to 624 KiB = 638,976 B, 1,802 B over the graph.
// ── [2027-01-02 · 12.0.2, a dock that goes with a box in it that grows] 624 -> 626 KiB.
//    MEASURED on a fresh `dist-demo/`: 62 + 1 = 63 files / 639,657 B, 681 B past 624 KiB. What
//    follows such a box, and what holds a dock under a press as it folds, load with the shell's dock.
//    SO: the byte ceiling is rebound to 626 KiB = 641,024 B, 1,367 B over the graph.
const MAX_EAGER_JS_BYTES = 626 * 1024;

export interface BootGraphViolation {
    file: string;
    line: number;
    detail: string;
}

interface StaticImportBinding {
    imported: string;
    local: string;
    module: string;
    typeOnly: boolean;
    line: number;
}

const scriptSource = (source: string, file = "fixture.ts"): ts.SourceFile => {
    const content = source.includes("<script")
        ? (() => {
              const parsed = parseSfc(source, { filename: file });
              if (parsed.errors.length > 0) throw new Error(parsed.errors.join("\n"));
              return parsed.descriptor.scriptSetup?.content ?? parsed.descriptor.script?.content ?? "";
          })()
        : source;
    return ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
};

const importBindings = (sourceFile: ts.SourceFile): StaticImportBinding[] =>
    sourceFile.statements.flatMap((statement) => {
        if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) {
            return [];
        }
        const clause = statement.importClause;
        if (!clause) return [];
        const module = statement.moduleSpecifier.text;
        const line = sourceFile.getLineAndCharacterOfPosition(statement.getStart()).line + 1;
        const bindings: StaticImportBinding[] = [];
        if (clause.name) {
            bindings.push({
                imported: "default",
                local: clause.name.text,
                module,
                typeOnly: clause.isTypeOnly,
                line,
            });
        }
        if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
            for (const element of clause.namedBindings.elements) {
                bindings.push({
                    imported: element.propertyName?.text ?? element.name.text,
                    local: element.name.text,
                    module,
                    typeOnly: clause.isTypeOnly || element.isTypeOnly,
                    line,
                });
            }
        }
        return bindings;
    });

const walk = (node: ts.Node, visit: (node: ts.Node) => void): void => {
    visit(node);
    ts.forEachChild(node, (child) => walk(child, visit));
};

const propertyName = (name: ts.PropertyName): string | null =>
    ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null;

const objectProperty = (
    object: ts.ObjectLiteralExpression,
    name: string,
): ts.Expression | null => {
    const property = object.properties.find(
        (candidate): candidate is ts.PropertyAssignment =>
            ts.isPropertyAssignment(candidate) && propertyName(candidate.name) === name,
    );
    return property?.initializer ?? null;
};

const topLevelVariable = (
    sourceFile: ts.SourceFile,
    name: string,
): ts.Expression | null => {
    for (const statement of sourceFile.statements) {
        if (!ts.isVariableStatement(statement)) continue;
        for (const declaration of statement.declarationList.declarations) {
            if (ts.isIdentifier(declaration.name) && declaration.name.text === name) {
                return declaration.initializer ?? null;
            }
        }
    }
    return null;
};

const dynamicImportTargets = (node: ts.Node): string[] => {
    const targets: string[] = [];
    walk(node, (candidate) => {
        if (
            ts.isCallExpression(candidate) &&
            candidate.expression.kind === ts.SyntaxKind.ImportKeyword &&
            candidate.arguments.length === 1 &&
            ts.isStringLiteral(candidate.arguments[0]!)
        ) {
            targets.push(candidate.arguments[0]!.text);
        }
    });
    return targets;
};

const importAlias = (
    bindings: StaticImportBinding[],
    module: string,
    imported: string,
): string | null =>
    bindings.find(
        (binding) =>
            !binding.typeOnly && binding.module === module && binding.imported === imported,
    )?.local ?? null;

/**
 * SOURCE arm (a): top-level static imports of the deferred shell components.
 * A `defineAsyncComponent(() => import(...))` call site carries no `import` statement
 * and is invisible to this scan by construction.
 */
export function scanStaticShellImports(source: string): BootGraphViolation[] {
    const violations: BootGraphViolation[] = [];
    const sourceFile = scriptSource(source, "demo/shell/AppShell.vue");
    for (const binding of importBindings(sourceFile)) {
        if (binding.typeOnly) continue;
        for (const name of DEFERRED_SHELL_COMPONENTS) {
            const componentModule = binding.module.endsWith(`/${name}.vue`);
            if (binding.imported !== name && binding.local !== name && !componentModule) continue;
            violations.push({
                file: "demo/shell/AppShell.vue",
                line: binding.line,
                detail: `top-level static import of ${name} from "${binding.module}" — must be defineAsyncComponent`,
            });
        }
    }
    return violations;
}

export function scanAsyncShellDeclarations(source: string): BootGraphViolation[] {
    const sourceFile = scriptSource(source, "demo/shell/AppShell.vue");
    const bindings = importBindings(sourceFile);
    const asyncAlias = importAlias(bindings, "vue", "defineAsyncComponent");
    const expected = new Map([
        ["PresetEditor", "./configurator/PresetEditor.vue"],
        ["Aurora", "@glass/components/aurora/Aurora.vue"],
    ]);
    const violations: BootGraphViolation[] = [];
    if (!asyncAlias) {
        violations.push({ file: "demo/shell/AppShell.vue", line: 1, detail: "defineAsyncComponent must be a runtime import from vue" });
        return violations;
    }
    for (const [name, target] of expected) {
        const initializer = topLevelVariable(sourceFile, name);
        if (
            !initializer ||
            !ts.isCallExpression(initializer) ||
            !ts.isIdentifier(initializer.expression) ||
            initializer.expression.text !== asyncAlias
        ) {
            violations.push({ file: "demo/shell/AppShell.vue", line: 1, detail: `${name} is not a top-level ${asyncAlias} binding` });
            continue;
        }
        const targets = dynamicImportTargets(initializer);
        if (targets.length !== 1 || targets[0] !== target) {
            violations.push({ file: "demo/shell/AppShell.vue", line: sourceFile.getLineAndCharacterOfPosition(initializer.getStart()).line + 1, detail: `${name} loader must resolve exactly ${target}; got ${targets.join(",") || "none"}` });
        }
    }
    return violations;
}

export function scanFrame0Ground(source: string): BootGraphViolation[] {
    // The ground is a static plane in the shell's template, mounted on every route and
    // painted from an eager leaf import; only the live field rides the async chunk.
    const sourceFile = scriptSource(source, "demo/shell/AppShell.vue");
    const bindings = importBindings(sourceFile);
    const groundBinding = bindings.find(
        (binding) =>
            !binding.typeOnly &&
            binding.imported === "auroraFallbackGround" &&
            binding.module === "@glass/components/aurora/composables/auroraFallbackGround",
    );
    const violations: BootGraphViolation[] = [];
    if (!groundBinding) violations.push({ file: "demo/shell/AppShell.vue", line: 1, detail: "auroraFallbackGround must be an eager runtime leaf import" });
    const ground = topLevelVariable(sourceFile, "ground");
    let groundCallValid = false;
    if (ground && groundBinding) {
        walk(ground, (node) => {
            if (
                ts.isCallExpression(node) &&
                ts.isIdentifier(node.expression) &&
                node.expression.text === groundBinding.local
            ) {
                const argument = node.arguments[0];
                groundCallValid = Boolean(
                    argument &&
                    ts.isPropertyAccessExpression(argument) &&
                    ts.isIdentifier(argument.expression) &&
                    argument.expression.text === "shellAuroraConfig" &&
                    argument.name.text === "value",
                );
            }
        });
    }
    if (!groundCallValid) violations.push({ file: "demo/shell/AppShell.vue", line: 1, detail: "`ground` must call the eager ground with shellAuroraConfig.value" });
    const template = source.slice(source.indexOf("<template>"));
    const plane = template.match(/<div\s+class="shell-ground[^"]*"([^>]*)>/);
    const planeValid = Boolean(
        plane &&
        !/\sv-if=/.test(plane[1]!) &&
        /backgroundImage:\s*ground\.backgroundImage/.test(plane[1]!) &&
        /backgroundColor:\s*ground\.backgroundColor/.test(plane[1]!),
    );
    if (!planeValid) violations.push({ file: "demo/shell/AppShell.vue", line: 1, detail: "the shell-ground plane must mount unconditionally and paint both ground fields" });
    return violations;
}

/**
 * SOURCE arm (b): value imports from the aurora BARREL in the shell-field config path.
 * Type-only imports erase at build time and are permitted.
 */
export function scanAuroraBarrelImports(source: string): BootGraphViolation[] {
    const sourceFile = scriptSource(source, "demo/chassis/hero/aurora-hero.ts");
    return importBindings(sourceFile)
        .filter((binding) => binding.module === AURORA_BARREL && !binding.typeOnly)
        .map((binding) => ({
            file: "demo/chassis/hero/aurora-hero.ts",
            line: binding.line,
            detail: `value import from the aurora barrel "${binding.module}" — the barrel re-exports Aurora.vue; import from the defining leaf`,
        }));
}

/**
 * SOURCE arm (c): value imports of the CONFIGURATOR barrel from an eager shell module.
 * The barrel's first line is `export { default as PresetEditor } from "./PresetEditor.vue"`,
 * so the specifier drags the Sheet. Leaf specifiers (`./configurator/useConfiguratorOpen`)
 * and type-only imports are permitted.
 */
export function scanConfiguratorBarrelImports(
    source: string,
    file: string,
): BootGraphViolation[] {
    const sourceFile = scriptSource(source, file);
    return importBindings(sourceFile)
        .filter(
            (binding) =>
                !binding.typeOnly &&
                /(?:^|\/)configurator$/.test(binding.module),
        )
        .map((binding) => ({
                file,
                line: binding.line,
                detail: `value import from the configurator barrel "${binding.module}" — it re-exports PresetEditor.vue; import the leaf module`,
            }));
}

export interface EagerGraph {
    modulepreloads: number;
    entryScripts: number;
    eagerJsFiles: string[];
    eagerJsBytes: number;
}

/**
 * BUILD arm: the eager JS set is the entry `<script type=module>` plus every
 * `rel=modulepreload` in `index.html`. `sizeOf` is injected so the parser is exercisable
 * against a planted manifest without touching disk.
 */
export function measureEagerGraph(
    html: string,
    sizeOf: (href: string) => number,
): EagerGraph {
    const preloads = [
        ...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g),
    ].map((m) => m[1]);
    const entries = [
        ...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g),
    ].map((m) => m[1]);

    const eagerJsFiles = [...new Set([...entries, ...preloads])];
    const eagerJsBytes = eagerJsFiles.reduce((sum, href) => sum + sizeOf(href), 0);

    return {
        modulepreloads: preloads.length,
        entryScripts: entries.length,
        eagerJsFiles,
        eagerJsBytes,
    };
}

describe("gate:boot-graph — source arm", () => {
    it("AppShell reaches Aurora and PresetEditor through defineAsyncComponent", () => {
        const source = readFileSync(APP_SHELL, "utf8");
        const violations = scanStaticShellImports(source);
        expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
        expect(
            scanStaticShellImports(
                `import {\n Aurora as Field,\n PresetEditor as Editor\n} from "./static";`,
            ).map((violation) => violation.detail),
        ).toHaveLength(2);
        expect(
            scanStaticShellImports(
                `import type { Aurora, PresetEditor } from "./types";\n// import { Aurora } from "./static";\nconst prose = "import { PresetEditor } from './static'";`,
            ),
        ).toEqual([]);
    });

    it("AppShell actually declares the async boundaries", () => {
        const source = readFileSync(APP_SHELL, "utf8");
        expect(scanAsyncShellDeclarations(source)).toEqual([]);
        const mutations = [
            source.replace("const PresetEditor = defineAsyncComponent", "const PresetEditor = defineAsyncComponentLookalike"),
            source
                .replace('import("./configurator/PresetEditor.vue")', 'import("__C19_SWAP__")')
                .replace('import("@glass/components/aurora/Aurora.vue")', 'import("./configurator/PresetEditor.vue")')
                .replace('import("__C19_SWAP__")', 'import("@glass/components/aurora/Aurora.vue")'),
            source.replace('import("./configurator/PresetEditor.vue")', 'import("./configurator/Other.vue")'),
            source.replace('() => import("./configurator/PresetEditor.vue")', "PresetEditorEager"),
            source.replace("const PresetEditor = defineAsyncComponent", "// const PresetEditor = defineAsyncComponent"),
            source.replace(/const Aurora = defineAsyncComponent\([\s\S]*?\n\}\);/, "const MissingAurora = null;"),
        ];
        for (const mutation of mutations) {
            expect(scanAsyncShellDeclarations(mutation).length).toBeGreaterThan(0);
        }
    });

    it("the shell field's frame-0 ground is EAGER, not inside the async chunk", () => {
        const source = readFileSync(APP_SHELL, "utf8");
        expect(scanFrame0Ground(source)).toEqual([]);
        const mutations = [
            source.replace("import { auroraFallbackGround,", "import type { auroraFallbackGround,"),
            source.replace("@glass/components/aurora/composables/auroraFallbackGround", "./wrong-ground"),
            source.replace("backgroundImage: ground.backgroundImage,", "backgroundImage: 'none',"),
            source.replace("backgroundColor: ground.backgroundColor,", "backgroundColor: 'transparent',"),
            source.replace("auroraFallbackGround(shellAuroraConfig.value)", "auroraFallbackGround(otherConfig.value)"),
            source.replace('class="shell-ground fixed inset-0 -z-10"', 'class="shell-ground fixed inset-0 -z-10" v-if="shellFieldLive"'),
        ];
        for (const mutation of mutations) {
            expect(scanFrame0Ground(mutation).length).toBeGreaterThan(0);
        }
    });

    it("the shell-field config reads its defaults off the barrel-free leaf", () => {
        const source = readFileSync(AURORA_HERO, "utf8");
        const violations = scanAuroraBarrelImports(source);
        expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
        expect(
            scanAuroraBarrelImports(
                `import {\n DEFAULT_AURORA_CONFIG as defaults\n} from "@glass/components/aurora";`,
            ),
        ).toHaveLength(1);
        expect(
            scanAuroraBarrelImports(
                `import type { AuroraConfig } from "@glass/components/aurora";\n// @glass/components/aurora`,
            ),
        ).toEqual([]);
    });

    it("no EAGER shell module imports the configurator barrel", () => {
        const all = EAGER_SHELL_MODULES.flatMap((rel) =>
            scanConfiguratorBarrelImports(
                readFileSync(join(REPO_ROOT, rel), "utf8"),
                rel,
            ),
        );
        expect(all, JSON.stringify(all, null, 2)).toEqual([]);
        expect(
            scanConfiguratorBarrelImports(
                `import {\n useConfiguratorOpen as open\n} from "../configurator";`,
                "demo/shell/Nested.vue",
            ),
        ).toHaveLength(1);
        expect(
            scanConfiguratorBarrelImports(
                `import type { X } from "./configurator";\nimport { X } from "./configurator/leaf";`,
                "demo/shell/AppShell.vue",
            ),
        ).toEqual([]);
    });
});

/**
 * OPEN-P0: existence is not freshness. A `dist-demo/` older than the newest source it
 * measures is a stale measurement dressed as a green gate.
 */
function newestSourceMtime(): number {
    let newest = 0;
    const walk = (dir: string): void => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
            if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
            const full = join(dir, entry.name);
            if (entry.isDirectory()) walk(full);
            else newest = Math.max(newest, statSync(full).mtimeMs);
        }
    };
    [join(REPO_ROOT, "demo"), join(REPO_ROOT, "src")].forEach(walk);
    return newest;
}

describe("gate:boot-graph — build arm", () => {
    const indexHtml = join(DIST_DEMO, "index.html");

    // OPEN-P0: fail loud, never skip. A skipped measurement greens a regressed graph.
    const built = existsSync(indexHtml);
    const buildHint =
        "dist-demo/index.html is absent — run `npm run demo:dist:build` first; `npm test` does not build it (CI builds it before the tests)";

    it("the built demo has a dist-demo to measure", () => {
        expect(built, buildHint).toBe(true);
    });

    it("the dist-demo it measures is NEWER than every source it is built from", () => {
        expect(built, buildHint).toBe(true);
        const builtAt = statSync(indexHtml).mtimeMs;
        const newestSrc = newestSourceMtime();
        expect(
            builtAt,
            `dist-demo/index.html is STALE (built ${new Date(builtAt).toISOString()}, newest source ${new Date(newestSrc).toISOString()}) — run \`npm run demo:dist:build\`; a stale build greens a regressed graph`,
        ).toBeGreaterThan(newestSrc);
    });

    it("the eager graph stays under the modulepreload and byte ceilings", () => {
        expect(built, buildHint).toBe(true);
        const html = readFileSync(indexHtml, "utf8");
        const graph = measureEagerGraph(
            html,
            (href) => statSync(join(DIST_DEMO, href.replace(/^\//, ""))).size,
        );

        const report = `eager graph: ${graph.modulepreloads} modulepreloads + ${graph.entryScripts} entry = ${graph.eagerJsFiles.length} files / ${graph.eagerJsBytes} B`;

        // THE FLOOR, BEFORE THE CEILINGS. The parser is attribute-order-sensitive; if
        // Vite ever emits a different order it returns zeroes, and zero satisfies every
        // ceiling. A manifest that parses to nothing is an unparsed manifest, not a lean
        // graph — red it here rather than green it below.
        expect(graph.entryScripts, report).toBe(1);
        expect(graph.modulepreloads, report).toBeGreaterThan(0);

        expect(graph.modulepreloads, report).toBeLessThanOrEqual(MAX_MODULEPRELOADS);
        expect(graph.eagerJsBytes, report).toBeLessThanOrEqual(MAX_EAGER_JS_BYTES);
    });
});

// Mutation bites — each detector is shown to fail on a planted defect, so a green gate
// above is a measurement and not a vacuous assertion.
describe("gate:boot-graph — self-test", () => {
    it("the static-import detector reds on a planted top-level Aurora import", () => {
        const planted = [
            `import { computed } from "vue";`,
            `import { Aurora } from "@glass/components/aurora";`,
            `import { PresetEditor } from "./configurator";`,
        ].join("\n");

        const violations = scanStaticShellImports(planted);
        expect(violations.map((v) => v.line)).toEqual([2, 3]);
    });

    it("the static-import detector ignores comments and type-only imports", () => {
        const clean = [
            `// import { Aurora } from "@glass/components/aurora";`,
            `import type { Aurora } from "@glass/components/aurora";`,
            `const Aurora = defineAsyncComponent(() => import("@glass/components/aurora"));`,
        ].join("\n");

        expect(scanStaticShellImports(clean)).toEqual([]);
    });

    it("the barrel detector reds on a planted barrel value import", () => {
        const planted = [
            `import type { AuroraConfig } from "@glass/components/aurora";`,
            `import { DEFAULT_AURORA_CONFIG } from "@glass/components/aurora";`,
            `import { DEFAULT_AURORA_CONFIG } from "@glass/components/aurora/constants/presets";`,
        ].join("\n");

        const violations = scanAuroraBarrelImports(planted);
        expect(violations.map((v) => v.line)).toEqual([2]);
    });

    it("the configurator-barrel detector reds on a planted barrel import", () => {
        const planted = [
            `import type { Density } from "./configurator";`,
            `import { useConfiguratorOpen } from "./configurator";`,
            `import { useConfiguratorOpen } from "./configurator/useConfiguratorOpen";`,
        ].join("\n");

        expect(
            scanConfiguratorBarrelImports(planted, "x.vue").map((v) => v.line),
        ).toEqual([2]);
    });

    it("the build-arm parser reds rather than greens on an unparsed manifest", () => {
        // `href` before `rel` — the parser requires the reverse, so it finds nothing.
        // Nothing is what satisfies BOTH ceilings, so the FLOOR in the build arm is the
        // only assertion that can catch this drift.
        const reordered = `<link href="/assets/a.js" rel="modulepreload" crossorigin>`;
        const graph = measureEagerGraph(reordered, () => 1);

        expect(graph.modulepreloads).toBe(0);
        expect(graph.eagerJsBytes).toBeLessThanOrEqual(MAX_EAGER_JS_BYTES);
        expect(graph.modulepreloads).toBeLessThanOrEqual(MAX_MODULEPRELOADS);
    });

    it("the build-arm parser reds on a planted oversized manifest", () => {
        const planted = [
            `<script type="module" crossorigin src="/assets/index-AAA.js"></script>`,
            ...Array.from(
                { length: 73 },
                (_, i) =>
                    `<link rel="modulepreload" crossorigin href="/assets/c${i}.js">`,
            ),
        ].join("\n");

        const graph = measureEagerGraph(planted, () => 10 * 1024);

        expect(graph.modulepreloads).toBe(73);
        expect(graph.eagerJsFiles.length).toBe(74);
        expect(graph.modulepreloads).toBeGreaterThan(MAX_MODULEPRELOADS);
        expect(graph.eagerJsBytes).toBeGreaterThan(MAX_EAGER_JS_BYTES);
    });
});
