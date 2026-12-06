<script setup lang="ts">
// An inline Command mounted on demand (__m.mount()), 120 rows, row 93 chosen; ?dialog=1 uses a CommandDialog.
// __m.mark()/stop() sample each frame: the list's scrollTop, whether row 93 is inside it, the plate's opacity.
import { ref } from "vue";
import { Command, CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { DialogDescription, DialogTitle } from "@glass/components/dialog";
const q = new URLSearchParams(location.search);
const rows = Array.from({ length: 120 }, (_, i) => `Item ${i + 1}`);
const value = ref("Item 93");
const on = ref(false);
let frames: { t: number; top: number | null; inView: boolean | null; opacity: string | null }[] = [];
let sampling = false;
function sample() {
    if (!sampling) return;
    const list = document.querySelector<HTMLElement>("[data-list]");
    const row = document.querySelector<HTMLElement>('[data-row="Item 93"]');
    const plate = (q.get("dialog") ? document.querySelector<HTMLElement>('[data-slot="dialog-content"]') : document.querySelector<HTMLElement>("[data-inline]"));
    let inView: boolean | null = null;
    if (list && row) {
        const a = list.getBoundingClientRect(), b = row.getBoundingClientRect();
        inView = b.top >= a.top - 1 && b.bottom <= a.bottom + 1;
    }
    const pre = { t: performance.now(), top: list ? list.scrollTop : null, inView, opacity: plate ? getComputedStyle(plate).opacity : null };
    // The value painted: read again after this frame's rAF callbacks, in a task queued from here.
    const ch = new MessageChannel();
    ch.port1.onmessage = () => {
        const l2 = document.querySelector<HTMLElement>("[data-list]");
        const r2 = document.querySelector<HTMLElement>('[data-row="Item 93"]');
        let v2: boolean | null = null;
        if (l2 && r2) {
            const a = l2.getBoundingClientRect(), b = r2.getBoundingClientRect();
            v2 = b.top >= a.top - 1 && b.bottom <= a.bottom + 1;
        }
        frames.push({ ...pre, top: l2 ? l2.scrollTop : null, inView: v2 });
    };
    ch.port2.postMessage(0);
    requestAnimationFrame(sample);
}
window.__m = {
    mount: () => (on.value = true),
    mark: () => {
        frames = [];
        sampling = true;
        requestAnimationFrame(sample);
    },
    stop: () => {
        sampling = false;
        return frames;
    },
};
</script>

<template>
    <div class="m-page" data-ready>
        <template v-if="q.get('dialog')">
            <CommandDialog v-model:open="on" v-model="value">
                <DialogTitle class="sr-only">Find</DialogTitle>
                <DialogDescription class="sr-only">Find an item.</DialogDescription>
                <CommandInput placeholder="Find an item" aria-label="Find an item" />
                <CommandList data-list>
                    <CommandItem v-for="r in rows" :key="r" :value="r" :data-row="r">{{ r }}</CommandItem>
                </CommandList>
            </CommandDialog>
        </template>
        <Command v-else-if="on" v-model="value" class="glass-floating" style="inline-size: 320px" data-inline>
            <CommandInput placeholder="Find an item" aria-label="Find an item" />
            <CommandList data-list style="max-block-size: 240px">
                <CommandItem v-for="r in rows" :key="r" :value="r" :data-row="r">{{ r }}</CommandItem>
            </CommandList>
        </Command>
    </div>
</template>
