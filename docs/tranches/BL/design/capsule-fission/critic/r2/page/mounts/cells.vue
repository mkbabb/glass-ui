<script setup lang="ts">
// The capsule witness. `site`: a dock centred at the foot of the page as the
// invitation lays it out (five card seats, a folded face, two capsule seats: a plain
// toggle and a popover trigger), and above it a twin with no capsule, whose folded box
// is the one the capsule dock's must match. The twin comes after the dock in the
// document, so a Tab from the first button reaches the dock first. `vert` stands the same
// pair as columns at the page's side, centred on its height; `rtl` lays `site` out right
// to left. `ovf` holds twelve card seats in a dock at most 320 px long, so its run
// scrolls and its plate takes the cut cap. The dock is exposed as `window.__dock`.
//
// Switches (round 2), each off by default so a round 1 load reads as it did:
// - mount=open mounts the dock open, as the invitation and the demo do;
// - hold=none drops the page's own keepOpen on the popover (a default Popover), and
//   hold=keep sets the popover's own `keep-dock-open` in its place;
// Critic round 2: pend=1 adds a `#persistent-end` seat (`gear`) beside the capsule, and
// `window.__addPerson()` adds a person to the capsule while the page runs (people=N).
// - people=N puts N people in the capsule, an Avatar in each seat, in place of the
//   toggle and the popover (the house's people capsule). The first seat is `theme` and the
//   last `music` to the probe.
import { computed, onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import { Avatar, AvatarFallback } from "@glass/components/avatar";
import { Popover, PopoverContent } from "@glass/components/popover";

const props = defineProps<{ cell: string }>();
const q = new URLSearchParams(window.location.search);
const mount = (q.get("mount") ?? "closed") as "open" | "closed";
const holdBy = q.get("hold") ?? "page";
const people = Number(q.get("people") ?? 0);
const NAMES = ["Mike Babb", "Ann Lee", "Ray Zhou", "Sam Ortiz", "Ivy Chen", "Noor Haddad", "Ola Berg", "Tess Kim"];
const persons = ref(Array.from({ length: people }, (_, i) => NAMES[i % NAMES.length]!));
const pend = q.get("pend") === "1";
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");
const testidOf = (i: number) => (i === 0 ? "theme" : i === persons.value.length - 1 ? "music" : `p${i + 1}`);
const orientation = computed(() => (props.cell === "vert" ? "vertical" : "horizontal"));
const dir = computed(() => (props.cell === "rtl" ? "rtl" : "ltr"));
const seats = computed(() => (props.cell === "ovf" ? 12 : 5));
const coarse = window.matchMedia("(pointer: coarse)").matches;
const dock = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const presses = ref(0);
const card = ref(1);
function hold(open: boolean): void {
    if (holdBy !== "page") return;
    if (open) dock.value?.keepOpen();
    else dock.value?.release();
}
onMounted(() => {
    (window as unknown as { __dock: unknown }).__dock = dock.value;
    (window as unknown as { __presses: () => number }).__presses = () => presses.value;
    (window as unknown as { __addPerson: () => void }).__addPerson = () => {
        persons.value = [...persons.value, NAMES[persons.value.length % NAMES.length]!];
    };
});
</script>

<template>
    <main class="w-page" :dir="dir" :data-cell="cell">
        <button type="button" data-testid="before" class="w-before">before</button>
        <div class="w-row w-foot">
            <GlassDock
                ref="dock"
                :collapse="mount"
                fit-content
                :orientation="orientation"
                :expand-on="coarse ? 'press' : 'hover'"
                backdrop-mode="static"
                shape="pill"
                aria-label="Cards, theme and music"
                collapsed-label="Open the dock"
                data-testid="dock"
            >
                <DockControl
                    v-for="n in seats"
                    :key="n"
                    type="button"
                    :aria-label="`Card ${n}`"
                    :aria-current="card === n ? 'true' : undefined"
                    @click="card = n"
                    >{{ n }}</DockControl
                >
                <template #collapsed><span class="w-face" data-testid="face">Card {{ card }}</span></template>
                <template v-if="pend" #persistent-end>
                    <DockControl type="button" aria-label="Gear" data-testid="gear">⚙</DockControl>
                </template>
                <template v-if="people > 0" #capsule>
                    <DockControl
                        v-for="(name, i) in persons"
                        :key="name + i"
                        type="button"
                        shape="icon"
                        :aria-label="name"
                        :data-testid="testidOf(i)"
                        @click="presses++"
                    >
                        <Avatar size="sm" :label="name"><AvatarFallback>{{ initials(name) }}</AvatarFallback></Avatar>
                    </DockControl>
                </template>
                <template v-else #capsule>
                    <DockControl type="button" aria-label="Theme" data-testid="theme" @click="presses++">◐</DockControl>
                    <Popover :keep-dock-open="holdBy === 'keep'" @update:open="hold">
                        <DockTrigger for="popover" aria-label="Music" data-testid="music">♪</DockTrigger>
                        <PopoverContent side="top" class="w-pop" data-testid="pop">
                            Now playing <button type="button" data-testid="in-pop">Play</button>
                        </PopoverContent>
                    </Popover>
                </template>
            </GlassDock>
        </div>
        <div class="w-row w-twin">
            <GlassDock
                :collapse="mount"
                fit-content
                :orientation="orientation"
                :expand-on="coarse ? 'press' : 'hover'"
                backdrop-mode="static"
                shape="pill"
                aria-label="Twin"
                collapsed-label="Open the twin"
                data-testid="twin"
            >
                <DockControl v-for="n in seats" :key="n" type="button" :aria-label="`Twin card ${n}`">{{ n }}</DockControl>
                <template #collapsed><span class="w-face">Card {{ card }}</span></template>
            </GlassDock>
        </div>
        <button type="button" data-testid="away" class="w-away">away</button>
    </main>
</template>

<style>
.w-page {
    min-block-size: 100vh;
}
.w-row {
    position: fixed;
    inset-inline: 0;
    display: flex;
    justify-content: center;
}
.w-twin {
    top: 120px;
}
.w-foot {
    bottom: 32px;
}
[data-cell="ovf"] .glass-dock {
    max-inline-size: 320px;
}
[data-cell="vert"] .w-row {
    inset-inline: auto;
    inset-block: 0;
    flex-direction: column;
}
[data-cell="vert"] .w-foot {
    bottom: 0;
    right: 32px;
}
[data-cell="vert"] .w-twin {
    top: 0;
    left: 160px;
}
.w-before {
    position: fixed;
    top: 8px;
    left: 8px;
}
.w-away {
    position: fixed;
    top: 50%;
    left: 8px;
}
.w-face {
    padding-inline: 0.5rem;
}
.w-pop {
    inline-size: 9rem;
}
</style>
