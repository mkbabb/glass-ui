<script setup lang="ts">
// The sheet-rows witness page: one scenario per load, ?c=1&s=<scenario>.
//   s=head&h=<lift|wrap>  a modal bottom sheet, detents [0.3, 0.6, 0.9] at 0.6, with
//       atlas's Filters head (the title, then Clear 2, no stop on its press): lifted to
//       the region's first child (lift), or inside the site's wrapper with the body (wrap).
//   s=wheel&k=<kind>      a long page and one sheet over it, opened by the Open button:
//       side | sidem       atlas's Filters at a desk: a right sheet, no detents, the head
//                          inside its wrapper with a list (40 rows) and a foot; sidem modal
//       sidefit            the same with a list that fits (3 rows)
//       sideshadow         the same with its list (40 rows) inside a component's open
//                          shadow root (`c-shadow-list`, its scroller the root's first child)
//       det | detm         a bottom sheet with detents [0.3, 0.6, 0.9] at 0.6: a
//                          DialogHeader, a body of 30 rows and a DialogFooter; detm modal
//       detfit             the same with a body that fits (3 rows)
//       scroll             a right sheet with `scroll`: a DialogHeader and 40 rows
// window.__c holds the refs the probes read: clears, open, detent.
import { ref } from "vue";
import { Button } from "@glass/components/button";
import {
    Dialog,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "head";
const h = q.get("h") ?? "lift";
const k = q.get("k") ?? "side";

const open = ref(s === "head");
const detent = ref<number | null>(0.6);
const clears = ref(0);
const modal = s === "head" || k === "sidem" || k === "detm";
const side = s === "wheel" && (k.startsWith("side") || k === "scroll");
const rows = k.endsWith("fit") ? 3 : k === "scroll" || k.startsWith("side") ? 40 : 30;
const sheetClass = s === "head" ? "c-filters" : side && k !== "scroll" ? "c-side" : "";

(window as unknown as { __c: unknown }).__c = { clears, open, detent };

// A component whose list scrolls inside its own open shadow root.
if (!customElements.get("c-shadow-list"))
    customElements.define(
        "c-shadow-list",
        class extends HTMLElement {
            connectedCallback() {
                if (this.shadowRoot) return;
                const root = this.attachShadow({ mode: "open" });
                const rows = Array.from({ length: 40 }, (_, i) => `<p>Shadow row ${i + 1}</p>`).join("");
                root.innerHTML = `<style>:host { display: flex; flex-direction: column; min-block-size: 0; flex: 0 1 auto; margin-block-start: 0.75rem; } .l { min-block-size: 0; overflow-y: auto; overscroll-behavior: contain; } p { margin: 0; padding: 6px 0; }</style><div class="l">${rows}</div>`;
            }
        },
    );
</script>

<template>
    <main class="c-page">
        <Button data-c="open" @click="open = true">Open</Button>
        <p v-for="i in 80" :key="i" class="c-line" :data-c="i === 1 ? 'line' : undefined">
            Page line {{ i }}
        </p>
        <Dialog v-model:open="open" :modal="modal">
            <SheetContent
                v-model:detent="detent"
                :side="side ? 'right' : 'bottom'"
                :detents="side ? undefined : [0.3, 0.6, 0.9]"
                :scroll="k === 'scroll' && s === 'wheel'"
                :class="sheetClass"
                data-c="sheet"
            >
                <template v-if="s === 'head' && h === 'lift'">
                    <DialogHeader class="c-filters-head" data-c="header">
                        <DialogTitle class="c-filters-title" data-c="title">Filters</DialogTitle>
                        <button type="button" class="c-filters-clear" data-c="clear" @click="clears++">Clear 2</button>
                    </DialogHeader>
                    <div class="c-filters-sheet">
                        <div class="c-filters-body" data-c="body">
                            <p v-for="i in 30" :key="i">Body row {{ i }}</p>
                        </div>
                    </div>
                </template>
                <template v-else-if="s === 'head'">
                    <div class="c-filters-sheet">
                        <DialogHeader class="c-filters-head" data-c="header">
                            <DialogTitle class="c-filters-title" data-c="title">Filters</DialogTitle>
                            <button type="button" class="c-filters-clear" data-c="clear" @click="clears++">Clear 2</button>
                        </DialogHeader>
                        <div class="c-filters-body" data-c="body">
                            <p v-for="i in 30" :key="i">Body row {{ i }}</p>
                        </div>
                    </div>
                </template>
                <template v-else-if="side && k !== 'scroll'">
                    <div class="c-filters-sheet">
                        <DialogHeader class="c-filters-head" data-c="header">
                            <DialogTitle class="c-filters-title" data-c="title">Filters</DialogTitle>
                            <button type="button" class="c-filters-clear" data-c="clear" @click="clears++">Clear 2</button>
                        </DialogHeader>
                        <c-shadow-list v-if="k === 'sideshadow'" data-c="body" />
                        <div v-else class="c-side-body" data-c="body">
                            <p v-for="i in rows" :key="i" class="c-row">Body row {{ i }}</p>
                        </div>
                        <div class="c-side-foot" data-c="foot">Laptops, 259 of 342 applications</div>
                    </div>
                </template>
                <template v-else-if="k === 'scroll'">
                    <DialogHeader data-c="header">
                        <DialogTitle data-c="title">Filters</DialogTitle>
                    </DialogHeader>
                    <p v-for="i in rows" :key="i" class="c-row" :data-c="i === 1 ? 'body' : undefined">Row {{ i }}</p>
                </template>
                <template v-else>
                    <DialogHeader data-c="header">
                        <DialogTitle data-c="title">Filters</DialogTitle>
                        <DialogDescription>Choose what the map shows</DialogDescription>
                    </DialogHeader>
                    <div class="c-body" data-c="body">
                        <p v-for="i in rows" :key="i" class="c-row">Body row {{ i }}</p>
                    </div>
                    <DialogFooter data-c="foot">
                        <Button>Apply</Button>
                    </DialogFooter>
                </template>
            </SheetContent>
        </Dialog>
    </main>
</template>

<style>
.c-page { padding: 16px; }
.c-line { margin: 0; padding: 8px 0; }
.c-row { margin: 0; padding: 6px 0; }
/* atlas's FilterPanel on a phone, as at u/o45-atlas, its phone block deleted */
[data-slot="sheet-content"].c-filters {
    inset-block-start: auto; max-block-size: 90dvh; display: flex; flex-direction: column;
}
[data-slot="sheet-content"].c-filters > [data-slot="sheet-content-region"] {
    display: flex; flex-direction: column; min-block-size: 0; gap: 0;
}
.c-filters-sheet { display: flex; flex-direction: column; min-block-size: 0; max-block-size: 100%; overflow: visible; }
.c-filters-head { display: flex; flex: none; flex-direction: row; align-items: center; gap: 0.75rem; min-block-size: var(--touch-target, 44px); }
.c-filters-title { margin: 0; font-size: var(--type-body); font-weight: 600; line-height: 1.25; letter-spacing: 0; }
.c-filters-clear {
    position: relative; margin-inline-start: auto; display: inline-flex; align-items: center; justify-content: center;
    min-block-size: 44px; min-inline-size: 44px; padding: 0; border: 0; background: none; font: inherit;
    font-size: var(--type-small); font-weight: 500; color: var(--muted-foreground);
}
.c-filters-body { min-block-size: 0; overflow-y: auto; }
/* atlas's FilterPanel at a desk (min-width 768), as at u/o45-atlas */
[data-slot="sheet-content"].c-side {
    inset-block-start: var(--space-family); inset-block-end: auto; inset-inline-end: var(--space-family);
    inline-size: 26rem; max-inline-size: calc(100dvw - 2 * var(--space-family)); block-size: auto;
    max-block-size: calc(100dvh - 2 * var(--space-family)); border-radius: var(--radius-3xl);
    display: flex; flex-direction: column;
}
[data-slot="sheet-content"].c-side > [data-slot="sheet-content-region"] { display: flex; flex-direction: column; min-block-size: 0; gap: 0; }
.c-side-body {
    flex: 0 1 auto; min-block-size: 0; margin-block-start: 0.75rem; margin-inline-end: calc(-1 * var(--space-family));
    padding-block-end: 1rem; padding-inline-end: var(--space-family); overflow-x: hidden; overflow-y: auto;
    overscroll-behavior: contain; scrollbar-gutter: stable;
}
.c-side-foot { flex: none; padding-block-start: 0.75rem; border-block-start: 1px solid var(--border); }
</style>
