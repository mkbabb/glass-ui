// The dock's travel is played by the browser (`Element.animate`, playTravel.ts), and the DOM
// these tests run in plays none. This stands in for it: every animation runs its delay and
// duration on the test's own clock, is kept with its keyframes, and settles as a browser's
// does. `boxes` gives an element the box a layout would.
import { vi } from "vitest";

export interface Played {
    el: Element;
    pseudo?: string;
    frames: Keyframe[];
    ms: number;
    startedAt: number;
    state: "running" | "finished" | "cancelled";
}
export type BoxOf = (el: Element) => { left: number; top: number; width: number; height: number } | null;

export function playsAnimations(boxes: BoxOf = () => null): { played: Played[]; restore: () => void } {
    const played: Played[] = [];
    // tests/setup.ts gives HTMLElement its own inert pair, so both prototypes are set.
    const protos = [Element.prototype, HTMLElement.prototype] as unknown as Record<string, unknown>[];
    const had = protos.map((p) => ["animate", "getAnimations"].map((name) => Object.getOwnPropertyDescriptor(p, name)));
    const timeline = Object.getOwnPropertyDescriptor(document, "timeline");
    Object.defineProperty(document, "timeline", { configurable: true, value: { get currentTime() { return performance.now(); } } });
    const animate = function (this: Element, frames: Keyframe[], timing: KeyframeAnimationOptions) {
        const ms = Number(timing.duration ?? 0) + Number(timing.delay ?? 0);
        const run: Played = { el: this, pseudo: timing.pseudoElement ?? undefined, frames, ms, startedAt: performance.now(), state: "running" };
        played.push(run);
        let land!: () => void;
        let drop!: (e: Error) => void;
        const finished = new Promise<void>((yes, no) => ((land = yes), (drop = no)));
        finished.catch(() => {});
        const end = (): void => {
            if (run.state === "running") (run.state = "finished"), land();
        };
        const timer = setTimeout(end, ms);
        return {
            finished,
            startTime: run.startedAt,
            get currentTime() {
                return run.state === "running" ? performance.now() - run.startedAt : ms;
            },
            finish: () => (clearTimeout(timer), end()),
            cancel: () => {
                clearTimeout(timer);
                if (run.state === "running") (run.state = "cancelled"), drop(new Error("cancelled"));
            },
        };
    };
    for (const p of protos) Object.defineProperties(p, { animate: { configurable: true, writable: true, value: animate }, getAnimations: { configurable: true, writable: true, value: () => [] } });
    if (!("CSSTransition" in globalThis)) vi.stubGlobal("CSSTransition", class {});
    // happy-dom holds a MutationObserver's callback through a WeakRef alone, so a collection
    // half way through a file leaves the run's observer deaf. A strong one keeps it.
    vi.stubGlobal("WeakRef", class { constructor(private readonly held: unknown) {} deref() { return this.held; } });
    const rect = vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
        const b = boxes(this) ?? { left: 0, top: 0, width: 0, height: 0 };
        return DOMRect.fromRect({ x: b.left, y: b.top, width: b.width, height: b.height });
    });
    return {
        played,
        restore: () => {
            rect.mockRestore();
            protos.forEach((p, i) =>
                ["animate", "getAnimations"].forEach((name, k) => {
                    const was = had[i]![k];
                    if (was) Object.defineProperty(p, name, was);
                    else Reflect.deleteProperty(p, name);
                }),
            );
            if (timeline) Object.defineProperty(document, "timeline", timeline);
            else Reflect.deleteProperty(document, "timeline");
            vi.unstubAllGlobals();
        },
    };
}
