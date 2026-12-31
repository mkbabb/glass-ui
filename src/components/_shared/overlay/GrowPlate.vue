<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch, type HTMLAttributes, type StyleValue } from "vue";
import { X } from "@lucide/vue";
import { useGrowth, type GrowParts, type Lender } from "./grow";

/**
 * The inside of a content element whose plate grows from what was pressed (`grow.ts`): the
 * glass, what the site puts in it, and the edge. None of it has a role, a name or a tab stop.
 *
 * A press on the button's own place while the plate is on its way turns it round (`shut`), so a
 * second press never lands on what came in under the hand. At rest a panel's site puts its close
 * there; a menu, whose rows are all commands, keeps the place for the button itself (`head`).
 */
const props = defineProps<{
    open: boolean;
    trigger: HTMLElement | null | undefined;
    lender: Lender | null;
    /** A line as high as the pressed thing, with its name and a close where its glyph stood. */
    head?: boolean;
    /** What the content element of a plate that does not grow would carry. */
    body: { class?: HTMLAttributes["class"]; "data-plate"?: string; "data-glass-reveal"?: string; "data-seats"?: string; style?: StyleValue };
}>();
const emit = defineEmits<{ shut: [] }>();
defineSlots<{ default?: () => unknown }>();

const [plate, glass, tell, wash, body, edge] = Array.from({ length: 6 }, () => ref<HTMLElement>());
const waits = ref(true);

const growth = useGrowth({
    trigger: () => props.trigger,
    lender: () => props.lender,
    parts: (): GrowParts => ({
        plate: plate!.value!,
        glass: glass!.value!,
        tell: tell!.value!,
        wash: wash!.value!,
        body: body!.value!,
        edge: edge!.value!,
    }),
});

let frame = 0;
function go(open: boolean): void {
    cancelAnimationFrame(frame);
    if (!open) {
        if (waits.value) return leave();
        return growth.close(leave);
    }
    if (!waits.value) return growth.open();
    // The popper places the plate in the tasks after the mount; it is read once it stands.
    frame = requestAnimationFrame(async () => {
        if (props.head) {
            seat();
            // The close at the other side makes the plate narrower: drawn before the trip is measured.
            await nextTick();
            if (!props.open || !plate.value) return;
        }
        growth.open();
        plate!.value!.removeAttribute("data-waits");
        waits.value = false;
    });
}
/** reka keeps a closing plate while its hold runs (`grow.css`); the trip's end is the hold's. */
function leave(): void {
    for (const a of plate!.value?.parentElement?.getAnimations() ?? [])
        if ((a as CSSAnimation).animationName === "glass-reveal-hold") a.finish();
}
const words = props.trigger?.textContent?.trim() ?? "";
const name = props.trigger?.getAttribute("aria-label") ?? words;
const place = {
    "--grow-width": `${props.lender?.box.width}px`,
    "--grow-height": `${props.lender?.box.height}px`,
    "--grow-glyph": `${props.trigger?.querySelector("svg")?.clientWidth || 20}px`,
};
/** Where the press now under way began: on the plate's own things, on the button's place while
 *  the plate moved, or (none) before the plate was there. */
let press: "plate" | "button" | null = null;
function onButton({ clientX: x, clientY: y }: MouseEvent): boolean {
    const box = props.lender?.box;
    return !!box && x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
}
/** The line lies on the button, wherever the window let the plate stand: at its top or its foot,
 *  the close at the side the button is on (a button of words keeps its words, the close past them). */
const [foot, end] = [ref(false), ref(true)];
function seat(): void {
    const [box, own] = [props.lender!.box, plate.value!.getBoundingClientRect()];
    foot.value = box.top + box.bottom > own.top + own.bottom + 1;
    const right = box.left + box.right > own.left + own.right;
    end.value = words !== "" || right !== (getComputedStyle(plate.value!).direction === "rtl");
}
const down = (event: PointerEvent) => void (press = growth.moving() && onButton(event) ? "button" : "plate");
/** The press that opened the plate ends over it, since it lies on its trigger, and that release is
 *  not a pick. Nor is any part of a press on the button's place in flight: it turns the plate round. */
function drop(event: MouseEvent): void {
    if (press === "plate" || (event.type === "click" && event.detail === 0)) return;
    if (press === null && !onButton(event)) return;
    event.stopPropagation();
    event.preventDefault();
    if (press === "button" && event.type === "click") {
        press = null;
        emit("shut");
    }
}
onMounted(() => go(props.open));
watch(() => props.open, go, { flush: "post" });
onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    growth.end();
});
</script>

<template>
    <div ref="plate" class="grow-plate" :data-waits="waits ? '' : undefined" @pointerdown.capture="down" @pointerup.capture="drop" @click.capture="drop">
        <div ref="glass" class="glass-floating glass-overlay-plate grow-glass" :data-plate="props.body['data-plate']" aria-hidden="true"></div>
        <div ref="tell" class="glass-floating glass-overlay-plate grow-tell" :data-plate="props.body['data-plate']" aria-hidden="true"></div>
        <div ref="wash" class="grow-wash" aria-hidden="true"></div>
        <div ref="body" class="grow-held" :style="place" :data-head="head ? (foot ? 'foot' : 'top') : undefined">
            <div v-if="head" class="grow-head" :data-words="words ? '' : undefined" :data-close="end ? 'end' : 'start'" aria-hidden="true" @click="emit('shut')">
                <span class="grow-head__close"><X /></span><span class="grow-head__name">{{ name }}</span>
            </div>
            <div v-bind="props.body" data-grow-body=""><slot /></div>
        </div>
        <div ref="edge" class="grow-edge" aria-hidden="true"></div>
    </div>
</template>
