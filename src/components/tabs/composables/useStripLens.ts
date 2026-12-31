// The strip's lens (composables/motion/morph/lens.ts): the mark of the selected tab, laid over the
// row at rest too. It holds a second copy of the row in the full ink and heavier, so whatever it
// covers reads as chosen.
import { onBeforeUnmount, onMounted, ref, watch, type Ref } from "vue";
import { createLens } from "../../../composables/motion/morph/lens";
import { createStripStage } from "./stripStage";

export interface UseStripLensOptions {
    strip: Ref<HTMLElement | null>;
    port: Ref<HTMLElement | null>;
    lens: Ref<HTMLElement | null>;
    tabs: Ref<HTMLElement[]>;
    selected: () => number;
    vertical: () => boolean;
    on: () => boolean;
    select: (index: number) => void;
}

export function useStripLens(o: UseStripLensOptions): { held: Ref<boolean>; scroller: () => HTMLElement | null } {
    const held = ref(false);
    const stage = createStripStage(() => o.strip.value, () => o.port.value, () => o.lens.value, () => o.tabs.value[o.selected()]);
    const lens = createLens({
        host: () => o.strip.value,
        bar: () => o.strip.value,
        lens: () => o.lens.value,
        places: () => o.tabs.value,
        copies: () => [...(o.lens.value?.querySelectorAll<HTMLElement>(".segmented-lens__tab") ?? [])],
        chosen: o.selected,
        vertical: o.vertical,
        on: o.on,
        rests: true,
        pans: () => (o.strip.value?.hasAttribute("data-overflow") ? stage.scroller() : null),
        choose: o.select,
        stage: stage.set,
        held: (now) => (held.value = now),
        drawn: (now) => o.strip.value?.toggleAttribute("data-lens", now),
    });
    watch(o.selected, () => void lens.follow(), { flush: "post" });
    watch(
        [o.strip, o.lens],
        ([strip, node], _, clean) => {
            if (!strip || !node) return;
            lens.rest();
            const off = lens.attach(strip);
            const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => lens.rest());
            for (const el of [strip, o.port.value, ...o.tabs.value]) if (el) ro?.observe(el);
            // A live change of direction moves the row and resizes nothing.
            const mo = typeof MutationObserver === "undefined" ? null : new MutationObserver(() => lens.rest());
            mo?.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
            clean(() => {
                off();
                ro?.disconnect();
                mo?.disconnect();
                lens.stop();
            });
        },
        { flush: "post" },
    );
    onMounted(() => lens.rest());
    onBeforeUnmount(() => (lens.unmount(), lens.stop()));
    return { held, scroller: stage.scroller };
}
