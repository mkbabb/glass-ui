import { afterEach, describe, expect, it, vi } from "vitest";
import { computed, createApp, defineComponent, h, nextTick, ref } from "vue";
import { useDockExpandedSize } from "@glass/components/dock/composables/dockMorphMeasure";
import { useDockMorphOrchestrator } from "@glass/components/dock/composables/useDockMorph";
import { mountComposable } from "../../../utils/mountComposable";
import { TestResizeObserver } from "../../../setup";

type Axis = "horizontal" | "vertical";

/**
 * A stand-in for the engine's layout of a dock, on the morph axis. It follows the
 * DOM's posture (the full pane's `.is-active`), `[data-morphing]` with its reservation,
 * and the inline overrides the measure sets: a pane's `position`, a pane's end margin,
 * and `--dock-expanded-px: initial` on the root.
 *
 * - `chrome`: the root less its pane, per posture class; `chromeNow` overrides it while
 *   a morph interpolates the padding.
 * - `span` / `summary`: the panes' content. The full pane is the run, a scroller that
 *   shrinks to what the host leaves it (`available`); the summary does not shrink.
 * - `reserved`: the box `[data-morphing]` holds the root at.
 * - `scroll`: the run's scroll offset. A layout that resizes the run clamps it, as
 *   WebKit does, and keeps the clamped value after.
 */
function dockModel(axis: Axis = "horizontal") {
    const model = {
        chrome: { expanded: 24, collapsed: 16 },
        chromeNow: null as number | null,
        span: 568,
        summary: 40,
        available: Number.POSITIVE_INFINITY,
        reserved: 0,
        scroll: 0,
    };
    const root = document.createElement("div");
    const content = document.createElement("div");
    const full = document.createElement("div");
    const summary = document.createElement("div");
    root.append(content);
    content.append(full, summary);
    full.append(document.createElement("button"));
    full.classList.add("is-active");
    root.classList.add("expanded");
    const margin = axis === "vertical" ? "margin-block-end" : "margin-inline-end";

    const expanded = () => full.classList.contains("is-active");
    const inFlow = () => {
        if (full.style.getPropertyValue("position") === "relative") return full;
        if (summary.style.getPropertyValue("position") === "relative") return summary;
        return expanded() ? full : summary;
    };
    const chrome = () => model.chromeNow ?? model.chrome[expanded() ? "expanded" : "collapsed"];
    const marginOf = (el: HTMLElement) => Number.parseFloat(el.style.getPropertyValue(margin)) || 0;
    const reserving = () =>
        root.hasAttribute("data-morphing") &&
        root.style.getPropertyValue("--dock-expanded-px") !== "initial";
    const rootSize = (): number => {
        if (reserving()) return model.reserved;
        const pane = inFlow();
        if (pane === summary) return chrome() + model.summary + marginOf(summary);
        return Math.min(chrome() + model.span + marginOf(full), model.available);
    };
    const paneSize = (el: HTMLElement): number => {
        if (el !== inFlow()) return rootSize();
        return rootSize() - chrome() - marginOf(el);
    };
    // The run's box at rest, which the scroll offset belongs to.
    let restBox = 0;
    const settleRun = () => (restBox = paneSize(full));
    const read = (el: HTMLElement) => () => {
        const box = paneSize(full);
        if (box !== restBox) model.scroll = Math.min(model.scroll, Math.max(0, model.span - box));
        return el === root ? rootSize() : paneSize(el);
    };
    for (const el of [root, content, full, summary]) {
        const main = el === content ? () => paneSize(full) : read(el);
        Object.defineProperties(el, {
            offsetWidth: { get: axis === "vertical" ? () => 48 : main },
            offsetHeight: { get: axis === "vertical" ? main : () => 48 },
        });
    }
    Object.defineProperties(full, {
        scrollLeft: { get: () => (axis === "vertical" ? 0 : model.scroll) },
        scrollTop: { get: () => (axis === "vertical" ? model.scroll : 0) },
    });
    full.scrollTo = vi.fn((options?: ScrollToOptions | number) => {
        const to = options as ScrollToOptions;
        model.scroll = (axis === "vertical" ? to.top : to.left) ?? 0;
    }) as typeof full.scrollTo;

    /** Patch the DOM to a posture, as the dock's render does. */
    const posture = (next: "expanded" | "collapsed") => {
        full.classList.toggle("is-active", next === "expanded");
        summary.classList.toggle("is-active", next === "collapsed");
        root.classList.toggle("expanded", next === "expanded");
        root.classList.toggle("collapsed", next === "collapsed");
        settleRun();
    };
    /** A consumer breakpoint re-renders the full pane. */
    const repane = (span: number) => {
        model.span = span;
        full.append(document.createElement("button"));
    };
    const morph = (reserved: number) => {
        root.setAttribute("data-morphing", "");
        model.reserved = reserved;
    };
    const settle = () => {
        root.removeAttribute("data-morphing");
        model.chromeNow = null;
    };
    const px = (name: "expanded" | "collapsed") => root.style.getPropertyValue(`--dock-${name}-px`);
    settleRun();
    return { model, root, content, full, summary, posture, repane, morph, settle, px, settleRun };
}

function mountMeasure(dock: ReturnType<typeof dockModel>, axis: Axis = "horizontal") {
    const mounted = mountComposable(() =>
        useDockExpandedSize({
            rootEl: ref(dock.root),
            contentEl: ref(dock.content),
            expandedEl: ref(dock.full),
            collapsedEl: ref(dock.summary),
            axis: ref(axis),
        }),
    );
    // The frame after the mount: the observer's initial delivery takes the first capture.
    TestResizeObserver.deliverInitial();
    return mounted;
}

/** Let a MutationObserver's microtask run. */
const mutationsSettle = () =>
    new Promise<void>((resolve) => setTimeout(resolve, 0)).then(() => TestResizeObserver.deliverInitial());

/** The window resized, as a host or a phone's toolbar resizes it, and its resize event. */
const viewport = window as unknown as { innerWidth: number; innerHeight: number };
const windowAtLoad = { width: viewport.innerWidth, height: viewport.innerHeight };
function resizeWindow(size: { width?: number; height?: number }): void {
    if (size.width !== undefined) viewport.innerWidth = size.width;
    if (size.height !== undefined) viewport.innerHeight = size.height;
    window.dispatchEvent(new Event("resize"));
}
afterEach(() => {
    viewport.innerWidth = windowAtLoad.width;
    viewport.innerHeight = windowAtLoad.height;
});

/**
 * A dock whose posture follows `expanded` through the morph orchestrator: the render
 * patches the DOM (the model's posture, and the pane `wide` selects), and the arm
 * measures after the patch. `reserved` is what the armed morph reserves.
 */
function orchestrated(dock: ReturnType<typeof dockModel>) {
    const expanded = ref(dock.full.classList.contains("is-active"));
    const wide = ref(true);
    const state = { reserved: "", armedMidMorph: false };
    const host = document.createElement("div");
    document.body.append(host);
    const app = createApp(
        defineComponent({
            setup() {
                const sized = useDockExpandedSize({
                    rootEl: ref(dock.root),
                    contentEl: ref(dock.content),
                    expandedEl: ref(dock.full),
                    collapsedEl: ref(dock.summary),
                    axis: ref("horizontal"),
                });
                useDockMorphOrchestrator({
                    rootEl: ref(dock.root),
                    outerActiveLayer: computed(() => (expanded.value ? "full" : "summary")),
                    geometry: {
                        ...sized,
                        measure: () => {
                            state.armedMidMorph = dock.root.hasAttribute("data-morphing");
                            sized.measure();
                        },
                    },
                    onMorphActiveChange: (active) => {
                        if (active) {
                            state.reserved = dock.px("expanded");
                            dock.model.reserved = Number.parseFloat(state.reserved);
                        }
                    },
                });
                return () => {
                    dock.posture(expanded.value ? "expanded" : "collapsed");
                    dock.model.span = wide.value ? 568 : 136;
                    return h("div");
                };
            },
        }),
    );
    app.mount(host);
    TestResizeObserver.deliverInitial();
    return {
        expanded,
        wide,
        state,
        unmount: () => {
            app.unmount();
            host.remove();
        },
    };
}

describe("useDockExpandedSize", () => {
    // Until the dock has rested expanded once, the expanded endpoint is read with the
    // chrome the root has now; the first expand reads it at rest when it arms. Here the
    // two postures share their chrome.
    it("reads both endpoints from the root laid out in each posture", () => {
        const dock = dockModel();
        dock.model.chrome.collapsed = 24;
        dock.model.summary = 32;
        dock.posture("collapsed");
        const { unmount } = mountMeasure(dock);

        expect(dock.px("collapsed")).toBe("56px");
        expect(dock.px("expanded")).toBe("592px");
        unmount();
    });

    it("an expanded dock publishes the expanded endpoint and reads the collapsed one when it collapses", async () => {
        const dock = dockModel();
        const { unmount } = mountMeasure(dock);
        expect(dock.px("expanded")).toBe("592px");
        expect(dock.px("collapsed")).toBe("");

        dock.posture("collapsed");
        dock.summary.append(document.createElement("span"));
        await mutationsSettle();
        expect(dock.px("collapsed")).toBe("56px");
        expect(dock.px("expanded")).toBe("592px");
        unmount();
    });

    it("does not impose the coarse target floor on non-interactive geometry", () => {
        const dock = dockModel();
        dock.model.summary = 28;
        dock.model.chrome.collapsed = 4;
        dock.posture("collapsed");
        const { unmount } = mountMeasure(dock);

        expect(dock.px("collapsed")).toBe("32px");
        unmount();
    });

    it("does not take an endpoint from the reserved, transformed mid-morph root", async () => {
        const dock = dockModel();
        dock.model.chrome.collapsed = 24;
        dock.model.summary = 32;
        dock.posture("collapsed");
        const { unmount } = mountMeasure(dock);
        expect(dock.px("expanded")).toBe("592px");

        // Mid-collapse the root is held at a reserved box that is neither endpoint, and the
        // window's width changes, which captures through the morph.
        dock.morph(400);
        dock.root.getBoundingClientRect = () => ({ width: 400 * 0.4 }) as DOMRect;
        resizeWindow({ width: 800 });

        expect(dock.px("expanded")).toBe("592px");
        expect(dock.px("collapsed")).toBe("56px");
        unmount();
    });

    it("recaptures the settled layout box on a vertical dock", () => {
        let resize!: () => void;
        class ActiveResizeObserver {
            constructor(callback: ResizeObserverCallback) {
                resize = () => callback([], this as unknown as ResizeObserver);
            }
            observe() {}
            disconnect() {}
        }
        vi.stubGlobal("ResizeObserver", ActiveResizeObserver);

        const dock = dockModel("vertical");
        dock.model.span = 257;
        dock.model.chrome = { expanded: 20, collapsed: 20 };
        dock.model.summary = 60;
        const { unmount } = mountMeasure(dock, "vertical");
        resize(); // the stub's own initial delivery
        expect(dock.px("expanded")).toBe("277px");

        dock.posture("collapsed");
        resize();
        expect(dock.px("collapsed")).toBe("80px");
        expect(dock.px("expanded")).toBe("277px");
        unmount();
        vi.unstubAllGlobals();
    });

    // O-101 · DOCK-STALE-EXPANDED-ENDPOINT. The pane changes while the dock is
    // collapsed, and the expand comes in the same render (value.js's breakpoint). RED on
    // 10.1.1, which reserved the endpoint latched while the old pane was expanded.
    it("the morph reserves the expanded box of the pane patched in with the expand", async () => {
        const dock = dockModel();
        const run = orchestrated(dock);
        expect(dock.px("expanded")).toBe("592px");

        run.expanded.value = false;
        await nextTick();
        dock.settle();
        await nextTick();

        run.state.reserved = "";
        run.wide.value = false;
        run.expanded.value = true;
        await nextTick();

        expect(run.state.reserved, "the endpoint the armed morph reserves").toBe("160px");
        run.unmount();
    });

    // O-101. The pane changes while the dock is collapsed and at rest: the published
    // expanded endpoint follows it at once. RED on 10.1.1.
    it("re-reads the expanded endpoint when the pane changes while collapsed", async () => {
        const dock = dockModel();
        const { unmount } = mountMeasure(dock);
        expect(dock.px("expanded")).toBe("592px");

        dock.posture("collapsed");
        dock.repane(136);
        await mutationsSettle();

        expect(dock.px("expanded")).toBe("160px");
        expect(dock.px("collapsed")).toBe("56px");
        unmount();
    });

    // O-101. The pane changes while an expand morph runs: the reserved box retargets.
    // RED on 10.1.1, whose capture returned early under `[data-morphing]`.
    it("retargets the reserved endpoint when the pane changes mid-morph", async () => {
        const dock = dockModel();
        const { unmount } = mountMeasure(dock);
        dock.morph(592);
        dock.model.chromeNow = 20;
        dock.repane(136);
        await mutationsSettle();

        expect(dock.px("expanded")).toBe("160px");
        unmount();
    });

    // O-101. A collapse is reversed after the pane changed: the expand arms under
    // `[data-morphing]` and must reserve the new pane's box.
    it("a reversed morph reserves the expanded box of the pane it opens onto", async () => {
        const dock = dockModel();
        const run = orchestrated(dock);
        expect(dock.px("expanded")).toBe("592px");

        run.expanded.value = false;
        await nextTick();
        expect(dock.root.hasAttribute("data-morphing")).toBe(true);

        run.state.reserved = "";
        run.wide.value = false;
        run.expanded.value = true;
        await nextTick();

        expect(run.state.armedMidMorph, "the expand armed while the collapse was in flight").toBe(true);
        expect(run.state.reserved, "the endpoint the reversed morph reserves").toBe("160px");
        run.unmount();
    });

    // O-101a, 10.1.2 critique b2 D-2. The pane is constant and wider than a narrow host,
    // so the run scrolls there. The host narrows while a morph runs: no observed box but
    // the host moves (the root is held at its reservation), and the endpoint must follow
    // the host. RED on the round-1 cure, whose per-posture frame encoded the old host. The
    // reading is taken in the resize event, with no frame between, so the frame the
    // change lands in lays out on the new reservation: RED on a cure that left the window
    // to the observers, whose capture through a morph waits a frame.
    it.each([
        ["expanding", "expanded"],
        ["collapsing", "collapsed"],
    ] as const)("follows a host that narrows while the dock is %s", (_, posture) => {
        const dock = dockModel();
        dock.model.span = 952;
        const { unmount } = mountMeasure(dock);
        expect(dock.px("expanded")).toBe("976px");

        dock.posture(posture);
        dock.morph(976);
        dock.model.chromeNow = 20;
        dock.model.available = 390;
        resizeWindow({ width: 390 });
        expect(dock.px("expanded")).toBe("390px");

        // And back: the host widens past the pane's span.
        dock.model.available = 1440;
        resizeWindow({ width: 1440 });
        expect(dock.px("expanded")).toBe("976px");
        unmount();
    });

    // A vertical dock's axis is the window's height: a change of it through a morph is
    // taken in the resize event, as a width change is for a horizontal dock.
    it("a vertical dock follows the window's height while it morphs", () => {
        const dock = dockModel("vertical");
        dock.model.span = 560;
        const { result, unmount } = mountMeasure(dock, "vertical");
        expect(dock.px("expanded")).toBe("584px");

        dock.posture("collapsed");
        dock.morph(584);
        result.anchor();
        dock.model.chromeNow = 20;
        dock.model.available = 500;
        resizeWindow({ height: 520 });
        expect(dock.px("expanded")).toBe("500px");
        unmount();
    });

    // A phone's toolbar resizes the viewport on every frame of its animation, under a dock
    // laid along the screen's bottom edge: the window's height changes and no box an
    // endpoint depends on moves. At rest a resize reads nothing on either axis, since a
    // host the window moves resizes an observed box. RED on 11.1.2, whose resize listener
    // laid the dock out again, the other posture under overrides, on every one of those
    // frames.
    it.each([
        ["horizontal", "at rest open", "height", "expanded", false],
        ["horizontal", "at rest folded", "height", "collapsed", false],
        ["horizontal", "opening", "height", "expanded", true],
        ["horizontal", "folding", "height", "collapsed", true],
        ["horizontal", "at rest folded", "width", "collapsed", false],
        ["vertical", "folding", "width", "collapsed", true],
    ] as const)("a %s dock %s reads nothing when the window's %s changes", (a, _, length, posture, morphing) => {
        const dock = dockModel(a);
        dock.posture(posture);
        const { result, unmount } = mountMeasure(dock, a);
        if (morphing) {
            dock.morph(592);
            result.anchor();
        }
        const reads = vi.spyOn(window, "getComputedStyle");
        const writes = vi.spyOn(dock.root.style, "setProperty");
        const from = length === "height" ? window.innerHeight : window.innerWidth;
        for (let frame = 1; frame <= 18; frame++) resizeWindow({ [length]: from - (50 * frame) / 18 });
        expect(reads).not.toHaveBeenCalled();
        expect(writes).not.toHaveBeenCalled();
        reads.mockRestore();
        writes.mockRestore();
        unmount();
    });

    // The collapsed posture's own rules (`.collapsed[data-summary="empty"]`
    // and the interpolated padding) are chrome the expanded endpoint must not carry,
    // read while the dock is collapsed. A host-bound root does not take the correction.
    it("reads the expanded endpoint with the expanded posture's chrome while collapsed", () => {
        const dock = dockModel();
        const { unmount } = mountMeasure(dock);
        dock.posture("collapsed");
        dock.model.chrome.collapsed = 10;
        TestResizeObserver.deliverInitial();
        expect(dock.px("expanded")).toBe("592px");

        // At rest a host's change reaches the measure as an observed box's entry.
        dock.model.available = 390;
        TestResizeObserver.deliverInitial();
        expect(dock.px("expanded")).toBe("390px");
        unmount();
    });

    // 10.1.2 critique b2 D-1. A capture lays the run out in another box while it reads
    // an endpoint; WebKit clamps a scroller's offset in that layout and keeps the clamped
    // value. The run must keep its scroll position. RED on the round-1 cure, whose
    // `max-content` read reset a scrolled run to its leading edge.
    it("a capture keeps the run's scroll position", async () => {
        const dock = dockModel();
        dock.model.span = 952;
        dock.model.available = 390;
        const { unmount } = mountMeasure(dock);
        dock.model.scroll = 312;

        // At rest expanded the read lays out nothing new.
        dock.repane(952);
        await mutationsSettle();
        expect(dock.model.scroll).toBe(312);
        expect(dock.full.scrollTo).not.toHaveBeenCalled();

        // Collapsed, reading the expanded endpoint lays the run out in flow, where its
        // scroll range (500 - 366) is shorter than the offset, and back.
        dock.posture("collapsed");
        dock.model.scroll = 312;
        dock.repane(500);
        // The capture rides the observer's delivery after the pane's mutation record;
        // under load happy-dom can deliver the record after a zero timeout, so settle
        // until the restore itself is seen.
        await vi.waitFor(async () => {
            await mutationsSettle();
            expect(dock.full.scrollTo).toHaveBeenCalled();
        });
        expect(dock.px("expanded")).toBe("390px");
        expect(dock.model.scroll).toBe(312);
        unmount();
    });
});

// U/B7d M1 · O-7. A capture runs on every content change in either pane, and a dashboard's
// dock changes its section label as the page scrolls. At rest the root is laid out in its own
// posture, so that posture's endpoint is the root as it stands: the capture reads it without
// setting an override, which would force the page through two more layouts for the same number.
// RED on u/b7-glass 01ec9e998, whose rest capture laid the root out again under overrides.
describe("useDockExpandedSize — a capture at rest", () => {
    const overrideWrites = (dock: ReturnType<typeof dockModel>) => {
        const writes: string[] = [];
        for (const [name, el] of [["root", dock.root], ["full", dock.full], ["summary", dock.summary]] as const) {
            const set = el.style.setProperty.bind(el.style);
            el.style.setProperty = (property: string, value: string | null, priority?: string) => {
                const publish = el === dock.root && /^--dock-(expanded|collapsed)-px$/.test(property) && value !== "initial";
                if (!publish) writes.push(`${name} ${property}`);
                return set(property, value, priority);
            };
        }
        return writes;
    };

    it("reads the expanded endpoint of an expanded dock without an override", async () => {
        const dock = dockModel();
        const { unmount } = mountMeasure(dock);
        const writes = overrideWrites(dock);

        dock.repane(600);
        await mutationsSettle();

        expect(dock.px("expanded")).toBe("624px");
        expect(writes).toEqual([]);
        unmount();
    });

    it("reads the collapsed endpoint of a collapsed dock without moving its summary pane", async () => {
        const dock = dockModel();
        dock.model.summary = 32;
        dock.posture("collapsed");
        const { unmount } = mountMeasure(dock);
        const writes = overrideWrites(dock);

        dock.model.summary = 40;
        dock.summary.append(document.createElement("span"));
        await mutationsSettle();

        expect(dock.px("collapsed")).toBe("56px");
        // Never at rest expanded: the expanded endpoint carries the collapsed chrome (16).
        expect(dock.px("expanded")).toBe("584px");
        // The expanded endpoint of a collapsed dock still lays the full pane out in flow.
        expect(writes.filter((w) => w.startsWith("summary position"))).toEqual(["summary position"]);
        expect(writes.filter((w) => w.startsWith("full position"))).toEqual(["full position"]);
        unmount();
    });
});

// atlas U/B7 D-5. A vertical dock's full pane is the run, a block-axis scroller squeezed
// to the collapsed box until the dock seats. Its first expand reserved the squeezed pane,
// so the box held during `[data-morphing]` was the collapsed box and the seats below it
// were outside the hit box until settle. 10.1.2's measure lays the pane out at rest in
// its posture, which covers this case; these arms keep it covered. RED on 10.1.1.
describe("useDockExpandedSize — the first expand of a vertical dock", () => {
    function collapsedVertical(span: number, cap: number) {
        const dock = dockModel("vertical");
        dock.model.chrome = { expanded: 16, collapsed: 16 };
        dock.model.summary = 42;
        dock.model.span = span;
        dock.model.available = cap;
        dock.posture("collapsed");
        return dock;
    }

    it("reserves the run's content span, clamped at the root's max-block-size", () => {
        const dock = collapsedVertical(16 * 46, 480);
        const { unmount } = mountMeasure(dock, "vertical");
        expect(dock.px("collapsed")).toBe("58px");
        expect(dock.px("expanded")).toBe("480px");
        unmount();
    });

    it("reserves chrome plus the content span when it fits under the cap", () => {
        const dock = collapsedVertical(3 * 46, 480);
        const { unmount } = mountMeasure(dock, "vertical");
        // chrome 16 + content 138 = 154
        expect(dock.px("expanded")).toBe("154px");
        unmount();
    });
});


describe("G-M1-6 — the attach capture rides the observer's first delivery (U/B8 PF)", () => {
    /* RED before: `attach()` ended in a synchronous `capture()`, so every dock mount read
       layout inside Vue's flush: one forced layout per figure corner dock, about 80 ms on
       /sci phone scroll (B7D-PERF §5). Mutation: restore the unconditional capture and the
       first expectation reds (the endpoint is already on the root before the frame). */
    it("publishes nothing in the mount flush and both endpoints on the first delivery", () => {
        const dock = dockModel();
        dock.model.chrome.collapsed = 24;
        dock.model.summary = 32;
        dock.posture("collapsed");
        const { unmount } = mountComposable(() =>
            useDockExpandedSize({
                rootEl: ref(dock.root),
                contentEl: ref(dock.content),
                expandedEl: ref(dock.full),
                collapsedEl: ref(dock.summary),
                axis: ref("horizontal"),
            }),
        );
        expect(dock.px("collapsed")).toBe("");
        expect(dock.px("expanded")).toBe("");
        TestResizeObserver.deliverInitial();
        expect(dock.px("collapsed")).toBe("56px");
        expect(dock.px("expanded")).toBe("592px");
        unmount();
    });

    it("without an observer the capture runs at attach", () => {
        vi.stubGlobal("ResizeObserver", undefined);
        const dock = dockModel();
        const { unmount } = mountComposable(() =>
            useDockExpandedSize({
                rootEl: ref(dock.root),
                contentEl: ref(dock.content),
                expandedEl: ref(dock.full),
                collapsedEl: ref(dock.summary),
                axis: ref("horizontal"),
            }),
        );
        expect(dock.px("expanded")).not.toBe("");
        unmount();
        vi.unstubAllGlobals();
    });
});

describe("a pane mutation captures on the observer's delivery, not in the microtask (U/B8 PF)", () => {
    /* RED before: the MutationObserver called capture() in its microtask, reading a layout the
       patch had just dirtied: a forced layout per Sections-cell change on a phone scroll (glass
       getSize, 107 ms self time on the /sci walk). Mutation: restore the capture and the first
       expectation reds. */
    it("re-observes in the microtask and publishes on the next delivery", async () => {
        const dock = dockModel();
        dock.model.chrome.collapsed = 24;
        dock.model.summary = 32;
        dock.posture("collapsed");
        const { unmount } = mountMeasure(dock);
        expect(dock.px("collapsed")).toBe("56px");
        dock.model.summary = 48;
        dock.summary.append(document.createElement("span"));
        await new Promise<void>((resolve) => setTimeout(resolve, 0));
        expect(dock.px("collapsed")).toBe("56px");
        TestResizeObserver.deliverInitial();
        expect(dock.px("collapsed")).toBe("72px");
        unmount();
    });
});

/**
 * O-110 — the morph's origins. A dock whose collapsed box sits at `collapsed` in the
 * frame before the expand, and whose reserved box lays out at `reserved` once it arms
 * (viewport px, horizontal). `seat` is a `#persistent-end` region's box in both, `layers`
 * the pane container's box in the reserved layout, `summary` the summary pane's box
 * before and after. The painted root is the collapsed box until the scale is lifted.
 */
function anchoredDock(o: {
    collapsed: [number, number];
    reserved: [number, number];
    seat: { before: [number, number]; after: [number, number] };
    layers: [number, number];
    summary: { before: [number, number]; after: [number, number] };
}) {
    const root = document.createElement("div");
    const controls = document.createElement("div");
    const content = document.createElement("div");
    const full = document.createElement("div");
    const summary = document.createElement("div");
    const seat = document.createElement("div");
    controls.className = "dock-controls";
    content.className = "dock-layers";
    seat.className = "dock-persistent dock-persistent-end";
    summary.className = "dock-layer dock-layer--summary is-active";
    full.className = "dock-layer dock-layer--full";
    root.append(controls);
    controls.append(content, seat);
    content.append(full, summary);
    let armed = false;
    const rect = ([l, r]: [number, number]) => ({ left: l, right: r, width: r - l, x: l, top: 0, bottom: 40, height: 40, y: 0 }) as DOMRect;
    const boxes = new Map<HTMLElement, () => [number, number]>([
        [root, () => (!armed ? o.collapsed : root.style.getPropertyValue("scale") === "none" ? o.reserved : o.collapsed)],
        [seat, () => (armed ? o.seat.after : o.seat.before)],
        [content, () => o.layers],
        [summary, () => (armed ? o.summary.after : o.summary.before)],
        [full, () => o.layers],
    ]);
    for (const [el, at] of boxes) {
        el.getBoundingClientRect = () => rect(at());
        Object.defineProperty(el, "offsetWidth", {
            get: () => (el === root && armed ? o.reserved[1] - o.reserved[0] : at()[1] - at()[0]),
        });
        Object.defineProperty(el, "offsetHeight", { get: () => 40 });
    }
    const { result, unmount } = mountComposable(() =>
        useDockExpandedSize({
            rootEl: ref(root),
            contentEl: ref(content),
            expandedEl: ref(full),
            collapsedEl: ref(summary),
            axis: ref("horizontal"),
        }),
    );
    const expand = () => {
        result.first();
        summary.classList.replace("is-active", "is-leaving");
        full.classList.add("is-active");
        root.setAttribute("data-morphing", "");
        armed = true;
        result.anchor();
    };
    const origin = (el: HTMLElement) => el.style.getPropertyValue("--dock-morph-origin");
    return { root, seat, content, summary, result, expand, origin, unmount };
}

describe("the morph's origins (O-110)", () => {
    // fourier's canvas dock at 390: pinned to the stage's right edge by `right`, so the
    // reserved box grows leftward from that edge. RED on 10.1.2, whose origin was the
    // centre (no origin was written at all).
    it("a right-anchored dock scales from its right edge and its anchored seat holds", () => {
        const dock = anchoredDock({
            collapsed: [278, 374],
            reserved: [36, 374],
            seat: { before: [326, 366], after: [326, 366] },
            layers: [44, 302],
            summary: { before: [294, 318], after: [44, 68] },
        });
        dock.expand();
        expect(dock.origin(dock.root)).toBe("100%");
        // The seat's origin is the root's (338 root-local) in its own box (start 290).
        expect(dock.origin(dock.seat)).toBe(`${((338 - 290) / 40) * 100}%`);
        // The layers scale about the root's origin, so the two cancel.
        expect(dock.origin(dock.content)).toBe(`${((338 - 8) / 258) * 100}%`);
        // The leaving summary is shifted back to the box it painted: 250 px, written as a
        // percentage of its own 24 px box (zoom-neutral, critique-7 D-1).
        expect(dock.summary.style.getPropertyValue("--dock-pane-shift")).toBe(`${(250 / 24) * 100}%`);

        dock.result.release();
        expect(dock.origin(dock.root)).toBe("");
        expect(dock.summary.style.getPropertyValue("--dock-pane-shift")).toBe("");
        dock.unmount();
    });

    it("a left-anchored dock scales from its left edge", () => {
        const dock = anchoredDock({
            collapsed: [16, 112],
            reserved: [16, 354],
            seat: { before: [64, 104], after: [306, 346] },
            layers: [24, 298],
            summary: { before: [24, 48], after: [24, 48] },
        });
        dock.expand();
        expect(dock.origin(dock.root)).toBe("0%");
        // The trailing seat rides the open edge: its origin holds its start at 48
        // (root-local) at the start scale, moving linearly to 290.
        const s = 96 / 338;
        const held = (48 - 290) / (1 - s);
        expect(Number.parseFloat(dock.origin(dock.seat))).toBeCloseTo(((0 - held - 290) / 40) * 100, 6);
        expect(dock.summary.style.getPropertyValue("--dock-pane-shift")).toBe("0%");
        dock.unmount();
    });

    it("a centred dock scales from its centre", () => {
        const dock = anchoredDock({
            collapsed: [147, 243],
            reserved: [26, 364],
            seat: { before: [195, 235], after: [316, 356] },
            layers: [34, 308],
            summary: { before: [155, 179], after: [34, 58] },
        });
        dock.expand();
        expect(Number.parseFloat(dock.origin(dock.root))).toBeCloseTo(50, 6);
        dock.unmount();
    });

    // critique-1 D-2: a collapse starts unscaled (the reserved box is the expanded box it
    // painted), where every origin is a fixed point, so the origins hold the END: the
    // root at rest in the collapsed posture, read with the reservation lifted. RED on the
    // first cure, whose origin fell back to the centre.
    it("a right-anchored collapse shrinks toward its right edge and holds its rest", () => {
        const root = document.createElement("div");
        const controls = document.createElement("div");
        const content = document.createElement("div");
        const full = document.createElement("div");
        const summary = document.createElement("div");
        const seat = document.createElement("div");
        controls.className = "dock-controls";
        content.className = "dock-layers";
        seat.className = "dock-persistent dock-persistent-end";
        full.className = "dock-layer dock-layer--full is-active";
        summary.className = "dock-layer dock-layer--summary";
        root.append(controls);
        controls.append(content, seat);
        content.append(full, summary);
        // At rest (the reservation lifted) the collapsed box is 278-374, its summary
        // 294-318; reserved at the expanded box, 36-374, the summary lays out at 44-68.
        const rest = () => root.style.getPropertyValue("--dock-expanded-px") === "initial";
        const rect = ([l, r]: [number, number]) => ({ left: l, right: r, width: r - l, x: l, top: 0, bottom: 40, height: 40, y: 0 }) as DOMRect;
        const boxes = new Map<HTMLElement, () => [number, number]>([
            [root, () => (rest() ? [278, 374] : [36, 374])],
            [seat, () => [326, 366]],
            [content, () => (rest() ? [286, 318] : [44, 326])],
            [full, () => [44, 302]],
            [summary, () => (rest() ? [294, 318] : [44, 68])],
        ]);
        for (const [el, at] of boxes) {
            el.getBoundingClientRect = () => rect(at());
            Object.defineProperty(el, "offsetWidth", { get: () => at()[1] - at()[0] });
            Object.defineProperty(el, "offsetHeight", { get: () => 40 });
        }
        const { result, unmount } = mountComposable(() =>
            useDockExpandedSize({
                rootEl: ref(root),
                contentEl: ref(content),
                expandedEl: ref(full),
                collapsedEl: ref(summary),
                axis: ref("horizontal"),
            }),
        );
        const origin = (el: HTMLElement) => el.style.getPropertyValue("--dock-morph-origin");

        result.first();
        full.classList.replace("is-active", "is-leaving");
        summary.classList.add("is-active");
        root.setAttribute("data-morphing", "");
        result.anchor();

        expect(origin(root)).toBe("100%");
        // The anchored seat holds its rest: the origin is the root's (338 root-local) in
        // its own box (start 290).
        expect(origin(seat)).toBe(`${((338 - 290) / 40) * 100}%`);
        // The entering summary paints at its rest; the leaving full pane where it was.
        expect(summary.style.getPropertyValue("--dock-pane-shift")).toBe(`${(250 / 24) * 100}%`);
        expect(full.style.getPropertyValue("--dock-pane-shift")).toBe("0%");
        // The lifted reservation is restored.
        expect(root.style.getPropertyValue("--dock-expanded-px")).not.toBe("initial");
        unmount();
    });

    // critique-3 D-1: a collapse that reverses an expand mid-morph starts SCALED (the
    // root paints the part-grown box 200-374 inside the reserved 36-374), so the origins
    // hold the first boxes; the entering summary must still be shifted to its rest, or
    // it lays out at the reserved box's start (44), outside the shrinking plate, and
    // jumps 250 px at settle. Its shift is read where it paints at the end scalar, so the
    // settle is exact. RED on the round-2 cure, which read the rest only for an unscaled
    // start.
    it("a right-anchored collapse that reverses an expand shifts the entering summary to its rest", () => {
        const root = document.createElement("div");
        const controls = document.createElement("div");
        const content = document.createElement("div");
        const full = document.createElement("div");
        const summary = document.createElement("div");
        const seat = document.createElement("div");
        controls.className = "dock-controls";
        content.className = "dock-layers";
        seat.className = "dock-persistent dock-persistent-end";
        full.className = "dock-layer dock-layer--full is-active";
        summary.className = "dock-layer dock-layer--summary is-leaving";
        root.append(controls);
        controls.append(content, seat);
        content.append(full, summary);
        let armed = false;
        const rest = () => root.style.getPropertyValue("--dock-expanded-px") === "initial";
        const unscaled = () => root.style.getPropertyValue("scale") === "none";
        const rect = ([l, r]: [number, number]) => ({ left: l, right: r, width: r - l, x: l, top: 0, bottom: 40, height: 40, y: 0 }) as DOMRect;
        const boxes = new Map<HTMLElement, () => [number, number]>([
            [root, () => (rest() ? [278, 374] : unscaled() ? [36, 374] : [200, 374])],
            [seat, () => [326, 366]],
            [content, () => (rest() ? [286, 318] : [44, 326])],
            [full, () => [44, 302]],
            // Before the reversal the leaving summary paints at its rest (its leave
            // shift); once the collapse arms it lays out in the reserved box, at 44, and
            // paints at 47 at the end scalar (the root's padding interpolates on it and
            // moves the layers under their origin).
            [
                summary,
                () =>
                    rest() || !armed
                        ? [294, 318]
                        : root.style.getPropertyValue("--dock-morph-t") === "1" && !unscaled()
                          ? [47, 71]
                          : [44, 68],
            ],
        ]);
        for (const [el, at] of boxes) {
            el.getBoundingClientRect = () => rect(at());
            Object.defineProperty(el, "offsetWidth", {
                get: () => (el === root && !rest() ? 338 : at()[1] - at()[0]),
            });
            Object.defineProperty(el, "offsetHeight", { get: () => 40 });
        }
        const { result, unmount } = mountComposable(() =>
            useDockExpandedSize({
                rootEl: ref(root),
                contentEl: ref(content),
                expandedEl: ref(full),
                collapsedEl: ref(summary),
                axis: ref("horizontal"),
            }),
        );
        const origin = (el: HTMLElement) => el.style.getPropertyValue("--dock-morph-origin");

        result.first();
        full.classList.replace("is-active", "is-leaving");
        summary.classList.replace("is-leaving", "is-active");
        root.setAttribute("data-morphing", "");
        root.style.setProperty("--dock-morph-t", "0.4");
        armed = true;
        result.anchor();

        // The scaled start holds the right edge: (164 - 0) / (1 - 164/338) = 338.
        expect(Number.parseFloat(origin(root))).toBeCloseTo(100, 6);
        // The entering summary paints at its rest on the last frame: 294 - 47, of its
        // own 24 px box.
        expect(summary.style.getPropertyValue("--dock-pane-shift")).toBe(`${(247 / 24) * 100}%`);
        expect(root.style.getPropertyValue("--dock-morph-t")).toBe("0.4");
        // The leaving full pane where it painted.
        expect(full.style.getPropertyValue("--dock-pane-shift")).toBe("0%");
        expect(root.style.getPropertyValue("--dock-expanded-px")).not.toBe("initial");
        unmount();
    });
});

/*
 * The start-anchored rail (atlas's dashboard rail at 1440). Its close shrank toward its
 * middle with the crest riding down the page, and its open drew the crest above the
 * plate and the foot at the page's corner.
 */
describe("the start-anchored rail", () => {
    // The arm runs after `.collapsed` lands and before `[data-morphing]`; atlas yields its
    // run on `.collapsed:not([data-morphing])`, so a re-read there laid the expanded pane
    // out empty. RED on v11.0.1.
    it("a collapse arm keeps the expanded box it is leaving", () => {
        const dock = dockModel("vertical");
        const consumerYields = () =>
            dock.root.classList.contains("collapsed") && !dock.root.hasAttribute("data-morphing");
        Object.defineProperty(dock.model, "span", { get: () => (consumerYields() ? 0 : 568) });
        const { result, unmount } = mountMeasure(dock, "vertical");
        expect(dock.px("expanded")).toBe("592px");

        dock.posture("collapsed");
        result.measure();
        expect(dock.px("expanded")).toBe("592px");
        expect(dock.px("collapsed")).toBe("56px");
        unmount();
    });

    /** The painted start of `seat` at the scale `anchor` targeted (root-local px). */
    function paintedStart(o: { root0: number; s: number; origin: string; seatOrigin: string; seatStart: number; seatSize: number; local: number }) {
        const O = (Number.parseFloat(o.origin) / 100) * o.local;
        const Or = o.seatStart - o.root0 + (Number.parseFloat(o.seatOrigin) / 100) * o.seatSize;
        return o.seatStart - o.root0 + (O - Or) * (1 - o.s);
    }

    // The crest region is the crest alone on the disc (16-56) and the crest plus the site
    // layer open (24-193). Its anchored START holds the disc's start in the first frame;
    // the centre hold put it 64 px before the plate. RED on v11.0.1.
    it("a region that differs between postures holds its anchored edge", () => {
        const dock = anchoredDock({
            collapsed: [16, 56],
            reserved: [16, 88],
            seat: { before: [16, 56], after: [24, 193] },
            layers: [24, 80],
            summary: { before: [16, 56], after: [24, 48] },
        });
        dock.expand();
        expect(dock.origin(dock.root)).toBe("0%");
        const start = paintedStart({
            root0: 16,
            s: 40 / 72,
            origin: dock.origin(dock.root),
            seatOrigin: dock.origin(dock.seat),
            seatStart: 24,
            seatSize: 169,
            local: 72,
        });
        expect(start).toBeCloseTo(0, 6);
        dock.unmount();
    });

    // A foot the consumer yields on the disc paints nothing in the first frame: a zero
    // rect at the viewport origin. It rests where it lays out (the root's fixed point,
    // so the two scales cancel) and the clip uncovers it. RED on v11.0.1: it was held at
    // x 0, outside the plate.
    it("a region that painted nothing in the first frame rests where it lays out", () => {
        const dock = anchoredDock({
            collapsed: [16, 56],
            reserved: [16, 88],
            seat: { before: [0, 0], after: [40, 80] },
            layers: [24, 80],
            summary: { before: [16, 56], after: [24, 48] },
        });
        // The zero box has no extent on either axis.
        const rect = dock.seat.getBoundingClientRect.bind(dock.seat);
        dock.seat.getBoundingClientRect = () => {
            const r = rect();
            return r.width === 0 ? ({ ...r, top: 0, bottom: 0, height: 0 } as DOMRect) : r;
        };
        dock.expand();
        expect(dock.origin(dock.root)).toBe("0%");
        // The root's origin (0 root-local) in the seat's own box (start 24 root-local).
        expect(dock.origin(dock.seat)).toBe(`${((0 - 24) / 40) * 100}%`);
        dock.unmount();
    });
});
