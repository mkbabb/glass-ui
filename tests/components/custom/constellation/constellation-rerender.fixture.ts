// The page constellation-rerender.browser.test.ts drives: a pinned Constellation whose parent
// passes `pinnedDrift` and `wander` as inline objects and reads a ceiling it can change, so a
// change of the ceiling re-renders the parent and hands the field equal new objects, as a
// site's stage with live controls does. `hold` pauses or freezes the field and lets it go.

import "./constellation-rerender.fixture.css";
import { createApp, h, reactive, ref } from "vue";
import { Constellation } from "@glass/components/constellation";

type Drift = { legStart: number; anchorX: number; anchorY: number };
type Field = { nodes: { x: number; y: number }[]; pinnedIndex: number; pinnedDrift?: Drift };
type Exposed = { field: Field; pinNode(index: number): void; pause(): void; resume(): void };

const state = reactive({ ceiling: 1, freeze: false });
const field = ref<Exposed | null>(null);

export function mount(dark: boolean): void {
    if (dark) document.documentElement.classList.add("dark");
    const host = document.createElement("div");
    host.style.cssText = "width: 100%; height: 320px; position: relative";
    document.body.append(host);
    createApp({
        setup: () => () =>
            h(Constellation, {
                ref: field,
                seed: "glass-ui",
                count: 24,
                pointerReactive: false,
                opacityCeiling: state.ceiling,
                freeze: state.freeze,
                pinned: true,
                pinnedDrift: { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 },
                wander: { minIdle: 1400, jitter: 600 },
            }),
    }).mount(host);
}

/** The parent re-renders: a new ceiling, and equal new behaviour objects. */
export function rerender(): void {
    state.ceiling = state.ceiling === 1 ? 0.9 : 1;
}

export function read() {
    const f = field.value?.field;
    const node = f ? f.nodes[f.pinnedIndex] : undefined;
    return {
        ready: !!node,
        x: node?.x ?? 0,
        y: node?.y ?? 0,
        index: f?.pinnedIndex ?? -1,
        leg: f?.pinnedDrift?.legStart ?? -1,
        anchorX: f?.pinnedDrift?.anchorX ?? 0,
        anchorY: f?.pinnedDrift?.anchorY ?? 0,
    };
}

export function pinNode(index: number): void {
    field.value?.pinNode(index);
}

/** Hold the field by `pause()` or by its `freeze` prop, or let it go. */
export function hold(how: "pause" | "freeze", on: boolean): void {
    if (how === "freeze") state.freeze = on;
    else if (on) field.value?.pause();
    else field.value?.resume();
}
