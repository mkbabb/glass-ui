<script setup lang="ts">
// The blob lane's page: one Blob per load, ?bl=1&cfg=<defaults|hero>&size=<px>&color=<css>.
//   cfg=defaults  BLOB_CONFIG_DEFAULTS, cloned
//   cfg=hero      color's hero register over the defaults, as its HeroBlob builds it on
//                 value.js origin/master: body 0.29, orbit 0.40, satellites 0.15,
//                 eccentricity 0.03, four satellites, fission 0.8, no contact shadow,
//                 the membrane at 0.7/0.6/0.7, morphT 0.3, a four-stop analogous ramp
//   rec=1         records every drawn frame off the canvas (the glass-field-paint event):
//                 its time, the alpha-weighted centroid, the covered area and the edge
//                 radius on 90 rays, in CSS px from the canvas centre
//   mount=0       mounts the Blob only when window.__bl.mount() is called
//   press=1       gives the Blob a press label (the hero's pointer host)
//   cues=20:curious,26:excited   sets those moods (the Blob's setMood) that many seconds
//                 after mount, as color's hover, scrub and save do
//   paused=1      mounts the Blob paused (its `paused` prop)
//   gl=1          hides WebGPU before mount, so the Blob runs its WebGL2 path (as color's
//                 headless runs do)
// window.__bl also carries setColor, setStops, setConfig, setPaused, the parked repaint
// color's HeroBlob runs on its software tier (pairNext: a resume and a pause inside the
// next frame), loseRestore (WEBGL_lose_context), core (the next drawn frame's core disk
// colour), and the count of the canvas's getBoundingClientRect reads (gbcr).
// Copied into <tree>/demo/__bl/ by build.sh; ?bl=1 boots it.
import { nextTick, onMounted, reactive, ref, shallowRef, useTemplateRef } from "vue";
import { Blob, BLOB_CONFIG_DEFAULTS, type BlobConfig } from "@glass/components/blob";
import {
    cssToOklch,
    deriveBlobPalette,
    gamutMapStop,
    oklchStopToHex,
    oklchToGammaRgb,
} from "@glass/composables/color";

const q = new URLSearchParams(window.location.search);
if (q.get("gl") === "1") {
    try {
        delete (Navigator.prototype as unknown as { gpu?: unknown }).gpu;
    } catch {
        /* not configurable */
    }
    Object.defineProperty(navigator, "gpu", { value: undefined, configurable: true });
}
// Count the layout reads the Blob's canvas takes (each a forced layout when style is dirty).
const gbcr = Element.prototype.getBoundingClientRect;
Element.prototype.getBoundingClientRect = function (this: Element) {
    if (this === bl.canvas && !bl.sampling) bl.gbcr++;
    return gbcr.call(this);
};
const cfgName = q.get("cfg") ?? "defaults";
const size = Number(q.get("size") ?? "180");
const dark = q.get("dark") === "1";
const rec = q.get("rec") === "1";
const press = q.get("press") === "1";
const mounted = ref(q.get("mount") !== "0");
const pausedProp = ref(q.get("paused") === "1");
if (dark) document.documentElement.classList.add("dark");

const color = ref(q.get("color") ?? "oklch(0.62 0.15 250)");

function heroStops(css: string): string[] {
    const seed = cssToOklch(css);
    return deriveBlobPalette(css, {
        stopCount: 4,
        harmony: "analogous",
        chromaCeiling: Math.max(0.16, seed.C),
        bodyLightness: seed.L,
    }).map(oklchStopToHex);
}

function makeConfig(): BlobConfig {
    const base = structuredClone(BLOB_CONFIG_DEFAULTS) as BlobConfig;
    if (cfgName !== "hero") return base;
    const d = BLOB_CONFIG_DEFAULTS;
    return {
        ...base,
        geometry: {
            ...base.geometry,
            bodyRadius: 0.29,
            orbitRadius: 0.4,
            satelliteRadius: 0.15,
            eccentricity: 0.03,
            satelliteCount: 4,
        },
        surface: { ...base.surface, fissionAmp: 0.8, shadow: false },
        membrane: {
            ...base.membrane,
            noiseAmp: d.membrane.noiseAmp * 0.7,
            noiseSpeed: d.membrane.noiseSpeed * 0.6,
            warpAmp: d.membrane.warpAmp * 0.7,
        },
        morphT: 0.3 * d.morphT,
        color: { ...base.color, paletteStops: heroStops(color.value) },
    };
}
const config = reactive(makeConfig()) as BlobConfig;
const configProp = shallowRef<BlobConfig>(config);

type Frame = { t: number; cx: number; cy: number; a: number; r: number[]; m: number[] };
type Core = { t: number; L: number; C: number; h: number; n: number; space: string };

function srgbToOklab(r8: number, g8: number, b8: number): [number, number, number] {
    const lin = (c: number) => {
        const v = c / 255;
        return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    const r = lin(r8);
    const g = lin(g8);
    const b = lin(b8);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
}
const N_RAYS = 90;
const bl = {
    frames: [] as Frame[],
    raf: [] as number[],
    status: [] as unknown[],
    renderer: "",
    paints: 0,
    mountAt: 0,
    rec,
    mount: () => {
        bl.mountAt = performance.now();
        mounted.value = true;
    },
    setColor: (css: string) => {
        color.value = css;
    },
    setStops: (stops: string[]) => {
        config.color.paletteStops = stops;
    },
    heroStops,
    // Row 126: a fresh config object with one geometry atom changed, as a site's
    // computed re-emits it.
    setConfig: (patch: Partial<BlobConfig["geometry"]>) => {
        configProp.value = { ...config, geometry: { ...config.geometry, ...patch } };
    },
    setPaused: (p: boolean) => {
        pausedProp.value = p;
    },
    // color's HeroBlob, software tier: one frame per register change, a resume and a
    // pause inside the next animation frame, asked for after Vue's flush (HeroBlob's
    // register watch is `flush: "post"`).
    pairNext: () =>
        nextTick(() =>
            requestAnimationFrame(() => {
                const b = bl.blob as { resume: () => void; pause: () => void };
                b.resume();
                b.pause();
            }),
        ),
    loseRestore: (ms: number) => {
        const gl = bl.canvas?.getContext("webgl2");
        const ext = gl?.getExtension("WEBGL_lose_context");
        if (!ext) return false;
        ext.loseContext();
        setTimeout(() => ext.restoreContext(), ms);
        return true;
    },
    // The next drawn frame's core disk (radius 0.15 of the canvas width, as color's
    // chroma witness reads it), composited over the page's background: median L and C,
    // and the chroma-weighted mean hue.
    coreWant: [] as ((c: Core) => void)[],
    core: () => new Promise<Core>((res) => bl.coreWant.push(res)),
    // Row 122's stages for one colour, in OKLCh: the colour as given, its gamut-mapped
    // target, the base colour as the Blob resolves it (a per-channel clip), and the
    // hero's palette stops.
    stages: (css: string) => {
        const lch = (L: number, A: number, B: number) => ({
            L,
            C: Math.hypot(A, B),
            h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360,
        });
        const rgb = oklchToGammaRgb(cssToOklch(css));
        return {
            given: cssToOklch(css),
            target: gamutMapStop(cssToOklch(css)),
            base: lch(...srgbToOklab(rgb[0] * 255, rgb[1] * 255, rgb[2] * 255)),
            stops: heroStops(css).map((hex) => ({ hex, ...cssToOklch(hex) })),
        };
    },
    gbcr: 0,
    sampling: false,
    firstPaint: null as null | Record<string, unknown>,
    blob: null as unknown,
    canvas: null as HTMLCanvasElement | null,
    sample: null as null | (() => Frame),
};
(window as unknown as { __bl: typeof bl }).__bl = bl;

const blobRef = useTemplateRef<InstanceType<typeof Blob>>("blobRef");

function sampler(canvas: HTMLCanvasElement) {
    const cssW = canvas.getBoundingClientRect().width;
    const n = Math.round(cssW); // one sample per CSS px
    const off = document.createElement("canvas");
    off.width = n;
    off.height = n;
    const ctx = off.getContext("2d", { willReadFrequently: true })!;
    return (): Frame => {
        ctx.clearRect(0, 0, n, n);
        ctx.drawImage(canvas, 0, 0, n, n);
        const d = ctx.getImageData(0, 0, n, n).data;
        let sa = 0;
        let sx = 0;
        let sy = 0;
        let mL = 0;
        let ma = 0;
        let mb = 0;
        let mn = 0;
        for (let j = 0; j < n; j++) {
            for (let i = 0; i < n; i++) {
                const o = (j * n + i) * 4;
                const a = d[o + 3]! / 255;
                if (a <= 0) continue;
                sa += a;
                sx += a * i;
                sy += a * j;
                if (a >= 0.5) {
                    const lab = srgbToOklab(d[o]!, d[o + 1]!, d[o + 2]!);
                    mL += lab[0];
                    ma += lab[1];
                    mb += lab[2];
                    mn++;
                }
            }
        }
        const c = n / 2;
        const alphaAt = (x: number, y: number) => {
            const i = Math.round(x);
            const j = Math.round(y);
            if (i < 0 || j < 0 || i >= n || j >= n) return 0;
            return d[(j * n + i) * 4 + 3]!;
        };
        const r: number[] = [];
        for (let k = 0; k < N_RAYS; k++) {
            const th = (k / N_RAYS) * Math.PI * 2;
            const ux = Math.cos(th);
            const uy = Math.sin(th);
            let edge = 0;
            let prev = alphaAt(c + ux * c, c + uy * c);
            for (let s = c - 0.5; s >= 0; s -= 0.5) {
                const a = alphaAt(c + ux * s, c + uy * s);
                if (a >= 128 && prev < 128) {
                    // linear interpolation of the 128 crossing between s and s + 0.5
                    edge = s + (0.5 * (a - 128)) / Math.max(1, a - prev);
                    break;
                }
                prev = a;
            }
            r.push(Math.round(edge * 100) / 100);
        }
        return {
            t: Math.round(performance.now() * 100) / 100,
            cx: sa ? Math.round((sx / sa - c) * 1000) / 1000 : 0,
            cy: sa ? Math.round((sy / sa - c) * 1000) / 1000 : 0,
            a: Math.round(sa),
            r,
            m: mn ? [mL / mn, ma / mn, mb / mn].map((v) => Math.round(v * 1e5) / 1e5) : [],
        };
    };
}

function coreOf(canvas: HTMLCanvasElement): Core {
    const w = canvas.width;
    const h = canvas.height;
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const ctx = off.getContext("2d", { willReadFrequently: true })!;
    ctx.fillStyle = getComputedStyle(document.querySelector(".bl-stage")!).backgroundColor;
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(canvas, 0, 0);
    const d = ctx.getImageData(0, 0, w, h).data;
    const cx = w / 2;
    const cy = h / 2;
    const r = w * 0.15;
    const Ls: number[] = [];
    const Cs: number[] = [];
    let sa = 0;
    let sb = 0;
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
        for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
            if ((x - cx) ** 2 + (y - cy) ** 2 > r * r) continue;
            const o = (y * w + x) * 4;
            const [L, A, B] = srgbToOklab(d[o]!, d[o + 1]!, d[o + 2]!);
            Ls.push(L);
            Cs.push(Math.hypot(A, B));
            sa += A;
            sb += B;
        }
    }
    const med = (xs: number[]) => [...xs].sort((p, q2) => p - q2)[xs.length >> 1]!;
    const gl = canvas.getContext("webgl2");
    return {
        t: Math.round(performance.now()),
        L: med(Ls),
        C: med(Cs),
        h: ((Math.atan2(sb, sa) * 180) / Math.PI + 360) % 360,
        n: Ls.length,
        space: gl ? gl.drawingBufferColorSpace : "webgpu",
    };
}

function onPaint() {
    bl.paints++;
    const canvas = bl.canvas!;
    bl.sampling = true;
    try {
        if (!bl.firstPaint) {
            const wrap = canvas.parentElement!;
            bl.firstPaint = {
                t: Math.round(performance.now() - bl.mountAt),
                canvasOpacity: getComputedStyle(canvas).opacity,
                wrapperOpacity: getComputedStyle(wrap).opacity,
                held: canvas.hasAttribute("data-substrate-reveal-held"),
                reveal: canvas.hasAttribute("data-substrate-reveal"),
            };
        }
        if (bl.coreWant.length) {
            const c = coreOf(canvas);
            for (const f of bl.coreWant.splice(0)) f(c);
        }
        if (!bl.rec || !bl.sample) return;
        bl.frames.push(bl.sample());
    } finally {
        bl.sampling = false;
    }
}

function onStatus(s: unknown) {
    bl.status.push(JSON.parse(JSON.stringify(s)));
}

function rafLoop(t: number) {
    if (bl.rec) bl.raf.push(Math.round(t * 100) / 100);
    requestAnimationFrame(rafLoop);
}

async function attach() {
    await nextTick();
    if (bl.canvas) return;
    for (const cue of (q.get("cues") ?? "").split(",").filter(Boolean)) {
        const [at, m] = cue.split(":");
        setTimeout(() => (blobRef.value as { setMood?: (m: string) => void } | null)?.setMood?.(m!), Number(at) * 1000);
    }
    const canvas = document.querySelector<HTMLCanvasElement>("[data-testid=goo-blob-canvas]");
    if (!canvas) return;
    bl.canvas = canvas;
    bl.blob = blobRef.value;
    bl.sampling = true;
    bl.sample = sampler(canvas);
    bl.sampling = false;
    canvas.addEventListener("glass-field-paint", onPaint);
}

onMounted(async () => {
    bl.mountAt = performance.now();
    try {
        const gl = document.createElement("canvas").getContext("webgl2");
        const ext = gl?.getExtension("WEBGL_debug_renderer_info");
        bl.renderer = ext ? String(gl!.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
        bl.renderer = "";
    }
    requestAnimationFrame(rafLoop);
});
// A late mount attaches on its own nextTick.
const mountedWatch = () => attach();
</script>

<template>
    <main class="bl-stage">
        <div class="bl-seat" :style="{ width: size + 'px' }">
            <Blob
                v-if="mounted"
                ref="blobRef"
                :color="color"
                :config="configProp"
                :paused="pausedProp"
                :press-label="press ? 'Pulse blob' : undefined"
                @renderer-status="onStatus"
                @vue:mounted="mountedWatch"
            />
        </div>
    </main>
</template>

<style>
html,
body {
    margin: 0;
}
.bl-stage {
    min-height: 100vh;
    display: grid;
    place-items: center;
    background: var(--background);
}
.bl-seat {
    position: relative;
}
</style>
