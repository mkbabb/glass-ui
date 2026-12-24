import { readFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";
import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";


// ─────────────────────────────────────────────────────────────────────────────
// BK #47 GF-DOCK — THE FOUR DOCK SEATS (G-DOCK-BUDGET · G-DOCK-RUN · G-DOCK-REACH ·
// G-DOCK-MORPH · G-DOCK-STATE), authored at W2-W9.
//
// SEATS +0, AND THAT IS A RULE RATHER THAN A CONVENIENCE. These are ORDINARY tests
// under `ordinaryTestLaw.ordinaryTestsConsumeBudget: false`
// (GATE-SEMANTIC-ROSTER-C20.json), which is the same standing the `G-ONE-NAME` rail arm
// (tests/styles/dock-name-canon.test.ts) and `G-HM-MARK` already hold. GF-DOCK §5 says
// it in one line — "G-SERIES cited, not minted" — and the register receipt is
// byte-identical across this cut: `seats:60 … rosterSha256:282d05cf violations:0`.
// `scripts/gate-register.mjs` validates roster → executable, never executable → roster,
// so a G-named ordinary seat cannot move a count. SEAT-BINDING.json is untouched.
//
// WHY THIS FILE EXISTS AT ALL. GF-DOCK §5 tables six invariants "born-RED, each with a
// biting mutation", and until this file the whole dock rewrite had none of them on
// disk: the lane's own verify term — four DOCK seats born-RED→green — could not be RUN,
// while `run.css` and `useDockRun.ts` cited `G-DOCK-BUDGET`/`G-DOCK-REACH` by name as if
// they were live. Figures naming absent detectors is the exact class the register's own
// status vocabulary refuses ("an unwired gate is ABSENT, never GREEN"). Every assertion
// below was run against `git archive`d pre-wave bytes before it was run against the
// tree; the RED transcripts are banked in the unit RECORD §GATES.
//
// WHY MOSTLY SOURCE DETECTORS. jsdom has no layout: `clientWidth` is 0, no rule
// cascades, no scroll offset exists, and no `@property` registers. An invariant like
// "interior rests ≡ P/2 (mod P)" is a π obligation and is enqueued as one — asserting it
// here would produce a gate that greens on a page that never painted, which is worse
// than no gate. What IS decidable without a compositor is whether the DESIGN LAW is
// declared: the tokens registered, the grammar authored, the arithmetic and the geometry
// shipping together. The behavioural arms below use only DOM facts jsdom really has
// (attributes, focus, event dispatch, element identity).
// ─────────────────────────────────────────────────────────────────────────────

const DOCK = "src/components/dock";
const STYLES = `${DOCK}/styles`;

const read = (rel: string): string => readFileSync(join(process.cwd(), rel), "utf8");

/**
 * CSS with every comment removed. Every declaration detector below runs on this, never
 * on raw text — the dock band strikes retired code IN PLACE inside `~~…~~` comment
 * brackets (a house law), so a raw-text grep for `mask-image` or `max-inline-size` finds
 * the tombstone and reports the corpse as alive. A gate that cannot tell a strike from
 * a declaration would RED this wave for doing exactly what the wave was asked to do.
 */
function declarations(rel: string): string {
    return read(rel).replace(/\/\*[\s\S]*?\*\//g, "");
}

/**
 * Every `.css` partial in the dock band, as `{ file, declarations }`.
 *
 * [2026-08-25 · BK #47 W2-W9 CURE] THE WALK IS RECURSIVE, AND THAT IS THE WHOLE POINT.
 * ~~`readdirSync(STYLES)`~~ — a flat read listed 15 partials and silently omitted the
 * four under `styles/controls/` (`icon-button` · `tab-button` · `touch-floor` ·
 * `triggers`), because `controls` is a DIRECTORY entry and `.endsWith(".css")` drops it.
 * Every arm below that says "the whole band" was therefore quantifying over a SUBSET
 * while reading as if it quantified over the band — the worst failure mode a
 * band-wide detector has, since it greens by not looking. Mutation-proven, not
 * theorised: a keyframed `border-radius` planted in `controls/` survived the §5b
 * biconditional intact (M4), and five live `outline: none` declarations sat unseen
 * under the one-licensed-suppressor arm. Recursion is the fix; the arms did not change.
 */
function bandCss(): Array<{ file: string; css: string }> {
    return readdirSync(join(process.cwd(), STYLES), { recursive: true })
        .map((entry) => String(entry).split(sep).join("/"))
        .filter((name) => name.endsWith(".css"))
        .sort()
        .map((name) => ({ file: `${STYLES}/${name}`, css: declarations(`${STYLES}/${name}`) }));
}

/**
 * Every DECLARATION in the band matching `pred`, each resolved to its full nested
 * selector chain. `pred` must not carry `/g` — `RegExp.test` is stateful with it.
 *
 * [2026-08-29 · BK π-RERUN-R2] Parameterised. The walk was written for `outline: none`
 * and is now the band's one declaration detector; the ring-reserve arm's size census
 * needs exactly the same three properties (recursive, brace-aware, `&`-resolving), and a
 * second copy of it is a second thing to forget to fix. `outlineNoneSites` below is the
 * original caller, unchanged in what it returns.
 *
 * [2026-08-25 · BK #47 W2-W9 CURE] A BRACE WALK, BECAUSE THE REGEX SAW A SUBSET. The
 * previous detector was `/([^{}]*)\{[^{}]*outline:\s*none[^{}]*\}/` — `[^{}]*` cannot
 * cross a nested rule, so a declaration sitting in a block that ALSO contains `&`-nested
 * rules is invisible to it. That is not a corner case in this band: it hid
 * `.dock-icon-button` (icon-button.css:59) and `.dock-tab-button` (tab-button.css:51)
 * even after the walk went recursive, so the arm below would still have enumerated 4 of
 * 6 while reading as though it enumerated the band. Two independent blindnesses stacked
 * on one another — the directory and the nesting — is precisely how a detector greens on
 * a defect it was written to catch.
 *
 * This walk is brace-aware and `&`-resolving: it tracks the open-block stack, drops
 * at-rule frames (`@layer`, `@media`), and substitutes each `&` with its resolved
 * parent, so what it reports is the selector the CASCADE sees rather than the text the
 * author typed. It runs on `declarations()` output, so struck prose inside `~~…~~` is
 * already gone.
 */
function bandDeclSites(pred: RegExp): Array<{ file: string; chain: string; decl: string }> {
    const sites: Array<{ file: string; chain: string; decl: string }> = [];
    for (const { file, css } of bandCss()) {
        const stack: string[] = [];
        let buf = "";
        const flush = (): void => {
            if (pred.test(buf)) {
                const chain = stack
                    .filter((frame) => !frame.startsWith("@"))
                    .reduce(
                        (acc, frame) =>
                            acc && frame.includes("&")
                                ? frame.split("&").join(acc)
                                : acc
                                  ? `${acc} ${frame}`
                                  : frame,
                        "",
                    );
                sites.push({ file, chain, decl: buf.trim().replace(/\s+/g, " ") });
            }
            buf = "";
        };
        for (const ch of css) {
            if (ch === "{") {
                stack.push(buf.trim().replace(/\s+/g, " "));
                buf = "";
            } else if (ch === "}") {
                flush();
                stack.pop();
                buf = "";
            } else if (ch === ";") {
                flush();
            } else {
                buf += ch;
            }
        }
    }
    return sites;
}

/** Every `outline: none` declaration in the band, as `file: resolved chain`. */
function outlineNoneSites(): string[] {
    return bandDeclSites(/^\s*outline\s*:\s*none\s*$/).map(
        ({ file, chain }) => `${file}: ${chain}`,
    );
}

/** Members of an exported `interface` — one `name:` / `name?:` per line. */
function interfaceMembers(rel: string, name: string): string[] {
    const body = read(rel).match(new RegExp(`interface ${name} \\{([\\s\\S]*?)\\n\\}`))?.[1];
    if (body == null) throw new Error(`${name} not found in ${rel}`);
    return [...body.matchAll(/^\s{4}(\w+)\??:/gm)].map((m) => m[1]!);
}

// ═════════════════════════════════════════════════════════════════════════════
// G-DOCK-BUDGET
// ═════════════════════════════════════════════════════════════════════════════

describe("G-DOCK-BUDGET — the run is the sole flexible member, and the surface is named", () => {
    /**
     * BORN-RED at `ac471032^` (pre-W1): `DockProps` carried **14** members. The six
     * survivors are GF-DOCK §4's Keep list exactly; the eight struck (`overflow`,
     * `collapseDelay`, `search`, `position`, `size`, `layout`, `interaction`, and the
     * `alwaysExpanded`/`startCollapsed` pair folded into `collapse`) are its Delete list.
     */
    /**
     * [U/B7, proposed for 10.2.0] Three members join for the per-figure dock (atlas
     * R-FIGDOCK §3 G-1..G-3): `expandOn`, `anchor`, `collapsedLabel`, each defaulting to
     * the behaviour the six already had. The set is named, so a tenth member still fails.
     */
    it("DockProps is the six GF-DOCK members plus the three figure-dock members", () => {
        const props = interfaceMembers(`${DOCK}/composables/useDockShellProps.ts`, "DockProps");
        expect([...props].sort(), `DockProps: ${props.join(", ")}`).toEqual(
            [
                "fitContent",
                // A figure dock whose run never scrolls.
                "run",
                "backdropMode",
                "shape",
                "orientation",
                "collapse",
                "backgroundCanvas",
                "expandOn",
                "anchor",
                "collapsedLabel",
                // How long a pointer stays before the hover opens the dock.
                "hoverIntent",
            ].sort(),
        );
    });

    /**
     * THE BUDGET LAW ITSELF. Exactly one `flex: 1` declaration exists in the whole dock
     * band, and it lands on the run. This is the assertion GF-DOCK names the mutation
     * for: "any second `flex: 1` member → RED".
     *
     * BORN-RED at HEAD in the ABSENT direction, which is the more interesting RED: the
     * pre-lattice band declared `flex: 1` **zero** times. The run was the sole flexible
     * member by accident of `.dock-layers`' default, which is exactly why it absorbed
     * every chrome overrun down to `clientWidth: 0` on a 377px plate with nothing on
     * disk saying it should not. An unstated law cannot be violated and cannot be relied
     * on; stating it is the wave.
     */
    it("exactly one member flexes, and it is the run", () => {
        const flexed = bandCss().flatMap(({ file, css }) =>
            [...css.matchAll(/([^{}]+)\{[^{}]*?\bflex:\s*1\b[^{}]*\}/g)].map((m) => ({
                file,
                selector: m[1]!.trim().replace(/\s+/g, " "),
            })),
        );
        expect(flexed.map((f) => `${f.file} ${f.selector}`)).toHaveLength(1);
        expect(flexed[0]!.selector).toContain(".dock-layers");
    });

    /** Counted chrome is stated, not assumed — the other half of the same law. */
    it("the persistent regions are counted, never flexible", () => {
        const run = declarations(`${STYLES}/run.css`);
        expect(run).toMatch(/\.dock-persistent\s*\{[^{}]*flex:\s*0\s+0\s+auto/);
    });

    /**
     * THE CONSUMER CAP IS GONE. GF-DOCK's second stated mutation for this seat is
     * "restore the consumer cap → RED", and this is the arm that bites.
     *
     * BORN-RED at HEAD: `shell.css:179` declared `max-inline-size:
     * var(--dock-max-inline-size)` on the dock root. The cap was `overflow.css`'s
     * PRECONDITION — that file needed a box that could be too small for its content in
     * order for "does the row fit?" to have a false branch. At 393px `80vw` is 314px,
     * narrower than the measured 377px plate, so the cap clamped the dock below the
     * width the viewport offered and left chrome and lattice fighting over the
     * remainder. A root cap and a budget law cannot both hold.
     *
     * `--dock-max-block-size` is deliberately NOT covered: a column cap hands the
     * vertical run its scrollable extent, which is the lattice working.
     */
    it("no dock rule consumes the inline consumer cap", () => {
        const offenders = bandCss()
            .filter(({ css }) => /max-inline-size:[^;]*--dock-max-inline-size/.test(css))
            .map(({ file }) => file);
        expect(offenders).toEqual([]);
    });
});

// ═════════════════════════════════════════════════════════════════════════════
// G-DOCK-RUN — the lattice, the detent engine, and the cut cap
// ═════════════════════════════════════════════════════════════════════════════

describe("G-DOCK-RUN — the platform is the detent engine", () => {
    /**
     * The pitch pair is `@property`-REGISTERED, and registration is load-bearing rather
     * than tidy: a reader of either through `getComputedStyle` (a probe, a gate) gets an
     * unregistered custom property's literal author text
     * (`calc(var(--dock-seat) + var(--dock-run-gap))`) which `parseFloat` reads as NaN.
     * Registered, the same read resolves to a used length. The `<number>` on
     * `--dock-open-pitches` is what keeps `m` an integer count rather than a string.
     *
     * BORN-RED at HEAD: neither property existed.
     */
    it("the pitch pair is registered with resolvable syntax", () => {
        const index = read(`${STYLES}/index.css`);
        expect(index).toMatch(/@property --dock-pitch \{[^}]*syntax:\s*"<length>"/);
        expect(index).toMatch(/@property --dock-open-pitches \{[^}]*syntax:\s*"<number>"/);
    });

    /**
     * P IS DERIVED, NEVER A LITERAL. `2.75rem` is right at a 16px root and wrong at every
     * other one, and a consumer setting `font-size` on `html` is not exotic. Binding the
     * pitch to the painted seat makes it correct on every register the density cascade
     * can reach — fine, coarse, cockpit, a consumer `--dock-mobile-scale` — with no
     * re-derivation anywhere.
     */
    it("the pitch is seat + gap, computed", () => {
        expect(declarations(`${STYLES}/run.css`)).toMatch(
            /--dock-pitch:\s*calc\(\s*var\(--dock-seat\)\s*\+\s*var\(--dock-run-gap\)\s*\)/,
        );
    });

    /**
     * THE FIVE DECLARATIONS THAT REPLACE THE GESTURE ENGINE, on both axes. Together they
     * delete the flick projector, the detent table, the item census, the bias filter, the
     * rubber band and `useDockTouchGate`. All five measured supported in Chromium 149 and
     * real Safari 26.4.
     *
     * `mandatory`, not `proximity`, is the mutation GF-DOCK names: proximity lets a rest
     * land off-pitch, which voids the peek, the reach anchor and the modular law at once.
     *
     * BORN-RED at HEAD: `overflow.css` declared none of the five — `touch-action` was
     * `auto` universally, which is the one universally-true RED in the audit.
     */
    it.each([
        ["horizontal", "x", "scroll-padding-inline", "pan-x", "inline"],
        ["vertical", "y", "scroll-padding-block", "pan-y", "block"],
    ] as const)("the %s run is a snapped, contained, single-owner scroller", (_o, axis, pad, pan, side) => {
        const run = declarations(`${STYLES}/run.css`);
        expect(run).toContain(`scroll-snap-type: ${axis} mandatory`);
        // The run's reserve, the same at both ends, so it moves no centred rest. The half
        // pitch it once added held a seat off the edge while seats rested at the start;
        // under the centre it only shrank the snapport, and an open seat wider than the
        // rest of it counted as oversized, so a swipe could stop anywhere across it.
        expect(run).toMatch(new RegExp(`${pad}:\\s*var\\(--dock-run-reserve-${side}\\);`));
        expect(run).not.toMatch(new RegExp(`${pad}:\\s*calc\\(var\\(--dock-pitch\\)`));
        expect(run).toContain(`touch-action: ${pan}`);
        // Contained on the scroll axis only; the cross axis chains to the page, or a
        // wheel on that axis over the dock moves the page 0 px.
        expect(run).toContain(`overscroll-behavior-${axis}: contain`);
        expect(run).toContain(`overscroll-behavior-${axis === "x" ? "y" : "x"}: auto`);
        expect(run).not.toMatch(/overscroll-behavior:\s*contain/);
        // Every child but the run's mark is a seat, and a snap target that rests centred:
        // the current page sits in the middle of the strip with a seat peeking either side,
        // where `start` put it at the strip's edge (the owner, 2026-12-07).
        expect(run).toMatch(/\.dock-run > :not\(\.dock-run-mark\)\s*\{[^{}]*scroll-snap-align:\s*center/);
        // W-I.8 RU-224: start alignment only for an even whole-seat window, whose centred rest
        // would cut two seats.
        expect(run.match(/scroll-snap-align:\s*start/g) ?? []).toHaveLength(1);
        expect(run).toMatch(/\[data-run-window="even"\] > :not\(\.dock-run-mark\)\s*\{\s*scroll-snap-align:\s*start/);
    });

    /** `proximity` anywhere in the band is the de-quantisation mutation, spelled out. */
    it("no run snaps on proximity", () => {
        for (const { file, css } of bandCss()) {
            expect(css, file).not.toContain("proximity");
        }
    });

    /**
     * THE CUT CAP IS A NAMED, SCOPED TIMELINE — and the name is the whole mechanism.
     * `timeline-scope` on `.glass-dock` (already the common ancestor: zero new DOM),
     * `scroll-timeline` on the port, `animation-timeline` on the plate.
     *
     * The anonymous form is the mutation GF-DOCK names, and it is a REAL trap rather than
     * a style preference: `animation-timeline: scroll(self inline)` on the plate measured
     * 9999px INERT in both engines, because the plate is a `position: absolute` overlay
     * SIBLING of the port and scroll timelines resolve DOWN, never up.
     * `styles/scroll-driven.css:30-46` documents that trap already.
     */
    it("the cap rides a named scoped timeline, never an anonymous one", () => {
        const run = declarations(`${STYLES}/run.css`);
        expect(run).toMatch(/\.glass-dock\s*\{[^{}]*timeline-scope:\s*--dock-run/);
        expect(run).toMatch(/scroll-timeline:\s*--dock-run (inline|block)/);
        expect(run).toMatch(/animation-timeline:\s*--dock-run, --dock-run/);
        for (const { file, css } of bandCss()) {
            expect(css, `${file}: anonymous timeline on a sibling overlay is inert`).not.toMatch(
                /animation-timeline:\s*scroll\(/,
            );
        }
    });

    /**
     * BOTH ENDPOINTS ARRIVE THROUGH THE TOKEN PAIR, so retargeting a shape is a token
     * line and never a keyframe edit — and `from: 9999px`, which the half-box clamp pins
     * until t=0.9988 (measured: t=0.999 still reads 25.98px), appears nowhere.
     * `--dock-cap-rest` is a LENGTH on the stadium, half the plate's measured cross
     * extent (O-129 r1, O-123 OD-5): `50%` resolved per axis and painted an ellipse on
     * any plate wider than tall. A capsule dock's plate runs the same keyframes: the
     * leading arm may leave from the plate's own corner (`--_dock-cap-lead`), each arm
     * may be divided by its morph-axis scale (`--_dock-cap-m`) and the trailing arm
     * multiplied by its seam (`--_dock-cap-seam`); on any other plate they are the rest
     * corner, 1 and 1.
     */
    // W-I.8 R-1 (RU-13), restated: the cut cap's writes to the plate are deleted, so no
    // cap keyframes exist and the plate carries no scroll-timeline animation.
    it("the cap keyframes only through the rest/cut token pair", () => {
        const run = read(`${STYLES}/run.css`);
        const frames = [...run.matchAll(/@keyframes gl-dock-cap-[\w-]+ \{([\s\S]*?)\n\}/g)];
        expect(frames).toHaveLength(0);
        expect(declarations(`${STYLES}/run.css`)).not.toMatch(/\.dock-plate\s*\{[^}]*animation-timeline/);
        const decls = declarations(`${STYLES}/run.css`);
        expect(decls).toMatch(/--dock-cap-rest:\s*min\(var\(--radius-dock\), calc\(var\(--dock-cross\) \/ 2\)\)/);
        expect(decls).not.toMatch(/--dock-cap-rest:\s*[\d.]+%/);
        // Declarations only: `from: 9999px` is NAMED in the docblock as the rejected
        // alternative, and a detector that cannot tell a rejection from a declaration
        // would RED the file for explaining itself.
        // W-I.8 R-1 (RU-13), restated: the cap is off the plate, so the law is that no
        // keyframe carries a corner; a pill's rest corner of 9999px (its used value is half
        // its cross extent at any height) is a rest, not a keyframe.
        expect(decls).not.toMatch(/(from|to|\d+%)\s*\{[^}]*9999px/);
    });

    /**
     * BOTH EDGE FADES ARE GONE, and nothing re-declares one. They died on their own
     * measurements — 0/255 over 40px (not received as a cue) while erasing an active edge
     * item to visFrac 0.24 (a real legibility cost). The struck prose that records them
     * is invisible here by construction: this reads declarations only.
     *
     * BORN-RED at HEAD: `overflow.css` and `shell.css` both declared a `mask-image` edge.
     */
    it("no edge fade survives on either axis", () => {
        const offenders = bandCss()
            .filter(({ css }) => /(-webkit-)?mask-image:/.test(css))
            .map(({ file }) => file);
        expect(offenders).toEqual([]);
    });

    /** The three deleted owners stay deleted — no live reference outside struck prose. */
    it.each(["useDockTouchGate", "useDockOverflowFit", "data-dock-overflow"])(
        "%s has no live reference in the dock band",
        (name) => {
            const live = readdirSync(join(process.cwd(), `${DOCK}/composables`))
                .concat(readdirSync(join(process.cwd(), DOCK)))
                .filter((f) => /\.(ts|vue)$/.test(f));
            expect(live).not.toContain(`${name}.ts`);
            for (const { file, css } of bandCss()) {
                expect(css, file).not.toContain(name);
            }
        },
    );
});

// ═════════════════════════════════════════════════════════════════════════════
// G-DOCK-REACH
// ═════════════════════════════════════════════════════════════════════════════

describe("G-DOCK-REACH — the anchor is the seat's centred snap position", () => {
    /**
     * The open seat is `m·P − gap` wide by declaration, so every seat after it sits
     * `(m−1)·P` further along the run.
     */
    /*
     * W-I.8 RU-28, restated (a behaviour change listed for the owner in MEASURE-5): every
     * seat of a run is one seat wide, the current one included, so no rule reads
     * `--dock-open-seat`. The two tokens stay declared and unread through 11.2.0.
     */
    it("every seat is one seat wide; the open seat's tokens stay declared and unread", () => {
        const css = declarations(`${STYLES}/run.css`);
        expect(css).not.toMatch(/(inline|block)-size:\s*var\(--dock-open-seat\)/);
        expect(css).toMatch(
            /--dock-open-seat:\s*calc\(\s*var\(--dock-open-pitches\) \* var\(--dock-pitch\) - var\(--dock-run-gap\)\s*\)/,
        );
    });

    /**
     * The anchor is where the platform's snap puts the seat: centred in the port. It was
     * the seat's start less the run's `scroll-padding` start, which rested the current
     * page at the strip's edge; the owner asked for it in the middle (2026-12-07). The
     * centre is read from the seat's and the port's boxes on the scroll axis, divided by
     * the run's own scale (a morph, a host's zoom), so a seat still widening in the
     * exchange is read where it stands and a press's scale about the seat's centre moves
     * nothing. It clamps to the run's range, which runs to −max right to left. Occlusion
     * still reads the layout box: a seat's hover scale is not reach.
     */
    it("the anchor centres the seat in the port, and the occlusion reads its layout box", () => {
        const js = read(`${DOCK}/composables/useDockRun.ts`);
        const centre = /function centreFor[\s\S]*?\n {4}\}/.exec(js)?.[0] ?? "";
        expect(centre).toMatch(/box\.left \+ box\.width \/ 2 - \(port\.left \+ port\.width \/ 2\)/);
        expect(centre).toMatch(/box\.top \+ box\.height \/ 2 - \(port\.top \+ port\.height \/ 2\)/);
        expect(centre).toMatch(/rtl \? \[-max, 0\] : \[0, max\]/);
        expect(js).not.toMatch(/scrollPaddingInlineStart/);
        const occluded = /function occluded[\s\S]*?\n {4}\}/.exec(js)?.[0] ?? "";
        expect(occluded).toMatch(/extentOf\(run, seat\)/);
        expect(occluded).not.toMatch(/getBoundingClientRect/);
        expect(js).toMatch(/el\.offsetLeft/);
        expect(js).toMatch(/seat\.offsetWidth/);
    });

    /**
     * THE RUN TAKES NO ROOM AT ITS ENDS (the owner, 2026-12-07). Room at each end let the
     * first and the last seat rest centred, and at rest it showed as empty plate beside an
     * end seat: the blank he saw. The engine clamps a centred snap position to the scroll
     * range, and `centreFor` clamps the same way, so a seat near an end rests with the run
     * flush there, the end seat whole beside the reserve. The reserve boxes and the vertical
     * padding stay the reserve, and the measure reads no shortest seat and no end rest.
     * The run's clip's range starts at its terminal, so at a flush end it is off: it cuts
     * only where more seats lie beyond (the plate's cut cap is deleted, RU-13).
     */
    it("a scrolling run takes no room at its ends, and each cut cap starts at its terminal", () => {
        const run = declarations(`${STYLES}/run.css`);
        expect(run).toMatch(
            /\.dock-run:has\(> :not\(\.dock-run-mark\)\)::after\s*\{\s*content: "";\s*flex: 0 var\(--dock-run-yield\) auto;\s*inline-size:\s*var\(--dock-run-reserve-inline\);/,
        );
        expect(run).not.toMatch(/inline-size:\s*calc\(50%/);
        expect(run).not.toMatch(/--_dock-run-(seat|lead|trail)/);
        const ranges = run.match(
            /animation-range:\s*0 var\(--dock-pitch\),\s*calc\(100% - var\(--dock-pitch\)\) 100%;/g,
        );
        // W-I.8 RU-13: the run's clip alone; the plate's cut cap is deleted.
        expect(ranges?.length).toBe(1);
    });

    /** `touch-action: auto` on the run gives the gesture back to the document. */
    it("the run never returns the gesture to the page", () => {
        for (const { file, css } of bandCss()) {
            expect(css, file).not.toMatch(/touch-action:\s*auto/);
        }
    });

    /**
     * ROVING TABINDEX — a real DOM fact jsdom can hold, and the total RED this replaces:
     * every focusable seat carried `tabIndex 0` across all five docks (13/13, 9/9, 7/7,
     * 5/5, 15/15) while `keydown` was bound 0/0. Tabbing a route dock cost one stop per
     * destination and arrow keys did nothing — neither the toolbar pattern nor any other.
     * The seats are declared (`data-glass-dock-seat`, 10.1.2): the run roves nothing else.
     */
    function dockWithSeats(current = -1) {
        return mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: {
                default: [0, 1, 2, 3]
                    .map(
                        (i) =>
                            `<button data-glass-dock-seat data-seat="${i}"${i === current ? ' aria-current="page"' : ""}>s${i}</button>`,
                    )
                    .join(""),
            },
            attachTo: document.body,
        });
    }

    it("exactly one seat holds the tab stop", async () => {
        const w = dockWithSeats();
        await nextTick();
        const tabbable = w.findAll("[data-seat]").filter((s) => s.attributes("tabindex") === "0");
        expect(tabbable).toHaveLength(1);
        expect(tabbable[0]!.attributes("data-seat")).toBe("0");
        w.unmount();
    });

    /**
     * …and the stop FOLLOWS the open seat. Returning to a dock should put focus where you
     * are, not where the list begins. This is also the arm that proves `openIndexOf` and
     * the `[aria-current]` selector in `run.css` read the same predicate — two owners of
     * "which seat is open" that can disagree is the class this rewrite exists to delete.
     */
    it("the tab stop follows aria-current", async () => {
        const w = dockWithSeats(2);
        await nextTick();
        const tabbable = w.findAll("[data-seat]").filter((s) => s.attributes("tabindex") === "0");
        expect(tabbable).toHaveLength(1);
        expect(tabbable[0]!.attributes("data-seat")).toBe("2");
        w.unmount();
    });

    /**
     * The open seat is read from the state the tree declares, with no box read: a current
     * element inside an inactive face of its seat (an `inert` layer) is not the seat's, and
     * one a page hides with its own CSS is still the seat's tab stop, as in 11.2.2. The
     * centring keeps 11.2.2's rendered test (`currentSeatOf`).
     */
    it("the tab stop reads the declared state, not a box", async () => {
        // A browser gives an element hidden by `display: none` no client rects.
        const real = Element.prototype.getClientRects;
        const rects = vi.spyOn(Element.prototype, "getClientRects").mockImplementation(function (this: Element) {
            return (this as HTMLElement).style?.display === "none" ? ([] as unknown as DOMRectList) : real.call(this);
        });
        const w = mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: {
                default: [
                    '<div data-glass-dock-seat data-seat="0"><span inert><a aria-current="page">old</a></span><a>s0</a></div>',
                    '<div data-glass-dock-seat data-seat="1"><a aria-current="page" style="display: none">s1</a></div>',
                    '<button data-glass-dock-seat data-seat="2">s2</button>',
                ].join(""),
            },
            attachTo: document.body,
        });
        await nextTick();
        const tabbable = w.findAll("[data-seat]").filter((s) => s.attributes("tabindex") === "0");
        expect(tabbable.map((s) => s.attributes("data-seat"))).toEqual(["1"]);
        w.find('[data-seat="2"]').element.setAttribute("aria-current", "page");
        w.find('[data-seat="1"] a').element.removeAttribute("aria-current");
        await nextTick();
        await nextTick();
        expect(w.findAll("[data-seat]").filter((s) => s.attributes("tabindex") === "0").map((s) => s.attributes("data-seat"))).toEqual(["2"]);
        rects.mockRestore();
        w.unmount();
    });

    /**
     * ARROW TRAVEL, AND NO WRAP. A toolbar's ends are real: wrapping a route dock sends
     * the user from the last destination to the first on one keypress with no cue that it
     * happened, and the lattice's terminals are exactly where the cap teaches
     * "flush = completeness".
     */
    it("arrows travel, Home/End jump, and the ends hold", async () => {
        const w = dockWithSeats();
        await nextTick();
        const seats = w.findAll("[data-seat]");
        const press = async (from: number, key: string) => {
            await seats[from]!.trigger("keydown", { key });
            await nextTick();
            return document.activeElement?.getAttribute("data-seat");
        };
        expect(await press(0, "ArrowRight")).toBe("1");
        expect(await press(1, "End")).toBe("3");
        expect(await press(3, "ArrowLeft")).toBe("2");
        expect(await press(2, "Home")).toBe("0");
        // The terminals refuse rather than wrap.
        expect(await press(0, "ArrowLeft")).toBe("0");
        w.unmount();
    });

    /** A seat the host makes `inert` takes no focus: the arrows pass over it, Home and End stop
     *  at the seats around it, and it holds no Tab stop until it is live again. Plant: with
     *  the `inert` test out of `declaredSeatsOf`, the arrow asks the inert seat for focus and
     *  the focus is lost (null for "2"). */
    it("the arrows pass over an inert seat, and it holds no stop", async () => {
        const w = dockWithSeats(1);
        await nextTick();
        const seats = w.findAll("[data-seat]");
        const stop = () => seats.filter((s) => s.attributes("tabindex") === "0" && s.attributes("inert") === undefined).map((s) => s.attributes("data-seat"));
        const press = async (from: number, key: string) => {
            const e = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
            seats[from]!.element.dispatchEvent(e);
            await nextTick();
            return document.activeElement?.getAttribute("data-seat");
        };
        expect(stop()).toEqual(["1"]);
        for (const i of [1, 3]) seats[i]!.element.setAttribute("inert", "");
        await nextTick();
        expect(stop()).toEqual(["0"]);
        expect(await press(0, "ArrowRight")).toBe("2");
        expect(await press(2, "ArrowLeft")).toBe("0");
        expect(await press(0, "End")).toBe("2");
        for (const i of [1, 3]) seats[i]!.element.removeAttribute("inert");
        await nextTick();
        expect(await press(2, "ArrowRight")).toBe("3");
        expect(await press(3, "ArrowLeft")).toBe("2");
        expect(await press(2, "ArrowLeft")).toBe("1");
        expect(seats.filter((s) => s.attributes("tabindex") === "0")).toHaveLength(1);
        w.unmount();
    });

    /** A vertical dock takes the other arrow pair, or its tab order reads across the wrong axis. */
    it("a vertical dock answers the block-axis arrows", async () => {
        const w = mount(GlassDock, {
            props: { collapse: "open" as const, orientation: "vertical" as const },
            slots: {
                default: `<button data-glass-dock-seat data-seat="0">a</button><button data-glass-dock-seat data-seat="1">b</button>`,
            },
            attachTo: document.body,
        });
        await nextTick();
        await w.findAll("[data-seat]")[0]!.trigger("keydown", { key: "ArrowDown" });
        await nextTick();
        expect(document.activeElement?.getAttribute("data-seat")).toBe("1");
        w.unmount();
    });

    /** The live region exists and is a region — reach announces through it or silently. */
    it("reach has a live region to announce through", () => {
        const status = mount(GlassDock).get(".dock-run-status");
        expect(status.attributes("role")).toBe("status");
        expect(status.attributes("aria-live")).toBe("polite");
        // Outside the run: every direct child of the run is a snap target, and a
        // zero-width announcement node inside it would be one the user can land on.
        expect(status.element.closest(".dock-run")).toBeNull();
    });
});

// ═════════════════════════════════════════════════════════════════════════════
// G-DOCK-MORPH — including the falsifier the pre-measure guard shipped without
// ═════════════════════════════════════════════════════════════════════════════

describe("G-DOCK-MORPH — a morph never starts against an unmeasured target", () => {
    /**
     * THE FALSIFIER. GF-DOCK calls the defect this guards "the largest motion defect in
     * the component" and it shipped, in the cure's first draft, with no test that could
     * tell the cure from the defect: reverting the guard survived 29/29 of the dock's
     * existing motion seats. This is the assertion whose absence let that stand.
     *
     * THE MECHANISM, reproduced exactly. On a collapsed→expanded flip the `watch` fires in
     * the same tick the ref changes: `expanded.value` is already `true` while the root is
     * still laid out at its COLLAPSED span. An unconditional capture reads that collapsed
     * number and stores it as `expandedPx` — the expanded ENDPOINT seeded with the
     * collapsed box. The morph then arms against it, runs to the wrong target, holds there
     * while the spring settles, and snaps to the real span the moment the ResizeObserver
     * delivers an honest measurement: 186 of 311, ~350ms of hold, then +125px in one frame
     * at t≈657.
     *
     * THE BITE, since 10.1.2 (O-101a). There is no posture ref and no flip capture: the
     * measure reads the posture from the DOM (the full pane's `.is-active`) and reads an
     * endpoint from the root laid out with that endpoint's pane in flow. Below, the DOM
     * is collapsed and the root stays at its collapsed span unless the full pane is put
     * in flow. Read the expanded endpoint off the root as it stands, without placing the
     * full pane, and it publishes 64px, identical to `--dock-collapsed-px`: a dock whose
     * expand travels nowhere and then jumps.
     */
    /*
     * W-I.8 R-1 (RU-22 (a)): restated to the carrier. `dockMorphMeasure` and its expanded
     * endpoint are deleted with the wave; the carrier keeps no endpoint at all. It reads
     * the new layout once, after the posture class has changed (the post-flush watch),
     * from the root laid out in that posture, so the target can never be the collapsed
     * box. The in-engine half is release-10-1-2's O-101 and O-101a, restated to the root's
     * layout in the expanded posture.
     */
    it("the expanded endpoint is never read from the collapsed box", () => {
        const sfc = read(`${DOCK}/GlassDock.vue`);
        expect(sfc, "the posture is read after the class changes").toMatch(
            /watch\(visualExpanded, \(\) => body\.sync\("posture"\), \{ flush: "post" \}\)/,
        );
        const body = read(`${DOCK}/composables/useDockBody.ts`);
        // W-I.8 RU-35: the expanded extent is an output again, written from `next`, the layout
        // this sync read after the class changed, in the posture the dock is in; never read.
        expect(body, "the output is written from the layout just read").toMatch(/writeOutputs\(el, next, posture\)/);
        expect(body).toMatch(/put\(posture \? "--dock-expanded-px" : "--dock-collapsed-px"/);
        expect(body, "no endpoint is read back for a later travel").not.toMatch(/getPropertyValue\("--dock-(expanded|collapsed)-px"\)/);
    });

    /** The source half: the posture is the DOM's at the read, and no flip is captured. */
    it("the measure reads the posture from the DOM and chrome only at rest", () => {
        const body = read(`${DOCK}/composables/useDockBody.ts`);
        // W-I.8 RU-29, restated: the fit is read from one layout and written, and the root's new
        // layout is read after it, in sync. RU-54: the fit is decided once per room inside fitRun.
        // W-I.8 RU-91: the curve inset and its second read without it are gone.
        expect(body).toMatch(/const plan = run \? fitRun\(el, run, open\) : null;/);
        expect(body).not.toMatch(/--dock-curve-inset|fitCurve/);
        // MEASURE-7 (RU-53): the hold build's `dock:rect` mark names the root's read; it writes nothing.
        expect(body).toMatch(/performance\.mark\("dock:reread"[\s\S]*?\}\s*(?:\/\/[^\n]*\n\s*)?(?:if \(POSE\) performance\.mark\("dock:rect"\);\s*)?const next = rectOf\(el\);/);
        expect(body).not.toMatch(/watch\(expanded/);
    });

    /**
     * THE HOVER PRE-SCALE STAYS STRUCK. It ran 56→61.6 and then snapped un-tweened 54ms
     * before the expand — a motion that contradicts the one it precedes. GF-DOCK names
     * reinstating it as this seat's second mutation.
     *
     * BORN-RED at HEAD: live in `morph.css`, guarded `:not([data-morphing])`, which is
     * what made it snap rather than tween — the rule stopped matching the instant the
     * morph began.
     */
    it("no collapsed hover pre-scale precedes the morph", () => {
        for (const { file, css } of bandCss()) {
            expect(css, file).not.toMatch(/--dock-collapsed-hover-scale\s*\)/);
        }
    });
});

// ═════════════════════════════════════════════════════════════════════════════
// G-DOCK-MATERIAL / PROPORTION — the W8 and W9 arms that landed in-fence
// ═════════════════════════════════════════════════════════════════════════════

describe("G-DOCK-MATERIAL — the focus ring composes instead of competing", () => {
    /**
     * BORN-RED at HEAD: `index.css` declared `box-shadow: var(--dock-ring); outline:
     * none` on the four control families. One property was carrying two independent
     * facts — the focus ring AND every control's hover/press/selected elevation — so
     * whichever rule won the cascade erased the other. The file's own comment documented
     * the workaround (keep class specificity, "NOT `:where()`, which would … let a
     * per-control :hover box-shadow override the focus ring"), which is the defect
     * describing itself: a specificity ladder holding up a keyboard user's focus ring
     * until the next control ships a more specific hover.
     *
     * `outline` is a different property, so it composes with any elevation; it is what
     * forced-colors mode honours (a box-shadow ring vanishes there entirely — total loss
     * of focus visibility, not degraded); and `outline-offset` seats it outside the box.
     */
    it("the ring is an outline, and every outline: none in the band is licensed", () => {
        const idx = declarations(`${STYLES}/index.css`);
        expect(idx).toMatch(/:focus-visible[^{}]*\{[^{}]*outline:\s*var\(--dock-ring-width\)/);
        expect(idx).toMatch(/outline-offset:\s*var\(--dock-ring-offset\)/);

        // The recursion this arm's truth depends on. If `bandCss()` ever goes flat again,
        // the four `controls/` partials leave the band and this whole arm starts greening
        // on a subset — the exact failure it was cured of. Assert coverage, not trust.
        expect(bandCss().filter(({ file }) => file.includes("/controls/")).length).toBe(4);

        // The whole band: an `outline: none` is the mutation that silently restores the
        // old collision by deleting the channel the ring now rides. SIX are licensed and
        // each is licensed for a STATED reason; anything else RED.
        //
        // TWO GROUNDS license a suppressor, and every entry below is tagged with the one
        // it stands on. Document order — this is a census, so it reads in the order a
        // reader opening the files would meet them.
        //
        // [SHADOWED] The control's BASE rule zeroes the UA outline at (0,1,0); the ring
        //   rule (index.css:271-277) re-declares it at (0,2,0) on the same element for
        //   `:focus-visible`. (0,2,0) > (0,1,0), so the ring wins wherever it applies and
        //   the reset only ever governs the non-focus-visible states — which is its job:
        //   suppress the UA ring on mouse/programmatic focus, where the design shows
        //   nothing. `.dock-select-trigger` and `.dock-dropdown-trigger` are named in the
        //   ring rule directly. `.dock-trigger` is NOT, and does not need to be: no
        //   element ever wears it alone. `DockTrigger.vue:42-49` builds the class list
        //   unconditionally as `dock-trigger` + (`dock-select-trigger` when
        //   `for="select"`, else `dock-dropdown-trigger`), so every `.dock-trigger`
        //   element carries a ringed companion BY CONSTRUCTION.
        //
        // [DISJOINT] Stronger than shadowing, and independent of specificity:
        //   `:not(:focus-visible)` makes the rule's match set provably disjoint from the
        //   ring's `:focus-visible` match set, so it cannot suppress the ring in any
        //   state at any weight. (The DEAD `box-shadow: none` halves that sat beside
        //   these two were a separate defect and were struck — see the source files.)
        //
        // [YIELD] The one suppressor that suppresses the ring ON PURPOSE, for a control
        //   hosting consumer indicator content; it names its own subject (arm below).
        expect(outlineNoneSites()).toEqual([
            /* SHADOWED */ `${STYLES}/controls/icon-button.css: .dock-icon-button`,
            /* DISJOINT */ `${STYLES}/controls/icon-button.css: .dock-icon-button:focus:not(:focus-visible)`,
            /* SHADOWED */ `${STYLES}/controls/tab-button.css: .dock-tab-button`,
            /* SHADOWED */ `${STYLES}/controls/triggers.css: .dock-trigger, .dock-select-trigger, .dock-dropdown-trigger`,
            /* DISJOINT */ `${STYLES}/controls/triggers.css: .dock-trigger:focus:not(:focus-visible), .dock-select-trigger:focus:not(:focus-visible), .dock-dropdown-trigger:focus:not(:focus-visible)`,
            /* YIELD    */ `${STYLES}/index.css: .glass-dock [data-ring-yield]:focus-visible`,
        ]);
    });

    /**
     * THE RESERVE MUST GROW THE BOX, AND ONLY `content-box` LETS IT.
     *
     * [2026-08-29 · BK π-RERUN-R2 · owner #47 W8 + W3] BORN-RED at `dfe6971f`: the
     * reserve shipped as `padding` + negative `margin` on the cross axis with NO
     * statement of the box model, and the re-capture measured it going backwards on the
     * two runs whose cross size is authored elsewhere — the sidebar run's margin box
     * SHRANK `40 → 32` (`content 32`, `scrollW 48`, `crossOverflow +8`) and the port cut
     * 4px off the SEAT, and horizontal `i=5` lost 8px of dock height (`56 → 48`). A
     * padding reserve inside a border box someone else has fixed eats the content box.
     *
     * WHAT THIS ARM PROVES AND WHAT IT CANNOT. The COLLISION is static text and is
     * proven here: which rules author a size on the run element, on which axis, and
     * whether the reserve states the box model that survives them. The GEOMETRY — that
     * the padding box actually grows, that `crossOverflow` reads 0, that both arcs of the
     * ring paint — is layout, which jsdom does not do; it is π's half, enqueued as
     * π-RERUN2-R2. Neither half is claimed for the other.
     */
    it("the ring reserve is stated in the box model that lets it exist", () => {
        const run = declarations(`${STYLES}/run.css`);

        // 1. THE BOX MODEL RIDES THE SAME SUBJECT AS THE RESERVE. Not `run.css` somewhere
        //    — the one rule that declares the pair. A `box-sizing` that drifted onto a
        //    different selector would leave the reserve exactly as defeated as it was.
        const reserveRules = [...run.matchAll(/\.glass-dock :where\(\.dock-layers\) > \.dock-run \{([^{}]*)\}/g)]
            .map((m) => m[1]!)
            .filter((body) =>
                /padding:\s*var\(--dock-run-reserve-block\) var\(--dock-run-reserve-inline\)/.test(body),
            );
        expect(reserveRules.length).toBe(1);
        expect(reserveRules[0]).toMatch(/box-sizing:\s*content-box/);
        expect(reserveRules[0]).toMatch(
            /margin:\s*calc\(-1 \* var\(--dock-run-reserve-block\)\) calc\(-1 \* var\(--dock-run-reserve-inline\)\)/,
        );
        // The reserve is the ring a focused seat paints past its layout box, rounded up
        // to a whole pixel. No seat scales on hover, so nothing else is in it: no scroll
        // step rides the reserve.
        for (const side of ["inline", "block"]) {
            expect(run).toMatch(
                new RegExp(
                    `--dock-run-reserve-${side}:\\s*round\\(\\s*up,\\s*var\\(--dock-ring-reserve\\),\\s*1px\\s*\\)`,
                ),
            );
        }
        expect(run).not.toMatch(/--dock-run-step-/);

        // 2. ONE OWNER. The vertical rotation swaps the AXIS, not the box model; a
        //    restatement there is the two-owners defect the R1 cure struck in
        //    `shell-regions.css`, and a `border-box` restatement anywhere in the band
        //    silently restores the defect this arm exists for.
        expect(
            bandDeclSites(/^\s*box-sizing\s*:/).map(
                ({ file, chain, decl }) => `${file}: ${chain} { ${decl} }`,
            ),
        ).toEqual([`${STYLES}/run.css: .glass-dock :where(.dock-layers) > .dock-run { box-sizing: content-box }`]);

        // 3. THE CENSUS THE BOX MODEL ANSWERS TO — every size declaration in the band
        //    whose subject is the run's own element (`dock-layer dock-layer--full
        //    dock-run`, GlassDock.vue:464). Two are PINS, and both land on a cross axis
        //    the reserve pads; three are FLOORS at zero, which release rather than fix.
        //    A sixth row arriving is a new size authority on this element, and whoever
        //    adds it has to say what it does to the reserve.
        const sized = bandDeclSites(/^\s*(min-|max-)?(width|height|inline-size|block-size)\s*:/)
            .filter(({ chain }) =>
                /\.dock-run(?![-\w])|\.dock-layer--full(?![-\w])|\.dock-layer(?![-\w])/.test(
                    chain.split(/\s+/).pop() ?? "",
                ),
            )
            .map(({ file, chain, decl }) => `${file}: ${chain} { ${decl} }`);
        expect(sized).toEqual([
            /* PIN   · a horizontal run's cross (block) axis */
            `${STYLES}/layers.css: .glass-dock:not(.vertical) .dock-layer { min-height: var(--dock-layer-height, 2.5rem) }`,
            /* PIN   · the vertical run's cross (inline) axis */
            `${STYLES}/layers.css: .glass-dock.expanded:not(.fit-content) .dock-layer--full { width: 100% }`,
            /* FLOOR · releases the flex/grid min-content floor on the scroll axis */
            `${STYLES}/run.css: .glass-dock :where(.dock-layers) > .dock-run { min-inline-size: 0 }`,
            /* CAP   · W-I.8 RU-27's whole-seat window, on the scroll axis. It caps the CONTENT
                       box (the run is content-box), so the leading reserve stays in the padding
                       and the trailing one is inside the cap: the ring keeps its room. */
            `${STYLES}/run.css: .glass-dock.expanded:not(.vertical) :where(.dock-layers) > .dock-run[data-run-whole] { inline-size: var(--_dock-run-window) }`,
            /* FLOOR · the same release, rotated */
            `${STYLES}/run.css: .glass-dock.vertical :where(.dock-layers) > .dock-run { min-block-size: 0 }`,
            /* FLOOR · vertical layer stack */
            `${STYLES}/shell-regions.css: .glass-dock.vertical .dock-layer { min-width: 0 }`,
        ]);
    });

    /**
     * THE YIELD MUST NAME THE PROPERTY THE RING IS ON. When the ring moved to `outline`,
     * a yield still written as `box-shadow: none` would have suppressed nothing while
     * still deleting whatever elevation the control carried — a silent double miss.
     */
    it("the ring yield suppresses the ring that actually exists", () => {
        expect(declarations(`${STYLES}/index.css`)).toMatch(
            /\[data-ring-yield\]:focus-visible \{\s*outline:\s*none;\s*\}/,
        );
    });

    /**
     * THE CORNER HAS ONE ANIMATED OWNER, AND IT IS THE CUT CAP.
     *
     * BORN-RED at HEAD: `shape.css` LERPed `.glass-dock`'s `border-radius` between a
     * `--dock-shape-from`/`--dock-shape-to` pair on `--dock-expand-t`, and resolved a
     * `clip-path` from a `--dock-shape-clip-*` pair across two `[data-morphing]` forks.
     * Measured, the four tokens had ZERO setters: their only declarations in the repo
     * were density.css's own, assigning exactly the fallbacks the rules already read.
     * So the corner arithmetic was `r + (r − r)·t` — the identity at every t — and every
     * clip branch resolved `none`, the property's initial value.
     *
     * That is worse than dead code: it is a live-looking SECOND CLAIMANT on the dock's
     * corner, indistinguishable from a working parameter until someone sets a token and
     * discovers the design. W5's cut cap is the real animated corner (`.dock-plate`,
     * run.css, two rungs down the series on the edge that still hides content), and it
     * can only mean "there is more that way" if nothing else is moving a radius.
     *
     * The arm is a BICONDITIONAL over the band, the same shape as the pairing law: the
     * shell's resting corner is STATIC, and the ONLY `border-*radius` under an
     * `animation`/`@keyframes` in the whole band is the cap's. Re-introduce either half
     * — a token-driven lerp on the shell, or a second animated radius anywhere — and it
     * REDs.
     */
    it("the shell's corner is static and the cut cap is the band's only animated radius", () => {
        // 1. The four struck tokens are gone from every DECLARATION in the band. The
        //    strike prose naming them survives in `~~…~~` brackets, which `declarations`
        //    strips — a detector that could not tell those apart would RED the wave for
        //    doing exactly what the wave was asked to do.
        const resurrected = bandCss().filter(({ css }) => /--dock-shape-/.test(css));
        expect(resurrected.map(({ file }) => file)).toEqual([]);

        // 2. The shell's resting corner is one static token read, not a calc(). W-I.8 RU-91:
        //    the token is the rest corner, `--dock-cap-rest`, for every shape (run.css).
        expect(declarations(`${STYLES}/shape.css`)).toMatch(
            /\.glass-dock \{\s*border-radius:\s*var\(--dock-cap-rest\);\s*\}/,
        );

        // 3. The band's ONLY keyframed radii are the run's clip, square at a flush end and
        //    the plate's rest corner elsewhere.
        const keyframed = bandCss()
            .flatMap(({ file, css }) =>
                [...css.matchAll(/@keyframes\s+([\w-]+)\s*\{[\s\S]*?\n\}/g)].map((m) => ({
                    file,
                    name: m[1]!,
                    body: m[0],
                })),
            )
            .filter(({ body }) => /border-[\w-]*radius/.test(body));
        // W-I.8 R-1 (RU-13), restated: the plate's cap is struck; the run's clip stays.
        expect(keyframed.map(({ name }) => name).sort()).toEqual([
            "gl-dock-clip-block-end",
            "gl-dock-clip-block-start",
            "gl-dock-clip-inline-end",
            "gl-dock-clip-inline-start",
        ]);
        // The run's clip reads the cap's own endpoints and the cap's own timeline.
        const run = declarations(`${STYLES}/run.css`);
        expect(run).toMatch(/--dock-run-corner-rest:\s*max\(0px, var\(--dock-cap-rest\) - var\(--dock-run-inset\)\)/);
        // W-I.8 RU-126 (`:849`, MEASURE-10 H2's cause): the clip holds the rest corner mid-run;
        // no keyframe reads a cut corner.
        expect(run).not.toMatch(/--dock-run-corner-cut|--dock-cap-cut/);
        expect(run).toMatch(
            /\.glass-dock :where\(\.dock-layers\) > \.dock-run\.is-active \{[^{}]*animation-timeline:\s*--dock-run, --dock-run;/,
        );
        expect(new Set(keyframed.map(({ file }) => file))).toEqual(new Set([`${STYLES}/run.css`]));
    });
});

describe("G-DOCK-PROPORTION — the run's gap is the run's own", () => {
    /**
     * THE SEAM, USED ONCE. W3 declared `--dock-run-gap` as a second name for a number
     * that was identical to `--dock-layer-gap` at the time; W9 is what the second name
     * was for. The family's gap spaces the persistent regions, the layer group, the
     * switcher and the stack — retuning IT to hit the lattice's proportion would move
     * all four to serve a number only the run's pitch cares about.
     *
     * The arm asserts the divergence is REAL (the run does not simply re-alias the
     * family token), because a re-alias would silently re-couple them on the next retune.
     */
    it("the run's gap is authored, not aliased to the family gap", () => {
        const run = declarations(`${STYLES}/run.css`);
        const gap = run.match(/--dock-run-gap:\s*([^;]+);/)![1]!.trim();
        expect(gap).not.toContain("--dock-layer-gap");
        expect(gap).toBe("0.5rem");
        // …and the value the run PAINTS is the same token P is computed from, so the
        // painted spacing and the lattice arithmetic cannot come apart.
        expect(run).toMatch(/\.dock-run \{[\s\S]*?gap:\s*var\(--dock-run-gap\)/);
    });
});

// ═════════════════════════════════════════════════════════════════════════════
// G-DOCK-STATE
// ═════════════════════════════════════════════════════════════════════════════

describe("G-DOCK-STATE — one selected seat, carried on at least two channels", () => {
    /**
     * ≥2 CARRIERS, ONE GEOMETRIC. Selection today is a 1.032:1 fill ratio — a single
     * channel, weaker than the container edge at 1.128:1, i.e. the dock's own border
     * out-signals its selected destination. The geometric carrier is the open seat's
     * width: `m·P − gap` against a closed seat's one pitch.
     *
     * GF-DOCK's stated mutation is `--dock-open-pitches: 1`, and it bites here directly:
     * at m=1 the open seat is `1·P − gap` = exactly a closed seat, the geometric carrier
     * vanishes, and the count drops to one.
     */
    /*
     * W-I.8 RU-41: selection is the current seat's mark. The open seat's width (the old
     * geometric carrier) is struck by RU-28; the promise is restated on the mark, as a passing
     * witness: in both orientations exactly one seat of a run carries the mark, no rule of the
     * band gives a marked seat a size of its own (so its box is every other seat's), and the
     * marked seat's fill is a declared rung that a resting seat does not paint. The indicator
     * that glides between seats is 12.0.0's, with W-R.1's seats.
     */
    it("selection is the current seat's mark: one seat, no size of its own, a fill of its own", async () => {
        for (const orientation of ["horizontal", "vertical"] as const) {
            const w = mount(GlassDock, {
                props: { orientation, collapse: false },
                slots: {
                    default: () => [0, 1, 2, 3].map((k) =>
                        h("button", { "data-glass-dock-seat": "", "aria-label": `s${k}`, ...(k === 2 ? { "aria-current": "page" } : {}) }),
                    ),
                },
                attachTo: document.body,
            });
            await nextTick();
            const seats = w.findAll(".dock-run > [data-glass-dock-seat]");
            expect(seats.length).toBe(4);
            const marked = seats.filter((s) => {
                const v = s.attributes("aria-current");
                return v != null && v !== "false";
            });
            expect(marked.length).toBe(1);
            w.unmount();
        }
        const mark = /\[aria-current|\[data-active\]|\.is-active|\[aria-pressed="true"\]/;
        const sized = bandDeclSites(/(^|[\s;{])(inline-size|block-size|width|height|min-width|min-inline-size)\s*:/).filter(
            // the seat's own box; a mark's pseudo-element (the rail's accent) is the mark, not the seat
            (site) => mark.test(site.chain) && !/::(before|after)/.test(site.chain) && /dock-(icon|tab)-button|dock-run|data-glass-dock-seat/.test(site.chain),
        );
        expect(sized).toEqual([]);
        const icon = declarations(`${STYLES}/controls/icon-button.css`);
        const tab = declarations(`${STYLES}/controls/tab-button.css`);
        expect(icon).toMatch(/&\[data-active\] \{[\s\S]*?background: var\(--glass-capsule-fill\)/);
        expect(tab).toMatch(/&:is\(\.is-active, \.active, \[aria-current="page"\][^)]*\) \{[\s\S]*?background: var\(--dock-control-active-bg\)/);
    });

    /**
     * ONE PREDICATE FOR "WHICH SEAT IS OPEN", read the same way in both languages.
     * `aria-current` is the one expression of selection every arm of this tree agrees on
     * (GF-DOCK ratifies it over `role="tab"` for a dock whose seats are routes), and both
     * readers negate the false pole so any truthy token — `page`, `true`, `step` — counts.
     */
    it("selection is aria-current, negated the same way in CSS and JS", () => {
        // W-I.8 RU-28: no rule widens the open seat. RU-66 (C7-1) carries 11.1.0's run mark,
        // whose marked seat paints no fill of its own; restated at M0, 11.1.2 keys the marked
        // run on `data-marked` with three seat forms, and 11.2.0 paints the marked seat itself
        // under reduced motion. Those two rules are run.css's only readers of the predicate,
        // negated as JS negates it.
        const run = declarations(`${STYLES}/run.css`);
        expect(run.split('[aria-current]:not([aria-current="false"])').length - 1).toBe(6);
        expect(run).toMatch(/\.dock-run\[data-marked\] > \[aria-current\]:not\(\[aria-current="false"\]\)/);
        expect(read(`${DOCK}/composables/useDockRun.ts`)).toMatch(
            /current != null && current !== "false"/,
        );
        // No `role="tab"` anywhere: a route dock's seats are links, and tab semantics
        // promise a tabpanel relationship the dock does not have.
        expect(read(`${DOCK}/GlassDock.vue`)).not.toContain('role="tab"');
    });

    /**
     * ONE STATE EXPRESSION — **KNOWN RED, and recorded as one rather than omitted.**
     *
     * [2026-08-24 · BK #47 W2-W9] This arm belongs to **W1 SURFACE**, not to this unit.
     * GF-DOCK §4 charges W1 with replacing the four state classes and their 47 selectors
     * with `data-dock-state="collapsed|hover|pinned"`. W1 landed the PROP half (14→6,
     * asserted green in G-DOCK-BUDGET above) and did not land the ATTRIBUTE half:
     * `data-dock-state` exists nowhere in `src/`, and 20 state-class selectors remain
     * live across three partials (dock.css 3 · layers.css 4 · morph.css 13 — `shape.css`
     * and `shell.css` are ZERO), with one root still emitting `expanded pinned
     * always-expanded` together.
     *
     * [2026-08-25 · BK #47 W2-W9 CURE] THE FIGURE WAS 30-ACROSS-FIVE AND IT WAS WRONG.
     * The struck count came from a RAW-TEXT read; this arm's own method strips comments
     * first (`declarations()`), and the dock band strikes retired code IN PLACE inside
     * `~~…~~` brackets — so the raw count was scoring tombstones as live selectors,
     * which is the precise defect `declarations()` exists to prevent. Re-measured by the
     * arm's own method the census is 20 across three, and the two partials that dropped
     * out (`shape.css` 1, `shell.css` 2) had no live state selector at all. Broken out
     * by class: `.collapsed` 10 · `.expanded` 6 · `.always-expanded` 4 · `.pinned` 0.
     *
     * It is authored `it.fails` because the alternatives are both worse. Omitting the arm
     * would leave the seat ABSENT on its central invariant while the file above it reads
     * green — the "unwired gate is ABSENT, never GREEN" defect the register's own status
     * vocabulary (⊕²⁵) refuses. Weakening it to what the tree does today would ratify the
     * co-emission as the design. Landing the attribute is a W1 act on 20 selectors across
     * three partials, outside this unit's W2-W9 charter and outside its measured reach.
     *
     * WHEN W1's ATTRIBUTE HALF LANDS this test starts PASSING, which makes vitest RED on
     * the `it.fails` — that is the intended trigger, not a defect: the wave that cures it
     * flips this line to `it` in the same commit and the seat closes green.
     */
    it.fails("no state class survives in the dock band (W1 residue — see the docblock)", () => {
        const offenders = bandCss().flatMap(({ file, css }) =>
            [...css.matchAll(/\.(expanded|collapsed|pinned|always-expanded)\b/g)].map(
                (m) => `${file}: .${m[1]}`,
            ),
        );
        expect(offenders).toEqual([]);
    });
});
