export type ClassValue =
    | string
    | number
    | false
    | null
    | undefined
    | ClassValue[]
    | { readonly [className: string]: unknown };

/**
 * `cn()` — class-name compositor for glass-ui components.
 *
 * Glass-ui uses a small, stable subset of Tailwind utilities, so a compact
 * local conflict table is sufficient. This keeps class normalization and
 * last-write-wins deduplication in one dependency-free owner.
 *
 * Semantics: `joinClassValues` normalises the variadic argument shape (strings,
 * arrays, conditional objects, falsy filtering). The deduplicator then
 * walks the joined string left-to-right, computes each token's
 * conflict-key (the CSS-property bucket the utility writes to), and
 * keeps only the last token per bucket. A shorthand also drops the longhands
 * of its family that stand before it (`px-2 p-4` gives `p-4`), as Tailwind's
 * own merge does; a longhand after a shorthand refines it, so `p-4 px-2` keeps
 * both. Variant prefixes like
 * `hover:`, `md:`, `dark:`, `[&::after]:` carry their own conflict
 * scope: a bucket-key incorporates the prefix so `text-small md:text-lg`
 * keeps both. An important token gives way only to a later important one:
 * `!p-2 p-4` keeps both, and `!p-2` wins on the page. `!p-2 !p-4` gives `!p-4`.
 *
 * Tokens that don't match a known bucket pass through untouched (custom
 * classes, arbitrary-value utilities like `[&::after]:hidden`, anything
 * not in the conflict table), and between two of them the winner is
 * stylesheet emission order, not argument order.
 * [2026-09-22 · O-32 §4.2 / O-23 L-2: the families that fall through at
 * 10.0.0, named so an override can be priced — the theme font registers
 * `font-text` / `font-display` / `font-serif-math` (the family bucket is
 * `font-sans|serif|mono` only), `tracking-*`, and the semantic `ring-*` colours
 * (`ring-ring`; that bucket matches palette-number names only). Every `text-*` and `shadow-*` name
 * `.published-roster` carries IS bucketed, by its true property — a unit in
 * `tests/components/_shared/classNames.test.ts` reads the roster to hold it.]
 */
export function cn(...inputs: ClassValue[]): string {
    const joined = joinClassValues(...inputs);
    let out = deduped.get(joined);
    if (out === undefined) {
        out = dedupClasses(joined);
        if (deduped.size >= DEDUPED_MAX) deduped.clear();
        deduped.set(joined, out);
    }
    return out;
}

/* The same joined string always comes out the same, and a component's classes repeat
 * across its instances and renders, so each result is kept: a list of eighteen rows walks
 * the conflict table once, not eighteen times. The store is bounded; when it fills it
 * starts again. */
const DEDUPED_MAX = 1024;
const deduped = new Map<string, string>();

/** Normalize Vue-compatible class values without shipping a runtime class helper. */
export function joinClassValues(...inputs: ClassValue[]): string {
    const classes: string[] = [];
    const visit = (value: ClassValue): void => {
        if (!value) return;
        if (typeof value === "string" || typeof value === "number") {
            classes.push(String(value));
        } else if (Array.isArray(value)) {
            value.forEach(visit);
        } else {
            for (const [name, enabled] of Object.entries(value)) {
                if (enabled) classes.push(name);
            }
        }
    };
    inputs.forEach(visit);
    return classes.join(" ");
}

const SHADOW_SIZES = [
    "2xs",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "none",
    "inner",
    "cartoon",
    "cartoon-hover",
    "elevated",
    "modal",
    "soft",
    "focus-ring",
    "glass-floating",
    "glass-overlay",
    "glass-quiet",
    "glass-resting",
    "glass-wash",
];
const TEXT_SHADOW_SIZES = ["2xs", "xs", "sm", "md", "lg", "none", "depth", "engraved"];

/**
 * A shadow SIZE token: a named rung, or an arbitrary value with no colour marker,
 * each with an optional `/alpha`. The colour marker is a `color:` hint, a `#`
 * literal or a colour function (`rgb(`, `oklch(`, `color-mix(` …); those bucket as
 * a COLOUR (`--tw-shadow-color`). A named colour (`shadow-[red]`,
 * `shadow-[currentColor]`) is a colour in Tailwind but is not recognised here and
 * buckets as a size.
 */
function shadowSize(prefix: string, sizes: readonly string[], bare = false): RegExp {
    const colourValue = String.raw`(?:color:|#|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\()`;
    const value = String.raw`(?:${sizes.join("|")}|\[(?!${colourValue}).+\]|\((?!${colourValue}).+\))`;
    return new RegExp(String.raw`^${prefix}(?:-${value})${bare ? "?" : ""}(?:/.+)?$`);
}

/** The sides a box family is written by, after its letter: `pt-`, `mbs-`, `border-x-`. */
const SIDES = ["x", "y", "t", "r", "b", "l", "s", "e", "bs", "be"];
const CORNERS = ["ss", "se", "ee", "es", "tl", "tr", "br", "bl", "s", "e", "t", "r", "b", "l"];
/** One bucket a side, then the whole. `write` gives the pattern for a side, or for none. */
const sided = (
    id: string,
    write: (side: string) => string,
    sides = SIDES,
): (readonly [string, RegExp])[] =>
    [...sides, ""].map((side) => [side ? `${id}-${side}` : id, new RegExp(`^${write(side)}`)]);
/** An offset by its value, so a page's own `top-bar` or `left-pane` is never taken for one. */
const place = (id: string, name = id) =>
    [id, new RegExp(`^-?${name}-(?:\\d[\\d./]*|px|full|auto|[[(].+)$`)] as const;

/**
 * Rules: each entry is `[bucket-id, regex]`. The regex is matched
 * against the *unprefixed core* of a token (after stripping variant
 * prefixes and `!`). The bucket-id is what we collide on — two tokens
 * sharing a bucket-id under the same prefix scope are conflicts.
 *
 * Order matters: the FIRST matching rule wins. Subset rules (e.g.
 * `text-{color}` vs the more specific `text-{size}`) must therefore be
 * listed in the right order.
 */
const RULES: ReadonlyArray<readonly [string, RegExp]> = [
    // ── Typography ────────────────────────────────────────────────
    // Font-size — listed BEFORE text-color so `text-small` doesn't get
    // mis-bucketed as a colour.
    ["font-size", /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)(?:\/.+)?$/],
    // A type-hinted arbitrary value keeps its hint's family (Tailwind's own
    // inference): these four hints write font-size. A `color:` hint, and any
    // un-hinted `text-[…]` / `text-(--x)`, land in the colour catch-all below.
    ["font-size", /^text-[[(](?:length|percentage|absolute-size|relative-size):/],
    // Glass-ui typography utilities (`text-micro`, `text-display*`,
    // `text-title`, `text-hero`, `text-body`, `text-caption`,
    // `text-mono-*`, etc. — see `styles/typography.css`). These are
    // size/leading/font-family recipes, NOT colour utilities; bucketing
    // them as `font-size` (separate from `text-color`) lets the colour
    // utility from a `cva` variant (e.g. Button `default` →
    // `text-primary-foreground`) coexist with a consumer's typography
    // utility (`text-micro`) instead of shadowing it. This conflict-bucket
    // fix is the publisher-side resolution
    // (dashboard map "DL" chip text invisibility — `text-micro` from
    // the consumer was clobbering `text-primary-foreground` from the
    // Button variant under the previous catch-all `text-color` bucket).
    [
        "font-size",
        /^text-(micro|small|caption|body|prose|heading|subheading|title|display|display-hero|display-mega|display-audacious|display-1|display-2|display-3|display-4|display-5|dropdown|dropdown-secondary|proportional-headline|proportional-kicker|hero|math|math-body|mono-caption|mono-small|mono-prose|mono-micro)$/,
    ],
    [
        "font-weight",
        /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/,
    ],
    ["leading", /^leading-/],
    ["font-family", /^font-(sans|serif|mono)$/],
    ["font-style", /^(italic|not-italic)$/],
    ["text-align", /^text-(left|center|right|justify|start|end)$/],
    ["text-transform", /^(uppercase|lowercase|capitalize|normal-case)$/],
    ["text-decoration", /^(underline|overline|line-through|no-underline)$/],
    // Text-shadow — a SIZE (writes `text-shadow`) and a COLOUR (writes
    // `--tw-text-shadow-color`) are two properties, so two buckets. Both run
    // before the colour catch-all, which would otherwise evict a real text
    // colour. Bare `text-shadow` is the `--color-shadow` TEXT colour and stays
    // with `text-color` (the `-` is required).
    ["text-shadow", shadowSize("text-shadow", TEXT_SHADOW_SIZES)],
    ["text-tint", /^text-shadow-/],
    ["text-color", /^text-/], // catch-all colour bucket; runs AFTER size/align/typography

    // ── Spacing ───────────────────────────────────────────────────
    ...sided("padding", (side) => `p${side}-`),
    ...sided("margin", (side) => `-?m${side}-`),
    ...sided("scroll-margin", (side) => `-?scroll-m${side}-`),
    ...sided("scroll-padding", (side) => `scroll-p${side}-`),

    // ── Gap ───────────────────────────────────────────────────────
    ["gap-x", /^gap-x-/],
    ["gap-y", /^gap-y-/],
    ["gap", /^gap-/],

    // ── Sizing ────────────────────────────────────────────────────
    ["width", /^w-/],
    ["height", /^h-/],
    ["min-width", /^min-w-/],
    ["min-height", /^min-h-/],
    ["max-width", /^max-w-/],
    ["max-height", /^max-h-/],
    ["size", /^size-/],

    // ── Colour ────────────────────────────────────────────────────
    // Hinted `bg-*` arbitrary values write three other properties (Tailwind's
    // inference); a `color:` hint and every un-hinted value stay background-color.
    ["bg-image", /^bg-[[(](?:image:|url\()/],
    ["bg-size", /^bg-[[(](?:length|size|bg-size):/],
    ["bg-position", /^bg-[[(](?:position|percentage):/],
    ["bg-color", /^bg-/],
    // Width before colour: `border-b-2` is a side's width, not a hue called `b`.
    ...sided("border-width", (side) => `border${side && `-${side}`}(?:-\\d+|-[[(](?:length:|[\\d.]).*)?$`),
    // A colour by any name, as `text-` and `bg-` take one: what is left once the styles are out.
    ...sided(
        "border-color",
        (side) => `border-${side && `${side}-`}(?:(?!(?:solid|dashed|dotted|double|hidden|none|collapse|separate)$|spacing-)[a-z]|[[(](?!length:|[\\d.]|calc|clamp|min|max))`,
    ),
    ["ring-color", /^ring-(?:[a-z]+-\d+|black|white|transparent)/],
    ["ring-width", /^ring(?:-\d+|-0|)$/],

    // ── Borders / radius ─────────────────────────────────────────
    // ONE bucket per CSS longhand group the utility writes, and an OPEN value
    // segment. The prior single rule enumerated only shadcn's size ladder
    // (`none|sm|md|lg|xl|2xl|3xl|full` + bare sides), which had two holes:
    //   1. every ROLE utility Tailwind emits from a `--radius-*` theme key
    //      (`rounded-card`, `rounded-pill`, `rounded-panel`, `rounded-dialog`,
    //      `rounded-tab`, `rounded-dock-card`, `rounded-media`, `rounded-xs`, …)
    //      matched nothing, so it never conflicted — a consumer's `rounded-card`
    //      and a recipe's `rounded-panel` BOTH survived `cn()` and the winner was
    //      decided by stylesheet order, not call order. That is the O-7 defect:
    //      the override silently no-ops. Same for arbitrary values
    //      (`rounded-[6px]`) and the v4 var shorthand (`rounded-(--radius-card)`).
    //   2. `rounded-t-lg` matched nothing either (the old rule accepted a bare
    //      side, never side + value).
    // Per-corner/per-side buckets are required, NOT one radius bucket: the
    // corner longhands are disjoint from the shorthand's other corners, so
    // `rounded-card rounded-t-none` must keep BOTH tokens. Order is
    // corner (2 letters) → side (1 letter) → shorthand, because `^rounded-t…`
    // would otherwise swallow `rounded-tl-…`. Role names that merely START with a
    // side letter are safe by construction: the side rules require `-` or
    // end-of-token right after the letter, so `rounded-tab`, `rounded-tooltip`,
    // `rounded-badge`, `rounded-lg` and `rounded-sm` all fall through to the
    // shorthand bucket, which is correct — they set all four corners.
    ...sided("rounded", (side) => `rounded${side && `-${side}`}(?:-.+)?$`, CORNERS),

    // ── Layout ────────────────────────────────────────────────────
    [
        "display",
        /^(block|inline-block|inline|flex|inline-flex|grid|inline-grid|table|hidden|contents|flow-root)$/,
    ],
    ["position", /^(static|fixed|absolute|relative|sticky)$/],
    ["overflow", /^overflow-(auto|hidden|clip|visible|scroll)$/],
    ["overflow-x", /^overflow-x-/],
    ["overflow-y", /^overflow-y-/],
    ["overscroll", /^overscroll-(auto|contain|none)$/],
    ["overscroll-x", /^overscroll-x-/],
    ["overscroll-y", /^overscroll-y-/],
    ["line-clamp", /^line-clamp-/],
    place("inset-x"),
    place("inset-y"),
    place("inset-s", "(?:inset-s|start)"),
    place("inset-e", "(?:inset-e|end)"),
    place("inset-bs"),
    place("inset-be"),
    place("inset"),
    place("top"),
    place("right"),
    place("bottom"),
    place("left"),
    ["translate-x", /^-?translate-x-/],
    ["translate-y", /^-?translate-y-/],
    ["z-translate", /^-?translate-z-/],
    ["translate-none", /^translate-none$/],
    ["translate", /^-?translate-(?!3d$)/],

    // ── Flex / grid alignment ─────────────────────────────────────
    ["flex", /^flex-(?:\d+(?:\/\d+)?|auto|none|initial|[[(].+)$/],
    ["flex-basis", /^basis-(?:\d[\d./]*|px|full|auto|\d?x[sl]|sm|md|lg|[[(].+)$/],
    ["flex-grow", /^(?:flex-)?grow(?:-\d+|-[[(].+)?$/],
    ["flex-shrink", /^(?:flex-)?shrink(?:-\d+|-[[(].+)?$/],
    ["direction", /^flex-(row|row-reverse|col|col-reverse)$/],
    ["wrap", /^flex-(wrap|wrap-reverse|nowrap)$/],
    ["items", /^items-/],
    ["justify", /^justify-/],
    ["self", /^self-/],
    ["place-items", /^place-items-/],
    ["place-content", /^place-content-/],

    // ── Misc ──────────────────────────────────────────────────────
    ["opacity", /^opacity-/],
    ["z-index", /^-?z-/],
    ["cursor", /^cursor-/],
    ["pointer-events", /^pointer-events-/],
    ["select", /^select-/],
    // Shadow — SIZE (`--tw-shadow`) and COLOUR (`--tw-shadow-color`) are two
    // properties: `shadow-lg shadow-primary` is one tinted shadow, so a colour
    // never evicts a size. The size alternation is Tailwind's ladder plus every
    // `--shadow-*` key and `@utility shadow-*` the roster publishes.
    ["shadow", shadowSize("shadow", SHADOW_SIZES, true)],
    ["tint", /^shadow-/],
] as const;

/** The longhands a side of a box covers: `px-*` its two physical sides, `rounded-t-*` two corners. */
const SIDE_COVERS: Readonly<Record<string, string>> = {
    x: "r l", y: "t b", t: "tl tr", r: "tr br", b: "br bl", l: "tl bl", s: "ss es", e: "se ee",
};
/** What a shorthand covers beside the buckets named after it. */
const COVERS: Readonly<Record<string, string>> = {
    inset: "top right bottom left",
    "inset-x": "right left",
    "inset-y": "top bottom",
    size: "width height",
    "line-clamp": "display overflow",
    "translate-none": "translate translate-x translate-y z-translate",
};

/**
 * Whether a class in the bucket `by` writes over one before it in `of`: `tailwind-merge`'s
 * table for the families above, but for a type size over a `leading-*`. Tailwind's own sheet
 * lets the `leading-*` win in either order, so `leading-none text-body` keeps both. `px-*` leaves `ps-*` and
 * `pe-*`, so a menu row keeps the gutter its mark sits in under a site's `px-*`.
 */
function covers(by: string, of: string): boolean {
    const has = (list: string | undefined, name: string) => !!list?.split(" ").includes(name);
    const [, family = "", side = ""] = /^(.+-)(.+)$/.exec(by) ?? [];
    return (
        of.startsWith(`${by}-`) ||
        has(COVERS[by], of) ||
        (of.startsWith(family) && has(SIDE_COVERS[side], of.slice(family.length)))
    );
}

/**
 * Split a token like `md:hover:!text-lg` into `[prefixScope, core]`.
 * The prefix scope is everything up through the final `:` (variants),
 * without the `!` that marks it important, which Tailwind takes at either end.
 * An empty prefix means a base-layer token.
 */
function splitToken(token: string): { scope: string; core: string; important: boolean } {
    // The last colon OUTSIDE brackets/parens: `shadow-(color:--x)` and
    // `bg-[url(a:b)]` carry a colon inside their value, not a variant.
    let lastColon = -1;
    let depth = 0;
    for (let index = 0; index < token.length; index += 1) {
        const char = token[index];
        if (char === "[" || char === "(") depth += 1;
        else if (char === "]" || char === ")") depth -= 1;
        else if (char === ":" && depth === 0) lastColon = index;
    }
    const scope = lastColon === -1 ? "" : token.slice(0, lastColon + 1);
    const written = lastColon === -1 ? token : token.slice(lastColon + 1);
    const core = written.replace(/^!|!$/g, "");
    return { scope, core, important: core !== written };
}

function bucketFor(core: string): string | null {
    for (const [id, re] of RULES) {
        if (re.test(core)) return id;
    }
    return null;
}

/**
 * Walk the joined class string left-to-right; each token drops the ones before
 * it, in its own scope, that write the same bucket or a longhand it covers. An
 * important one stays under a token that is not: it wins in the stylesheet
 * either way. Tokens with no bucket pass through (preserving order).
 */
function dedupClasses(joined: string): string {
    const kept: { token: string; scope?: string; bucket?: string; important?: boolean }[] = [];
    for (const token of joined.split(/\s+/).filter(Boolean)) {
        const { scope, core, important } = splitToken(token);
        const bucket = bucketFor(core);
        if (bucket === null) {
            kept.push({ token });
            continue;
        }
        // Only a size that names its line height, `text-lg/7`, covers a `leading-*`.
        const leads = bucket === "font-size" && core.includes("/");
        for (let at = kept.length - 1; at >= 0; at -= 1) {
            const before = kept[at];
            if (before.bucket === undefined || before.scope !== scope) continue;
            if (before.important && !important) continue;
            if (
                before.bucket === bucket ||
                covers(bucket, before.bucket) ||
                (leads && before.bucket === "leading")
            ) {
                kept.splice(at, 1);
            }
        }
        kept.push({ token, scope, bucket, important });
    }
    return kept.map(({ token }) => token).join(" ");
}
