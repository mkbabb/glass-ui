<script setup lang="ts">
// The round-3 witness page: the round-2 critic's menu page (four controls, a click Popover
// that holds the dock, a DropdownMenu that holds it through keepOpen/release on the dock's
// ref, fourier's recipe) with one more seat: Views, a glass DropdownMenu that takes no hold,
// here placed 24 px off the dock, so the pointer crosses open page on its way to it.
// Each mark records where focus stands and whether it shows a ring (`:focus-visible`).
import { onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import Popover from "@glass/components/popover/Popover.vue";
import PopoverContent from "@glass/components/popover/PopoverContent.vue";
import PopoverTrigger from "@glass/components/popover/PopoverTrigger.vue";
import DropdownMenu from "@glass/components/menu/DropdownMenu.vue";
import DropdownMenuContent from "@glass/components/menu/DropdownMenuContent.vue";
import DropdownMenuItem from "@glass/components/menu/DropdownMenuItem.vue";
import DropdownMenuTrigger from "@glass/components/menu/DropdownMenuTrigger.vue";

type Mark = { kind: string; t: number; where?: string; ring?: boolean; to?: string };
const log: { marks: Mark[]; widths: number[] } = { marks: [], widths: [] };
(window as unknown as { __log: typeof log }).__log = log;
const dockRef = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const open = ref(false);
function where(): string {
    const a = document.activeElement;
    const root = (dockRef.value?.$el ?? null) as HTMLElement | null;
    if (!a || a === document.body) return "body";
    if (root?.contains(a)) return "dock:" + (a.getAttribute("aria-label") ?? a.tagName);
    if (a.closest("[data-glass-dock-portal]")) return "portal:" + (a.textContent?.trim() || a.tagName);
    return "page:" + (a.id || a.tagName);
}
(window as unknown as { __where: () => string }).__where = where;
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
        const t0 = performance.now();
        const step = () => {
            log.widths.push(root.getBoundingClientRect().width);
            if (performance.now() - t0 < 1200) requestAnimationFrame(step);
        };
        step();
    }).observe(root, { attributes: true, attributeFilter: ["class"] });
});
</script>

<template>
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
                <DropdownMenuContent align="start" :side-offset="24" data-testid="views">
                    <DropdownMenuItem data-testid="view-one" @select="pick">Grid</DropdownMenuItem>
                    <DropdownMenuItem data-testid="view-two" @select="pick">List</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </GlassDock>
        <button id="after" type="button">After</button>
    </div>
</template>

<style scoped>
.critic-page {
    display: flex;
    gap: 48px;
    align-items: center;
    padding: 240px 64px 120px;
    min-block-size: 100vh;
}
.critic-face {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
}
</style>
