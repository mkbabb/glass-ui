<script setup lang="ts">
// fourier's app dock (web/src/components/layout/AppDock.vue on its master), as glass sees
// it: a pill dock resting at its seal (collapse="closed", fit-content), Home as a link seat,
// the five sections as one non-modal DropdownMenu on a DockTrigger whose open menu holds
// the dock, a rule, About as a keep-dock-open Popover, the theme seat, and the seal as the
// folded face. A pick folds the dock on a coarse pointer once the route has moved, as
// fourier's does; `?fold` folds on every pick. The tooltips (off on a touch screen), the
// page seats (none under 40rem) and the run's label measure are left out.
import { computed, nextTick, onMounted, ref, useTemplateRef } from "vue";
import { ChevronDown, Eye, FileText, House, Info, LayoutGrid, Moon, Shuffle, Sigma } from "@lucide/vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Popover, PopoverContent } from "@glass/components/popover";

const tabs = [
    { value: "paper", label: "Paper", icon: FileText },
    { value: "visualize", label: "Visualize", icon: Eye },
    { value: "gallery", label: "Gallery", icon: LayoutGrid },
    { value: "equation", label: "Equation", icon: Sigma },
    { value: "morph", label: "Morph", icon: Shuffle },
];
const active = ref("gallery");
const current = computed(() => tabs.find((t) => t.value === active.value) ?? tabs[0]);
const dockRef = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const foldAlways = new URLSearchParams(window.location.search).has("fold");
// The critic's switch: `?collapse=open` mounts the dock open, so glass's idle window folds it.
const collapseMode = new URLSearchParams(window.location.search).get("collapse") === "open" ? "open" : "closed";

function holdDockWhileOpen(open: boolean) {
    if (open) dockRef.value?.keepOpen();
    else dockRef.value?.release();
}

async function onTabSelect(tab: string) {
    const fold = window.__log.coarse || foldAlways;
    window.__mark(`select:${tab}`);
    // Stands for `await router.push(...)`: the route moves in a later task.
    await new Promise((r) => setTimeout(r, 0));
    active.value = tab;
    await nextTick();
    const dock = dockRef.value;
    if (fold && dock?.expanded && !dock.isHeld) {
        dock.collapse();
        window.__mark("collapse");
        await nextTick();
    }
}

function goHome(event: MouseEvent) {
    event.preventDefault();
    active.value = "paper";
}

const dark = ref(document.documentElement.classList.contains("dark"));
function toggleTheme() {
    dark.value = !dark.value;
    document.documentElement.classList.toggle("dark", dark.value);
    window.__mark("theme");
}

onMounted(() => {
    window.__dock = {
        collapse: () => dockRef.value?.collapse(),
        expand: () => dockRef.value?.expand(),
    };
});
</script>

<template>
    <div class="press-page">
        <header class="app-header">
            <GlassDock
                ref="dock"
                data-testid="dock"
                class="app-dock"
                orientation="horizontal"
                shape="pill"
                :collapse="collapseMode"
                fit-content
            >
                <DockControl
                    as="a"
                    compact
                    href="#/paper"
                    data-testid="home"
                    aria-label="Home — Fourier analysis"
                    @click="goHome"
                >
                    <House aria-hidden="true" />
                </DockControl>

                <DropdownMenu :modal="false" @update:open="holdDockWhileOpen">
                    <DockTrigger
                        for="dropdown"
                        class="nav-trigger"
                        data-testid="sections"
                        :aria-label="`Navigate — current section ${current.label}`"
                    >
                        <component :is="current.icon" class="nav-tab-icon" aria-hidden="true" />
                        <span class="nav-trigger-label">{{ current.label }}</span>
                        <ChevronDown class="nav-trigger-chevron" aria-hidden="true" />
                    </DockTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownMenuItem
                            v-for="tab in tabs"
                            :key="tab.value"
                            :data-section="tab.value"
                            :aria-current="active === tab.value ? 'page' : undefined"
                            @select="onTabSelect(tab.value)"
                        >
                            <component :is="tab.icon" aria-hidden="true" />
                            <span>{{ tab.label }}</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DockSeparator />

                <Popover keep-dock-open>
                    <DockTrigger for="popover" data-testid="about" aria-label="About Fourier analysis">
                        <Info aria-hidden="true" />
                    </DockTrigger>
                    <PopoverContent align="end">
                        <p class="text-small">@mbabb</p>
                    </PopoverContent>
                </Popover>

                <DockControl data-testid="theme" aria-label="Dark mode" @click="toggleTheme">
                    <Moon aria-hidden="true" />
                </DockControl>

                <template #collapsed>
                    <span class="seal" aria-hidden="true">ℱ</span>
                </template>
            </GlassDock>
        </header>
        <main class="page">
            <p v-for="n in 12" :key="n">
                {{ current.label }}. A Fourier series writes a periodic function as a sum of sines and
                cosines; each term turns at a whole multiple of the base frequency.
            </p>
        </main>
    </div>
</template>

<style scoped>
.press-page {
    min-block-size: 100vh;
}
.app-header {
    display: flex;
    justify-content: center;
    padding: 0.5rem 0.625rem;
    position: relative;
    z-index: 40;
}
.nav-trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
}
.nav-tab-icon,
.nav-trigger-chevron {
    inline-size: 1rem;
    block-size: 1rem;
}
.seal {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
    font-size: 1.25rem;
}
.page {
    padding: 1rem 1.25rem;
    max-inline-size: 40rem;
    margin-inline: auto;
}
</style>
