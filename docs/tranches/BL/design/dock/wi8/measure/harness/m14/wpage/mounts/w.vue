<script setup lang="ts">
// The 11.2.2 landing's witness: the invitation's dock in its 11.2.1 form. Home in
// #persistent with a DockSeparator after it, N page seats in the run (aria-current on one; a
// press moves it, and so does `window.__setCur`), day and night (DarkModeToggle, size
// "dock") and the song in #capsule, or with `toggle=run` day and night in the run. Mounted
// open (`mount=open`, the site's `collapse="open"`), opening on hover under a fine pointer and
// on a press under a coarse one. The nav takes the toggle's click in the capture phase and
// turns the theme itself (`onDockClick`), as the site does: `turn=vt` in a view transition
// whatever the motion setting (a page calling `document.startViewTransition` itself);
// `turn=site` in one with motion on and under a veil that takes no pointer under Reduce
// Motion (the invitation's src/theme.ts); `turn=none` leaves the toggle's own click. The
// transition's cross-fade is 610 ms, 233 under Reduce Motion, as the site's. It stands fixed
// at the foot, centred; from 72.5rem the page seats are word tabs. The dock is `window.__dock`;
// `window.__log` notes the dock root's boundary events and its posture, with times.
// `compact=0` gives the page seats glass's 44 px square (the site's form from refine), where
// they are compact under 72.5rem by default; `cap=<px>` caps the dock's slot, so its run
// scrolls at any width.
// MEASURE-11 (harness-11, H4): `capn=<2..4>` puts that many seats in #capsule (the toggle,
// the song, then plain seats; RU-243's counts), `sep=run` moves the DockSeparator into the
// run as the invitation has it today (RU-226 puts it in #persistent, the default here), `seat=<px>` sets the seat
// (`--dock-control-size` and its floor) for question 31's 48 px strip, and `home=out` leaves #persistent empty
// (question 33's choice B: the folded dock shows the current page alone), and `shape=pill|rounded|card` the dock's
// shape (RU-241's corner cell; `toggle=run` is the dock with no capsule).
// MEASURE-11 (harness-11, the second resume): `menu=all` makes every page seat a seat whose click opens a menu
// (a DropdownMenu with the seat as its trigger) and moves no `aria-current` (RU-239's press-glide variant; the page
// moves the current page by `window.__setCur`). RU-240's variants of the reduced cross-fade: `vshadow=1` a
// `box-shadow` in the dock's own `style` with `!important` (11.2.1 row 09), `vfilter=1` Home's own `filter`, `vring=1`
// an inset ring the page gives `.dock-plate` (row 12), `vanim=1` Home running a page animation (a 6 px `translate`
// loop, 700 ms each way). The cell turns the shadow off itself (`window.__shadowOff()`).
// MEASURE-12 (harness-12, H.3): `bd=live` mounts the dock with the live backdrop (the edge cells' live dock; the
// default stays the site's static one), and `q33=b` draws question 33's (B) in its narrow form as a picture: where the
// dock fills #collapsed, the folded face shows it alone and the persistent seats appear as the dock opens (a page rule,
// no source: RU-299 rules (B) with a cell before any source).
// MEASURE-12 (harness-12, the resume): `capn=<1..6>` (RU-297's capsule cell: 1 is the toggle alone, 2 adds the song,
// then plain seats), and `orient=v` stands the dock vertical at the window's start edge, centred on the block axis, with
// `cap=<px>` capping its block size so its run scrolls (RU-260's vertical reopen).
import { computed, onMounted, ref, useTemplateRef } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { useGlobalDark } from "@glass/composables/dark";

const q = new URLSearchParams(window.location.search);
// MEASURE-14 (RU-407, C13-6): `mount=false` mounts keyframes's form, a GlassDock with :collapse="false" that never folds.
const mountQ = q.get("mount") ?? "open";
const mount = (mountQ === "false" ? false : mountQ) as false | "open" | "closed";
const turn = q.get("turn") ?? "vt";
const inRun = q.get("toggle") === "run";
const plain = q.get("plain") === "1";
const compact = q.get("compact") !== "0";
const cap = q.get("cap");
const capn = Math.max(1, Math.min(6, Number(q.get("capn") ?? 2)));
const vert = q.get("orient") === "v";
const sepInRun = q.get("sep") === "run";
const seatPx = q.get("seat");
const shape = (["pill", "rounded", "card"].includes(q.get("shape") ?? "") ? q.get("shape") : "pill") as "pill" | "rounded" | "card";
const homeOut = q.get("home") === "out";
const backdrop = (q.get("bd") === "live" ? "live" : "static") as "live" | "static";
const q33b = q.get("q33") === "b";
const menuSeats = q.get("menu") === "all";
const vShadow = ref(q.get("vshadow") === "1");
const vFilter = q.get("vfilter") === "1";
const vRing = q.get("vring") === "1";
const vAnim = q.get("vanim") === "1";
const dockStyle = computed(() => ({ ...(seatStyle ?? {}), ...(vShadow.value ? { "box-shadow": "0 6px 18px rgb(0 0 0 / 0.35) !important" } : {}) }));
const homeStyle = vFilter ? { filter: "saturate(0.4) brightness(0.9)" } : undefined;
const seatStyle = seatPx ? { "--dock-control-size": `${seatPx}px`, "--dock-control-floor": `${seatPx}px` } : undefined;
const WORDS = ["Details", "Afternoon", "Kids", "Menu", "RSVP", "Theme", "Travel", "Stay", "Photos", "Registry", "Gifts", "Questions"];
const n = Number(q.get("n") ?? 6);
const pages = WORDS.slice(0, n);
const cur = ref(Number(q.get("cur") ?? 1));
const coarse = window.matchMedia("(pointer: coarse)").matches;
const wide = window.matchMedia("(min-width: 72.5rem)").matches;
const { isDark, toggleDark } = useGlobalDark();
const label = computed(() => (isDark.value ? "Switch to day" : "Switch to night"));
const playing = ref(false);
const dock = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

type Note = { t: number; type: string; x?: number; y?: number; sx?: number; sy?: number; to?: string };
const log: Note[] = [];
let turning = 0;

/** The page's own theme turn, as the site's `crossTheme`. */
function turnTheme(): void {
    const doc = document as Document & { startViewTransition?: (cb: () => unknown) => { finished: Promise<void> } };
    const veiled = turn === "site" && reduced();
    log.push({ t: performance.now(), type: veiled ? "turn:veil" : "turn:vt" });
    if (veiled || !doc.startViewTransition) {
        const veil = document.createElement("div");
        veil.setAttribute("aria-hidden", "true");
        veil.style.cssText = "position:fixed;inset:0;z-index:2147483647;pointer-events:none;background:black;opacity:0";
        document.body.append(veil);
        veil.animate({ opacity: [0, 0.35] }, { duration: 89, fill: "forwards" }).finished.then(() => {
            toggleDark();
            veil.animate({ opacity: [0.35, 0] }, { duration: 144, fill: "forwards" }).finished.finally(() => veil.remove());
        });
        return;
    }
    turning++;
    const t = doc.startViewTransition(() => toggleDark());
    void t.finished.finally(() => {
        turning--;
        log.push({ t: performance.now(), type: "turn:end" });
    });
}

function onDockClick(event: MouseEvent): void {
    if (turn === "none") return;
    if (!(event.target instanceof Element) || !event.target.closest(".theme-seat")) return;
    event.stopPropagation();
    event.preventDefault();
    turnTheme();
}

onMounted(() => {
    const w = window as unknown as Record<string, unknown>;
    w.__dock = dock.value;
    w.__setCur = (i: number) => (cur.value = i);
    w.__cur = () => cur.value;
    w.__log = log;
    w.__turning = () => turning;
    w.__shadowOff = () => (vShadow.value = false);
    const root = (dock.value?.$el as HTMLElement | undefined) ?? null;
    if (!root) return;
    for (const type of ["pointerenter", "pointerleave", "mouseenter", "mouseleave"]) {
        root.addEventListener(type, (e) => {
            const m = e as MouseEvent;
            const to = (m.relatedTarget as Element | null)?.nodeName?.toLowerCase();
            log.push({ t: performance.now(), type, x: m.clientX, y: m.clientY, sx: m.screenX, sy: m.screenY, to });
        });
    }
    for (const type of ["pointerdown", "pointerup", "click"]) {
        window.addEventListener(type, (e) => {
            const m = e as MouseEvent;
            log.push({ t: performance.now(), type, x: m.clientX, y: m.clientY });
        }, true);
    }
    new MutationObserver(() => {
        const state = root.classList.contains("collapsed") ? "collapsed" : "expanded";
        const last = [...log].reverse().find((e) => e.type.startsWith("dock:"));
        if (last?.type !== `dock:${state}`) log.push({ t: performance.now(), type: `dock:${state}` });
    }).observe(root, { attributes: true, attributeFilter: ["class"] });
});
</script>

<template>
    <main class="w-page" :class="{ 'w-vring': vRing, 'w-vanim': vAnim, 'w-q33b': q33b }" data-testid="page">
        <button type="button" data-testid="before" class="w-before">before</button>
        <p class="w-text">The witness page. The dock stands at the foot.</p>
        <nav class="w-dock" :class="vert ? 'w-side' : 'w-foot'" aria-label="Site" @click.capture="onDockClick">
            <span class="w-seat" :style="cap ? (vert ? { maxBlockSize: `${cap}px` } : { maxInlineSize: `${cap}px` }) : undefined">
                <GlassDock
                    ref="dock"
                    :collapse="mount"
                    :run="plain ? 'plain' : undefined"
                    fit-content
                    :expand-on="coarse ? 'press' : 'hover'"
                    :backdrop-mode="backdrop"
                    :shape="shape"
                    :orientation="vert ? 'vertical' : 'horizontal'"
                    aria-label="Pages, day and night, and the song"
                    :collapsed-label="`Open the dock. On top: ${pages[cur - 1]}`"
                    data-testid="dock"
                    :style="dockStyle"
                >
                    <template v-if="!homeOut" #persistent>
                        <DockControl as="a" href="#home" aria-label="Home" data-testid="home" :style="homeStyle" @click.prevent>⌂</DockControl>
                        <DockSeparator v-if="!sepInRun" />
                    </template>
                    <DockSeparator v-if="sepInRun" />
                    <template v-if="menuSeats">
                        <DropdownMenu v-for="(word, i) in pages" :key="word">
                            <DropdownMenuTrigger as-child>
                                <DockControl
                                    :shape="wide && !vert ? 'tab' : 'icon'"
                                    :compact="compact && (!wide || vert)"
                                    :data-page="i + 1"
                                    data-menu-seat
                                    :aria-label="wide && !vert ? undefined : word"
                                    :aria-current="cur === i + 1 ? 'true' : undefined"
                                >
                                    <span class="w-glyph" aria-hidden="true">{{ word[0] }}</span>
                                    <span v-if="wide && !vert" class="w-word">{{ word }}</span>
                                </DockControl>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent :data-testid="`menu-${i + 1}`"><DropdownMenuItem>Open {{ word }}</DropdownMenuItem></DropdownMenuContent>
                        </DropdownMenu>
                    </template>
                    <template v-else>
                    <DockControl
                        v-for="(word, i) in pages"
                        :key="word"
                        :shape="wide && !vert ? 'tab' : 'icon'"
                        :compact="compact && (!wide || vert)"
                        as="a"
                        :href="`#${word.toLowerCase()}`"
                        :data-page="i + 1"
                        :aria-label="wide && !vert ? undefined : word"
                        :aria-current="cur === i + 1 ? 'true' : undefined"
                        @click.prevent="cur = i + 1"
                    >
                        <span class="w-glyph" aria-hidden="true">{{ word[0] }}</span>
                        <span v-if="wide && !vert" class="w-word">{{ word }}</span>
                    </DockControl>
                    </template>
                    <DarkModeToggle v-if="inRun" data-glass-dock-seat size="dock" class="theme-seat" data-testid="theme" :aria-label="label" />
                    <template v-if="!inRun" #capsule>
                        <DarkModeToggle data-glass-dock-seat size="dock" class="theme-seat" data-testid="theme" :aria-label="label" />
                        <DockControl v-if="capn >= 2" data-testid="song" :aria-pressed="playing ? 'true' : 'false'" aria-label="The song" @click="playing = !playing">♪</DockControl>
                        <DockControl v-for="k in Math.max(0, capn - 2)" :key="`x${k}`" :data-testid="`cap${k + 2}`" :aria-label="`Capsule seat ${k + 2}`">{{ k + 2 }}</DockControl>
                    </template>
                    <template #collapsed>
                        <span class="w-face" data-testid="face">{{ pages[cur - 1] }}</span>
                    </template>
                </GlassDock>
            </span>
        </nav>
    </main>
</template>

<style>
.w-page {
    min-height: 100vh;
    padding: 1rem;
}
.w-dock {
    position: fixed;
    z-index: 40;
    display: flex;
    justify-content: center;
    align-items: center;
}
.w-foot {
    inset-inline: 1rem;
    inset-block-end: 1rem;
}
.w-side {
    inset-inline-start: 1rem;
    inset-block: 1rem;
    flex-direction: column;
}
.w-side .w-seat {
    flex-direction: column;
    min-block-size: 0;
}
.w-dock.w-side .w-seat > .glass-dock {
    flex: 0 1 auto;
    min-block-size: 0;
    margin-block: 0;
}
@media (width < 620px) {
    .w-foot {
        inset-inline: 0.5rem;
    }
}
.w-seat {
    display: flex;
    flex: 0 1 auto;
    justify-content: center;
    min-inline-size: 0;
}
.w-dock .w-seat > .glass-dock {
    flex: 0 1 auto;
    min-inline-size: 0;
    margin-inline: 0;
}
.w-glyph {
    font-weight: 600;
}
.w-word {
    margin-inline-start: 0.375rem;
}
.w-face {
    padding-inline: 0.75rem;
}
.w-q33b .glass-dock.collapsed:not([data-morphing]) > .dock-controls > .dock-persistent:not(.dock-capsule) {
    display: none;
}
.w-vring .glass-dock > .dock-plate {
    box-shadow: inset 0 0 0 2px rgb(200 40 40 / 0.6);
}
@keyframes w-bob {
    from { translate: 0 0; }
    to { translate: 0 -6px; }
}
.w-vanim [data-testid="home"] {
    animation: w-bob 700ms ease-in-out infinite alternate;
}
</style>
