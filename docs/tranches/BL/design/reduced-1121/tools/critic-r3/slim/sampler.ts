// window.__sample(specs, ms): from the next animation frame for `ms`, each frame reads, for every spec,
// the computed value of each named property of the first element matching `sel` (or of its `pseudo`),
// and its box. A missing element reads null. Rows carry the frame's time from the call.
type Spec = { key: string; sel: string; pseudo?: string; props: string[]; root?: boolean };
type Row = { t: number; v: Record<string, Record<string, string> | null> };
declare global {
    interface Window {
        __sample: (specs: Spec[], ms: number) => Promise<Row[]>;
        __vtAnims: () => Array<Record<string, unknown>>;
        __m?: Record<string, (...a: unknown[]) => unknown>;
    }
}
function read(spec: Spec): Record<string, string> | null {
    const el = spec.root ? document.documentElement : document.querySelector(spec.sel);
    if (!el) return null;
    const cs = getComputedStyle(el, spec.pseudo ?? null);
    const out: Record<string, string> = {};
    for (const p of spec.props) out[p] = cs.getPropertyValue(p);
    if (!spec.pseudo && !spec.root) {
        const b = el.getBoundingClientRect();
        out.__box = `${b.x.toFixed(1)},${b.y.toFixed(1)},${b.width.toFixed(1)},${b.height.toFixed(1)}`;
    }
    return out;
}
export function install(): void {
window.__sample = (specs, ms) =>
    new Promise((resolve) => {
        const rows: Row[] = [];
        const t0 = performance.now();
        const tick = (now: number) => {
            const v: Row["v"] = {};
            for (const s of specs) v[s.key] = read(s);
            rows.push({ t: +(now - t0).toFixed(1), v });
            if (now - t0 < ms) requestAnimationFrame(tick);
            else resolve(rows);
        };
        requestAnimationFrame(tick);
    });
// Every animation on the document's view-transition pseudo-elements, or on any element, as named and timed.
window.__vtAnims = () =>
    document.getAnimations().map((a) => {
        const e = a.effect as KeyframeEffect | null;
        const t = e?.getTiming();
        return {
            name: (a as CSSAnimation).animationName ?? a.constructor.name,
            pseudo: e?.pseudoElement ?? null,
            target: e?.target instanceof Element ? e.target.tagName.toLowerCase() : null,
            duration: t?.duration ?? null,
            easing: t?.easing ?? null,
            delay: t?.delay ?? null,
        };
    });
}
