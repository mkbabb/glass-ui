// The press mark: one on the part under a primary press, by pointer or key, lifted after it.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";
import { Card } from "@glass/components/card";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { Input } from "@glass/components/input";
import { NumberField, NumberFieldInput, NumberFieldStep } from "@glass/components/number-field";
import { PagerDots } from "@glass/components/pager-dots";
import { Tooltip, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import {
    engagedMark,
    heldMark,
    installPress,
    isDisabled,
    showPressOn,
} from "@glass/composables/motion/engage/engageMarks";

const marked = () => [...document.querySelectorAll("[data-glass-press]")].map((e) => e.id);
const point = (type: string, target: Element, init: Record<string, unknown> = {}) => {
    const event = new MouseEvent(type, { bubbles: true, composed: true, button: 0, ...init });
    Object.defineProperty(event, "isPrimary", { value: init.isPrimary ?? true });
    target.dispatchEvent(event);
};
const el = (id: string) => document.getElementById(id)!;

beforeEach(() => {
    vi.useFakeTimers();
    installPress();
    installPress();
    document.body.innerHTML = `
        <div id="row" data-engagement="chosen"><button id="act" data-engagement="pressed"><i id="glyph"></i></button><input id="field"></div>
        <button id="off" data-engagement="pressed" disabled></button>
        <div id="still" data-engagement="static"></div>
        <div id="tile" data-engagement="chosen"><p id="words"></p><a id="link" href="#x"></a><select id="own"></select></div>`;
});
afterEach(() => {
    window.dispatchEvent(new Event("blur"));
    vi.useRealTimers();
});

describe("the press mark", () => {
    it("marks the innermost pressable part and lifts after its floor", () => {
        point("pointerdown", el("glyph"));
        expect(marked()).toEqual(["act"]);
        point("pointerup", el("glyph"));
        expect(marked()).toEqual(["act"]);
        vi.advanceTimersByTime(130);
        expect(marked()).toEqual([]);
    });

    it("lifts when a native drag takes the pointer, which sends no release", () => {
        point("pointerdown", el("act"));
        point("dragstart", el("act"));
        vi.advanceTimersByTime(130);
        expect(marked()).toEqual([]);
    });

    it("marks nothing for a disabled or a static part, a second pointer or another button", () => {
        point("pointerdown", el("off"));
        point("pointerdown", el("still"));
        point("pointerdown", el("act"), { isPrimary: false });
        point("pointerdown", el("act"), { button: 2 });
        expect(marked()).toEqual([]);
    });

    it("stops at the first part that answers, a site's own controls included", () => {
        for (const id of ["field", "link", "own"]) {
            point("pointerdown", el(id));
            expect(marked(), id).toEqual([]);
        }
        point("pointerdown", el("words"));
        expect(marked()).toEqual(["tile"]);
    });

    it("shows on the part that draws the control, once", () => {
        showPressOn(el("act"), () => el("glyph"));
        point("pointerdown", el("act"));
        expect(marked()).toEqual(["glyph"]);
    });

    it("leaves a mark a site wrote on its own control", () => {
        el("act").setAttribute("data-glass-press", "own");
        point("pointerdown", el("act"));
        point("pointerup", el("act"));
        vi.advanceTimersByTime(130);
        expect(el("act").getAttribute("data-glass-press")).toBe("own");
    });

    it("takes Space and Enter on the focused part alone", () => {
        el("field").dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
        expect(marked()).toEqual([]);
        el("act").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        expect(marked()).toEqual(["act"]);
        el("act").dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", bubbles: true }));
        vi.advanceTimersByTime(130);
        expect(marked()).toEqual([]);
    });

    it("lifts at once when the window loses focus", () => {
        point("pointerdown", el("act"));
        window.dispatchEvent(new Event("blur"));
        expect(marked()).toEqual([]);
    });
});

it("a control is disabled by any of its three spellings", () => {
    document.body.innerHTML = `<button id="a" disabled></button><i id="b" data-disabled></i><i id="c" aria-disabled="true"></i><i id="d" aria-disabled="false"></i>`;
    expect(["a", "b", "c", "d"].map((id) => isDisabled(el(id)))).toEqual([true, true, true, false]);
});

it("the held and engaged marks are present or absent, never false", () => {
    expect([heldMark(true), heldMark(false)]).toEqual([true, undefined]);
    expect([engagedMark(true), engagedMark(false)]).toEqual(["", undefined]);
});

describe("the press mark on glass's own parts", () => {
    const wrappers: { unmount(): void }[] = [];
    const show = (...args: Parameters<typeof mount>) => {
        const wrapper = mount(args[0] as never, { attachTo: document.body, ...(args[1] as object) });
        wrappers.push(wrapper);
        return wrapper;
    };
    const seen = () => [...document.querySelectorAll("[data-glass-press]")];
    afterEach(() => {
        for (const wrapper of wrappers.splice(0)) wrapper.unmount();
    });

    it("a press on an ExpandableContainer's text or field marks nothing, and its button itself", () => {
        const wrapper = show(ExpandableContainer, {
            slots: { default: () => [h("p", "Words"), h(Input, { "aria-label": "Name" })] },
        });
        for (const part of ["p", "input"]) {
            point("pointerdown", wrapper.find(part).element);
            expect(seen(), part).toEqual([]);
        }
        const button = wrapper.find('[data-mode="expand"]').element;
        point("pointerdown", button);
        expect(seen()).toEqual([button]);
    });

    it("a press on a field in a Card that is pressed marks nothing, and its text the Card", () => {
        const wrapper = show(Card, {
            attrs: { "data-engagement": "chosen" },
            slots: { default: () => [h("p", "Words"), h(Input, { "aria-label": "Name" })] },
        });
        point("pointerdown", wrapper.find("input").element);
        expect(seen()).toEqual([]);
        point("pointerdown", wrapper.find("p").element);
        expect(seen()).toEqual([wrapper.element]);
    });

    it("a pager dot shows one mark, on its pip", () => {
        const wrapper = show(PagerDots, { props: { count: 4, active: 0 } });
        point("pointerdown", wrapper.findAll(".pager-dot")[2]!.element);
        expect(seen()).toEqual([wrapper.findAll(".goo-dot")[2]!.element]);
    });

    it("a hint's own button says it is pressed, and a site's button keeps its class", () => {
        const wrapper = show(TooltipProvider, {
            slots: {
                default: () => [
                    h(Tooltip, () => h(TooltipTrigger, { id: "own-hint" }, () => "?")),
                    h(Tooltip, () =>
                        h(TooltipTrigger, { asChild: true }, () =>
                            h("button", { id: "site-hint", "data-engagement": "chosen" }),
                        ),
                    ),
                ],
            },
        });
        expect(wrapper.find("#own-hint").attributes("data-engagement")).toBe("pressed");
        expect(wrapper.find("#site-hint").attributes("data-engagement")).toBe("chosen");
    });

    it("a NumberField is held by a live step alone, until the hand leaves", async () => {
        const at = async (props: Record<string, unknown>) => {
            const wrapper = show(NumberField, {
                props: { min: 0, max: 5, ...props },
                slots: {
                    default: () => [
                        h(NumberFieldInput, { "aria-label": "Count" }),
                        h(NumberFieldStep, { direction: "increment" }),
                    ],
                },
            });
            await nextTick();
            const field = wrapper.find('[data-slot="number-field"]').element;
            point("pointerdown", wrapper.find('[data-slot="increment"]').element);
            await nextTick();
            const held = field.hasAttribute("data-held");
            window.dispatchEvent(new Event("pointerup"));
            await nextTick();
            return [held, field.hasAttribute("data-held")];
        };
        expect(await at({ modelValue: 2 })).toEqual([true, false]);
        expect(await at({ modelValue: 5 })).toEqual([false, false]);
        expect(await at({ modelValue: 2, disabled: true })).toEqual([false, false]);
        expect(await at({ modelValue: 2, readonly: true })).toEqual([false, false]);
    });
});
