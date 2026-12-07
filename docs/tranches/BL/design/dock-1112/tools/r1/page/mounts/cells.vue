<script setup lang="ts">
// The dock lane's round-1 cells, one per load (`cell=`):
// cap      a capsule dock mounted open, with a host's `border-radius: 999px` on .glass-dock
// capv     the cap cell's dock, vertical
// sep      an open dock with a DockSeparator between two seats
// tabgap   an open dock whose tab seat holds an icon and a word
// ring     an open dock: a press on the run between two seats, then a key
// reserve  a page element carrying data-reserve, outside any dock, with a button in it
// coarse   tab seats, a DockTrigger and a dock-size theme toggle in a dock, a layer
//          switcher in a dock, and a tab seat and a dock-size toggle outside a dock
// frame    an open dock and an iframe on the page (touch)
// search   a folded dock with a #search slot
// layers3  a layer switcher with three tabs
// dots     two bare pager rails (no ring), one at its first index, one at its last
import { ref } from "vue";
import { DockControl, DockLayer, DockLayerGroup, DockSeparator, GlassDock } from "@glass/components/dock";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import DropdownMenu from "@glass/components/menu/DropdownMenu.vue";
import DropdownMenuContent from "@glass/components/menu/DropdownMenuContent.vue";
import DropdownMenuItem from "@glass/components/menu/DropdownMenuItem.vue";
import DarkModeToggle from "@glass/components/dark-mode-toggle/DarkModeToggle.vue";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

defineProps<{ cell: string }>();
const presses = ref(0);
const layer = ref("a");
(window as unknown as { __presses: () => number }).__presses = () => presses.value;
const frameDoc = "<!doctype html><body style='margin:0;height:100vh;background:#cde'><p>map</p></body>";
</script>

<template>
    <main class="w-page">
        <section v-if="cell === 'cap'" class="cap-host">
            <GlassDock collapse="open" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
                <DockControl type="button" aria-label="Underline">U</DockControl>
                <template #capsule>
                    <DockControl type="button" aria-label="Theme">◐</DockControl>
                </template>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'capv'" class="cap-host">
            <GlassDock collapse="open" orientation="vertical" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
                <DockControl type="button" aria-label="Underline">U</DockControl>
                <template #capsule>
                    <DockControl type="button" aria-label="Theme">◐</DockControl>
                </template>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'sep'">
            <GlassDock collapse="open" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold">B</DockControl>
                <DockSeparator data-testid="sep" />
                <DockControl type="button" aria-label="Italic">I</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'tabgap'">
            <GlassDock collapse="open" collapsed-label="Pages" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl shape="tab" type="button" data-testid="tab">
                    <svg data-testid="icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="8" r="6" fill="currentColor" /></svg>Home</DockControl>
                <DockControl shape="tab" type="button">Files</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'ring'">
            <GlassDock collapse="open" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="a">B</DockControl>
                <DockControl type="button" aria-label="Italic" data-testid="b">I</DockControl>
                <DockControl type="button" aria-label="Underline">U</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'reserve'">
            <div data-reserve data-testid="stage" class="w-stage">
                <button type="button" data-testid="press" @click="presses++">Options</button>
            </div>
            <GlassDock collapse="open" collapsed-label="Tools">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold">B</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'coarse'">
            <GlassDock collapse="open" collapsed-label="Pages" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl shape="tab" type="button" data-testid="tab">Home</DockControl>
                <DockControl shape="tab" type="button">Files</DockControl>
                <DropdownMenu>
                    <DockTrigger for="dropdown" data-testid="trigger">View</DockTrigger>
                    <DropdownMenuContent><DropdownMenuItem>One</DropdownMenuItem></DropdownMenuContent>
                </DropdownMenu>
                <DarkModeToggle size="dock" data-testid="toggle" />
            </GlassDock>
            <div class="w-gap"></div>
            <DarkModeToggle size="dock" data-testid="lonetoggle" />
            <GlassDock collapse="open" collapsed-label="Layers" data-testid="dock2">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockLayerGroup v-model:active="layer">
                    <DockLayer id="a" label="Draw" icon="✎">
                        <DockControl type="button" aria-label="Pen">P</DockControl>
                    </DockLayer>
                    <DockLayer id="b" label="Shape" icon="◇">
                        <DockControl type="button" aria-label="Box">X</DockControl>
                    </DockLayer>
                </DockLayerGroup>
            </GlassDock>
            <div class="w-gap"></div>
            <DockControl shape="tab" type="button" data-testid="lonetab">Alone</DockControl>
        </section>

        <section v-else-if="cell === 'frame'">
            <iframe data-testid="frame" title="map" class="w-frame" :srcdoc="frameDoc"></iframe>
            <GlassDock collapse="open" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="seat">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'dots'" class="w-dots">
            <PagerDots :count="5" :ring="false" :active="0" data-testid="first" />
            <PagerDots :count="5" :ring="false" :active="4" data-testid="last" />
            <!-- The rail's parent gives it less room than its cells, so the cells shrink
                 below the pip and the end pips run past the rail's box. -->
            <PagerDots :count="5" :ring="false" :active="0" data-testid="nfirst" style="width: 40px" />
            <PagerDots :count="5" :ring="false" :active="4" data-testid="nlast" style="width: 40px" />
        </section>

        <section v-else-if="cell === 'layers3'">
            <GlassDock collapse="open" collapsed-label="Layers" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockLayerGroup v-model:active="layer">
                    <DockLayer id="a" label="Draw" icon="✎">
                        <DockControl type="button" aria-label="Pen">P</DockControl>
                    </DockLayer>
                    <DockLayer id="b" label="Shape" icon="◇">
                        <DockControl type="button" aria-label="Box">X</DockControl>
                    </DockLayer>
                    <DockLayer id="c" label="Text" icon="T">
                        <DockControl type="button" aria-label="Type">Y</DockControl>
                    </DockLayer>
                </DockLayerGroup>
            </GlassDock>
            <output data-testid="active">{{ layer }}</output>
        </section>

        <section v-else-if="cell === 'search'">
            <GlassDock collapsed-label="Find" data-testid="dock">
                <template #collapsed><span aria-hidden="true">⌕</span></template>
                <DockControl type="button" aria-label="Bold">B</DockControl>
                <template #search><input aria-label="Search" placeholder="Search" /></template>
            </GlassDock>
        </section>
    </main>
</template>

<style>
.w-page {
    min-height: 100vh;
    padding: 40px 24px 160px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
}
.w-dots {
    background: #fff;
    padding: 24px;
    gap: 32px;
}
.w-narrow {
    width: 64px;
    display: flex;
    justify-content: center;
}
.w-gap {
    height: 24px;
}
.w-stage {
    width: 320px;
    height: 120px;
    display: grid;
    place-items: center;
    border: 1px dashed currentColor;
}
.w-frame {
    width: 320px;
    height: 200px;
    border: 0;
}
/* The invitation's host rule, unlayered as a site writes it. */
.cap-host .glass-dock {
    border-radius: 999px;
}
</style>
