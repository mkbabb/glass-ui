<script setup lang="ts">
// The landing's capsule witness: the capsule fission critic's round-2 page (its `site`,
// `vert`, `rtl` and `ovf` cells and its switches) with round 1's `shape` and twin, and two
// switches for the press a fold lands under.
// - mount=open mounts both docks open; hold=none drops the page's keepOpen on the popover,
//   hold=keep sets the popover's own `keep-dock-open`; pend=1 adds a `#persistent-end`
//   seat (`gear`); people=N puts N people in the capsule (`theme` first, `music` last).
// - shape=card|rounded sets both docks' shape (round 1's paint cells).
// - expand=press opens both docks by a press on any pointer, so no resting mouse holds
//   them open; place=end holds the dock at the end of its row, its trailing edge still
//   through a fold (11.2.0's README form for a capsule that stays put).
// The dock is `window.__dock`, the twin `window.__twin`; `__presses()` counts clicks on the
// capsule's seats and `__runPresses()` clicks on the run's seats.
// [critic round 3] place=hold puts the dock in a wrapper sized to its content at the end of
// its row (the README's form for a dock held at an edge), so its trailing edge stays put
// through a morph; expand=hover keeps a hover dock on a coarse pointer.
// [critic round 2] trig=dropdown puts the capsule's `music` seat on a DockTrigger for a
// DropdownMenu (glass's own dock trigger, which opens on pointerdown), its content
// `menu`; `__menuOpened()` says whether it ever opened. trig=select makes it a
// DockTrigger for a Select (reka's SelectTrigger), its content `menu` as well.
import { computed, onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import { Avatar, AvatarFallback } from "@glass/components/avatar";
import { Popover, PopoverContent } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectValue } from "@glass/components/select";

const props = defineProps<{ cell: string }>();
const q = new URLSearchParams(window.location.search);
const mount = (q.get("mount") ?? "closed") as "open" | "closed";
const holdBy = q.get("hold") ?? "page";
const people = Number(q.get("people") ?? 0);
const shape = (q.get("shape") ?? "pill") as "pill";
const place = q.get("place") === "end" ? "end" : q.get("place") === "hold" ? "hold" : "centre";
const NAMES = ["Mike Babb", "Ann Lee", "Ray Zhou", "Sam Ortiz", "Ivy Chen", "Noor Haddad", "Ola Berg", "Tess Kim"];
const persons = ref(Array.from({ length: people }, (_, i) => NAMES[i % NAMES.length]!));
const pend = q.get("pend") === "1";
const trig = q.get("trig") ?? "popover";
const menuOpened = ref(0);
const speed = ref("1");
function onMenu(open: boolean): void {
    if (open) menuOpened.value++;
}
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");
const testidOf = (i: number) => (i === 0 ? "theme" : i === persons.value.length - 1 ? "music" : `p${i + 1}`);
const orientation = computed(() => (props.cell === "vert" ? "vertical" : "horizontal"));
const dir = computed(() => (props.cell === "rtl" ? "rtl" : "ltr"));
const seats = computed(() => (props.cell === "ovf" ? 12 : 5));
const coarse = window.matchMedia("(pointer: coarse)").matches;
const expandOn = q.get("expand") === "press" || (coarse && q.get("expand") !== "hover") ? "press" : "hover";
const dock = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const twin = useTemplateRef<InstanceType<typeof GlassDock>>("twin");
const presses = ref(0);
const runPresses = ref(0);
const card = ref(1);
function hold(open: boolean): void {
    if (holdBy !== "page") return;
    if (open) dock.value?.keepOpen();
    else dock.value?.release();
}
onMounted(() => {
    const w = window as unknown as Record<string, unknown>;
    w.__dock = dock.value;
    w.__twin = twin.value;
    w.__presses = () => presses.value;
    w.__runPresses = () => runPresses.value;
    w.__menuOpened = () => menuOpened.value;
    w.__addPerson = () => {
        persons.value = [...persons.value, NAMES[persons.value.length % NAMES.length]!];
    };
});
</script>

<template>
    <main class="w-page" :dir="dir" :data-cell="cell">
        <button type="button" data-testid="before" class="w-before">before</button>
        <div class="w-row w-foot" :data-place="place">
          <div class="w-hold">
            <GlassDock
                ref="dock"
                :collapse="mount"
                fit-content
                :orientation="orientation"
                :expand-on="expandOn"
                backdrop-mode="static"
                :shape="shape"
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
                    :data-testid="`card${n}`"
                    @click="card = n; runPresses++"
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
                    <Select v-if="trig === 'select'" v-model="speed" @update:open="onMenu">
                        <DockTrigger for="select" aria-label="Music" data-testid="music"><SelectValue /></DockTrigger>
                        <SelectContent data-testid="menu">
                            <SelectItem value="0.5">0.5</SelectItem>
                            <SelectItem value="1">1</SelectItem>
                        </SelectContent>
                    </Select>
                    <DropdownMenu v-else-if="trig === 'dropdown'" @update:open="onMenu">
                        <DockTrigger for="dropdown" aria-label="Music" data-testid="music">♪</DockTrigger>
                        <DropdownMenuContent side="top" data-testid="menu">
                            <DropdownMenuItem data-testid="in-menu">Play</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Popover v-else :keep-dock-open="holdBy === 'keep'" @update:open="hold">
                        <DockTrigger for="popover" aria-label="Music" data-testid="music">♪</DockTrigger>
                        <PopoverContent side="top" class="w-pop" data-testid="pop">
                            Now playing <button type="button" data-testid="in-pop">Play</button>
                        </PopoverContent>
                    </Popover>
                </template>
            </GlassDock>
          </div>
        </div>
        <div class="w-row w-twin">
            <GlassDock
                ref="twin"
                :collapse="mount"
                fit-content
                :orientation="orientation"
                :expand-on="expandOn"
                backdrop-mode="static"
                :shape="shape"
                aria-label="Twin"
                collapsed-label="Open the twin"
                data-testid="twin"
            >
                <DockControl v-for="n in seats" :key="n" type="button" :aria-label="`Twin card ${n}`" :data-testid="`tcard${n}`">{{ n }}</DockControl>
                <template #collapsed><span class="w-face" data-testid="tface">Card {{ card }}</span></template>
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
.w-foot[data-place="hold"] {
    justify-content: flex-end;
    padding-inline-end: 120px;
}
.w-foot:not([data-place="hold"]) > .w-hold {
    display: contents;
}
.w-hold {
    display: flex;
}
.w-foot {
    bottom: 32px;
}
.w-foot[data-place="end"] {
    justify-content: flex-end;
    padding-inline-end: 120px;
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
