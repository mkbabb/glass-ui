// Critic round 2: a frame sampler for the mounts that read view-transition pseudo-elements and v-if'd nodes.
// `frames(read, ms)` calls `read` on every animation frame for `ms` and returns the rows, each with its time.
export function frames<T>(read: () => T, ms: number): Promise<Array<{ t: number; v: T }>> {
    return new Promise((resolve) => {
        const rows: Array<{ t: number; v: T }> = [];
        const t0 = performance.now();
        const tick = (now: number) => {
            rows.push({ t: +(now - t0).toFixed(1), v: read() });
            if (now - t0 < ms) requestAnimationFrame(tick);
            else resolve(rows);
        };
        requestAnimationFrame(tick);
    });
}

/** Whether a view transition is running, where the engine can say. */
export function vtActive(): boolean | null {
    try {
        return document.documentElement.matches(":active-view-transition");
    } catch {
        return null;
    }
}

/** A view-transition pseudo-element's computed values, read only while a transition runs. */
export function pseudo(name: string, props: string[]): Record<string, string> | null {
    if (vtActive() === false) return null;
    const cs = getComputedStyle(document.documentElement, name);
    const out: Record<string, string> = {};
    for (const p of props) out[p] = cs.getPropertyValue(p);
    return out;
}

/** Every animation on a view-transition pseudo-element: its name, pseudo, clock and progress. */
export function vtAnims(): Array<Record<string, unknown>> {
    return document
        .getAnimations()
        .filter((a) => ((a.effect as KeyframeEffect | null)?.pseudoElement ?? "").startsWith("::view-transition"))
        .map((a) => {
            const e = a.effect as KeyframeEffect;
            const t = e.getTiming();
            const c = e.getComputedTiming();
            return {
                name: (a as CSSAnimation).animationName ?? a.constructor.name,
                pseudo: e.pseudoElement,
                duration: t.duration,
                easing: t.easing,
                progress: c.progress == null ? null : +c.progress.toFixed(3),
            };
        });
}
