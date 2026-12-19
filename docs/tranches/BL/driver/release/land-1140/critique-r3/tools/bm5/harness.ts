// One fixture per page, chosen by the query string. Imports reach the lane's tree, so the
// same file mounts on the base and on the cure.
import "./harness.css";
import { KeepAlive, createApp, defineComponent, h, ref } from "vue";
import Slider from "../../../trees/c3/src/components/slider/Slider.vue";
import LabeledSlider from "../../../trees/c3/src/components/labeled-field/LabeledSlider.vue";
import { FadingScroll } from "../../../trees/c3/src/components/fading-scroll";
import { Configurator } from "../../../trees/c3/src/components/configurator";
import { Dialog, DialogContent } from "../../../trees/c3/src/components/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "../../../trees/c3/src/components/popover";

const q = new URLSearchParams(location.search);
const fx = q.get("fx") ?? "single";
const value = Number(q.get("v") ?? 50);
if (q.has("dark")) document.documentElement.classList.add("dark");
if (q.has("warm")) document.body.classList.add("warm");

declare global {
    interface Window {
        __value: number[] | undefined;
        __commits: number;
        __play: (on: boolean) => void;
        __clicked: string[];
        __move: () => void;
        __fade: () => void;
        __narrow: () => void;
        __swap: () => void;
        __frames: number;
    }
}
window.__value = undefined;
// Every animation frame the page asks for, the slider's frame loop among them.
window.__frames = 0;
const askFrame = window.requestAnimationFrame.bind(window);
window.requestAnimationFrame = (callback: FrameRequestCallback) => {
    window.__frames += 1;
    return askFrame(callback);
};
window.__commits = 0;
window.__clicked = [];

const model = ref<number[]>(fx === "range" ? [20, 70] : [value]);
const common = () => ({
    modelValue: model.value,
    "onUpdate:modelValue": (next: number[] | undefined) => {
        if (next) model.value = next;
        window.__value = next;
    },
    onValueCommit: () => void (window.__commits += 1),
    "aria-label": `witness ${fx}`,
    size: (q.get("size") as "sm" | "md" | "lg") ?? "md",
});

let raf = 0;
let t0 = 0;
window.__play = (on: boolean) => {
    cancelAnimationFrame(raf);
    if (!on) return;
    t0 = performance.now();
    const tick = (now: number) => {
        model.value = [((now - t0) / 20) % 100];
        raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
};

function slider(extra: Record<string, unknown> = {}) {
    return h(Slider, { id: "s", ...common(), ...extra });
}

const ramp =
    "linear-gradient(to right, oklch(0.6 0.2 30), oklch(0.7 0.2 140), oklch(0.6 0.2 260))";

const fixtures: Record<string, () => unknown> = {
    single: () => h("div", { class: "fx" }, [slider()]),
    knob: () => h("div", { class: "fx" }, [slider({ knob: true })]),
    range: () => h("div", { class: "fx" }, [slider()]),
    text: () => h("div", { class: "fx" }, [slider({ valueText: (v: number) => `${Math.round(v)}%` })]),
    knobtext: () =>
        h("div", { class: "fx" }, [slider({ knob: true, valueText: (v: number) => `${Math.round(v)}%` })]),
    off: () => h("div", { class: "fx" }, [slider({ expand: false })]),
    lens: () => h("div", { class: "fx" }, [slider({ loupe: true })]),
    spectrum: () =>
        h("div", { class: "fx" }, [
            slider({ variant: "spectrum", style: { "--glass-slider-track-background": ramp } }),
        ]),
    gold: () =>
        h("div", { class: "fx" }, [
            slider({
                style: {
                    "--glass-slider-track-background": "rgb(190 150 40 / 0.35)",
                    "--slider-range-bg": "rgb(176 132 24)",
                },
            }),
        ]),
    edge: () =>
        h("div", { class: "fx" }, [
            h("div", { class: "scroller", id: "scroller" }, [slider()]),
        ]),
    plate: () => h("div", { class: "fx" }, [h("div", { class: "plate", id: "plate" }, [slider()])]),
    neighbour: () =>
        h("div", { class: "fx" }, [
            h("div", [
                slider(),
                h("button", {
                    id: "below",
                    class: "neighbour",
                    onClick: () => window.__clicked.push("below"),
                }, "below"),
            ]),
        ]),
    form: () =>
        h("form", { class: "fx", id: "form", onSubmit: (e: Event) => e.preventDefault() }, [
            slider({ name: "level" }),
        ]),
    play: () => h("div", { class: "fx" }, [slider()]),
    scroll: () => h("div", [h("div", { class: "fx" }, [slider()]), h("div", { class: "tall" })]),
    // The wrapper's defaults reach the Slider.
    labeled: () =>
        h("div", { class: "fx" }, [
            h(LabeledSlider, {
                label: "Level",
                modelValue: model.value[0],
                "onUpdate:modelValue": (next: number) => void (model.value = [next]),
            }),
        ]),
    // A block above the slider whose height is the value: a step moves the slider's root.
    shift: () =>
        h("div", { class: "fx" }, [
            h("div", { id: "above", style: { height: `${model.value[0]}px`, background: "var(--muted)" } }),
            slider(),
        ]),
    // A wrapper that slides up 40 px over 600 ms on `__move()`, as a dock or a sheet does.
    mover: () =>
        h("div", { class: "fx" }, [
            h("div", { id: "mover", style: { transition: "translate 600ms ease-in-out" } }, [slider()]),
        ]),
    // A dimmed group, a filtered group with a coloured fill, a masked group, and a group
    // that fades on `__fade()`.
    dim: () => h("div", { class: "fx" }, [h("div", { id: "group", style: { opacity: "0.4" } }, [slider()])]),
    gray: () =>
        h("div", { class: "fx" }, [
            h("div", { id: "group", style: { filter: "grayscale(1)" } }, [
                slider({ style: { "--slider-range-bg": "rgb(176 132 24)" } }),
            ]),
        ]),
    masked: () =>
        h("div", { class: "fx" }, [
            h("div", { id: "group", style: { maskImage: "linear-gradient(to right, #000 40%, rgb(0 0 0 / 0.3))" } }, [
                slider(),
            ]),
        ]),
    fade: () =>
        h("div", { class: "fx" }, [
            h("div", { id: "group", style: { transition: "opacity 400ms linear" } }, [slider()]),
        ]),
    // Glass's own scroll ports and atlas's Filters body, each with a slider in the middle
    // (`#mid`) and, where the port overflows, one in its feathered foot (`#foot`).
    fading: () =>
        h("div", { class: "fx" }, [
            h(FadingScroll, { axis: "y", class: "port", id: "port" }, () =>
                h("div", { class: "rows" }, [slider({ id: "mid" })]),
            ),
        ]),
    fadingover: () =>
        h("div", { class: "fx" }, [
            h(FadingScroll, { axis: "y", class: "port", id: "port" }, () =>
                h("div", { class: "rows" }, [
                    h("div", { class: "gap" }),
                    slider({ id: "mid" }),
                    h("div", { class: "gap2" }),
                    slider({ id: "foot", modelValue: [80] }),
                    h("div", { class: "tall" }),
                ]),
            ),
        ]),
    configurator: () =>
        h("div", { class: "cfg" }, [
            h(Configurator, {}, { default: () => h("div", { class: "rows" }, [slider({ id: "mid" })]) }),
        ]),
    cardscroll: () =>
        h("div", { class: "fx" }, [
            h("div", { class: "card-scroll-host port", id: "port" }, [
                h("div", { class: "rows" }, [
                    h("div", { class: "gap" }),
                    slider({ id: "mid" }),
                    h("div", { class: "gap2" }),
                    slider({ id: "foot", modelValue: [80] }),
                    h("div", { class: "tall" }),
                ]),
            ]),
        ]),
    atlas: () =>
        h("div", { class: "fx" }, [
            h("div", { class: "atlas-body port", id: "port", "data-more-below": "" }, [
                h("div", { class: "rows" }, [
                    h("div", { class: "gap" }),
                    slider({ id: "mid" }),
                    h("div", { class: "gap2" }),
                    slider({ id: "foot", modelValue: [80] }),
                    h("div", { class: "tall" }),
                ]),
            ]),
        ]),
    // A sticky bar with a button across it, over a slider once the page scrolls.
    cover: () =>
        h("div", [
            h("header", { class: "bar-top" }, [
                h("button", { id: "barbtn", onClick: () => window.__clicked.push("bar") }, "bar"),
            ]),
            h("div", { class: "fx" }, [slider()]),
            h("div", { class: "tall" }),
        ]),
    // A 6 px mark 20 px above a slider with a ground of its own colour, for the
    // composited frames of a scroll.
    cast: () =>
        h("div", [
            h("div", { style: { height: "300px" } }),
            h("div", { class: "mark" }),
            h("div", { style: { width: "320px", marginLeft: "48px", marginTop: "20px" } }, [
                slider({
                    style: {
                        "--glass-slider-track-background": "rgb(30 30 200)",
                        "--slider-range-bg": "rgb(30 30 200)",
                    },
                }),
            ]),
            h("div", { class: "tall" }),
        ]),
    // A wrapper narrowed from 320 to 180 px on `__narrow()`.
    narrow: () => h("div", { class: "fx" }, [h("div", { id: "wrap", style: { width: "320px" } }, [slider()])]),
    // A root padded along its track.
    padded: () => h("div", { class: "fx" }, [slider({ class: "px-6" })]),
    // Round 4. Glass's own Dialog (centred by a translate), glass's own Popover (placed by
    // a transform) and a translated wrapper, each with a slider inside.
    dialog: () =>
        h(Dialog, { defaultOpen: true }, () =>
            h(DialogContent, { ariaLabel: "Dialog", motion: "off" }, () => h("div", { style: { width: "320px" } }, [slider()])),
        ),
    popover: () =>
        h("div", { class: "fx" }, [
            h(Popover, { defaultOpen: true }, () => [
                h(PopoverTrigger, null, () => h("button", { id: "trigger" }, "open")),
                h(PopoverContent, { ariaLabel: "Popover" }, () => h("div", { style: { width: "280px" } }, [slider()])),
            ]),
        ]),
    shifted: () =>
        h("div", { class: "fx" }, [h("div", { id: "shifted", style: { translate: "60px 40px" } }, [slider()])]),
    // A title bar over a 220 px panel, the slider in the panel: a plain scroller, glass's
    // card scroll host and atlas's Filters body. `#port` scrolls the slider out.
    portout: () => portOut("port-plain"),
    cardout: () => portOut("card-scroll-host"),
    atlasout: () => portOut("atlas-body"),
    // At 390 with a 16 px margin, a slider whose value is said in words.
    ends: () =>
        h("div", { class: "ends" }, [
            slider({ valueText: (v: number) => (q.get("text") === "ms" ? `${Math.round(v * 10)} milliseconds` : `${Math.round(v)}% written`) }),
        ]),
    // A slider in a kept-alive view, and a second view `__swap()` puts in its place.
    kept: () => h(KeepAlive, null, [view.value === "a" ? h(ViewA) : h(ViewB)]),
    // The landing's two. A 110 px slider at the end of a row 390 px wide with a 16 px margin,
    // saying "N milliseconds", wider than its band.
    narrowrow: () =>
        h("div", { class: "narrow-row" }, [
            h("div", { class: "narrow-slot" }, [slider({ valueText: (v: number) => `${Math.round(v * 10)} milliseconds` })]),
        ]),
    // The critic's. The same row, the slider inside a cell of its own with 8 px of padding
    // (`pad`), three cards across a 390 px screen (`cards`), and the row right to left.
    cellpad: () =>
        h("div", { class: "narrow-row", dir: q.get("dir") ?? "ltr" }, [
            h("div", { class: "pad-cell", style: { width: "126px", boxSizing: "border-box", padding: "0 8px" } }, [
                slider({ valueText: (v: number) => `${Math.round(v * 10)} milliseconds` }),
            ]),
        ]),
    // The same row with the slider itself right to left, at either end of the row, at a scale.
    rowdir: () =>
        h("div", { class: "narrow-row", style: { justifyContent: q.get("end") === "left" ? "flex-start" : "flex-end", margin: q.get("end") === "left" ? "0 auto 0 16px" : undefined, scale: q.get("scale") ?? "1", transformOrigin: q.get("end") === "left" ? "0 0" : "100% 0" } }, [
            h("div", { class: "narrow-slot" }, [slider({ dir: q.get("sdir") ?? "ltr", valueText: (v: number) => `${Math.round(v * 10)} milliseconds` })]),
        ]),
    cards: () =>
        h("div", { class: "cards", style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", boxSizing: "border-box", width: "358px", margin: "0 16px 0 auto", paddingTop: "120px" } },
            [0, 1, 2].map((i) =>
                h("div", { class: "a-card", style: { padding: "12px", borderRadius: "12px", background: "var(--card)" } }, [
                    i === 2 ? slider({ valueText: (v: number) => `${Math.round(v * 10)} milliseconds` }) : h("p", "card"),
                ]),
            ),
        ),
    // Round 2's. A card that the screen's right edge cuts: 160 px, longer than the readout, of
    // which 110 px are on the screen; a 90 px slider at its start, on the screen. The row of
    // two cards stands 16 px from the screen's left at 390 and as far from its right at 1440.
    cutcard: () =>
        h("div", { style: { position: "relative", height: "200px" } }, [
            h("div", { class: "cards", style: { position: "absolute", top: "120px", left: "calc(100% - 374px)", display: "flex", gap: "8px", width: "424px" } }, [
                h("div", { class: "a-card", style: { flex: "0 0 256px", boxSizing: "border-box", padding: "12px", borderRadius: "12px", background: "var(--card)" } }, [h("p", "card")]),
                h("div", { class: "a-card", style: { flex: "0 0 160px", boxSizing: "border-box", padding: "12px", borderRadius: "12px", background: "var(--card)" } }, [
                    h("div", { style: { width: "90px" } }, [slider({ valueText: (v: number) => `${Math.round(v * 10)} milliseconds` })]),
                ]),
            ]),
        ]),
    // The critic's round 2. A slider the screen's edge cuts: a 110 px card with 10 px of
    // padding round a 90 px slider, 72 px of it on the screen at the right (`slidercut`) or
    // at the left (`slidercut&side=left`); the page clips its overflow, as a site with a
    // peeking row does. `scrollcut`: a row that scrolls across, its cards 120 px round a
    // 100 px slider, scrolled (by the probe) so that the screen's right edge cuts the slider by 30 px.
    // The critic's round 3 adds `clip` (each card clips its overflow, as a card with a
    // rounded plate often does), `sdir` (the slider set right to left) and, to `slidercut`,
    // `peek` (how much of the card is on the screen, 72 px unless given).
    slidercut: () => {
        document.documentElement.style.overflowX = "clip";
        const left = q.get("side") === "left";
        return h("div", { style: { position: "relative", height: "200px" } }, [
            h("div", { class: "cards", style: { position: "absolute", top: "120px", left: left ? `${Number(q.get("peek") ?? 72) - 110}px` : `calc(100% - ${q.get("peek") ?? 72}px)`, width: "110px" } }, [
                h("div", { class: "a-card", style: { boxSizing: "border-box", width: "110px", padding: "12px 10px", borderRadius: "12px", background: "var(--card)", overflow: q.has("clip") ? "hidden" : undefined } }, [
                    h("div", { style: { width: "90px" } }, [slider({ dir: q.get("sdir") ?? undefined, valueText: (v: number) => (q.get("text") === "short" ? `${Math.round(v)}%` : `${Math.round(v * 10)} milliseconds`) })]),
                ]),
            ]),
        ]);
    },
    scrollcut: () => {
        const at = window.innerWidth < 600 ? 3 : 11;
        return h("div", { class: "cards scroller", style: { display: "flex", gap: "8px", overflowX: "auto", padding: "120px 16px 0", boxSizing: "border-box", width: "100%" } },
            Array.from({ length: 14 }, (_, i) =>
                h("div", { class: "a-card", style: { flex: "0 0 120px", boxSizing: "border-box", padding: "12px 10px", borderRadius: "12px", background: "var(--card)", overflow: q.has("clip") ? "hidden" : undefined } }, [
                    i === at ? h("div", { style: { width: "100px" } }, [slider({ dir: q.get("sdir") ?? undefined, valueText: (v: number) => `${Math.round(v * 10)} milliseconds` })]) : h("p", "card"),
                ]),
            ),
        );
    },
    // The critic's round 3. A vertical slider 140 px tall in a card whose foot the screen
    // cuts by 40 px (`vcut`); a slider 6 px from the screen's top (`topcut`); a vertical
    // slider 12 px from the screen's right edge (`vright`).
    vcut: () => {
        document.documentElement.style.overflowY = "clip";
        return h("div", { class: "a-card", style: { position: "absolute", left: "40px", top: "calc(100vh - 110px)", width: "60px", height: "164px", boxSizing: "border-box", padding: "12px", borderRadius: "12px", background: "var(--card)", overflow: q.has("clip") ? "hidden" : undefined } }, [
            slider({ orientation: "vertical", style: { height: "140px" }, valueText: (v: number) => `${Math.round(v * 10)} milliseconds` }),
        ]);
    },
    topcut: () =>
        h("div", { style: { position: "absolute", top: "6px", left: "120px", width: "160px" } }, [
            slider({ valueText: (v: number) => `${Math.round(v * 10)} milliseconds` }),
        ]),
    // A slider far down a page with a button further down: Shift+Tab from the button brings
    // the slider back on the screen as the engine scrolls to it.
    shifttab: () =>
        h("div", { style: { padding: "0 24px" } }, [
            h("div", { style: { height: "1400px" } }),
            h("div", { style: { width: "220px" } }, [slider({ valueText: (v: number) => (q.get("text") === "short" ? `${Math.round(v)}%` : `${Math.round(v * 10)} milliseconds`) })]),
            h("div", { style: { height: "2400px" } }),
            h("button", { id: "after" }, "after"),
        ]),
    vright: () =>
        h("div", { style: { position: "absolute", top: "200px", right: "12px", height: "140px" } }, [
            slider({ orientation: "vertical", style: { height: "140px" }, valueText: (v: number) => `${Math.round(v * 10)} milliseconds` }),
        ]),
    // A slider under an element with no box of its own (`display: contents`) or an inline box,
    // each with `overflow: hidden`, which the page ignores.
    boxless: () =>
        h("div", { class: "fx" }, [
            q.get("wrap") === "inline"
                ? h("span", { class: "boxless", style: "overflow: hidden" }, [slider()])
                : h("div", { class: "boxless", style: "display: contents; overflow: hidden" }, [slider()]),
        ]),
};

function portOut(kind: string) {
    return h("div", { class: "portout" }, [
        h("div", { class: "title-bar", id: "title" }),
        h("div", { class: `${kind} port`, id: "port", "data-more-below": kind === "atlas-body" ? "" : undefined }, [
            h("div", { class: "rows" }, [h("div", { class: "gap" }), slider(), h("div", { class: "tall" })]),
        ]),
    ]);
}

const view = ref("a");
// KeepAlive keeps components: each view is one.
const ViewA = defineComponent({ name: "ViewA", setup: () => () => h("div", { class: "fx" }, [slider()]) });
const ViewB = defineComponent({ name: "ViewB", setup: () => () => h("div", { class: "fx" }, [h("p", "the other view")]) });
window.__swap = () => void (view.value = view.value === "a" ? "b" : "a");

window.__move = () => {
    const el = document.getElementById("mover");
    if (el) el.style.translate = "0 -40px";
};
window.__narrow = () => {
    const el = document.getElementById("wrap");
    if (el) el.style.width = "180px";
};
window.__fade = () => {
    const el = document.getElementById("group");
    if (el) el.style.opacity = "0.3";
};

createApp({ setup: () => () => (fixtures[fx] ?? fixtures.single)() }).mount("#app");
document.body.dataset.ready = "1";
