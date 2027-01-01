// BK #29 W-ROUTE-MOTION — the mechanism half of the grammar's arms.
//
// The CSS half lives at `tests/styles/route-motion.test.ts`. What is held here is the one
// thing the stylesheet cannot state: WINDOW-NOT-CAROUSEL. EXEMPLARS-CODEX I4b measures the
// exemplar's restraint ("only the tapped cell participates; the neighbours do not move"),
// and the View Transitions runtime turns it into a hard requirement — two elements sharing
// one `view-transition-name` in a single state skip the whole transition SILENTLY, with no
// error, no warning, and a suite that stays green. A leaked name from an aborted
// predecessor kills the NEXT navigation the same way. Those two failure modes are the
// subject of every arm below.

import { afterEach, describe, expect, it, vi } from "vitest";
import {
    ROUTE_DIRECTION_PROP,
    ROUTE_LABEL_NAME,
    ROUTE_WINDOW_NAME,
    routeTransition,
} from "@glass/composables/motion/core";

const docMut = document as unknown as { startViewTransition?: unknown };

/** The native shape, driven so the update callback runs and `finished` settles. */
function stubNativeTransition(): void {
    docMut.startViewTransition = (
        arg: (() => void | Promise<void>) | { update: () => void | Promise<void> },
    ) => {
        const update = typeof arg === "function" ? arg : arg.update;
        return { finished: Promise.resolve(update()) };
    };
}

const nameOf = (el: HTMLElement): string =>
    el.style.getPropertyValue("view-transition-name");

afterEach(() => {
    vi.restoreAllMocks();
    delete docMut.startViewTransition;
    document.body.innerHTML = "";
    document.documentElement.style.removeProperty(ROUTE_DIRECTION_PROP);
});

describe("routeTransition — one window at a time", () => {
    it("names the source window and its label, and clears both when it finishes", async () => {
        stubNativeTransition();
        document.body.innerHTML = `<a id="cell"><span data-route-label>Forms</span></a>`;
        const source = document.querySelector<HTMLElement>("#cell")!;
        const label = document.querySelector<HTMLElement>("[data-route-label]")!;

        const seen: string[] = [];
        const { finished } = routeTransition({
            nav: "zoom",
            source,
            mutate: () => {
                seen.push(nameOf(source), nameOf(label));
            },
        });

        expect(seen).toEqual([ROUTE_WINDOW_NAME, ROUTE_LABEL_NAME]);
        await finished;
        expect(nameOf(source)).toBe("");
        expect(nameOf(label)).toBe("");
    });

    it("names the destination inside the update callback, not after it", async () => {
        stubNativeTransition();
        document.body.innerHTML = `<a id="cell"></a><article id="page"></article>`;
        const target = document.querySelector<HTMLElement>("#page")!;

        let nameAtSnapshot = "";
        const { finished } = routeTransition({
            nav: "zoom",
            source: document.querySelector<HTMLElement>("#cell"),
            target: () => target,
            mutate: () => {},
        });
        // The stub resolves `finished` from the update callback's return, so reading
        // after the microtask that settles it is reading the snapshot moment.
        await Promise.resolve();
        nameAtSnapshot = nameOf(target);

        expect(nameAtSnapshot).toBe(ROUTE_WINDOW_NAME);
        await finished;
        expect(nameOf(target)).toBe("");
    });

    it("sweeps a leaked name before it writes — the silent-skip class", async () => {
        stubNativeTransition();
        document.body.innerHTML = `<a id="stale"></a><a id="cell"></a>`;
        const stale = document.querySelector<HTMLElement>("#stale")!;
        const cell = document.querySelector<HTMLElement>("#cell")!;
        // An aborted predecessor's residue: two elements would now share one name.
        stale.style.setProperty("view-transition-name", ROUTE_WINDOW_NAME);

        const named: string[] = [];
        await routeTransition({
            nav: "zoom",
            source: cell,
            mutate: () => {
                for (const el of [stale, cell]) {
                    if (nameOf(el) === ROUTE_WINDOW_NAME) named.push(el.id);
                }
            },
        }).finished;

        expect(named).toEqual(["cell"]);
    });

    it("names nothing at all on the cut, which is what makes it a cut", async () => {
        stubNativeTransition();
        document.body.innerHTML = `<a id="cell"><span data-route-label>x</span></a>`;
        const source = document.querySelector<HTMLElement>("#cell")!;

        let nameDuring = "unset";
        await routeTransition({
            nav: "route",
            source,
            mutate: () => {
                nameDuring = nameOf(source);
            },
        }).finished;

        expect(nameDuring).toBe("");
    });

    it("restores a name the caller already owned rather than clearing it", async () => {
        stubNativeTransition();
        document.body.innerHTML = `<a id="cell"></a>`;
        const source = document.querySelector<HTMLElement>("#cell")!;
        source.style.setProperty("view-transition-name", "consumer-owned");

        await routeTransition({ nav: "zoom", source, mutate: () => {} }).finished;

        expect(nameOf(source)).toBe("consumer-owned");
    });
});

describe("routeTransition — a right-to-left page is mirrored once, in the sheet", () => {
    it("writes the direction it was given in either writing direction", async () => {
        stubNativeTransition();
        const root = document.documentElement;
        const written: string[] = [];
        for (const dir of ["ltr", "rtl"]) {
            root.dir = dir;
            root.style.direction = dir;
            await routeTransition({
                nav: "lateral",
                direction: 1,
                mutate: () => {
                    written.push(root.style.getPropertyValue(ROUTE_DIRECTION_PROP));
                },
            }).finished;
        }
        root.removeAttribute("dir");
        root.style.removeProperty("direction");

        expect(written).toEqual(["1", "1"]);
    });
});

describe("routeTransition — an unmatched window degrades to the root cross-fade", () => {
    // A NAMED half with no partner is not a transition, it is an extra layer. The runtime
    // composites it over the root pair under `plus-lighter`, so an arrival reaching α=1 on
    // the handover clock lands on a root pair still conserving to 1 and the rect sums to
    // ~1.9 — the flash G-NO-FLASH names, pointed the other way. The demo's primary rail
    // path reaches it: the catalog declares section paths, a category chip pushes a story
    // path, so `zoom` resolves a destination window with no source to hand over from.
    //
    // The two directions are not symmetric, and only one of them is JS's to fix. A source
    // that resolved nothing is known BEFORE the old state is captured, so the mechanism
    // simply declines to name the destination and the class degrades to the conserved root
    // cross-fade it already documents. A source that resolved and a destination that did
    // not is known only AFTER the capture, and a captured name cannot be un-named — that
    // half is conserved in the sheet, by the `:only-child` forks the CSS arms hold.
    it("declines to name the destination when the source resolved nothing", async () => {
        stubNativeTransition();
        document.body.innerHTML = `<article id="page"></article>`;
        const target = document.querySelector<HTMLElement>("#page")!;

        const { finished } = routeTransition({
            nav: "zoom",
            source: null,
            target: () => target,
            mutate: () => {},
        });
        await Promise.resolve();
        const nameAtSnapshot = nameOf(target);

        expect(nameAtSnapshot).toBe("");
        await finished;
        expect(nameOf(target)).toBe("");
    });

    it("keeps the captured source named when the destination resolves nothing", async () => {
        stubNativeTransition();
        document.body.innerHTML = `<a id="cell"></a>`;
        const source = document.querySelector<HTMLElement>("#cell")!;
        const resolve = vi.fn(() => null);

        let nameDuring = "";
        const { finished } = routeTransition({
            nav: "collapse",
            source,
            target: resolve,
            mutate: () => {
                nameDuring = nameOf(source);
            },
        });
        await finished;

        // The old state is captured with the name — that is the irreversible half, and the
        // sheet conserves it. What the mechanism owes is that it asked, and that it
        // fabricated nothing on the new side.
        expect(nameDuring).toBe(ROUTE_WINDOW_NAME);
        expect(resolve).toHaveBeenCalledTimes(1);
        expect(nameOf(source)).toBe("");
        expect(document.querySelectorAll(`[style*="${ROUTE_WINDOW_NAME}"]`)).toHaveLength(
            0,
        );
    });
});

describe("routeTransition — the lateral push's sign", () => {
    it("writes the direction for the duration and removes it after", async () => {
        stubNativeTransition();
        const root = document.documentElement;

        let during = "";
        await routeTransition({
            nav: "lateral",
            direction: -3,
            mutate: () => {
                during = root.style.getPropertyValue(ROUTE_DIRECTION_PROP);
            },
        }).finished;

        // The sign, never the magnitude — a caller's index delta is not a distance.
        expect(during).toBe("-1");
        expect(root.style.getPropertyValue(ROUTE_DIRECTION_PROP)).toBe("");
    });

    it("leaves the property unwritten when the direction is unknown", async () => {
        stubNativeTransition();
        const root = document.documentElement;

        let during = "unset";
        await routeTransition({
            nav: "lateral",
            mutate: () => {
                during = root.style.getPropertyValue(ROUTE_DIRECTION_PROP);
            },
        }).finished;

        expect(during).toBe("");
    });
});

describe("routeTransition — where a lateral crossing's cards stand", () => {
    const root = document.documentElement;
    const at = (el: Element, x: number, y: number, width: number) => {
        el.getBoundingClientRect = () => new DOMRect(x, y, width, 100);
    };
    const read = () => ({
        page: root.hasAttribute("data-route-page"),
        dx: root.style.getPropertyValue("--route-window-dx"),
        dy: root.style.getPropertyValue("--route-window-dy"),
        share: root.style.getPropertyValue("--route-window-share"),
    });
    const CLEAR = { page: false, dx: "", dy: "", share: "" };

    /** What the root carries when the update callback has run, and after the end. */
    async function crossing(options: { page?: boolean; source: boolean; target: boolean }) {
        let during = CLEAR;
        docMut.startViewTransition = ((arg: unknown) => {
            const update = typeof arg === "function" ? arg : (arg as { update: () => unknown }).update;
            const done = Promise.resolve(update()).then(() => {
                during = read();
            });
            return { finished: done, ready: done, updateCallbackDone: done, skipTransition() {} };
        }) as typeof docMut.startViewTransition;
        document.body.innerHTML = `<article id="a"></article><article id="b"></article>`;
        const [a, b] = document.querySelectorAll<HTMLElement>("article");
        at(a!, 10, 40, 300);
        at(b!, 110, 20, 600);
        await routeTransition({
            nav: "lateral",
            direction: 1,
            page: options.page,
            source: options.source ? a : null,
            target: () => (options.target ? b! : null),
            mutate: () => {},
        }).finished;
        return { during, after: read() };
    }

    it("writes the old window's place against the new one, and clears it", async () => {
        const { during, after } = await crossing({ source: true, target: true });
        expect(during).toEqual({ page: false, dx: "-100px", dy: "20px", share: "0.5" });
        expect(after).toEqual(CLEAR);
    });

    it("moves the page where there is no window and the site asks", async () => {
        const asked = await crossing({ page: true, source: false, target: false });
        expect(asked.during.page).toBe(true);
        expect(asked.after).toEqual(CLEAR);
        const unasked = await crossing({ source: false, target: false });
        expect(unasked.during).toEqual(CLEAR);
    });

    it("moves the page where the destination has no window", async () => {
        const { during } = await crossing({ source: true, target: false });
        expect(during.page).toBe(true);
    });
});

describe("routeTransition — a crossing begun before the last one ends", () => {
    const root = document.documentElement;
    const nav = "lateral" as const;

    /** The engine's shape: each update runs in its own task, and a crossing that a later one
     *  skips finishes once its update has run. */
    function stubEngine() {
        const runs: { update: () => Promise<void>; end: () => void }[] = [];
        docMut.startViewTransition = ((arg: unknown) => {
            const update = typeof arg === "function" ? arg : (arg as { update: () => unknown }).update;
            let end = () => {};
            const finished = new Promise<void>((resolve) => (end = resolve));
            runs.push({ update: async () => void (await update()), end });
            return { finished };
        }) as typeof docMut.startViewTransition;
        return runs;
    }
    const cards = () => {
        document.body.innerHTML = `<article id="a"></article><article id="b"></article>`;
        const [a, b] = document.querySelectorAll<HTMLElement>("article");
        for (const el of [a!, b!]) el.getBoundingClientRect = () => new DOMRect(0, 0, 300, 100);
        return [a!, b!] as const;
    };
    const direction = () => root.style.getPropertyValue(ROUTE_DIRECTION_PROP);
    const placed = () => root.hasAttribute("data-route-placed");

    it("keeps its side, its names and its place when the first finishes under it", async () => {
        const runs = stubEngine();
        const [a, b] = cards();
        const first = routeTransition({ nav, direction: 1, source: a, target: () => b, mutate: () => {} });
        await runs[0]!.update();
        expect([direction(), nameOf(b), placed()]).toEqual(["1", ROUTE_WINDOW_NAME, true]);

        // The arriving card of the first is the leaving card of the second.
        const second = routeTransition({ nav, direction: -1, source: b, target: () => a, mutate: () => {} });
        expect([nameOf(a), nameOf(b), placed()]).toEqual(["", ROUTE_WINDOW_NAME, false]);
        runs[0]!.end();
        await first.finished;
        expect([direction(), nameOf(b)]).toEqual(["-1", ROUTE_WINDOW_NAME]);

        await runs[1]!.update();
        expect([direction(), nameOf(a), placed()]).toEqual(["-1", ROUTE_WINDOW_NAME, true]);
        runs[1]!.end();
        await second.finished;
        expect([direction(), nameOf(a), nameOf(b), placed()]).toEqual(["", "", "", false]);
    });

    it("writes nothing for the first when its update runs after the second began", async () => {
        const runs = stubEngine();
        const [a, b] = cards();
        const mutate = vi.fn();
        const first = routeTransition({ nav, direction: 1, source: a, target: () => b, mutate });
        routeTransition({ nav, direction: -1, page: true, mutate: () => {} });
        await runs[0]!.update();
        expect(mutate).toHaveBeenCalledTimes(1);
        expect([nameOf(a), nameOf(b), placed()]).toEqual(["", "", false]);
        await runs[1]!.update();
        runs[0]!.end();
        await first.finished;
        expect(root.hasAttribute("data-route-page")).toBe(true);
        runs[1]!.end();
        await new Promise((resolve) => setTimeout(resolve));
        expect(root.hasAttribute("data-route-page")).toBe(false);
    });

    it("gives a site its own name back when it is interrupted, and leaves a later one alone", async () => {
        const runs = stubEngine();
        const [a, b] = cards();
        a.style.setProperty("view-transition-name", "consumer-owned");
        routeTransition({ nav, source: a, mutate: () => {} });
        routeTransition({ nav, source: b, mutate: () => {} });
        expect(nameOf(a)).toBe("consumer-owned");
        b.style.setProperty("view-transition-name", "written-since");
        runs[1]!.end();
        await new Promise((resolve) => setTimeout(resolve));
        expect(nameOf(b)).toBe("written-since");
    });

    it("clears a window that is both the source and the destination", async () => {
        stubNativeTransition();
        const [a] = cards();
        await routeTransition({ nav, source: a, target: () => a, mutate: () => {} }).finished;
        expect(nameOf(a)).toBe("");
    });
});

describe("routeTransition — the substrate's fallbacks still apply", () => {
    it("runs the mutation with no snapshot when the API is absent", async () => {
        delete docMut.startViewTransition;
        document.body.innerHTML = `<a id="cell"></a>`;
        const source = document.querySelector<HTMLElement>("#cell")!;
        const mutate = vi.fn();

        await routeTransition({ nav: "zoom", source, mutate }).finished;

        expect(mutate).toHaveBeenCalledTimes(1);
        expect(nameOf(source)).toBe("");
    });
});

describe("routeTransition — under Reduce Motion nothing is named", () => {
    // The sheet's reduced rule holds every group at its new box. A named window's old
    // picture would then be drawn at the destination's size while it fades, so the
    // mechanism names nothing there and the root pair carries the cross-fade.
    it("names neither the window nor its label, on either side, and still runs the transition", async () => {
        stubNativeTransition();
        const original = window.matchMedia;
        window.matchMedia = ((query: string) => ({
            matches: query.includes("prefers-reduced-motion"),
            media: query,
            addEventListener: () => {},
            removeEventListener: () => {},
        })) as unknown as typeof window.matchMedia;
        try {
            document.body.innerHTML = `<a id="cell"><span data-route-label>Forms</span></a><article id="page"></article>`;
            const source = document.querySelector<HTMLElement>("#cell")!;
            const label = document.querySelector<HTMLElement>("[data-route-label]")!;
            const target = document.querySelector<HTMLElement>("#page")!;
            const seen: string[] = [];
            const mutate = vi.fn(() => {
                seen.push(nameOf(source), nameOf(label));
            });

            const { finished } = routeTransition({ nav: "zoom", source, target: () => target, mutate });
            await Promise.resolve();
            seen.push(nameOf(target));
            await finished;

            expect(mutate).toHaveBeenCalledTimes(1);
            expect(seen).toEqual(["", "", ""]);
        } finally {
            window.matchMedia = original;
        }
    });
});
