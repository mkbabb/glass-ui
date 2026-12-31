// The lens on a segmented strip (composables/motion/morph/lens.ts). At rest the strip's mark is
// its indicator; from a hand's arrival to its landing the lens stands in for it, with a copy of the
// row's tabs made as the pointer comes to the strip. Let go, it selects the tab it lands on.
import { onBeforeUnmount, watch, type Ref } from "vue";
import { copyOf, createLens, lensNode } from "../../../composables/motion/morph/lens";
import { createStripStage } from "./stripStage";

export interface UseTabLensOptions {
    strip: Ref<HTMLElement | null>;
    port: Ref<HTMLElement | null>;
    indicator: Ref<HTMLElement | null>;
    tabs: Ref<HTMLElement[]>;
    selected: () => number;
    vertical: () => boolean;
    on: () => boolean;
    select: (index: number) => void;
}

export function useTabLens(o: UseTabLensOptions): { scroller: () => HTMLElement | null } {
    let node: HTMLElement | null = null;
    const stage = createStripStage(() => o.strip.value, () => o.port.value, () => node, () => o.tabs.value[o.selected()]);
    let copies: HTMLElement[] = [];

    /** Copy the row as a hand comes to it, in the fill the indicator has. */
    function make(): void {
        if (!o.port.value || !o.on() || !lens.idle() || o.tabs.value.length < 2) return;
        node ??= lensNode("segmented-lens");
        copies = o.tabs.value.map((tab) => {
            const copy = copyOf(tab);
            copy.setAttribute("data-active", "");
            copy.classList.remove("is-disabled");
            return copy;
        });
        node.querySelector(".glass-lens__row")!.replaceChildren(...copies);
        if (o.indicator.value) {
            const rest = getComputedStyle(o.indicator.value);
            node.style.setProperty("--_mark-fill", rest.backgroundColor);
            // An indicator that draws its edge at rest gives the lens the same one.
            node.toggleAttribute("data-edged", !!rest.boxShadow && rest.boxShadow !== "none");
        }
        if (node.parentElement !== o.port.value) o.port.value.append(node);
    }

    const lens = createLens({
        host: () => o.strip.value,
        bar: () => o.strip.value,
        lens: () => (node?.isConnected ? node : null),
        places: () => o.tabs.value,
        copies: () => copies,
        chosen: o.selected,
        vertical: o.vertical,
        on: o.on,
        rests: false,
        pans: () => (o.strip.value?.hasAttribute("data-overflow") ? stage.scroller() : null),
        choose: o.select,
        stage: stage.set,
        drawn(now) {
            const strip = o.strip.value;
            strip?.setAttribute("data-lensed", now ? "" : "goes");
            if (now) return;
            // The selected word has its ink back in the frame the lens goes: its style is worked
            // out here with no transition, so none is left to start.
            const tab = o.tabs.value[o.selected()];
            if (tab) void getComputedStyle(tab).color;
            strip?.removeAttribute("data-lensed");
        },
    });
    let gone = false;
    const arrive = (e: PointerEvent): void => {
        if (e.type === "pointerdown" ? e.pointerType !== "mouse" || !node?.isConnected : e.pointerType === "mouse") make();
    };

    watch(o.selected, () => void lens.follow(), { flush: "post" });
    watch(
        o.strip,
        (strip, _, clean) => {
            if (!strip) return;
            strip.addEventListener("pointerenter", arrive);
            strip.addEventListener("pointerdown", arrive);
            const off = lens.attach(strip);
            clean(() => {
                strip.removeEventListener("pointerenter", arrive);
                strip.removeEventListener("pointerdown", arrive);
                off();
                lens.stop();
                if (!gone) node?.remove();
            });
        },
        { flush: "post", immediate: true },
    );
    // One in the air is drawn on, and goes with the strip.
    onBeforeUnmount(() => {
        gone = !lens.idle();
        lens.unmount();
        lens.stop();
    });
    return { scroller: stage.scroller };
}
