<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { Button } from "@glass/components/button";
import { Card } from "@glass/components/card";
import { Chip } from "@glass/components/chip";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { SegmentedTabs } from "@glass/components/tabs";

const props = defineProps<{ api: string }>();
const now = computed(() => props.api === "new");
const is = (...k: string[]): Record<string, unknown> =>
    now.value ? Object.fromEntries(k.map((x) => [x, true])) : { mode: k[0] ?? "static" };
const room = computed(() => (now.value ? { pad: "room" } : { corner: "room" }));
const KINDS = computed(() => [
    { id: "static", b: is() },
    { id: "selectable-off", b: { ...is("selectable"), modelValue: false } },
    { id: "selectable-on", b: { ...is("selectable"), modelValue: true } },
    { id: "action", b: is("action") },
    { id: "removable", b: { ...is("removable"), removeLabel: "Remove" } },
    ...(now.value
        ? [
              { id: "both-off", b: { ...is("selectable", "removable"), modelValue: false, removeLabel: "Remove" } },
              { id: "both-on", b: { ...is("selectable", "removable"), modelValue: true, removeLabel: "Remove" } },
          ]
        : []),
]);
const SHAPES = ["rounded", "icon", "cell"] as const;
const long = "Compare every school in the district";
const tab = ref("a");
const picked = ref("a");
const opts = [
    { value: "a", label: "Schools in the district" },
    { value: "b", label: "Every county in the state" },
];
const list = reactive(["one", "two"]);
const left = ref(false);
// A site's own leave: the Chip itself fades in the first three rows, the seat round it in the fourth.
const own = reactive<Record<string, boolean>>({ dock: true, search: true, mine: true, seat: true });
const ownLog = reactive<{ id: string; at: number }[]>([]);
function ownGone(id: string) {
    ownLog.push({ id, at: performance.now() });
    (window as unknown as { __own: unknown }).__own = JSON.parse(JSON.stringify(ownLog));
    own[id] = false;
}
const log = reactive<{ id: string; opacity: string; at: number }[]>([]);
function gone(id: string, keep = false) {
    const el = document.querySelector<HTMLElement>(`[data-cell="leave-${id}"], [data-leave="${id}"]`)!.closest<HTMLElement>(".glass-chip")!;
    log.push({ id, opacity: getComputedStyle(el).opacity, at: performance.now() });
    (window as unknown as { __log: unknown }).__log = JSON.parse(JSON.stringify(log));
    if (!keep) list.splice(list.indexOf(id), 1);
}
</script>

<template>
    <main class="page">
        <section class="narrow" data-sec="wrap">
            <Button data-cell="wrap-button">{{ long }}</Button>
            <ToggleGroup v-model="picked" type="single" data-cell="wrap-group">
                <ToggleGroupItem value="a" data-cell="wrap-toggle">{{ long }}</ToggleGroupItem>
                <ToggleGroupItem value="b" data-cell="wrap-toggle-2">{{ long }}</ToggleGroupItem>
            </ToggleGroup>
            <SegmentedTabs v-model="tab" :options="opts" data-cell="wrap-strip" />
            <SegmentedTabs v-model="tab" :options="opts" orientation="vertical" data-cell="vertical-strip" />
        </section>
        <section data-sec="chips">
            <div v-for="s in SHAPES" :key="s" class="row">
                <Chip v-for="k in KINDS" :key="k.id" v-bind="k.b as any" :shape="s" tone="#2f6f4e" :data-cell="k.id.startsWith('both') ? undefined : `chip-${s}-${k.id}`" :class="`cell-${s}-${k.id}`">
                    <svg v-if="s === 'icon'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="9" /></svg>
                    <template v-else>{{ k.id }}</template>
                </Chip>
            </div>
        </section>
        <section class="row" data-sec="leave">
            <Chip v-for="x in list" :key="x" v-bind="is('removable') as any" remove-label="Remove" :data-cell="`leave-${x}`" @remove="gone(x)">{{ x }}</Chip>
            <Chip v-bind="is('removable') as any" remove-label="Remove" data-cell="leave-kept" @remove="gone('kept', true)">kept</Chip>
            <Chip v-if="now && !left" selectable removable remove-label="Remove" data-leave="both" @remove="((gone('both', true)), (left = true))">both</Chip>
        </section>
        <section v-if="now" class="row" data-sec="own">
            <TransitionGroup name="svf-chip" tag="span" class="svf-docks__chips"><Chip v-if="own.dock" key="a" removable size="sm" remove-label="Remove" data-own="dock" @remove="ownGone('dock')">dock</Chip></TransitionGroup>
            <TransitionGroup name="svf-search-chip" tag="span"><Chip v-if="own.search" key="a" removable size="sm" remove-label="Remove" class="svf-search__chip" data-own="search" @remove="ownGone('search')">search</Chip></TransitionGroup>
            <TransitionGroup name="mine" tag="span"><Chip v-if="own.mine" key="a" selectable removable remove-label="Remove" class="my-chip" @remove="ownGone('mine')">mine</Chip></TransitionGroup>
            <Transition name="plate-chip"><span v-if="own.seat" class="plate-chips__seat"><Chip removable remove-label="Remove" class="plate-chips__chip" data-own="seat" @remove="ownGone('seat')">seat</Chip></span></Transition>
        </section>
        <section v-if="now" class="row marks" data-sec="marks">
            <template v-for="s in SHAPES" :key="s">
                <Chip selectable :shape="s" :class="`mark-${s}-selectable`">A1</Chip>
                <Chip selectable removable remove-label="Remove" :shape="s" :class="`mark-${s}-both`">A1</Chip>
            </template>
        </section>
        <section class="row" data-sec="cards">
            <Card data-cell="card">Card</Card>
            <Card v-bind="room as any" data-cell="card-room">Room</Card>
            <Card size="sm" data-cell="card-sm">Card</Card>
            <Card v-bind="room as any" size="sm" data-cell="card-room-sm">Room</Card>
        </section>
        <section class="row" data-sec="shadows">
            <i v-for="t in ['wash', 'quiet', 'resting', 'floating', 'overlay']" :key="t" :data-cell="`shadow-${t}`" :style="{ boxShadow: `var(--glass-shadow-${t})` }" />
            <i data-cell="shadow-card" :style="{ boxShadow: 'var(--shadow-card)' }" />
        </section>
    </main>
</template>

<style scoped>
.page { padding: 24px; display: grid; gap: 24px; }
.narrow { inline-size: 150px; display: grid; gap: 16px; }
.marks { align-items: center; }
.row { display: flex; flex-wrap: wrap; gap: 16px; }
/* sci's own leaves, as its ToolDocks.vue and SearchField.vue write them, a site's plain one, and atlas's on the seat. */
.svf-chip-leave-active { transition: opacity var(--spring-present-exit-duration, 200ms) var(--exit-curve, ease-in), scale var(--spring-present-exit-duration, 200ms) var(--exit-curve, ease-in); }
.svf-chip-leave-to { opacity: 0; scale: 0.96; }
.svf-search-chip-leave-active { transition: opacity var(--spring-present-exit-duration) var(--ease-standard), transform var(--spring-present-exit-duration) var(--ease-standard); }
.svf-search-chip-leave-to { opacity: 0; transform: scale(0.96); }
.mine-leave-active { transition: opacity 0.2s; }
.mine-leave-to { opacity: 0; }
.plate-chip-leave-active { transition: opacity 0.2s; }
.plate-chip-leave-to { opacity: 0; }
.plate-chips__chip { transition: border-color var(--duration-control) var(--ease-out); }
i { inline-size: 60px; block-size: 40px; }
</style>
