// Critic round 4: a pinned, drifting Constellation whose parent changes its seed, count, pin and
// freeze live, for critic4.browser.test.ts. `read` returns the pinned node, its index and its
// drift's anchor.
import "../components/custom/constellation/constellation-rerender.fixture.css";
import { createApp, h, reactive, ref } from "vue";
import { Constellation } from "@glass/components/constellation";

type Drift = { legStart: number; nextAt: number; anchorX: number; anchorY: number };
type Field = { nodes: { x: number; y: number }[]; pinnedIndex: number; pinnedDrift?: Drift };
type Exposed = { field: Field; pinNode(index: number): void };

const state = reactive({ seed: "glass-ui", count: 24, pinned: true as boolean | number, freeze: false });
const field = ref<Exposed | null>(null);

export function mount(dark: boolean, props: { seed?: string; count?: number; pinned?: boolean | number } = {}): void {
    Object.assign(state, props);
    if (dark) document.documentElement.classList.add("dark");
    const host = document.createElement("div");
    host.style.cssText = "width: 100%; height: 320px; position: relative";
    document.body.append(host);
    createApp({
        setup: () => () =>
            h(Constellation, {
                ref: field,
                seed: state.seed,
                count: state.count,
                pinned: state.pinned,
                freeze: state.freeze,
                pointerReactive: false,
                pinnedDrift: { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 },
            }),
    }).mount(host);
}

export function set(props: { seed?: string; count?: number; freeze?: boolean }): void {
    Object.assign(state, props);
}

export function pinNode(index: number): void {
    field.value?.pinNode(index);
}

export function read() {
    const f = field.value?.field;
    const node = f ? f.nodes[f.pinnedIndex] : undefined;
    return {
        ready: (f?.nodes.length ?? 0) > 0,
        index: f?.pinnedIndex ?? -1,
        nodes: f?.nodes.length ?? 0,
        x: node?.x ?? 0,
        y: node?.y ?? 0,
        leg: f?.pinnedDrift?.legStart ?? -1,
        armed: (f?.pinnedDrift?.nextAt ?? -1) >= 0,
        anchorX: f?.pinnedDrift?.anchorX ?? 0,
        anchorY: f?.pinnedDrift?.anchorY ?? 0,
    };
}
