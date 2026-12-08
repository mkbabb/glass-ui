// Critic round 3: a pinned, drifting Constellation whose seed a parent changes live, for
// reseed.browser.test.ts. `pause`, `resume` and `seed` drive it; `read` returns the pinned node
// and its drift's anchor.
import "../components/custom/constellation/constellation-rerender.fixture.css";
import { createApp, h, reactive, ref } from "vue";
import { Constellation } from "@glass/components/constellation";

type Drift = { legStart: number; nextAt: number; anchorX: number; anchorY: number };
type Field = { nodes: { x: number; y: number }[]; pinnedIndex: number; pinnedDrift?: Drift };
type Exposed = { field: Field; pause(): void; resume(): void };

const state = reactive({ seed: "glass-ui" });
const field = ref<Exposed | null>(null);

export function mount(dark: boolean, seed: string): void {
    state.seed = seed;
    if (dark) document.documentElement.classList.add("dark");
    const host = document.createElement("div");
    host.style.cssText = "width: 100%; height: 320px; position: relative";
    document.body.append(host);
    createApp({
        setup: () => () =>
            h(Constellation, {
                ref: field,
                seed: state.seed,
                count: 24,
                pointerReactive: false,
                pinned: true,
                pinnedDrift: { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 },
            }),
    }).mount(host);
}

export function seed(value: string): void {
    state.seed = value;
}

export function pause(): void {
    field.value?.pause();
}

export function resume(): void {
    field.value?.resume();
}

export function read() {
    const f = field.value?.field;
    const node = f ? f.nodes[f.pinnedIndex] : undefined;
    return {
        ready: !!node,
        x: node?.x ?? 0,
        y: node?.y ?? 0,
        leg: f?.pinnedDrift?.legStart ?? -1,
        armed: (f?.pinnedDrift?.nextAt ?? -1) >= 0,
        anchorX: f?.pinnedDrift?.anchorX ?? 0,
        anchorY: f?.pinnedDrift?.anchorY ?? 0,
    };
}
