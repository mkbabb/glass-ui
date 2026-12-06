// Critic, round 1: gaggle's case. A TooltipTrigger as-child placed on DarkModeToggle: the
// trigger's state after a hover, a pointer leave, a focus and a blur.
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";

const Fixture = defineComponent({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, DarkModeToggle },
    template: `
        <TooltipProvider :delay-duration="0">
            <Tooltip>
                <TooltipTrigger as-child><DarkModeToggle aria-label="Dark mode" /></TooltipTrigger>
                <TooltipContent>Switch the theme</TooltipContent>
            </Tooltip>
        </TooltipProvider>
    `,
});
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
afterEach(() => { document.body.innerHTML = ""; });

describe("critic: TooltipTrigger as-child on DarkModeToggle", () => {
    it("reads the trigger's state through hover, leave, focus and blur", async () => {
        const w = mount(Fixture, { attachTo: document.body });
        const b = w.get("button");
        const states: Record<string, string | undefined> = {};
        const pe = (type: string) => b.element.dispatchEvent(new PointerEvent(type, { bubbles: type !== "pointerleave" && type !== "pointerenter", pointerType: "mouse", pointerId: 1, clientX: 5, clientY: 5 }));
        pe("pointerenter"); pe("pointermove"); await wait(60); await nextTick();
        states.hover = b.attributes("data-state");
        pe("pointerleave"); await wait(60); await nextTick();
        states.leave = b.attributes("data-state");
        (b.element as HTMLElement).focus(); await wait(60); await nextTick();
        states.focus = b.attributes("data-state");
        (b.element as HTMLElement).blur(); await wait(60); await nextTick();
        states.blur = b.attributes("data-state");
        w.unmount();
        expect(JSON.stringify(states)).toBe("print");
    });
});
