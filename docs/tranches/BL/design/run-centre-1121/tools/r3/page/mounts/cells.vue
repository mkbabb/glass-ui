<script setup lang="ts">
// The run-centring witness: the invitation's dock in the shape the owner asked for. Home
// in #persistent with a DockSeparator after it, N page seats in the run (aria-current on
// one; a press moves it, and so does `window.__setCur`, the page's own carousel), and day
// and night and the song in #capsule. It stands fixed at the foot, centred, inset 1rem
// (0.5rem under 620 px), as the invitation's `site-dock` does; from 72.5rem the page seats
// are word tabs, under that icons. `vert` stands it as a column at the page's side, capped
// at 60vh; `rtl` lays `site` out right to left; `fit` holds `fitn` page seats (three by
// default), few enough that the run fits; `wrap` holds the page seats in one box in the
// run with none current, a toolbar's shape. The dock is `window.__dock`.
import { computed, onMounted, ref, useTemplateRef } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";

const props = defineProps<{ cell: string }>();
const q = new URLSearchParams(window.location.search);
const plain = q.get("plain") === "1";
const mount = (q.get("mount") ?? "open") as "open" | "closed";
const WORDS = ["Details", "Afternoon", "Kids", "Menu", "RSVP", "Theme", "Travel", "Stay", "Photos", "Registry", "Gifts", "Questions"];
const n = computed(() => Number(q.get(props.cell === "fit" ? "fitn" : "n") ?? (props.cell === "fit" ? 3 : 10)));
const pages = computed(() => WORDS.slice(0, n.value));
const cur = ref(Number(q.get("cur") ?? 1));
const vertical = props.cell === "vert";
const orientation = vertical ? "vertical" : "horizontal";
const dir = props.cell === "rtl" ? "rtl" : "ltr";
const coarse = window.matchMedia("(pointer: coarse)").matches;
const wide = (q.get("words") === "1" || window.matchMedia("(min-width: 72.5rem)").matches) && !vertical;
const dark = ref(document.documentElement.classList.contains("dark"));
const playing = ref(false);
const dock = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
onMounted(() => {
    const w = window as unknown as Record<string, unknown>;
    w.__dock = dock.value;
    w.__setCur = (i: number) => (cur.value = i);
    w.__cur = () => cur.value;
});
</script>

<template>
    <main class="w-page" :dir="dir" :data-cell="cell">
        <button type="button" data-testid="before" class="w-before">before</button>
        <nav :class="['w-dock', vertical ? 'w-side' : 'w-foot']" aria-label="Site">
            <span class="w-seat">
                <GlassDock
                    ref="dock"
                    :collapse="mount"
                    :run="plain ? 'plain' : undefined"
                    fit-content
                    :orientation="orientation"
                    :expand-on="coarse ? 'press' : 'hover'"
                    backdrop-mode="static"
                    shape="pill"
                    aria-label="Pages, day and night, and the song"
                    :collapsed-label="`Open the dock. On top: ${pages[cur - 1]}`"
                    data-testid="dock"
                >
                    <template #persistent>
                        <DockControl as="a" href="#home" aria-label="Home" data-testid="home" @click.prevent>⌂</DockControl>
                        <DockSeparator />
                    </template>
                    <div v-if="cell === 'wrap'" class="w-wrap">
                        <DockControl v-for="(word, i) in pages" :key="word" compact as="a" :href="`#${word.toLowerCase()}`" :data-page="i + 1" :aria-label="word" @click.prevent>
                            <span class="w-glyph" aria-hidden="true">{{ word[0] }}</span>
                        </DockControl>
                    </div>
                    <DockControl
                        v-for="(word, i) in pages"
                        v-else
                        :key="word"
                        :shape="wide ? 'tab' : 'icon'"
                        :compact="!wide"
                        as="a"
                        :href="`#${word.toLowerCase()}`"
                        :data-page="i + 1"
                        :aria-label="wide ? undefined : word"
                        :aria-current="cur === i + 1 ? 'true' : undefined"
                        @click.prevent="cur = i + 1"
                    >
                        <span class="w-glyph" aria-hidden="true">{{ word[0] }}</span>
                        <span v-if="wide" class="w-word">{{ word }}</span>
                    </DockControl>
                    <template #capsule>
                        <DarkModeToggle data-glass-dock-seat size="dock" data-testid="theme" :aria-label="dark ? 'Day' : 'Night'" />
                        <DockControl data-testid="song" :aria-pressed="playing ? 'true' : 'false'" aria-label="The song" @click="playing = !playing">♪</DockControl>
                    </template>
                    <template #collapsed>
                        <span class="w-face" data-testid="face">{{ pages[cur - 1] }}</span>
                    </template>
                </GlassDock>
            </span>
        </nav>
    </main>
</template>

<style>
.w-page {
    min-height: 100vh;
    padding: 1rem;
}
.w-dock {
    position: fixed;
    z-index: 40;
    display: flex;
    justify-content: center;
    align-items: center;
}
.w-foot {
    inset-inline: 1rem;
    inset-block-end: 1rem;
}
@media (width < 620px) {
    .w-foot {
        inset-inline: 0.5rem;
    }
}
.w-side {
    inset-block: 20vh;
    inset-inline-start: 1rem;
}
.w-seat {
    display: flex;
    flex: 0 1 auto;
    justify-content: center;
    min-inline-size: 0;
    min-block-size: 0;
    max-block-size: 100%;
}
.w-dock .w-seat > .glass-dock {
    flex: 0 1 auto;
    min-inline-size: 0;
    min-block-size: 0;
    margin-inline: 0;
}
.w-side .w-seat > .glass-dock {
    --dock-max-block-size: 60vh;
}
.w-wrap {
    display: flex;
    gap: 8px;
}
.w-glyph {
    font-weight: 600;
}
.w-word {
    margin-inline-start: 0.375rem;
}
.w-face {
    padding-inline: 0.75rem;
}
</style>
