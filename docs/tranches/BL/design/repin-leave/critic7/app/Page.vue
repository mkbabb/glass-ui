<script setup lang="ts">
// The repin-leave page: one surface per load. ?s=<surface>, with
//   select   a Select whose sheet form covers its trigger at 390
//   menu     a DropdownMenu (modal=1 for a modal one; move=<px> re-lays its trigger
//            two frames after the close, as a pick that navigates re-lays a dock)
//   pop      a click Popover (modal=0 for a non-modal one)
//   dialog   a Dialog;  sheet  a Sheet with no detents;  dsheet  a detented Sheet
//   tooltip  a Tooltip (1440, mouse);  toast  a Toast
//   halo     a detented Sheet a site fades whole (fade=opacity|prop)
// Copied into <tree>/demo/__rl/ by build-tree.sh; ?rl=1 boots it. The round-7 critic's copy
// (critic7/app) adds `cut=<ms>`.
import { nextTick, ref, watch } from "vue";
import { Button } from "@glass/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Toaster, toast, type ToastHandle } from "@glass/components/toast";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "select";
const modal = params.get("modal") === "1" || (s === "pop" && params.get("modal") !== "0");
const move = Number(params.get("move") ?? "0");
const fadeRoute = params.get("fade") ?? "prop";
// Critic's additions: `side=right` (colour's drawer), `smotion=off` (a SheetContent with
// motion off), `tall=1` (a page that scrolls), and `move=` for the Select and the Popover.
const side = (params.get("side") ?? "bottom") as "bottom" | "right";
const smotion = (params.get("smotion") ?? undefined) as "off" | "reduced" | undefined;
const tall = params.get("tall") === "1";
// Round 2: `inner=1` puts a Select in the popover's plate (a surface opened from the plate
// must stay reachable while the page is hidden), and `smotion` reaches the Dialog too.
const inner = params.get("inner") === "1";
const innerValue = ref("Kind");

const EASINGS = [
    "Linear", "Ease In", "Ease Out", "Ease In-Out", "Ease In Quad", "Ease Out Quad",
    "Ease In Cubic", "Ease Out Cubic", "Ease In Expo", "Ease Out Expo", "Back In",
    "Back Out", "Back In-Out", "Circ In", "Circ Out", "Circ In-Out",
];
const value = ref("Linear");
const open = ref(false);
const shift = ref(0);
// `lazy=1`: the Dialog and Sheet mount in the tick that opens them, as a site that holds
// its subject only while the surface is up mounts them (colour's report and versions).
const lazy = params.get("lazy") === "1";
const mounted = ref(!lazy);
// Round-7 critic: `cut=<ms>` takes the Dialog or Sheet off the page that long after its close,
// as a route change that does not wait unmounts the page that held it.
const cut = Number(params.get("cut") ?? "0");
const alive = ref(true);
watch(open, (o, was) => {
    if (was && !o && cut) setTimeout(() => (alive.value = false), cut);
});
function openLazy() {
    mounted.value = true;
    open.value = true;
}

declare global {
    interface Window {
        __rl: {
            picks: string[];
            presses: number;
            marks: { label: string; t: number; frame: number }[];
            frame: number;
            dismiss?: () => void;
            toast?: () => void;
            siteFade?: (to: 0 | 1, ms: number) => Promise<void>;
            arrive?: number;
        };
    }
}
window.__rl = { picks: [], presses: 0, marks: [], frame: 0 };
const mark = (label: string) =>
    window.__rl.marks.push({ label, t: performance.now(), frame: window.__rl.frame });
const tick = () => {
    window.__rl.frame += 1;
    requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
document.addEventListener(
    "leave-finished",
    (e) => mark("leave-finished:" + ((e as CustomEvent).detail?.kind ?? "?")),
    true,
);
document.addEventListener("after-leave", (e) => mark("after-leave:" + ((e.target as Element)?.getAttribute?.("data-slot") ?? "?")), true);

function pick(item: string) {
    window.__rl.picks.push(item);
}
function press() {
    window.__rl.presses += 1;
}
function onMenuOpen(next: boolean) {
    open.value = next;
    if (!next && move) {
        // The pick re-lays the trigger two frames into the fade.
        requestAnimationFrame(() => requestAnimationFrame(() => (shift.value = shift.value ? 0 : move)));
    }
}

let handle: ToastHandle | null = null;
window.__rl.toast = () => {
    handle = toast({ title: "Saved", description: "The palette was saved." });
};
window.__rl.dismiss = () => handle?.dismiss();
const showToast = () => window.__rl.toast?.();

// The site's own fade of the sheet, as keyframes runs it: a Web Animation that turns from
// the opacity the plate shows. `fade=opacity` animates the plate's opacity (and only the
// plate); `fade=prop` animates the sheet's shared fade on the plate's parent. The leave
// holds 0 until the close; the arrival holds nothing at its end, as keyframes' arrival
// did before it handed the reduced-motion arrival to glass, so the plate then shows what
// glass paints.
window.__rl.siteFade = async (to, ms) => {
    await nextTick();
    const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
    if (!plate) return;
    const frames =
        fadeRoute === "opacity"
            ? [{ opacity: 1 - to }, { opacity: to }]
            : [{ "--sheet-fade": String(1 - to) }, { "--sheet-fade": String(to) }];
    const target = fadeRoute === "opacity" ? plate : plate.parentElement!;
    const fill = to === 0 ? "forwards" : "none";
    const run = target.animate(frames as Keyframe[], { duration: ms, easing: "linear", fill });
    await run.finished;
};
// The Select and the Popover re-lay their trigger two frames into the fade, as the menu does.
const selectOpen = ref(false);
watch([open, selectOpen], ([o, so], [wo, wso]) => {
    if (!move || s === "menu") return;
    const closed = (wo && !o) || (wso && !so);
    if (closed) requestAnimationFrame(() => requestAnimationFrame(() => (shift.value = shift.value ? 0 : move)));
});
// `arrive=<ms>`: the site's arrival fade starts in the tick the sheet opens.
watch(open, (isOpen) => {
    const ms = window.__rl.arrive;
    if (!isOpen || !ms) return;
    window.__rl.arrive = 0;
    void window.__rl.siteFade?.(1, ms);
});
</script>

<template>
    <div class="rl-page" :data-s="s">
        <button type="button" class="rl-press" data-testid="press" @click="press">Press</button>
        <div v-for="i in tall ? 24 : 6" :key="i" class="rl-block">Row {{ i }}</div>

        <div class="rl-stage" :style="{ translate: `${shift}px 0` }">
            <Select v-if="s === 'select'" v-model="value" v-model:open="selectOpen">
                <SelectTrigger data-testid="trigger" aria-label="Easing" class="rl-trigger">
                    <SelectValue placeholder="Easing" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="e in EASINGS" :key="e" :value="e">{{ e }}</SelectItem>
                </SelectContent>
            </Select>

            <DropdownMenu v-else-if="s === 'menu'" :open="open" :modal="modal" @update:open="onMenuOpen">
                <DropdownMenuTrigger as-child>
                    <Button data-testid="trigger" class="rl-trigger">Sections</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem v-for="e in EASINGS.slice(0, 6)" :key="e" @select="pick(e)">{{ e }}</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Popover v-else-if="s === 'pop'" v-model:open="open" :modal="modal">
                <PopoverTrigger as-child>
                    <Button data-testid="trigger" class="rl-trigger">Filters</Button>
                </PopoverTrigger>
                <PopoverContent>
                    <div class="rl-pop">
                        <Button v-for="e in EASINGS.slice(0, 3)" :key="e" @click="pick(e)">{{ e }}</Button>
                        <Select v-if="inner" v-model="innerValue">
                            <SelectTrigger data-testid="inner-trigger" aria-label="Tier">
                                <SelectValue placeholder="Tier" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem v-for="e in ['Kind', 'Tier', 'Year']" :key="e" :value="e">{{ e }}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </PopoverContent>
            </Popover>

            <template v-else-if="s === 'dialog' && lazy">
                <Button data-testid="trigger" class="rl-trigger" @click="openLazy">Report</Button>
                <Dialog v-if="mounted" :open="open" @update:open="open = $event">
                    <DialogContent dismiss="deliberate" scroll @close-auto-focus="mounted = open">
                        <DialogHeader>
                            <DialogTitle>Report palette</DialogTitle>
                            <DialogDescription>Tell us what is wrong.</DialogDescription>
                        </DialogHeader>
                        <Button @click="pick('dialog')">Send</Button>
                    </DialogContent>
                </Dialog>
            </template>
            <template v-else-if="(s === 'sheet' || s === 'dsheet') && lazy">
                <Button data-testid="trigger" class="rl-trigger" @click="openLazy">Versions</Button>
                <Dialog v-if="mounted" :open="open" @update:open="open = $event">
                    <SheetContent :side="side" :detents="s === 'sheet' ? undefined : [0.5, 0.9]" @close-auto-focus="mounted = open">
                        <DialogHeader>
                            <DialogTitle>Version history</DialogTitle>
                            <DialogDescription>Three versions.</DialogDescription>
                        </DialogHeader>
                        <Button @click="pick('sheet')">Restore</Button>
                    </SheetContent>
                </Dialog>
            </template>
            <Dialog v-else-if="s === 'dialog' && alive" v-model:open="open">
                <DialogTrigger as-child>
                    <Button data-testid="trigger" class="rl-trigger">Report</Button>
                </DialogTrigger>
                <DialogContent :motion="smotion">
                    <DialogHeader>
                        <DialogTitle>Report palette</DialogTitle>
                        <DialogDescription>Tell us what is wrong.</DialogDescription>
                    </DialogHeader>
                    <Button @click="pick('dialog')">Send</Button>
                </DialogContent>
            </Dialog>

            <Dialog v-else-if="(s === 'sheet' || s === 'dsheet' || s === 'halo') && alive" v-model:open="open">
                <DialogTrigger as-child>
                    <Button data-testid="trigger" class="rl-trigger">Versions</Button>
                </DialogTrigger>
                <SheetContent :side="side" :motion="smotion" :detents="s === 'sheet' ? undefined : [0.5, 0.9]">
                    <DialogHeader>
                        <DialogTitle>Version history</DialogTitle>
                        <DialogDescription>Three versions.</DialogDescription>
                    </DialogHeader>
                    <Button @click="pick('sheet')">Restore</Button>
                </SheetContent>
            </Dialog>

            <TooltipProvider v-else-if="s === 'tooltip'" :delay-duration="0">
                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button data-testid="trigger" class="rl-trigger">Hint</Button>
                    </TooltipTrigger>
                    <TooltipContent>Copy the colour</TooltipContent>
                </Tooltip>
            </TooltipProvider>

            <template v-else-if="s === 'toast'">
                <Toaster />
                <Button data-testid="trigger" class="rl-trigger" @click="showToast">Toast</Button>
            </template>
        </div>
        <output class="rl-status" data-testid="status" :data-value="value">{{ value }}</output>
    </div>
</template>

<style>
.rl-page {
    min-height: 100dvh;
    padding: 16px;
    background: linear-gradient(160deg, oklch(0.72 0.12 250), oklch(0.8 0.1 40));
}
.rl-press {
    display: block;
    width: 100%;
    height: 48px;
}
.rl-block {
    height: 72px;
    margin-top: 12px;
    border-radius: 12px;
    background: oklch(1 0 0 / 0.35);
}
.rl-stage {
    position: fixed;
    left: 16px;
    bottom: 96px;
}
.rl-trigger {
    min-width: 200px;
    height: 44px;
}
.rl-pop {
    display: grid;
    gap: 8px;
}
.rl-status {
    position: fixed;
    right: 16px;
    bottom: 24px;
}
</style>
