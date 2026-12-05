// The page's log: every pointerdown, pointerup, pointercancel and click the window sees in
// its capture phase (type, pointer type, target, whether the target is in the dock), every
// change of the full layer's press keepalive, and the activations a page counts. `__measure`
// reads the dock after a fold: the keepalive, the press origin, the inert seats, and the
// named seat's box, paint and hit against the dock's box.

type Entry = { t: number; type: string; pointer?: string; target: string; inDock: boolean };
type Log = {
    events: Entry[];
    keepalive: { t: number; on: boolean; origin: string | null }[];
    marks: { t: number; kind: string }[];
    coarse: boolean;
};
declare global {
    interface Window {
        __log: Log;
        __mark: (kind: string) => void;
        __measure: (seat: string) => Record<string, unknown>;
        __dock?: { collapse: () => void; expand: () => void };
    }
}

function describe(target: EventTarget | null): string {
    if (!(target instanceof Element)) return String(target);
    const bits = [target.tagName.toLowerCase()];
    const id = target.getAttribute("data-testid");
    if (id) bits.push(`[data-testid=${id}]`);
    for (const a of ["data-slot", "data-glass-dock-portal", "data-dismissable-layer", "role", "data-section"]) {
        if (target.hasAttribute(a)) bits.push(`[${a}${target.getAttribute(a) ? `=${target.getAttribute(a)}` : ""}]`);
    }
    const cls = target.classList[0];
    if (cls) bits.push(`.${cls}`);
    return bits.join("");
}

function dockEl(): HTMLElement | null {
    return document.querySelector<HTMLElement>("[data-testid=dock]");
}

export function startLog(): void {
    const log: Log = {
        events: [],
        keepalive: [],
        marks: [],
        coarse: window.matchMedia("(pointer: coarse)").matches,
    };
    window.__log = log;
    window.__mark = (kind) => log.marks.push({ t: performance.now(), kind });
    for (const type of ["pointerdown", "pointerup", "pointercancel", "click"]) {
        window.addEventListener(
            type,
            (event) => {
                const dock = dockEl();
                log.events.push({
                    t: performance.now(),
                    type,
                    pointer: (event as PointerEvent).pointerType || undefined,
                    target: describe(event.target),
                    inDock: !!dock && event.composedPath().includes(dock),
                });
            },
            { capture: true },
        );
    }
    let watched: Element | null = null;
    const observer = new MutationObserver(() => {
        const dock = dockEl();
        const full = dock?.querySelector(".dock-layer--full");
        if (!full) return;
        const on = full.classList.contains("is-press-keepalive");
        const last = log.keepalive[log.keepalive.length - 1];
        const origin = dock?.querySelector("[data-dock-press-origin]");
        const name = origin ? (origin.getAttribute("data-testid") ?? origin.getAttribute("aria-label")) : null;
        if (!last || last.on !== on || last.origin !== name) log.keepalive.push({ t: performance.now(), on, origin: name });
    });
    const attach = () => {
        const full = dockEl()?.querySelector(".dock-layer--full");
        if (!full || full === watched) return;
        watched = full;
        observer.observe(full, { attributes: true, subtree: true, attributeFilter: ["class", "data-dock-press-origin", "inert"] });
    };
    new MutationObserver(attach).observe(document.documentElement, { childList: true, subtree: true });

    window.__measure = (seat: string) => {
        const dock = dockEl();
        if (!dock) return { error: "no dock" };
        const full = dock.querySelector<HTMLElement>(".dock-layer--full");
        const el = dock.querySelector<HTMLElement>(`[data-testid=${seat}]`);
        if (!full || !el) return { error: "no layer or seat" };
        const box = (e: Element) => {
            const b = e.getBoundingClientRect();
            return { l: +b.left.toFixed(1), r: +b.right.toFixed(1), t: +b.top.toFixed(1), b: +b.bottom.toFixed(1) };
        };
        let opacity = 1;
        for (let e: Element | null = el; e && e !== document.documentElement; e = e.parentElement) {
            opacity *= Number(getComputedStyle(e).opacity);
        }
        const s = el.getBoundingClientRect();
        const d = dock.getBoundingClientRect();
        const hit = document.elementFromPoint(s.left + s.width / 2, s.top + s.height / 2);
        const origin = dock.querySelector("[data-dock-press-origin]");
        return {
            expanded: dock.classList.contains("expanded"),
            morphing: dock.hasAttribute("data-morphing"),
            keepalive: full.classList.contains("is-press-keepalive"),
            fullInert: full.hasAttribute("inert"),
            origin: origin ? (origin.getAttribute("data-testid") ?? origin.getAttribute("aria-label")) : null,
            inertInLayer: full.querySelectorAll("[inert]").length,
            seatOpacity: +opacity.toFixed(3),
            seatInert: !!el.closest("[inert]"),
            seatHit: !!hit && (hit === el || el.contains(hit)),
            pastDockRight: +(s.right - d.right).toFixed(1),
            clearOfDock: s.left >= d.right || s.right <= d.left || s.top >= d.bottom || s.bottom <= d.top,
            dock: box(dock),
            seat: box(el),
        };
    };
}
