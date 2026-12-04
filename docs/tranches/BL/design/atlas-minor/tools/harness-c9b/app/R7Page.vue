<script setup lang="ts">
// Round 7's page.
// ?am=r7-tint&dir=ltr|rtl: the round-5 critic's tint table (a selectable DataTable of twelve
//   120 px columns in a 344 x 400 region, so its viewport scrolls both ways), in either
//   direction. window.__r7Select(id | null) selects or clears a row.
// ?am=r7-zero&late=<ms>&ox=&oy=: a button that opens a Dialog grown from it, whose plate has
//   no padding and no border, so it has no block size until its body renders <ms> after the
//   open (0: with the open). window.__r7BodyAt is when the body rendered.
import { nextTick, ref, shallowRef, watch } from "vue";
import { DataTable, type DataTableColumn } from "@glass/components/data-table";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";

declare global {
    interface Window {
        __r7Select?: (id: string | null) => void;
        __r7BodyAt?: number | null;
        __r7OpenAt?: number | null;
    }
}

const params = new URLSearchParams(window.location.search);
const mode = params.get("am") ?? "";
const dir = params.get("dir") === "rtl" ? "rtl" : "ltr";
const late = Number(params.get("late") ?? "0");
const ox = Number(params.get("ox") ?? "40");
const oy = Number(params.get("oy") ?? "60");

const columns: DataTableColumn[] = Array.from({ length: 12 }, (_, i) => ({
    key: `c${i}`,
    label: i === 0 ? "District" : `Measure ${i}`,
    width: "120px",
    align: i === 0 ? "left" : "right",
}));
const rows = Array.from({ length: 40 }, (_, r) => {
    const row: Record<string, unknown> = { _id: `r${r}` };
    for (let i = 0; i < 12; i++) row[`c${i}`] = i === 0 ? `District ${r + 1}` : ((r + 3) * 37 * i) % 1009;
    return row;
});
const selected = ref<PropertyKey | null>(null);
window.__r7Select = (id) => {
    selected.value = id;
};

const open = ref(false);
const opener = shallowRef<HTMLElement | null>(null);
const body = ref(false);
window.__r7BodyAt = null;
window.__r7OpenAt = null;
function openFrom(event: MouseEvent): void {
    opener.value = event.currentTarget as HTMLElement;
    window.__r7OpenAt = performance.now();
    body.value = late <= 0;
    open.value = true;
}
watch(open, (now) => {
    if (!now || late <= 0) return;
    setTimeout(() => {
        body.value = true;
    }, late);
});
watch(body, async (now) => {
    if (!now) return;
    await nextTick();
    window.__r7BodyAt = performance.now();
});
</script>

<template>
    <main class="r7-page">
        <section v-if="mode === 'r7-tint'" id="region" class="r7-region" :dir="dir">
            <DataTable
                :columns="columns"
                :rows="rows"
                selectable
                :selected-row-id="selected"
                aria-label="Measures"
            />
        </section>
        <template v-else-if="mode === 'r7-zero'">
            <button
                id="opener"
                type="button"
                class="r7-opener"
                :style="{ left: `${ox}px`, top: `${oy}px` }"
                @click="openFrom"
            >
                Open the data
            </button>
            <Dialog :open="open" :origin="opener" @update:open="(v: boolean) => (open = v)">
                <DialogContent class="r7-bare">
                    <div v-if="body" class="r7-body">
                        <DialogTitle>The rows behind the figure</DialogTitle>
                        <DialogDescription>Every district, every year.</DialogDescription>
                        <p>A body that renders after the open, into a plate with no padding.</p>
                    </div>
                </DialogContent>
            </Dialog>
        </template>
    </main>
</template>

<style>
.r7-page {
    padding: 24px;
}
.r7-region {
    inline-size: 344px;
    block-size: 400px;
    display: grid;
}
.r7-region th,
.r7-region td {
    white-space: nowrap;
}
.r7-opener {
    position: fixed;
    inline-size: 160px;
    block-size: 40px;
    border: 1px solid currentColor;
    border-radius: 8px;
    background: transparent;
}
.r7-bare {
    padding: 0;
    border: 0;
    gap: 0;
    min-block-size: 0;
}
.r7-body {
    display: grid;
    gap: 12px;
    padding: 24px;
}
.r7-body p {
    margin: 0;
}
</style>
