# ring-press.py: row 146's press half (row 210's cure, folded in by the orchestrator's
# ruling), run in a tree's root on its w146 branch over round 2's 146 cut. The same text
# on both heads: Slider.vue takes back the ring a press leaves, and the ring test reads it.
import pathlib

p = pathlib.Path("src/components/slider/Slider.vue")
s = p.read_text()


def sub(old, new):
    global s
    assert s.count(old) == 1, old[:80]
    s = s.replace(old, new)


sub(
    """/* THE GRAB IS TAKEN AT THE PRESS.""",
    """/* A PRESS LEAVES NO RING. reka focuses a thumb from script on a press, and both engines
   match a script focus as `:focus-visible` unless a mouse focused something just before
   it, so a released mouse, pen or touch press left the keyboard ring on the track, and on
   each end of a range. A thumb a press focused is focused again with `focusVisible:
   false`: once reka's own `pointerdown` has run (`onPointerDown`, below), and whenever
   focus moves while the hand holds the slider, as when a range's two ends cross. The
   first key on that thumb asks for the ring again, since Chromium keeps a focus taken
   with `focusVisible: false` unringed through later keys. */
const KEYS_WITHOUT_RING = new Set(["Shift", "Control", "Alt", "Meta", "Tab"]);
let pressFocused: HTMLElement | null = null;
let refocusing = false;

function refocus(thumb: HTMLElement, focusVisible: boolean): void {
    refocusing = true;
    try {
        thumb.blur();
        thumb.focus({ preventScroll: true, focusVisible });
    } finally {
        refocusing = false;
    }
}

function quietPressFocus(target: EventTarget | null): void {
    if (refocusing || !(target instanceof HTMLElement)) return;
    if (!target.matches(".slider-thumb") || !getRootEl()?.contains(target)) return;
    if (!target.matches(":focus-visible")) return;
    pressFocused = target;
    refocus(target, false);
}

function onFocusIn(event: FocusEvent): void {
    if (grabbed.value) quietPressFocus(event.target);
}

function onKeyDownCapture(event: KeyboardEvent): void {
    const thumb = pressFocused;
    if (!thumb || KEYS_WITHOUT_RING.has(event.key)) return;
    pressFocused = null;
    if (document.activeElement === thumb && !thumb.matches(":focus-visible")) {
        refocus(thumb, true);
    }
}

/* THE GRAB IS TAKEN AT THE PRESS.""",
)
sub(
    """function onPointerDown(event: PointerEvent): void {
    const thumb =""",
    """function onPointerDown(event: PointerEvent): void {
    quietPressFocus(document.activeElement);
    const thumb =""",
)
sub(
    """        @pointerdown="onPointerDown"
    >""",
    """        @pointerdown="onPointerDown"
        @focusin="onFocusIn"
        @keydown.capture="onKeyDownCapture"
    >""",
)
p.write_text(s)

t = pathlib.Path("tests/components/slider.range-end-ring.test.ts")
s = t.read_text()
sub(
    """// A two-value range rings the end that has keyboard focus, beside the track's ring.
//""",
    """// A two-value range rings the end that has keyboard focus, beside the track's ring, and a
// press leaves no ring on either end.
//""",
)
sub(
    """// cascade, so the rules are read from the stylesheet and the hook from the mounted tree.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
""",
    """// cascade, so the rules are read from the stylesheet and the hook from the mounted tree.
//
// reka focuses a thumb from script on a press, and an engine matches that focus as
// `:focus-visible`. happy-dom matches `:focus-visible` on any focus and ignores focus
// options, so the press case stands in an engine's answer on each thumb: a focus is
// visible unless it was taken with `focusVisible: false`.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
""",
)
sub(
    """        expect(body).toMatch(/outline:\\s*var\\(--focus-ring-width\\)\\s+solid\\s+Highlight/);
    });
});
""",
    """        expect(body).toMatch(/outline:\\s*var\\(--focus-ring-width\\)\\s+solid\\s+Highlight/);
    });

    it("takes back the ring a press leaves on either end, and a key brings it back", () => {
        const w = mount(Slider, {
            props: { modelValue: [20, 80], "aria-label": "Enrollment" },
            attachTo: document.body,
        });
        const thumbs = [...w.element.querySelectorAll<HTMLElement>(".slider-thumb")];
        expect(thumbs).toHaveLength(2);
        const ringed = new Set<HTMLElement>();
        for (const thumb of thumbs) {
            // happy-dom lays nothing out, so reka cannot read a value from a move: the
            // grab's own move at the press point (onPointerDown) is left out here
            thumb.hasPointerCapture = () => false;
            const focus = thumb.focus.bind(thumb);
            const matches = thumb.matches.bind(thumb);
            thumb.focus = (options?: FocusOptions) => {
                focus(options);
                if (options?.focusVisible === false) ringed.delete(thumb);
                else ringed.add(thumb);
            };
            thumb.matches = (selector: string) =>
                selector === ":focus-visible"
                    ? document.activeElement === thumb && ringed.has(thumb)
                    : matches(selector);
        }
        const press = (el: HTMLElement, pointerId: number) => {
            el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId }));
            el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId }));
        };
        for (const [i, thumb] of thumbs.entries()) {
            press(thumb, i + 1);
            expect(document.activeElement).toBe(thumb);
            expect(thumb.matches(":focus-visible")).toBe(false);
            // a modifier alone asks for nothing
            thumb.dispatchEvent(new KeyboardEvent("keydown", { key: "Shift", bubbles: true }));
            expect(thumb.matches(":focus-visible")).toBe(false);
            thumb.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
            expect(document.activeElement).toBe(thumb);
            expect(thumb.matches(":focus-visible")).toBe(true);
        }
        // a thumb that already had keyboard focus loses its ring to a press as well
        expect(thumbs[1].matches(":focus-visible")).toBe(true);
        press(thumbs[1], 9);
        expect(thumbs[1].matches(":focus-visible")).toBe(false);
        w.unmount();
    });
});
""",
)
t.write_text(s)
