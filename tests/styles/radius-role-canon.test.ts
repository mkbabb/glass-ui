import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { cn } from "@glass/components/_shared/class-names";

// ─────────────────────────────────────────────────────────────────────────────
// BJ MATERIAL W1 — the ordinary (non-`it.fails`) radius-role gate.
//
// Enforces the six requirements of the C2 adjudication's "Ordinary gate and born-RED
// mutation contract" against SOURCE, DOCS, and the token manifest (happy-dom runs no
// cascade, so geometry OUTCOME is read from source — the radius-dialog-bind idiom):
//   1. VOCABULARY   — every declared radius/corner rung is classified in the executable
//                     inventory; the inventory is a bijection with radius.css.
//   2. CLEAN BREAK  — dead names (`--radius-input`, `--corner-k-soft/-sharp`) are absent
//                     from source/manifest/live docs; the 8.0 ledger names every delta.
//   3. W1 BINDINGS  — the exact per-seam bindings this wave owns.
//   4. CANON TRUTH  — the executable inventory and the DESIGN.md human table agree.
//   5. RESIDUE FLIP — the two segmented literals are gone (token-hygiene's radius arm is
//                     then an ordinary GREEN assertion; that flip lives in its own gate).
//   6. PACKAGE TRUTH — ROUTED to the value.js/package owner; not asserted here.
//
// The package/install fixture, the value.js consumer migration, and the Chromium+Safari
// paint matrix are ROUTED to their owners — this producer gate proves source/doc/manifest.
// ─────────────────────────────────────────────────────────────────────────────

const read = (rel: string): string => readFileSync(join(process.cwd(), rel), "utf8");
const strip = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, "");
/** Value of a `--token: …;` declaration (comments stripped). */
const decl = (css: string, token: string): string | undefined => {
    const m = strip(css).match(new RegExp(`${token}\\s*:\\s*([^;]+);`));
    return m ? m[1].replace(/\s+/g, " ").trim() : undefined;
};
/** Body of the FIRST `selector { … }` rule (single-level; no nested braces). */
const rule = (css: string, selector: string): string | undefined => {
    const m = strip(css).match(new RegExp(`${selector}\\s*\\{([^}]*)\\}`));
    return m ? m[1] : undefined;
};
/** Word-boundary token presence (so `--radius` does not match `--radius-media`). */
const hasToken = (text: string, token: string): boolean =>
    new RegExp(`${token}(?![\\w-])`).test(text);

const radius = read("src/styles/theme/radius.css");
const design = read("DESIGN.md");
const manifest = read("src/styles/tokens/manifest.ts");

const DEAD_NAMES = ["--radius-input", "--corner-k-soft", "--corner-k-sharp"] as const;

// ── The executable role inventory (the "small explicit contract map" the C2 ruling
// permits). Every live radius/corner rung, classified. A bijection with radius.css. ──
type RadiusClass =
    | "primitive"
    | "tailwind"
    | "semantic-role"
    | "context-relay"
    | "shape-axis";

const RADIUS_ROLE_INVENTORY: Readonly<Record<string, RadiusClass>> = Object.freeze({
    // tailwind — the four sizes the dock's sheets read, at Tailwind's own values
    "--radius-xs": "tailwind",
    "--radius-sm": "tailwind",
    "--radius-lg": "tailwind",
    "--radius-3xl": "tailwind",
    // primitive — the round values
    "--radius-pill": "primitive",
    "--radius-circle": "primitive",
    "--radius-stadium": "primitive",
    // semantic-role — what the surface IS; the three roles first
    "--radius-mark": "semantic-role",
    "--radius-surface": "semantic-role",
    "--radius-media": "semantic-role",
    "--radius-control": "semantic-role",
    "--radius-field": "semantic-role",
    "--radius-card": "semantic-role",
    "--radius-dock": "semantic-role",
    "--radius-dock-card": "semantic-role",
    // context-relay — the concentric-nesting channel (law 1)
    "--radius-ctx": "context-relay",
    "--radius-inset": "context-relay",
    "--radius-floor": "context-relay",
    // shape-axis — the corner-shape superellipse
    "--corner-k-squircle": "shape-axis",
    "--corner-shape-bigdock": "shape-axis",
    "--corner-shape-sheet": "shape-axis",
    "--corner-shape-panel": "shape-axis",
    "--corner-shape-thumb": "shape-axis",
});

/** Every `--radius-*` / `--corner-*` DECLARATION (LHS) in radius.css. */
const declaredRungs = (): string[] => {
    const set = new Set<string>();
    const re = /(?:^|[{;\s])(--(?:radius|corner)[\w-]*)\s*:/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(strip(radius))) !== null) set.add(m[1]!);
    return [...set].sort();
};

describe("G-RADIUS-ROLE 1. vocabulary — every rung is classified (executable inventory ⟺ radius.css)", () => {
    const declared = declaredRungs();

    it("classifies every declared radius/corner rung — an unclassified rung fails", () => {
        const unclassified = declared.filter((t) => !(t in RADIUS_ROLE_INVENTORY));
        expect(unclassified).toEqual([]);
    });

    it("declares every inventoried role — deleting a live role from the inventory fails", () => {
        const orphaned = Object.keys(RADIUS_ROLE_INVENTORY).filter(
            (t) => !declared.includes(t),
        );
        expect(orphaned).toEqual([]);
    });

    it("keeps exactly one squircle-exponent shape vocab", () => {
        const shape = Object.entries(RADIUS_ROLE_INVENTORY)
            .filter(([, c]) => c === "shape-axis")
            .map(([t]) => t);
        expect(shape).toContain("--corner-k-squircle");
        expect(decl(radius, "--corner-k-squircle")).toBe("2");
    });
});

describe("2. clean break — dead names absent from source/manifest/live docs; ledger names the delta", () => {
    it("purges --radius-input and both dead k-tokens from radius.css (no alias)", () => {
        const bare = strip(radius);
        expect(decl(radius, "--radius-media")).toBe("var(--radius-surface)");
        for (const dead of DEAD_NAMES) expect(bare).not.toContain(dead);
    });

    it("carries --radius-media (not --radius-input) in the token manifest", () => {
        expect(manifest).toContain("--radius-media");
        expect(manifest).not.toContain("--radius-input");
    });

    it("purges dead names from every named W1 component + the squircle sheet", () => {
        for (const rel of [
            "src/components/skeleton/Skeleton.vue",
            "src/components/avatar/styles.css",
            "src/components/command/styles.css",
            "src/components/sortable-list/styles.css",
            "src/styles/glass/squircle.css",
        ]) {
            const bare = strip(read(rel));
            for (const dead of DEAD_NAMES) expect(bare).not.toContain(dead);
        }
    });

    it("names every 8.0 removal/addition in the DESIGN.md ledger — and nowhere else in the docs", () => {
        const marker = "8.0 CSS-token ledger";
        const at = design.indexOf(marker);
        expect(at).toBeGreaterThan(0);
        const live = design.slice(0, at); // the live role tables
        const ledger = design.slice(at); // the migration ledger
        // dead names live ONLY in the ledger (as removals), never in the live tables
        for (const dead of DEAD_NAMES) {
            expect(live).not.toContain(dead);
            expect(ledger).toContain(dead);
        }
        // the addition + retained rung are named too
        expect(ledger).toContain("--radius-media");
        expect(ledger).toContain("--corner-k-squircle");
    });
});

describe("3. exact W1 bindings", () => {
    it("Avatar square → a quarter of its side, between the mark and --radius-media", () => {
        const css = strip(read("src/components/avatar/styles.css"));
        expect(css).toMatch(
            /\[data-shape="square"\][^{]*\{\s*border-radius:\s*clamp\(var\(--radius-mark\), 25%, var\(--radius-media\)\)/,
        );
    });

    it("Skeleton default → LAYERED --radius-media so caller shape utilities win", () => {
        const sk = strip(read("src/components/skeleton/Skeleton.vue"));
        const layerAt = sk.indexOf("@layer components.glass");
        expect(layerAt).toBeGreaterThan(0);
        // the LAYERED block owns the default radius
        expect(sk.slice(layerAt)).toMatch(
            /@layer components\.glass\s*\{[^}]*\.skeleton\s*\{[^}]*border-radius:\s*min\(\s*var\(--radius-media\),\s*max\(var\(--radius-floor\), calc\(var\(--radius-ctx\) - var\(--radius-inset\)\)\)\s*\)/,
        );
        // the UNLAYERED .skeleton rule must NOT own a radius (no hard owner)
        expect(sk.slice(0, layerAt)).not.toContain("border-radius");
    });

    it("Command input → NO radius (paint-dead, panel owns the corner)", () => {
        const body = rule(read("src/components/command/styles.css"), "\\.command__input");
        expect(body).toBeDefined();
        expect(body).not.toContain("border-radius");
    });

    // [2026-08-05 · BK #41 W-SORTABLE] ~~Sortable drop indicator → --radius-pill~~ —
    // STRUCK WITH ITS SUBJECT. The drop indicator was a gold shimmer BAR drawn as a
    // pseudo-element on a row, and the wave deleted it: the vacancy is the indicator
    // now, so there is no insertion mark to give a corner to. What survives of the case
    // is the role binding it was really testing — the GRIP is a stadium (§4 binds the
    // "grip" role to the pill) and the plate is the card rung — so the assertion moves
    // to the two live corners rather than being deleted outright. (11.4.0: the grip is a
    // control and reads the control role.)
    it("Sortable grip → --radius-control and the list plate → --radius-card, no literals", () => {
        const s = strip(read("src/components/sortable-list/styles.css"));
        expect(rule(s, "\\.sortable-handle")).toContain(
            "border-radius: var(--radius-control)",
        );
        expect(rule(s, "\\.sortable-list")).toContain(
            "border-radius: var(--radius-card)",
        );
        expect(s).not.toContain("999px");
    });

    it("Segmented tab buttons → the orientation-aware contextual seam, no raw literals", () => {
        const seg = strip(read("src/components/tabs/styles/segmented.css"));
        // both tab-button rules read the seam
        expect(rule(seg, "\\.segmented-tab")).toContain(
            "border-radius: var(--bouncy-slider-radius)",
        );
        expect(seg).toMatch(
            /\.segmented-tabs--underline \.segmented-tab\s*\{[^}]*border-radius:\s*var\(--bouncy-slider-radius\)/,
        );
        // the raw literals are gone
        expect(seg).not.toContain("border-radius: 0.3125rem");
        expect(seg).not.toContain("border-radius: 0.25rem");
        // the seam resolves orientation-aware: horizontal → the tab corner (the control
        // role, the same at every pointer), vertical → strip
        expect(rule(seg, "\\.segmented-tabs")).toContain(
            "--bouncy-slider-radius: var(--radius-control)",
        );
        expect(seg).toMatch(
            /\.segmented-tabs--vertical\s*\{[^}]*--bouncy-slider-radius:\s*min\(var\(--radius-control\), var\(--radius-pill\)\)/,
        );
    });

    // [2026-08-25 · BK #42 W-SEARCH] The variant half is STRUCK WITH ITS SUBJECT —
    // ~~`searchVariants.ts` `floating` keeps the plate / `bare` is the sole
    // chromeless~~. `SearchBar` went DELETE-with-relay and the CVA died with it, so
    // there is no `floating`/`bare` rung left to hold a radius role. The RECIPE half is
    // KEPT and is not a leftover: `.input-bar` outlives the component that used to be
    // its main mount (live readers — `demo/stories/dock/dock-search.vue:201`,
    // `src/components/dock/styles/search.css:46`, plus four value.js selector sites),
    // so its role radius still needs pinning. Same disposition, and for the same
    // reason, as the tags-input strike below.
    it("Search input-bar → --radius-control (the recipe outlives its component)", () => {
        const bar = rule(read("src/styles/utilities/components.css"), "\\.input-bar");
        expect(bar).toContain("border-radius: min(var(--radius-control), var(--radius-pill))");
        expect(bar).not.toContain("--radius-2xl");
    });

    // [2026-08-09 · BK #66 CLOSE · RT-18A] ~~F12 → field container + public Chip
    // child (boundary-sharing, not a pill)~~ — STRUCK WITH ITS SUBJECT. The case read
    // `src/components/tags-input/styles.css` and `TagsInputItem.vue` and nothing else;
    // the component is deleted, so there is no field container left to assert a role
    // radius on. Not a rostered seat (C20 carries no row for this file), so seats +0.

    it("keeps the real Input on the control role, never on the tile rung", () => {
        const field = strip(read("src/components/_shared/field/control.css"));
        expect(field).toMatch(
            /\.field-control\[data-kind="input"\]\s*\{[^}]*border-radius:\s*min\(var\(--radius-control\), var\(--radius-pill\)\)/,
        );
        expect(field).not.toContain("--radius-media");
    });

    it("bounds every field at the pill corner, so the stadium line keeps fields at 16 px", () => {
        const B = "min(var(--radius-control), var(--radius-pill))";
        const field = strip(read("src/components/_shared/field/control.css"));
        for (const kind of ["input", "textarea"]) {
            expect(field).toMatch(new RegExp(`\\.field-control\\[data-kind="${kind}"\\]\\s*\\{[^}]*?border-radius:\\s*min\\(var\\(--radius-control\\), var\\(--radius-pill\\)\\);`));
        }
        expect(strip(read("src/styles/glass/control-surfaces.css"))).toMatch(
            /\[data-slot="select-trigger"\]\s*\{\s*border-radius:\s*min\(var\(--radius-control\), var\(--radius-pill\)\);/,
        );
        expect(read("src/components/select/SelectTrigger.vue")).not.toMatch(/["' ]rounded-control[ "']/);
        expect(rule(read("src/components/command/styles.css"), '\\.command__input-wrapper\\[data-register="field"\\]')).toContain(`border-radius: ${B}`);
        expect(rule(read("src/styles/glass/control-surfaces.css"), "\\.input-pill")).toContain(`border-radius: ${B}`);
        expect(RADIUS_DECLS.get("--radius-field")).toBe(B);
    });

    it("rounds a control to the stadium line and keeps a field at the pill", () => {
        expect(px(resolveAlias(RADIUS_DECLS, "--radius-control"))).toBe(Number.POSITIVE_INFINITY);
        expect(px(resolveAlias(RADIUS_DECLS, "--radius-field"))).toBe(16);
    });

    it("holds 11.4's corners under the three role tokens the CHANGELOG gives", () => {
        const old = new Map(RADIUS_DECLS);
        for (const [t, v] of [["control", "6px"], ["surface", "10px"], ["mark", "4px"]]) old.set(`--radius-${t}`, v!);
        expect(px(resolveAlias(old, "--radius-field"))).toBe(6);
        for (const t of ["card", "media"]) expect(px(resolveAlias(old, `--radius-${t}`)), t).toBe(10);
        expect(px(resolveAlias(old, "--radius-floor"))).toBe(4);
    });

    // THE LAW OF ONE ROW: each control sets half of its own row, and its corner is never past it.
    it("bounds every control that can grow at half of its one row", () => {
        const B = "border-radius: min(var(--radius-control), var(--_row-end));";
        const button = strip(read("src/components/button/styles.css"));
        const toggle = strip(read("src/components/toggle-group/styles.css"));
        const chip = strip(read("src/components/chip/glass-chip.css"));
        expect(button).toContain("--_row-end: calc(var(--button-size) / 2);");
        expect(button).toContain(B);
        expect(toggle).toContain("--_row-end: calc(var(--toggle-group-item-size) / 2);");
        expect(toggle).toContain(B);
        expect(chip).toContain("--_row-end: calc((var(--chip-size, 1lh + 2 * var(--_chip-pad, 0.5rem))) / 2);");
        expect(chip).toContain("max(var(--chip-size, 1lh + 2 * var(--_chip-pad, 0.5rem)), var(--touch-target, 2.75rem)) / 2");
        const open = "border-radius: min(var(--radius-control), var(--_row-end, var(--touch-target, 2.75rem) / 2));";
        expect(strip(read("src/styles/glass/glass-capsule.css"))).toContain(open);
        expect(strip(read("src/components/_shared/menu/rows.css"))).toContain(open);
        // No script's attribute chooses a corner.
        for (const css of [button, toggle, strip(read("src/components/tabs/styles/segmented.css"))]) expect(css).not.toContain('[data-shape="bar"]');
    });

    it("bounds a heading and a well at 16 px, as a field is", () => {
        for (const rel of ["src/components/_shared/disclosure/disclosure.css", "src/styles/glass/surface-axis.css"]) {
            const css = strip(read(rel));
            expect(css, rel).toContain("border-radius: min(var(--radius-control), var(--radius-pill));");
            expect(css, rel).not.toContain("border-radius: var(--radius-control);");
        }
    });

    it("bounds a toast's button at half of a touch row, as its label can wrap", () => {
        expect(read("src/components/toast/ToastAction.vue")).toContain("rounded-[min(var(--radius-control),calc(var(--touch-target)/2))]");
    });

    it("draws a Card inside a plate at 16, by one class of weight", () => {
        const css = strip(read("src/components/card/styles.css")).replace(/\s+/g, " ");
        const nested = ':where(.card, .glass-overlay-plate, [data-slot="dialog-content"], [data-slot="sheet-content"]) .card { --radius-ctx: min(var(--radius-card), var(--radius-pill)); }';
        expect(css).toContain(nested);
        // It wins over `.card` by coming after it.
        expect(css.indexOf(nested)).toBeGreaterThan(css.indexOf(".card { --card-pad"));
    });

    it("pads a Select's list by the plate's pad, so its option is a menu's row", () => {
        expect(strip(read("src/styles/glass/overlay-plate.css"))).toContain("--overlay-viewport-inset: var(--overlay-pad);");
    });

    it("draws no edge and no corner on a Configurator's section", () => {
        const css = strip(read("src/components/configurator/styles.css"));
        const layer = css.match(/\.configurator-layer \{([^}]*)\}/)![1]!;
        expect(layer).toContain("border-width: 0;");
        expect(layer).toContain("border-radius: 0;");
    });

    it("rounds each plate at its pad and the mark", () => {
        const sizing = declMap(read("src/styles/tokens/sizing.css"));
        expect(sizing.get("--pad-plate-sm")).toBe("0.5rem");
        for (const [t, floor] of [["--pad-plate", "0.75rem"], ["--pad-room", "1.25rem"]]) expect(sizing.get(t!)).toMatch(new RegExp(`^clamp\\(${floor}, var\\(--radius-surface\\) - var\\(--radius-mark\\), `));
        expect(px(resolveAlias(RADIUS_DECLS, "--radius-card"))).toBe(12 + 8);
    });

    it("reads one name on both fields, so a subtree's control corner reaches a whole form", () => {
        const field = strip(read("src/components/_shared/field/control.css"));
        const corner = (kind: string) =>
            field.match(new RegExp(`\\.field-control\\[data-kind="${kind}"\\]\\s*\\{[^}]*?border-radius:\\s*([^;]+);`))?.[1];
        expect(corner("textarea")).toBe(corner("input"));
        expect(field).not.toContain("var(--radius-field)");
    });
});

describe("4. canon truth — the executable inventory and the DESIGN.md human table agree", () => {
    const live = design.slice(0, design.indexOf("8.0 CSS-token ledger"));

    it("lists every inventoried rung in the DESIGN.md role tables", () => {
        const missing = Object.keys(RADIUS_ROLE_INVENTORY).filter(
            (t) => !hasToken(live, t),
        );
        expect(missing).toEqual([]);
    });

    it("explicitly carries the dock's two rungs", () => {
        for (const t of ["--radius-dock", "--radius-dock-card"]) {
            expect(hasToken(live, t)).toBe(true);
        }
    });
});

describe("5. residue flip — the two segmented raw radii are gone", () => {
    it("leaves no off-ladder radius literal in segmented.css", () => {
        const seg = strip(read("src/components/tabs/styles/segmented.css"));
        expect(seg).not.toMatch(/border-radius:\s*0\.3125rem/);
        expect(seg).not.toMatch(/border-radius:\s*0\.25rem/);
    });
});

// ═════════════════════════════════════════════════════════════════════════════
// THE ROLE SPINE (11.4.0) — three roles a theme sets, and the round values.
//
// Every corner reads one of three roles: mark 8 · control round · surface 20, with a field
// bounded at 16. A room is the surface and the mark, 28, written where it is drawn. The round
// values stay apart (the pill rung 16, the circle, the stadium), and Tailwind keeps its scale.
// This suite enforces the invariant: every live rung belongs to exactly one role, a
// ladder seat or a round value, and every member of a role resolves to that role's ONE
// value. A rung that drifts off its role's value fails; a new rung with no seat fails.
// ═════════════════════════════════════════════════════════════════════════════

/** Every `--token: value;` in a sheet, comments stripped. */
const declMap = (css: string): Map<string, string> => {
    const map = new Map<string, string>();
    for (const m of strip(css).matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
        map.set(m[1]!, m[2]!.replace(/\s+/g, " ").trim());
    }
    return map;
};

/** Follow a `var(--x)` alias chain to its terminal (non-`var`) value. */
const resolveAlias = (map: Map<string, string>, token: string): string => {
    let cur = token;
    const seen = new Set<string>();
    while (map.has(cur) && !seen.has(cur)) {
        seen.add(cur);
        const value = map.get(cur)!;
        // A field's corner is bounded at the pill: `min(var(--a), var(--b))` resolves
        // to the smaller of the two.
        const sum = value.match(/^calc\(\s*var\(\s*(--[\w-]+)\s*\)\s*\+\s*var\(\s*(--[\w-]+)\s*\)\s*\)$/);
        if (sum) return `${px(resolveAlias(map, sum[1]!)) + px(resolveAlias(map, sum[2]!))}px`;
        const bound = value.match(/^min\(\s*var\(\s*(--[\w-]+)\s*\)\s*,\s*var\(\s*(--[\w-]+)\s*\)\s*\)$/);
        if (bound) {
            const [a, b] = [bound[1]!, bound[2]!].map((t) => px(resolveAlias(map, t)));
            return `${Math.min(a!, b!)}px`;
        }
        const alias = value.match(/^var\(\s*(--[\w-]+)\s*\)$/);
        if (!alias) return value;
        cur = alias[1]!;
    }
    return map.get(cur) ?? cur;
};

/** `12px` / `0.75rem` → px number (root font-size 16). Spelling-independent, so
 *  two names at one value can never hide behind two different units. */
const px = (value: string): number => {
    if (value === "calc(infinity * 1px)") return Number.POSITIVE_INFINITY;
    const m = value.match(/^(-?[\d.]+)(px|rem)$/);
    if (!m) return Number.NaN;
    return m[2] === "rem" ? Number(m[1]) * 16 : Number(m[1]);
};

const RADIUS_DECLS = declMap(radius);

type RadiusRole = "mark" | "control" | "field" | "surface" | "pill" | "relay";

/** The role spine, keyed to the names that carry each role ON DISK. `cell` (0) has no
 *  token by construction — it is the absence of a silhouette. */
const ROLE_OF: Readonly<Record<string, RadiusRole>> = Object.freeze({
    "--radius-mark": "mark",
    "--radius-floor": "mark",
    "--radius-control": "control",
    "--radius-field": "field",
    "--radius-surface": "surface",
    "--radius-card": "surface",
    "--radius-media": "surface",
    "--radius-pill": "pill",
    "--radius-ctx": "relay",
    "--radius-inset": "relay",
});

/** U/B7: the circle is its own value, a percentage, outside the px role spine. */
const CIRCLE = "--radius-circle";
/** The stadium is its own value too: an unbounded radius the engine clamps to half the
 *  shorter side, so it has no px seat on the spine. */
const STADIUM = "--radius-stadium";
/** Roles that ARE the stadium: the dock rests as a capsule, its corner half its cross
 *  extent in every posture, so it has no px seat on the spine either. */
const STADIUM_ALIASES = ["--radius-dock"] as const;

/** The role values, verbatim from the settlement's terminal table. */
const ROLE_PX: Readonly<Record<Exclude<RadiusRole, "relay">, number>> = Object.freeze({
    mark: 8,
    control: Number.POSITIVE_INFINITY,
    field: 16,
    surface: 20,
    // U/B7: the pill rung is 1rem — a stadium on a box up to 32px tall, a 16px
    // corner above (the owner's order of 2026-10-19, "this pill is too rounded to be
    // that large").
    pill: 16,
});

/** Tailwind's sizes the dock's sheets read, at Tailwind's own values, and the big dock's
 *  card shell, which reads the 24 rung until the dock redesign. Named, not hidden. */
const TAILWIND = { "--radius-xs": 2, "--radius-sm": 4, "--radius-lg": 8, "--radius-3xl": 24 } as const;
const LADDER_ONLY = [...Object.keys(TAILWIND), "--radius-dock-card"] as readonly string[];

/** Every paintable source file under `src/`, repo-relative. A census, not a list —
 *  a fourth squircle fork added anywhere is found without editing this suite. */
const srcFiles = (dir = "src", out: string[] = []): string[] => {
    for (const entry of readdirSync(join(process.cwd(), dir), { withFileTypes: true })) {
        const rel = `${dir}/${entry.name}`;
        if (entry.isDirectory()) srcFiles(rel, out);
        else if (/\.(css|vue|ts)$/.test(entry.name)) out.push(rel);
    }
    return out;
};

/** `[start, end]` character ranges of every `@supports (corner-shape: superellipse(2))`
 *  block body, by brace matching. Comments must already be stripped. */
const supportsRanges = (src: string): Array<[number, number]> => {
    const ranges: Array<[number, number]> = [];
    const opener = /@supports\s*\(\s*corner-shape:\s*superellipse\(2\)\s*\)\s*\{/g;
    let m: RegExpExecArray | null;
    while ((m = opener.exec(src)) !== null) {
        let depth = 1;
        let i = m.index + m[0].length;
        for (; i < src.length && depth > 0; i += 1) {
            if (src[i] === "{") depth += 1;
            else if (src[i] === "}") depth -= 1;
        }
        ranges.push([m.index, i]);
    }
    return ranges;
};

describe("6. the role spine — every member of a role is ONE value", () => {
    const radiusRungs = declaredRungs().filter((t) => t.startsWith("--radius"));

    it("assigns every live radius rung to a role (a new rung with no role fails)", () => {
        const roleless = radiusRungs.filter(
            (t) =>
                !(t in ROLE_OF) &&
                !LADDER_ONLY.includes(t as never) &&
                !STADIUM_ALIASES.includes(t as never) &&
                t !== CIRCLE &&
                t !== STADIUM,
        );
        expect(roleless).toEqual([]);
    });

    it("resolves the dock corner to the stadium (a capsule in every posture)", () => {
        for (const t of STADIUM_ALIASES)
            expect(resolveAlias(RADIUS_DECLS, t), t).toBe("calc(infinity * 1px)");
    });

    it("declares the circle as 50%, apart from the pill rung", () => {
        expect(RADIUS_DECLS.get(CIRCLE)).toBe("50%");
    });

    it("declares the stadium as an unbounded radius, apart from the circle", () => {
        expect(RADIUS_DECLS.get(STADIUM)).toBe("calc(infinity * 1px)");
    });

    it("declares every rung the role spine names (deleting one silently fails)", () => {
        const missing = Object.keys(ROLE_OF).filter((t) => !radiusRungs.includes(t));
        expect(missing).toEqual([]);
    });

    for (const [role, value] of Object.entries(ROLE_PX)) {
        it(`collapses the ${role} role onto exactly ${value}px`, () => {
            const members = Object.entries(ROLE_OF)
                .filter(([, r]) => r === role)
                .map(([t]) => t);
            expect(members.length).toBeGreaterThan(0);
            const measured = members.map((t) => [t, px(resolveAlias(RADIUS_DECLS, t))]);
            expect(measured).toEqual(members.map((t) => [t, value]));
        });
    }

    it("gives no Tailwind size a value of its own, a radius or a shadow", () => {
        for (const [t, v] of Object.entries(TAILWIND)) expect(px(RADIUS_DECLS.get(t)!), t).toBe(v);
        const sized = /(?:^|[{;\s])(--radius|--(?:radius|shadow)-(?:2xs|xs|sm|md|lg|xl|[234]xl))\s*:/g;
        const declared = srcFiles().flatMap((f) => [...strip(read(f)).matchAll(sized)].map((m) => m[1]!));
        expect([...new Set(declared)].sort()).toEqual(Object.keys(TAILWIND).sort());
    });

    it("reads no Tailwind size outside the dock", () => {
        const sized = /var\(\s*--(?:radius|(?:radius|shadow)-(?:2xs|xs|sm|md|lg|xl|[234]xl))\s*[,)]/;
        const readers = srcFiles().filter((f) => !f.startsWith("src/components/dock/") && sized.test(strip(read(f))));
        // `--radius-dock-card`, the dock's own token, is declared with the others.
        expect(readers).toEqual(["src/styles/theme/radius.css"]);
    });

    // The 12 px rung sat between the control and the surface. Nothing declares it and no
    // rule under `src/` reads a name that drew it.
    it("has no 12 px rung, and nothing reads the names that drew one", () => {
        const twelve = radiusRungs.filter((t) => px(resolveAlias(RADIUS_DECLS, t)) === 12);
        expect(twelve).toEqual([]);
        const gone = /--radius-(?:xl|panel|strip)(?![\w-])|\brounded-(?:[trblse]{1,2}-)?(?:xl|panel|strip)(?![\w-])/;
        expect(srcFiles().filter((f) => gone.test(strip(read(f))))).toEqual([]);
    });

    // A part names its role. No name stands for one part's corner, so a theme that sets the
    // three roles reaches them all.
    it("declares and reads no corner named for a part", () => {
        const gone = /--radius-(?:badge|tab|button|dialog)(?![\w-])|\brounded-(?:[trblse]{1,2}-)?(?:badge|tab|button|dialog)(?![\w-])/;
        expect(srcFiles().filter((f) => gone.test(strip(read(f))))).toEqual([]);
    });

    it("keeps the relay channels at their identity defaults (ctx = card, inset = 0)", () => {
        expect(px(resolveAlias(RADIUS_DECLS, "--radius-ctx"))).toBe(ROLE_PX.surface);
        expect(px(resolveAlias(RADIUS_DECLS, "--radius-inset"))).toBe(0);
    });
});

describe("7. this wave's role bindings", () => {
    it("Alert wears the card role, not shadcn's rounded-lg", () => {
        const alert = read("src/components/alert/index.ts");
        expect(alert).toContain("rounded-card");
        expect(alert).not.toMatch(/["' ]rounded-lg[ "']/);
    });

    it("Toast wears the card role — never less rounded than what it floats over", () => {
        // [2026-08-05 · BK #30 W-DISSOLVE] The anchor was `overflow-hidden rounded-card`.
        // `overflow-hidden` was STRUCK from Toast at that cut — the close mark now
        // straddles the corner (IOS27-ARCHIVE §3) and a clipping parent paints half a
        // disc — so the prefix was an incidental neighbour, never this arm's claim. The
        // claim is the RADIUS ROLE and it is unchanged: card, never panel, in either
        // direction. Anchored on the utility itself so the next neighbour edit does not
        // masquerade as a radius regression.
        const toast = read("src/components/toast/Toast.vue");
        expect(toast).toMatch(/[\s'"]rounded-card[\s'"]/);
        expect(toast).not.toMatch(/[\s'"]rounded-control[\s'"]/);
    });

    it("Dialog close ✕ reads the control role, like every icon button", () => {
        // The ✕'s corner is a declaration in `dialog/styles.css`. It is a control, so it
        // reads the control role, never the 4px floor.
        const close = strip(read("src/components/dialog/styles.css")).match(
            /:where\(\[data-slot="dialog-close"\]\)\s*\{([^}]*)\}/,
        );
        expect(close, "the ✕ rule exists").not.toBeNull();
        expect(close![1]).toMatch(/border-radius:\s*var\(--radius-control\);/);
        expect(close![1]).not.toMatch(/--radius-(?:xs|sm)\b/);
    });

    it("Dialog plate wears the room's corner, and pads on the room pad", () => {
        // The dialog and the sheet pad on `--pad-room` (20) and round at that and the mark,
        // 28; a card inside reads 8.
        const plate = strip(read("src/components/dialog/styles.css")).match(
            /:where\(\[data-slot="dialog-content"\]\)\s*\{([^}]*)\}/,
        );
        expect(plate, "the plate rule exists").not.toBeNull();
        expect(plate![1]).toMatch(/border-radius:\s*calc\(var\(--radius-surface\) \+ var\(--radius-mark\)\);/);
        expect(plate![1]).toMatch(/padding-inline:\s*var\(--pad-room\);/);
        expect(plate![1]).toMatch(/padding-block:\s*var\(--pad-room\);/);
    });

    it("dock shape=rounded is the CARD role, never the off-series 12px rung", () => {
        const shell = strip(read("src/components/dock/styles/shell.css"));
        for (const sel of [
            "\\.glass-dock\\.vertical\\.shape-rounded",
            "\\.glass-dock:not\\(\\.vertical\\)\\.shape-rounded",
        ]) {
            const body = rule(shell, sel);
            expect(body).toBeDefined();
            expect(body).toContain("border-radius: var(--radius-card)");
            expect(body).not.toContain("--radius-xl");
        }
        // the prop doc moves with the paint — a doc that still says 12 is a lie
        const props = read("src/components/dock/composables/useDockShellProps.ts");
        expect(props).toContain("--radius-card");
        expect(props).not.toContain("`--radius-xl`");
    });

    it("Button reads the control role, never the pill rung", () => {
        const body = rule(read("src/components/button/styles.css"), "\\.button");
        expect(body).toBeDefined();
        expect(body).not.toContain("var(--radius-pill)");
        // --button-size IS the control cohort, so the bound tracks the size arms
        expect(body).toContain("--button-size: var(--control-h-md)");
    });

    /* ~~ToggleGroup derives its concentric pair from ONE published inset~~
       [2026-08-08 · BK #84 W-TOGGLE-ROW: AMENDED, not deleted. #23 landed the
       relay-derived concentric pair on `.toggle-group[data-type="single"]`; #84
       DELETED that surface entirely — the group paints nothing in either
       cardinality, so there is no concentric pair here left to derive and no
       assertion left to make about one. The case is re-pointed at what the
       subtraction has to keep true, which is the same law read from the other side:
       the segment's own PILL role rung survives, and the relay channels are gone
       rather than orphaned on a dead selector. This also discharges the ⊕⁷ atlas A-6
       rider by subtraction: `--radius-concentric` was never minted, so there is
       nothing to retire. The relay form itself is unharmed — it is asserted at its
       live consumers elsewhere in this suite.] */
    it("ToggleGroup keeps ONE corner spelling and no concentric relay on a dead surface", () => {
        const sheet = read("src/components/toggle-group/styles.css");
        const strippedSheet = strip(sheet);
        // The track that carried the pair is gone, both spellings with it.
        expect(strippedSheet).not.toContain('.toggle-group[data-type="single"]');
        expect(strippedSheet).not.toContain("--radius-ctx");
        expect(strippedSheet).not.toContain("--radius-inset");
        // …and the sentinel-producing calc goes with it, in EITHER spelling: the
        // literal D-5 recorded and the relay #23 re-expressed it as.
        expect(strippedSheet).not.toMatch(/var\(--radius-pill\)\s*\+/);
        // One corner, one spelling: the law of one row, the Button's (section 3).
    });

    it("draws a wrapped control at the control role, with no shape of its own", () => {
        const named = srcFiles().filter((f) => /data-shape=\\?"bar|--radius-bar\b|useBarShape/.test(strip(read(f))));
        expect(named).toEqual([]);
    });

    it("mints no radius token to do any of it", () => {
        // the inventory is the bijection with radius.css (suite 1); the role spine
        // adds no name of its own, so these two sets stay identical.
        const inventoried = Object.keys(RADIUS_ROLE_INVENTORY).filter((t) =>
            t.startsWith("--radius"),
        );
        const spined = [...Object.keys(ROLE_OF), ...LADDER_ONLY, ...STADIUM_ALIASES, CIRCLE, STADIUM];
        expect([...spined].sort()).toEqual([...inventoried].sort());
    });
});

describe("8. O-7 — a role utility that cannot conflict is a silent no-op", () => {
    it("dedupes ROLE radius utilities, not just the shadcn size ladder", () => {
        // Before the bucket widening these BOTH survived and stylesheet order —
        // not call order — decided the corner. That is the O-7 defect.
        expect(cn("rounded-surface", "rounded-card")).toBe("rounded-card");
        expect(cn("rounded-card", "rounded-pill")).toBe("rounded-pill");
        expect(cn("rounded-dock-card", "rounded-none")).toBe("rounded-none");
        expect(cn("rounded-card", "rounded-[6px]")).toBe("rounded-[6px]");
        expect(cn("rounded-card", "rounded-(--radius-surface)")).toBe(
            "rounded-(--radius-surface)",
        );
    });

    it("keeps the shadcn ladder behaviour it always had", () => {
        expect(cn("rounded-md", "rounded-lg")).toBe("rounded-lg");
        expect(cn("rounded", "rounded-full")).toBe("rounded-full");
    });

    it("keeps a side beside the shorthand before it, and drops a corner the side covers", () => {
        // a side after the shorthand writes two of its four corners, so both stay; a side
        // after one of its own corners writes that corner again
        expect(cn("rounded-card", "rounded-t-none")).toBe("rounded-card rounded-t-none");
        expect(cn("rounded-t-card", "rounded-t-none")).toBe("rounded-t-none");
        expect(cn("rounded-tl-card", "rounded-t-none")).toBe("rounded-t-none");
        expect(cn("rounded-t-none", "rounded-tl-card")).toBe("rounded-t-none rounded-tl-card");
        expect(cn("rounded-b-dialog", "rounded-b-card")).toBe("rounded-b-card");
    });

    it("does not mistake a role name for a side (tab/tooltip/badge/lg/sm)", () => {
        // `rounded-t` must not swallow a site's own `rounded-tile`; if it did, that and a
        // top-corner radius would fight and one would vanish.
        expect(cn("rounded-tile", "rounded-t-none")).toBe("rounded-tile rounded-t-none");
        expect(cn("rounded-tooltip", "rounded-t-none")).toBe(
            "rounded-tooltip rounded-t-none",
        );
        expect(cn("rounded-box", "rounded-b-none")).toBe("rounded-box rounded-b-none");
        expect(cn("rounded-lg", "rounded-l-none")).toBe("rounded-lg rounded-l-none");
        expect(cn("rounded-sm", "rounded-s-none")).toBe("rounded-sm rounded-s-none");
    });

    it("scopes by variant prefix like every other bucket", () => {
        expect(cn("rounded-card", "md:rounded-pill")).toBe("rounded-card md:rounded-pill");
        expect(cn("md:rounded-card", "md:rounded-pill")).toBe("md:rounded-pill");
    });
});

describe("9. U-29 — the squircle fork register (the Safari floor, accepted)", () => {
    // ACCEPTANCE, recorded executably: the superellipse is a PROGRESSIVE tier over a
    // `border-radius` round CONTRACT, it exists at exactly two registered sites, and
    // every one states its round fallback. Safari/Firefox paint the round contract —
    // that IS the sanctioned floor, not a masked failure. A THIRD unregistered fork,
    // or a fork without a round arm underneath it, fails here. The Slider's spectrum
    // handle is a ring of the band's height, a circle, so it carries no squircle.
    const FORKS = [
        "src/styles/glass/squircle.css",
        "src/components/dock/styles/shell.css",
    ] as const;

    it("registers exactly two corner-shape forks across the whole of src", () => {
        const found = srcFiles().filter((rel) =>
            /@supports\s*\(\s*corner-shape:\s*superellipse\(2\)\s*\)/.test(strip(read(rel))),
        );
        expect(found.sort()).toEqual([...FORKS].sort());
    });

    it("gates every corner-shape declaration behind @supports — never as the contract", () => {
        for (const rel of srcFiles()) {
            const src = strip(read(rel));
            const gated = supportsRanges(src);
            // exclude the `@supports (corner-shape: …)` condition text itself
            const declarations = [...src.matchAll(/(?<!@supports\s?\()\bcorner-shape\s*:/g)]
                .map((m) => m.index!)
                .filter((i) => !/@supports\s*\($/.test(src.slice(Math.max(0, i - 12), i)));
            const ungated = declarations.filter(
                (i) => !gated.some(([a, b]) => i > a && i < b),
            );
            expect([rel, ungated.length]).toEqual([rel, 0]);
        }
    });

    it("keeps ONE squircle exponent vocabulary across both", () => {
        for (const rel of FORKS) {
            const src = read(rel);
            if (!/corner-shape:\s*var\(/.test(src)) continue;
            expect(src).toMatch(/corner-shape:\s*var\(--corner-shape-[\w-]+\)/);
        }
        expect(decl(radius, "--corner-k-squircle")).toBe("2");
    });
});
