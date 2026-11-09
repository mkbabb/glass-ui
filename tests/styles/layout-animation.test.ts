// Design pass 6 (P6-motion-12): the motion canon's P5 is compositor-only, so a size
// morph is `transform: scale()` over a reserved footprint. The census below finds every
// transition leg in `src` that animates a LAYOUT property, and holds it to an audited
// list. A leg on that list says why it is a layout animation; a new one fails here
// instead of shipping as a silent escape.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const LAYOUT =
    /^(?:width|height|inline-size|block-size|min-(?:width|height|inline-size|block-size)|max-(?:width|height|inline-size|block-size)|padding[a-z-]*|margin[a-z-]*|top|left|right|bottom|inset[a-z-]*|grid-template-(?:rows|columns)|flex-basis|gap)$/;

/** Each audited leg: file, property, and the reason it cannot be a transform. */
const AUDITED: Record<string, string> = {
    // The dock run's seat exchange is a VOLUME TRANSFER: the departing seat runs
    // m·P → P while the arriving one runs P → m·P on the same spring, so the run's
    // total extent is invariant and only the seats between translate. The open seat
    // carries a label that its own box clips (the label budget), and a scale() of
    // that box would scale the label and glyph with it, so the box must truly grow.
    // The exchange runs on the dock spring's own clock and ends dead; the dock root
    // does not re-flow, only the run inside it.
    "src/components/dock/styles/run.css inline-size":
        "dock-run seat exchange (horizontal): label-bearing seat, invariant run extent",
    "src/components/dock/styles/run.css block-size":
        "dock-run seat exchange (vertical): the same exchange on the block axis",
    // The configurator's section reveal is the CSS-only `grid-template-rows: 0fr ↔ 1fr`
    // disclosure: it reveals content whose height is unknown, which no transform can
    // reserve without a measure.
    "src/components/configurator/ConfiguratorLayer.vue grid-template-rows":
        "section disclosure of unknown height",
    // The sheet's detent grip is a 2px pill whose LENGTH is the detent read-out; a
    // scaleX would stretch its round ends into ovals. It is a leaf with no siblings to
    // re-flow.
    "src/components/sheet/styles.css inline-size":
        "detent grip length read-out on a leaf pill",
    // An armed empty sortable list grows to the size of the row it is about to
    // receive, so the content after it moves out of the way: the growth is the
    // reservation itself.
    "src/components/sortable-list/styles.css min-block-size":
        "sortable vacancy reservation",
    "src/components/sortable-list/styles.css padding-block-end":
        "sortable vacancy reservation (tail arm)",
};

function files(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) return files(path);
        return /\.(css|vue)$/.test(name) ? [path] : [];
    });
}

export function layoutLegs(sources: { path: string; text: string }[]): string[] {
    const found = new Set<string>();
    for (const { path, text } of sources) {
        const css = text.replace(/\/\*[\s\S]*?\*\//g, "");
        for (const decl of css.matchAll(/(?:^|[;{\s])transition(-property)?\s*:\s*([^;{}]+);/g)) {
            for (const leg of decl[2].split(/,(?![^()]*\))/)) {
                const prop = leg.trim().split(/\s+/)[0];
                if (prop && LAYOUT.test(prop)) found.add(`${path} ${prop}`);
            }
        }
    }
    return [...found].sort();
}

describe("layout animation census (motion canon P5)", () => {
    it("animates a layout property only where the audit names why", () => {
        const sources = files(join(ROOT, "src")).map((path) => ({
            path: relative(ROOT, path),
            text: readFileSync(path, "utf8"),
        }));
        expect(layoutLegs(sources)).toEqual(Object.keys(AUDITED).sort());
    });

    it("bite: an unaudited width transition is caught", () => {
        expect(
            layoutLegs([
                { path: "planted.css", text: ".x { transition: width var(--spring-dock-duration) var(--spring-dock); }" },
            ]),
        ).toEqual(["planted.css width"]);
    });
});
