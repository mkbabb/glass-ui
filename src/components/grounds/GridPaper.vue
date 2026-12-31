<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from "vue";
import { readReducedMotion } from "../../composables/motion/core/useReducedMotion";
import { frameStep } from "../../composables/motion/spring/exitClock";
import { apart, clearBoxes, onWords, type Box } from "./clear";
import { advance, bowed, isWhole, LENS, lineOf, mod, squareOf, type GridPaperProps } from "./gridPaper";
import { useGroundHand } from "./hand";
import { css, onTheme, readGround, sameGround, solveInks, type GroundColours, type GroundInks } from "./law";
import { useGrounds } from "./useGrounds";

/* GridPaper: ruled paper behind a page.

   Two sheets of 1 px lines, a fine one each `step` and a stronger one each `major` steps, each
   ruled in once across the page and still after that: at rest there is no script and no
   animation. `offset` turns the page. Under a pointer or a finger a small canvas takes the
   place of the paper round it, with the same lines bowed a few px toward the hand.

   The stronger lines lie on fine ones, so their tile carries only what the two together lack,
   and every pixel is paper, fine or strong. The inks are a contrast against the paper
   (`./law`); the ones in the style sheet are the first paint's, before the page's are read.

   A stronger line keeps out of the words a page marks with `v-ground-clear`: their boxes are cut
   out of its layer, and it passes behind them at the fine weight. On a page a server drew no box
   is known yet, so every line starts at the fine weight and the stronger ones come up once the
   boxes are cut (`data-cut`).

   A site leaves the paper out for one theme by `display: none`. It then runs nothing, and it is
   ruled in again when it comes back. */
const props = withDefaults(defineProps<GridPaperProps>(), {
    step: "1.5rem",
    major: 5,
    offset: 0,
    opacityCeiling: 1,
    pointerReactive: true,
});

const host = useTemplateRef<HTMLElement>("host");
const lens = useTemplateRef<HTMLCanvasElement>("lens");
const probe = useTemplateRef<HTMLElement>("probe");
const { paused } = useGrounds();

const quiet = (): boolean => props.freeze || readReducedMotion();
let colours: (GroundColours & { clear: boolean }) | null = null;
let inks: GroundInks | null = null;
let strength = NaN;
// A site has taken the paper off this page, for one theme, by `display: none`.
let out = false;
let px = 24;
let dpr = 1;

/** Fine under strong adds up to strong. */
const rest = ({ fine, fifth }: GroundInks): number => 1 - (1 - fifth) / (1 - fine);
function readInks(): void {
    const el = host.value;
    if (!el || out) return;
    const c = readGround(el, undefined, "var(--_paper)");
    const same = sameGround(colours, c) && strength === props.opacityCeiling;
    colours = c;
    if (same) return;
    strength = props.opacityCeiling;
    inks = solveInks(c, Math.max(0, Math.min(1, strength)));
    el.style.setProperty("--_fine", `${inks.fine * 100}%`);
    el.style.setProperty("--_strong", `${rest(inks) * 100}%`);
}
function readStep(): void {
    dpr = window.devicePixelRatio || 1;
    const wide = probe.value?.getBoundingClientRect().width || 24;
    px = squareOf(wide, dpr);
    host.value?.style.setProperty("--_step", `${px}px`);
    // Asked for a half device pixel, Chromium rounds a tile's columns up and its rows down.
    host.value?.style.setProperty("--_line", `${lineOf(dpr) / dpr}px`);
}

// ── The marked words ─────────────────────────────────────────────────────────
let boxes: Box[] = [];
const back = (): HTMLElement | null | undefined =>
    host.value?.querySelector<HTMLElement>('[data-weight="strong"] > .grid-paper__back');
/** Everything but the boxes, which must not overlap, for `clip-path` and for a canvas, by the even-odd rule. */
const around = (list: readonly Box[], x = 0, y = 0, k = 1): string =>
    "M-1e5-1e5H1e5V1e5H-1e5Z" +
    list.map(([l, t, r, b]) => `M${l * k - x} ${t * k - y}H${r * k - x}V${b * k - y}H${l * k - x}Z`).join("");
function cut(): void {
    const el = host.value;
    if (!el || out) return;
    const next = apart(clearBoxes(el.getBoundingClientRect(), 0));
    if (String(next) === String(boxes)) return;
    boxes = next;
    back()?.style.setProperty("clip-path", boxes.length ? `path(evenodd, "${around(boxes)}")` : "none");
}

// ── The page turned ──────────────────────────────────────────────────────────
let at = 0;
let moving: Animation[] = [];
// When the lines last set off, and when the sheet will have been ruled in: no bow until then.
let turnedAt = 0;
let ruledTill = 0;
const sheets = (): HTMLElement[] => [
    ...(host.value?.querySelectorAll<HTMLElement>(".grid-paper__sheet") ?? []),
];
const clock = (name: string): { ms: number; easing: string } => {
    const s = getComputedStyle(host.value!);
    const v = s.getPropertyValue(`${name}-duration`);
    const ms = Number.parseFloat(v) * (/\dms/.test(v) ? 1 : 1000);
    return { ms: ms > 0 ? ms : 570, easing: s.getPropertyValue(name).trim() || "ease-out" };
};
const where = (): number => {
    const x = Number.parseFloat(getComputedStyle(sheets()[0]!).translate) / px;
    return Number.isFinite(x) ? x : at;
};
const rests = (squares: number): string => `calc(${squares} * var(--_step)) 0`;
function land(squares: number): void {
    at = squares;
    host.value?.style.setProperty("--_at", String(squares));
}
function turn(by: number): void {
    const els = sheets();
    if (!els.length || !by) return;
    turnedAt = performance.now();
    const running = moving[0]?.playState === "running";
    if (out || quiet() || typeof els[0]!.animate !== "function") {
        const set = (): void => land(advance(at, props.offset, by, props.major)[1]);
        if (out || props.freeze || typeof els[0]!.animate !== "function") return set();
        // Nothing travels: the lines fade where they are, land unseen, and fade in.
        moving.forEach((a) => a.cancel());
        moving = els.map((el) => el.animate({ opacity: [1, 0] }, { duration: 100, fill: "forwards" }));
        const going = moving;
        going[0]!.finished.then(() => {
            if (going !== moving) return;
            set();
            going.forEach((a) => a.cancel());
            moving = els.map((el) => el.animate({ opacity: [0, 1] }, 100));
        }, () => {});
        return;
    }
    // A second turn starts from where the sheets are.
    const [from, to] = advance(running ? where() : at, props.offset, by, props.major);
    const { ms, easing } = clock("--spring-world");
    moving.forEach((a) => a.cancel());
    land(to);
    moving = els.map((el) => el.animate({ translate: [rests(from), rests(to)] }, { duration: ms, easing }));
}
watch(() => props.offset, (next, last) => turn(next - last), { flush: "post" });

// ── Under the hand ───────────────────────────────────────────────────────────
let raf = 0;
let last = 0;
const ruling = (): boolean => performance.now() < ruledTill;
const held = (): boolean => quiet() || paused.value || ruling() || performance.now() - turnedAt < 700;
const ground = useGroundHand(host, () => props.pointerReactive && !out && !held(), wake, readInks);
/** The sheet is being ruled in, whatever set it off: no lens until the last line has landed. */
function ruled(): void {
    if (quiet()) return;
    ruledTill = performance.now() + 900;
    if (lens.value) lens.value.style.display = "";
}
let deaf: (() => void) | undefined;
/** Hear the marked words move while the sheet is on the page, and not while a theme leaves it out. */
function listen(): void {
    if (out) deaf = void deaf?.();
    else deaf ??= onWords(cut);
}
/** The sheet's own size changed, or it was taken off the page or put back. */
function sized(): void {
    const was = out;
    out = !host.value?.getClientRects().length;
    listen();
    if (out) {
        if (lens.value) lens.value.style.display = "";
        return;
    }
    readStep();
    if (was) {
        ruled();
        readInks();
    }
    cut();
}
// A clear paper has nothing for the lens to cover the straight lines with, and one whose square
// is not whole device pixels has lines of two widths that the lens would not meet.
const lensed = (): boolean => !!colours && !colours.clear && isWhole(px, dpr);
function wake(): void {
    if (!raf) raf = requestAnimationFrame(draw);
}
function draw(now: number): void {
    raf = 0;
    const el = lens.value;
    if (!el) return;
    ground.step(now, last ? frameStep(now, last) : 1000 / 60, held() && ground.hand.s === 0);
    last = now;
    if (out || ruling() || !ground.live() || !lensed()) {
        last = 0;
        el.style.display = "";
        return;
    }
    paint(el);
    raf = requestAnimationFrame(draw);
}
function paint(el: HTMLCanvasElement): void {
    const { hand } = ground;
    const side = Math.ceil(LENS * dpr);
    const g = el.getContext("2d");
    if (!g || !inks || !colours) return;
    if (el.width !== side) {
        el.width = el.height = side;
        el.style.inlineSize = el.style.blockSize = `${side / dpr}px`;
    } else g.clearRect(0, 0, side, side);
    // On whole device pixels, and past the reach every line is straight, so the square meets the
    // sheet all round and needs no mask. Its paper is the part's own, by CSS.
    const [left, top] = [Math.round(hand.x * dpr - side / 2), Math.round(hand.y * dpr - side / 2)];
    // While the page turns, the lines are where the sheet has got to.
    const shift = moving[0]?.playState === "running" ? where() : at;
    const step = Math.round(px * dpr);
    const lines = bowed(left, top, hand, step, Math.round(shift * step), dpr, side);
    g.fillStyle = css(colours.ink);
    const lay = (alpha: number, major: number): void => {
        g.globalAlpha = alpha;
        g.beginPath();
        for (const { at: n, runs } of lines) if (n % major === 0) for (const run of runs) g.rect(...run);
        g.fill();
    };
    lay(inks.fine, 1);
    g.save();
    if (boxes.length) g.clip(new Path2D(around(boxes, left, top, dpr)), "evenodd");
    lay(rest(inks), props.major);
    g.restore();
    el.style.translate = `${left / dpr}px ${top / dpr}px`;
    el.style.display = "block";
}

let gone: (() => void)[] = [];
onMounted(() => {
    // First, so a part the browser mounts has its stronger lines from its first frame.
    host.value?.setAttribute("data-cut", "");
    out = !!host.value && getComputedStyle(host.value).display === "none";
    ruled();
    readStep();
    readInks();
    land(mod(-props.offset, props.major));
    cut();
    listen();
    const sizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(sized);
    for (const el of [probe.value, host.value]) if (el) sizes?.observe(el);
    window.addEventListener("resize", readStep, { passive: true });
    gone = [onTheme(readInks), () => deaf?.(), () => sizes?.disconnect(), () => window.removeEventListener("resize", readStep)];
});
watch(() => props.opacityCeiling, readInks);
onBeforeUnmount(() => {
    cancelAnimationFrame(raf);
    raf = -1;
    gone.forEach((run) => run());
});
</script>

<template>
    <div
        ref="host"
        class="grid-paper"
        aria-hidden="true"
        data-engagement="ambient"
        :data-freeze="freeze ? '' : undefined"
        :style="{ '--_raw': step, '--_major': major }"
    >
        <i ref="probe" class="grid-paper__step" />
        <div v-for="weight in ['strong', 'fine']" :key="weight" class="grid-paper__window" :data-weight="weight" @animationstart.self="weight === 'strong' && ruled()">
            <div class="grid-paper__back"><div class="grid-paper__sheet" /></div>
        </div>
        <canvas ref="lens" class="grid-paper__lens" />
    </div>
</template>

<style scoped>
@layer components.glass {
    /* No specificity on the box, so a page's own class places it. */
    :where(.grid-paper) {
        position: relative;
        inline-size: 100%;
        block-size: 100%;
    }
    .grid-paper {
        --_step: round(var(--_raw), 1px);
        --_line: 1px;
        --_at: 0;
        /* The first paint's inks: what the law gives for glass's own colours. */
        --_fine: 5.7%;
        --_strong: 14%;
        overflow: hidden;
        contain: layout paint style;
        pointer-events: none;
        /* Warm paper of glass's own, unless a site sets one. */
        --_paper: var(--ground-paper, light-dark(oklch(0.972 0.012 64), oklch(0.175 0.014 64)));
        background: var(--_paper);
    }
    :where(.dark) .grid-paper {
        --_fine: 7.6%;
        --_strong: 10%;
    }
    .grid-paper__step {
        position: absolute;
        inline-size: var(--_raw);
        block-size: 0;
        visibility: hidden;
    }
    .grid-paper__window {
        position: absolute;
        inset: 0;
        overflow: hidden;
        animation: grid-paper-window 600ms var(--ease-out-expo) backwards;
    }
    .grid-paper__back {
        position: absolute;
        inset: 0;
        animation: grid-paper-back 600ms var(--ease-out-expo) backwards;
    }
    /* Until the marked words are cut out of it, a server's paint shows the fine lines alone. */
    [data-weight="strong"] > .grid-paper__back {
        opacity: 0;
        transition: opacity 200ms var(--ease-out);
    }
    .grid-paper[data-cut] > [data-weight="strong"] > .grid-paper__back {
        opacity: 1;
    }
    [data-weight="fine"],
    [data-weight="fine"] > .grid-paper__back {
        animation-duration: 750ms;
        animation-delay: 150ms;
    }
    /* The ink is one colour, seen through a tile's top row and left column, so a crossing is inked
       once. A conic gradient draws the same tile, and WebKit at times lets its hard edge go soft
       along the line. */
    .grid-paper__sheet {
        --_tile: var(--_step);
        --_ink: color-mix(in srgb, var(--ground-ink) var(--_fine), transparent);
        position: absolute;
        inset: calc(-1 * var(--_major) * var(--_step));
        translate: calc(var(--_at) * var(--_step)) 0;
        background: var(--_ink);
        mask:
            linear-gradient(#000 var(--_line), transparent 0) 0 0 / var(--_tile) var(--_tile),
            linear-gradient(90deg, #000 var(--_line), transparent 0) 0 0 / var(--_tile) var(--_tile);
    }
    [data-weight="strong"] .grid-paper__sheet {
        --_tile: calc(var(--_major) * var(--_step));
        --_ink: color-mix(in srgb, var(--ground-ink) var(--_strong), transparent);
    }
    .grid-paper__lens {
        position: absolute;
        inset: 0 auto auto 0;
        display: none;
        background-color: inherit;
        will-change: translate;
    }
    .grid-paper[data-freeze] * {
        animation: none;
    }
    /* The window slides in from the start edge and its back slides the other way by as much, so
       the lines stand still and are uncovered. */
    @keyframes grid-paper-window {
        from {
            translate: calc(-100% * var(--_way, 1)) 0;
        }
    }
    @keyframes grid-paper-back {
        from {
            translate: calc(100% * var(--_way, 1)) 0;
        }
    }
    .grid-paper:dir(rtl) {
        --_way: -1;
    }
    @media (prefers-reduced-motion: reduce) {
        .grid-paper__window,
        .grid-paper__back {
            animation: none;
            transition-duration: 150ms;
        }
    }
    @media (forced-colors: active), (prefers-contrast: more) {
        .grid-paper > * {
            display: none;
        }
    }
}
</style>
