<script setup lang="ts">
// GlassDock in its documented states. Test ids: dock-<cell> on the .glass-dock root.
// Parts inside a dock: .dock-plate (the lens; carries --dock-t), .dock-controls,
// .dock-persistent, .dock-layers, .dock-layer--full (the run), .dock-layer--summary
// (the collapsed face), .glass-dock .glass-dock-control (seats; class may differ by tree).
// The root carries .expanded / .collapsed and [data-morphing] while it morphs.
// Collapse paths: pointer leave + the 3600 ms idle window, Escape, press outside.
import { ref } from "vue";
import { GlassDock, DockControl, DockSeparator } from "@glass/components/dock";
import { Home, Search, Bell, Settings, Play, Pause, SkipBack, SkipForward, Star } from "@lucide/vue";

const playing = ref(false);
const withPersistent = ref(true);
</script>

<template>
    <div class="anim-row">
        <div class="anim-cell" style="min-width: 420px; min-height: 120px">
            <span class="anim-label">dock-h-closed · pill, starts collapsed, persistent Home</span>
            <GlassDock data-testid="dock-h-closed" aria-label="h closed" collapse="closed">
                <template #persistent>
                    <DockControl aria-label="Home"><Home /></DockControl>
                </template>
                <DockControl aria-label="Search"><Search /></DockControl>
                <DockSeparator />
                <DockControl aria-label="Notifications"><Bell /></DockControl>
                <DockControl aria-label="Settings"><Settings /></DockControl>
            </GlassDock>
        </div>
        <div class="anim-cell" style="min-width: 420px; min-height: 120px">
            <span class="anim-label">dock-h-open · pill, starts open, collapsible</span>
            <GlassDock data-testid="dock-h-open" aria-label="h open" collapse="open">
                <template v-if="withPersistent" #persistent>
                    <DockControl aria-label="Home"><Home /></DockControl>
                </template>
                <DockControl aria-label="Search"><Search /></DockControl>
                <DockSeparator />
                <DockControl aria-label="Notifications"><Bell /></DockControl>
                <DockControl aria-label="Settings"><Settings /></DockControl>
            </GlassDock>
        </div>
    </div>
    <div class="anim-row">
        <div class="anim-cell" style="min-width: 420px; min-height: 120px">
            <span class="anim-label">dock-h-rounded · shape rounded, starts collapsed, no persistent</span>
            <GlassDock data-testid="dock-h-rounded" aria-label="h rounded" shape="rounded" collapse="closed">
                <DockControl aria-label="Search"><Search /></DockControl>
                <DockControl aria-label="Notifications"><Bell /></DockControl>
                <DockControl aria-label="Favourite"><Star /></DockControl>
                <DockControl aria-label="Settings"><Settings /></DockControl>
            </GlassDock>
        </div>
        <div class="anim-cell" style="min-width: 420px; min-height: 120px">
            <span class="anim-label">dock-transport · always expanded (collapse=false)</span>
            <GlassDock data-testid="dock-transport" aria-label="transport" :collapse="false">
                <DockControl aria-label="Previous"><SkipBack /></DockControl>
                <DockControl
                    data-testid="dock-transport-play"
                    :aria-pressed="playing"
                    :aria-label="playing ? 'Pause' : 'Play'"
                    @click="playing = !playing"
                >
                    <Pause v-if="playing" />
                    <Play v-else />
                </DockControl>
                <DockControl aria-label="Next"><SkipForward /></DockControl>
            </GlassDock>
        </div>
    </div>
    <div class="anim-row">
        <div class="anim-cell" style="min-height: 320px; min-width: 160px">
            <span class="anim-label">dock-v-closed · vertical, starts collapsed</span>
            <GlassDock
                data-testid="dock-v-closed"
                aria-label="v closed"
                orientation="vertical"
                aria-orientation="vertical"
                collapse="closed"
            >
                <template #persistent>
                    <DockControl aria-label="Home"><Home /></DockControl>
                </template>
                <DockControl aria-label="Search"><Search /></DockControl>
                <DockControl aria-label="Notifications"><Bell /></DockControl>
                <DockControl aria-label="Settings"><Settings /></DockControl>
            </GlassDock>
        </div>
        <div class="anim-cell">
            <span class="anim-label">toggles the dock-h-open persistent region (a runtime slot)</span>
            <button data-testid="dock-toggle-persistent" type="button" @click="withPersistent = !withPersistent">
                persistent: {{ withPersistent }}
            </button>
        </div>
    </div>
</template>
