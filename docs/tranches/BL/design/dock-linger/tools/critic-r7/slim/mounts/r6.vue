<script setup lang="ts">
// The round-6 page: the round-5 critic's page (below) with a second dock, top right, whose
// folded face is its one persistent seat (Home, with a glass hint) and whose face holds One,
// Two and Three. Its marks end in 2. A fold from inside it hands focus to Home, whose hint
// opens on that focus and stays: the persistent seat's overlay is not the face's.
// The round-5 critic page: the round-4 critic's page (below) with three seats whose overlay
// trigger sits inside a glass Tooltip, as on the sites: Info, a keep-dock-open Popover whose
// hint is off while it is open (fourier's About); Surf, a held DropdownMenu whose hint is always
// on (keyframes' Editor surfaces); Rate, a Select that takes no hold, hint off while open (atlas's
// Dashboards and Saved views).
// The round-4 critic page: the build's round-4 witness page with a Tip seat (a DockControl
// whose glass Tooltip opens above it at the provider's 700 ms) and a count of the elements
// that carry this dock's owner stamp. Below, the build's own header.
// The round-4 witness page: the round-3 critic's page (four controls, a click Popover that
// holds the dock, a held DropdownMenu, Views, a DropdownMenu that takes no hold at the default
// 4 px offset, a text field, Speed, a glass Select that takes no hold, and Scene, a glass
// Select that holds the dock while open) with one more seat: Layouts, a DropdownMenu that
// takes no hold, 24 px off the dock. The fold also records the dock's running animations.
import { onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import Popover from "@glass/components/popover/Popover.vue";
import PopoverContent from "@glass/components/popover/PopoverContent.vue";
import PopoverTrigger from "@glass/components/popover/PopoverTrigger.vue";
import DropdownMenu from "@glass/components/menu/DropdownMenu.vue";
import DropdownMenuContent from "@glass/components/menu/DropdownMenuContent.vue";
import DropdownMenuItem from "@glass/components/menu/DropdownMenuItem.vue";
import DropdownMenuTrigger from "@glass/components/menu/DropdownMenuTrigger.vue";
import { Select, SelectContent, SelectItem, SelectValue } from "@glass/components/select";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import Tooltip from "@glass/components/tooltip/Tooltip.vue";
import TooltipContent from "@glass/components/tooltip/TooltipContent.vue";
import TooltipProvider from "@glass/components/tooltip/TooltipProvider.vue";
import TooltipTrigger from "@glass/components/tooltip/TooltipTrigger.vue";

type Mark = { kind: string; t: number; where?: string; ring?: boolean; to?: string };
const log: { marks: Mark[]; widths: number[]; anims: number[] } = { marks: [], widths: [], anims: [] };
const speed = ref("1");
const scene = ref("a");
(window as unknown as { __log: typeof log }).__log = log;
const dockRef = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const dock2Ref = useTemplateRef<InstanceType<typeof GlassDock>>("dock2");
const open = ref(false);
const info = ref(false);
const rate = ref("1");
const rateOpen = ref(false);
const infoTrigger = useTemplateRef<{ $el?: Element }>("infoTrigger");
const surfTrigger = useTemplateRef<{ $el?: Element }>("surfTrigger");
const rateTrigger = useTemplateRef<{ $el?: Element }>("rateTrigger");
function infoDone() {
    log.marks.push({ kind: "done", t: performance.now(), where: where() });
    info.value = false;
}
function where(): string {
    const a = document.activeElement;
    const root = (dockRef.value?.$el ?? null) as HTMLElement | null;
    if (!a || a === document.body) return "body";
    if (root?.contains(a)) return "dock:" + (a.getAttribute("aria-label") ?? a.tagName);
    if (a.closest("[data-glass-dock-portal]")) return "portal:" + (a.textContent?.trim() || a.tagName);
    return "page:" + (a.id || a.tagName);
}
(window as unknown as { __where: () => string }).__where = where;
function where2(): string {
    const a = document.activeElement;
    const root = (dock2Ref.value?.$el ?? null) as HTMLElement | null;
    if (a && root?.contains(a)) return "dock2:" + (a.getAttribute("aria-label") ?? a.tagName);
    return where();
}
(window as unknown as { __where2: () => string }).__where2 = where2;
onMounted(() => {
    const root = (dock2Ref.value?.$el ?? null) as HTMLElement | null;
    if (!root) return;
    const mark = (kind: string, to?: string) =>
        log.marks.push({ kind, t: performance.now(), where: where2(), ...(to ? { to } : {}) });
    root.addEventListener("mouseleave", (e) => {
        const t = (e as MouseEvent).relatedTarget as Element | null;
        mark("leave2", t?.closest?.("[data-glass-dock-portal]") ? "portal" : "page");
    });
    let isOpen = root.classList.contains("expanded");
    new MutationObserver(() => {
        const now = root.classList.contains("expanded");
        if (now === isOpen) return;
        isOpen = now;
        mark(now ? "open2" : "fold2");
    }).observe(root, { attributes: true, attributeFilter: ["class"] });
});
(window as unknown as { __stamps: () => number }).__stamps = () =>
    document.querySelectorAll("[data-glass-dock-owner]").length;
/** atlas's panel close on Escape: the panel shuts, then focus goes back to its control in the
 *  open tray in the same task; the dock's hold lets go after, in the watcher. */
function back() {
    log.marks.push({ kind: "done", t: performance.now(), where: where() });
    open.value = false;
    document.querySelector<HTMLElement>("[data-testid=dock] [aria-label=Share]")?.focus();
}
function onMenu(on: boolean) {
    const d = dockRef.value as unknown as { keepOpen: () => void; release: () => void } | null;
    if (on) d?.keepOpen();
    else d?.release();
}
function pick() {
    log.marks.push({ kind: "pick", t: performance.now(), where: where() });
}
function done() {
    log.marks.push({ kind: "done", t: performance.now(), where: where() });
    open.value = false;
}
onMounted(() => {
    // The railsim cell drives the dock's exposed hold, as atlas's rail does.
    (window as unknown as { __dockApi: unknown }).__dockApi = {
        keepOpen: () => (dockRef.value as unknown as { keepOpen: () => void }).keepOpen(),
        release: () => (dockRef.value as unknown as { release: () => void }).release(),
    };
    const root = (dockRef.value?.$el ?? null) as HTMLElement | null;
    if (!root) return;
    const mark = (kind: string, to?: string) =>
        log.marks.push({
            kind,
            t: performance.now(),
            where: where(),
            ring: !!document.activeElement?.matches(":focus-visible"),
            ...(to ? { to } : {}),
        });
    // Where the pointer went: into a portal of the dock's own, or onto the page.
    root.addEventListener("mouseleave", (e) => {
        const t = (e as MouseEvent).relatedTarget as Element | null;
        mark("leave", t?.closest?.("[data-glass-dock-portal]") ? "portal" : "page");
    });
    root.addEventListener("focusout", (e) => {
        const to = (e as FocusEvent).relatedTarget;
        if (!(to instanceof Node && root.contains(to))) mark("focusout");
    });
    window.addEventListener("keydown", (e) => e.key === "Escape" && mark("escape"), true);
    window.addEventListener("pointerdown", (e) => {
        const t = e.target as Element;
        if (!root.contains(t) && !t.closest?.("[data-glass-dock-portal]")) mark("outside");
    }, true);
    let isOpen = root.classList.contains("expanded");
    new MutationObserver(() => {
        const now = root.classList.contains("expanded");
        if (now === isOpen) return;
        isOpen = now;
        mark(now ? "open" : "fold");
        if (now) return;
        log.widths = [];
        log.anims = [];
        const t0 = performance.now();
        const step = () => {
            log.widths.push(root.getBoundingClientRect().width);
            log.anims.push(root.getAnimations({ subtree: true }).length);
            if (performance.now() - t0 < 1200) requestAnimationFrame(step);
        };
        step();
    }).observe(root, { attributes: true, attributeFilter: ["class"] });
});
</script>

<template>
    <TooltipProvider>
    <div class="critic-page">
        <button id="before" type="button">Before</button>
        <GlassDock ref="dock" data-testid="dock" collapsed-label="Tools">
            <template #collapsed>
                <span class="critic-face" aria-hidden="true">≡</span>
            </template>
            <DockControl type="button" aria-label="Bold">B</DockControl>
            <DockControl type="button" aria-label="Italic">I</DockControl>
            <DockControl type="button" aria-label="Underline">U</DockControl>
            <DockControl type="button" aria-label="Link">L</DockControl>
            <Tooltip>
                <TooltipTrigger as-child>
                    <DockControl type="button" aria-label="Tip">T</DockControl>
                </TooltipTrigger>
                <TooltipContent side="top" data-testid="tip">A hint</TooltipContent>
            </Tooltip>
            <Popover v-model:open="open" keep-dock-open>
                <PopoverTrigger as-child>
                    <DockControl type="button" aria-label="Share">S</DockControl>
                </PopoverTrigger>
                <PopoverContent side="top" class="critic-panel" data-testid="panel">
                    <p style="margin: 0 0 8px">Share panel</p>
                    <button id="done" type="button" @click="done">Done</button>
                    <button id="back" type="button" @click="back">Back</button>
                </PopoverContent>
            </Popover>
            <DropdownMenu :modal="false" @update:open="onMenu">
                <DropdownMenuTrigger as-child>
                    <DockControl type="button" aria-label="Sections">M</DockControl>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" data-testid="menu">
                    <DropdownMenuItem data-testid="item-one" @select="pick">One</DropdownMenuItem>
                    <DropdownMenuItem data-testid="item-two" @select="pick">Two</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu :modal="false">
                <DropdownMenuTrigger as-child>
                    <DockControl type="button" aria-label="Views">V</DockControl>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" data-testid="views">
                    <DropdownMenuItem data-testid="view-one" @select="pick">Grid</DropdownMenuItem>
                    <DropdownMenuItem data-testid="view-two" @select="pick">List</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu :modal="false">
                <DropdownMenuTrigger as-child>
                    <DockControl type="button" aria-label="Layouts">W</DockControl>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" :side-offset="24" data-testid="layouts">
                    <DropdownMenuItem data-testid="layout-one" @select="pick">Wide</DropdownMenuItem>
                    <DropdownMenuItem data-testid="layout-two" @select="pick">Narrow</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <Popover v-model:open="info" keep-dock-open>
                <Tooltip :disabled="info">
                    <TooltipTrigger as-child>
                        <DockTrigger ref="infoTrigger" for="popover" aria-label="Info">i</DockTrigger>
                    </TooltipTrigger>
                    <TooltipContent side="top" data-testid="infotip">About</TooltipContent>
                </Tooltip>
                <PopoverContent side="bottom" :reference="infoTrigger?.$el" class="critic-panel" data-testid="infopanel">
                    <p style="margin: 0 0 8px">Info panel</p>
                    <button id="infodone" type="button" @click="infoDone">Done</button>
                </PopoverContent>
            </Popover>
            <DropdownMenu :modal="false" @update:open="onMenu">
                <Tooltip>
                    <TooltipTrigger as-child>
                        <DockTrigger ref="surfTrigger" for="dropdown" aria-label="Surf">F</DockTrigger>
                    </TooltipTrigger>
                    <TooltipContent side="top" data-testid="surftip">Surfaces</TooltipContent>
                </Tooltip>
                <DropdownMenuContent align="start" :reference="surfTrigger?.$el" data-testid="surf">
                    <DropdownMenuItem data-testid="surf-one" @select="pick">Code</DropdownMenuItem>
                    <DropdownMenuItem data-testid="surf-two" @select="pick">Curve</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <input id="field" type="text" aria-label="Find" style="inline-size: 72px" />
            <Select v-model="speed">
                <DockTrigger for="select" aria-label="Speed">
                    <SelectValue />
                </DockTrigger>
                <SelectContent data-testid="speed">
                    <SelectItem value="0.5" data-testid="speed-half">0.5x</SelectItem>
                    <SelectItem value="1">1x</SelectItem>
                    <SelectItem value="2" data-testid="speed-two">2x</SelectItem>
                </SelectContent>
            </Select>
            <Select v-model="scene" @update:open="onMenu">
                <DockTrigger for="select" aria-label="Scene">
                    <SelectValue />
                </DockTrigger>
                <SelectContent data-testid="scene">
                    <SelectItem value="a">Alpha</SelectItem>
                    <SelectItem value="b" data-testid="scene-b">Beta</SelectItem>
                </SelectContent>
            </Select>
            <Select v-model="rate" v-model:open="rateOpen">
                <Tooltip :disabled="rateOpen">
                    <TooltipTrigger as-child>
                        <DockTrigger ref="rateTrigger" for="select" aria-label="Rate">
                            <SelectValue />
                        </DockTrigger>
                    </TooltipTrigger>
                    <TooltipContent side="top" data-testid="ratetip">Rate</TooltipContent>
                </Tooltip>
                <SelectContent :reference="rateTrigger?.$el" data-testid="rate">
                    <SelectItem value="1">r1</SelectItem>
                    <SelectItem value="2" data-testid="rate-two">r2</SelectItem>
                </SelectContent>
            </Select>
        </GlassDock>
        <button id="after" type="button">After</button>
        <div class="r6-corner">
            <GlassDock ref="dock2" data-testid="dock2" collapsed-label="Pages">
                <template #persistent>
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <DockControl type="button" aria-label="Home">H</DockControl>
                        </TooltipTrigger>
                        <TooltipContent side="top" data-testid="hometip">Home</TooltipContent>
                    </Tooltip>
                </template>
                <DockControl type="button" aria-label="One">1</DockControl>
                <DockControl type="button" aria-label="Two">2</DockControl>
                <DockControl type="button" aria-label="Three">3</DockControl>
            </GlassDock>
        </div>
    </div>
    </TooltipProvider>
</template>

<style scoped>
.critic-page {
    display: flex;
    gap: 48px;
    align-items: center;
    padding: 240px 64px 120px;
    min-block-size: 100vh;
}
.r6-corner {
    position: fixed;
    inset-block-start: 120px;
    inset-inline-start: 860px;
    display: flex;
    align-items: center;
    inline-size: 380px;
}
.r6-corner > .glass-dock {
    margin-inline: 0;
}
.critic-face {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
}
</style>
