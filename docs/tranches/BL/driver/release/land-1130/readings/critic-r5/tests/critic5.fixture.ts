// Critic round 5: a pinned, drifting Constellation whose parent changes its count and pin live,
// for critic5.browser.test.ts. `read(i)` returns the pin, its drift, and node `i` (pinned or not).
// Errors thrown in a frame are kept in `errors`.
import "../components/custom/constellation/constellation-rerender.fixture.css";
import { createApp, h, reactive, ref } from "vue";
import { Constellation } from "@glass/components/constellation";

type Drift = { legStart: number; nextAt: number; anchorX: number; anchorY: number };
type Field = { nodes: { x: number; y: number }[]; pinnedIndex: number; pinnedDrift?: Drift };
type Exposed = { field: Field; pinNode(index: number): void };
type Props = { count?: number; pinned?: boolean | number };

const state = reactive({ seed: "glass-ui", count: 24, pinned: true as boolean | number });
const field = ref<Exposed | null>(null);
export const errors: string[] = [];

export function mount(dark: boolean, props: Props = {}): void {
    Object.assign(state, props);
    window.addEventListener("error", (e) => errors.push(String(e.message)));
    window.addEventListener("unhandledrejection", (e) => errors.push(String(e.reason)));
    if (dark) document.documentElement.classList.add("dark");
    const host = document.createElement("div");
    host.style.cssText = "width: 100%; height: 320px; position: relative";
    document.body.append(host);
    const app = createApp({
        setup: () => () =>
            h(Constellation, {
                ref: field,
                seed: state.seed,
                count: state.count,
                pinned: state.pinned,
                pointerReactive: false,
                pinnedDrift: { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 },
            }),
    });
    app.config.errorHandler = (e) => errors.push(String(e));
    app.mount(host);
}

export function set(props: Props): void {
    Object.assign(state, props);
}

export function pinNode(index: number): void {
    field.value?.pinNode(index);
}

export function read(watch = -1) {
    const f = field.value?.field;
    const pin = f ? f.nodes[f.pinnedIndex] : undefined;
    const node = f && watch >= 0 ? f.nodes[watch] : undefined;
    return {
        ready: (f?.nodes.length ?? 0) > 0,
        index: f?.pinnedIndex ?? -1,
        nodes: f?.nodes.length ?? 0,
        x: pin?.x ?? 0,
        y: pin?.y ?? 0,
        nx: node?.x ?? 0,
        ny: node?.y ?? 0,
        leg: f?.pinnedDrift?.legStart ?? -1,
        nextAt: f?.pinnedDrift?.nextAt ?? -1,
        armed: (f?.pinnedDrift?.nextAt ?? -1) >= 0,
        anchorX: f?.pinnedDrift?.anchorX ?? 0,
        anchorY: f?.pinnedDrift?.anchorY ?? 0,
        errors: errors.length,
    };
}
