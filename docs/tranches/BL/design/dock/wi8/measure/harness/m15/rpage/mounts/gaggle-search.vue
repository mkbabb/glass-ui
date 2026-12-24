<script setup lang="ts">
// gaggle's DockSearch.vue at fde26852, the bar alone (its results are teleported out of the dock and need gaggle's data).
// It takes the focus when it becomes the active face (`up`), where gaggle's took it on mount.
import { nextTick, onScopeDispose, ref, watch } from "vue";
import { Search } from "@lucide/vue";
const props = defineProps<{ up: boolean }>();
const emit = defineEmits<{ close: [restore: boolean] }>();
const field = ref<HTMLInputElement | null>(null), query = ref("");
const outside = (e: PointerEvent) => { const t = e.target as Element | null; if (t && !t.closest(".r-dock, .r-results")) emit("close", false); };
watch(() => props.up, async (up) => {
    document.removeEventListener("pointerdown", outside, true);
    if (!up) return;
    query.value = ""; await nextTick(); await nextTick();
    field.value?.focus({ preventScroll: true }); document.addEventListener("pointerdown", outside, true);
}, { immediate: true });
onScopeDispose(() => document.removeEventListener("pointerdown", outside, true));
function onKey(e: KeyboardEvent) { if (e.key !== "Escape") return; e.preventDefault(); e.stopPropagation(); emit("close", true); }
</script>
<template>
    <div class="r-search">
        <Search class="r-search__glyph" :size="17" aria-hidden="true" />
        <input ref="field" class="r-search__field" type="search" role="combobox" aria-label="Search items and days" aria-expanded="false" placeholder="Search items and days" autocomplete="off" spellcheck="false" :value="query" @input="(e) => (query = (e.target as HTMLInputElement).value)" @keydown="onKey" />
    </div>
</template>
