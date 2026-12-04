"""edit.py <tree> <row>: round 4's in-row edits, each an exact replacement that must match
once (rows.sh calls it after applying the row's round-3 patch).
  149  the held press's default is prevented at the root, beside its stop, and a unit case
       reads it prevented;
  219  the stylesheet's state-leg line drops the transform (none rides one after 150), and
       the slider's two hover rules sit under `(hover: hover)`, with a unit case."""
import sys

tree, row = sys.argv[1], sys.argv[2]


def sub(rel, old, new):
    path = f"{tree}/{rel}"
    text = open(path).read()
    if text.count(old) != 1:
        sys.exit(f"{row}: {rel}: expected one match, found {text.count(old)}")
    open(path, "w").write(text.replace(old, new))


def add(rel, text):
    path = f"{tree}/{rel}"
    try:
        open(path)
        sys.exit(f"{row}: {rel} exists")
    except FileNotFoundError:
        pass
    open(path, "w").write(text)


if row == "149":
    sub(
        "src/components/slider/Slider.vue",
        """    // Nothing else below the root sees the press while it is held, the root's own
    // listeners included.
    event.stopImmediatePropagation();
""",
        """    // Nothing else below the root sees the press while it is held, the root's own
    // listeners included. reka prevents the default of each press it takes, but it takes
    // a copy of this one, so the browser's press is prevented here: its default is the
    // mouse events a touch sends after it, and the hover they leave on the slider.
    event.stopImmediatePropagation();
    event.preventDefault();
""",
    )
    sub(
        "tests/components/ui/slider/touch-intent.test.ts",
        """    it("takes nothing from a press that moves less than the threshold either way", async () => {""",
        """    it("prevents the default of the press it holds, as reka does of a press it takes", async () => {
        // The default is the mouse events a touch sends after it, and the hover they bring.
        const { wrapper, root, log } = await mountSlider();
        const press = (id: number, x: number, pointerType = "touch") => {
            const event = new PointerEvent("pointerdown", {
                bubbles: true,
                cancelable: true,
                pointerId: id,
                pointerType,
                clientX: x,
                clientY: 10,
                button: 0,
                buttons: 1,
            });
            Object.defineProperty(event, "isTrusted", { value: true });
            root.dispatchEvent(event);
            return event.defaultPrevented;
        };
        expect(press(pointerId, 150)).toBe(true);
        // A second finger, left to the page with the press it lands beside.
        expect(press(pointerId + 1000, 40)).toBe(true);
        pointer(window, "pointercancel", 150, 10);
        pointerId++;
        expect(press(pointerId, 150, "pen")).toBe(true);
        pointer(window, "pointercancel", 150, 10, "pen");
        await frame();
        expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
        wrapper.unmount();
    });

    it("takes nothing from a press that moves less than the threshold either way", async () => {""",
    )
elif row == "219":
    sub(
        "src/components/slider/styles.css",
        """   STATE LEGS ON `.slider-range` RIDE TINT, INSET SHADOW OR TRANSFORM — an outer shadow
   here is a dead channel, clipped on three edges by the well's `overflow: hidden`.
   HOVER ONLY. A mouse that holds the slider is over it, so its held fill keeps this
   strength. A touch has no approach, and its held fill stays at the rest strength. */
.glass-slider:not([data-variant="spectrum"]):hover .slider-range {
    --liquid-fill-strength: 100%;
}
""",
        """   STATE LEGS ON `.slider-range` RIDE TINT OR INSET SHADOW — an outer shadow here is a
   dead channel, clipped on three edges by the well's `overflow: hidden`.
   HOVER ONLY, where the pointer hovers. A mouse that holds the slider is over it, so its
   held fill keeps this strength. A touch has no approach, but a tap leaves the slider
   `:hover` until the next tap lands elsewhere, so on a screen that does not hover the
   rule is off and the fill stays at the rest strength. */
@media (hover: hover) {
    .glass-slider:not([data-variant="spectrum"]):hover .slider-range {
        --liquid-fill-strength: 100%;
    }
}
""",
    )
    sub(
        "src/components/slider/styles.css",
        """.glass-slider[data-variant="spectrum"]:hover .slider-thumb {
    box-shadow:
        0 0 0 4px var(--surface-tint-8),
        var(--shadow-sm);
}
""",
        """/* Where the pointer hovers, as the fill's approach above: a tap would leave the ring. */
@media (hover: hover) {
    .glass-slider[data-variant="spectrum"]:hover .slider-thumb {
        box-shadow:
            0 0 0 4px var(--surface-tint-8),
            var(--shadow-sm);
    }
}
""",
    )
    add(
        "tests/components/ui/slider/hover.test.ts",
        """// A slider's hover rules apply only where the pointer hovers. A tap leaves the page's
// last pointer over the slider, and `:hover` keeps matching until the next tap lands
// elsewhere, so an unguarded rule would hold its hover look after every tap.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const live = readFileSync("src/components/slider/styles.css", "utf8").replace(
    /\\/\\*[\\s\\S]*?\\*\\//g,
    "",
);

/** The stylesheet split into its `@media (hover: hover)` blocks and the rest. */
function split(css: string): { guarded: string; rest: string } {
    let guarded = "";
    let rest = css;
    for (let at = rest.indexOf("@media (hover: hover)"); at >= 0; at = rest.indexOf("@media (hover: hover)")) {
        let depth = 0;
        let end = rest.indexOf("{", at);
        for (; end < rest.length; end++) {
            if (rest[end] === "{") depth++;
            else if (rest[end] === "}" && --depth === 0) break;
        }
        guarded += rest.slice(at, end + 1);
        rest = rest.slice(0, at) + rest.slice(end + 1);
    }
    return { guarded, rest };
}

describe("a slider's hover rules", () => {
    it("sit under (hover: hover), so a tap leaves no hover look", () => {
        const { guarded, rest } = split(live);
        expect(guarded).toContain(":hover .slider-range");
        expect(guarded).toContain(":hover .slider-thumb");
        expect(rest).not.toContain(":hover");
    });
});
""",
    )
else:
    sys.exit(f"no round-4 edit for {row}")
