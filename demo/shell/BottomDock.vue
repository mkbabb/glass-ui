<script setup lang="ts">
// BottomDock: the pager dock, in two pieces of glass. One names the place: the page's title,
// and a chevron that says it opens; open, it lists the section's pages and steps between
// sections. The other moves: Previous and Next, live folded and open. A step slides the title
// the way the list moved. It opens
// on hover where the pointer is fine and on a press where it is coarse. Where there is
// no rail, its leading seat opens the categories in a Sheet.
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useMediaQuery } from "@vueuse/core";
import {
    ChevronLeft,
    ChevronRight,
    ChevronUp,
    ChevronsLeft,
    ChevronsRight,
    PanelLeft,
} from "@lucide/vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
// The shell mounts Sheets only; deep imports keep the centred dialog plate out of the
// boot graph.
import Dialog from "@glass/components/dialog/Dialog.vue";
import DialogDescription from "@glass/components/dialog/DialogDescription.vue";
import DialogHeader from "@glass/components/dialog/DialogHeader.vue";
import DialogTitle from "@glass/components/dialog/DialogTitle.vue";
import { DialogTrigger } from "reka-ui";
import SheetContent from "@glass/components/sheet/SheetContent.vue";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@glass/components/tooltip";
import { FadingScroll } from "@glass/components/fading-scroll";
import SidebarDock from "./SidebarDock.vue";
import { useStoryNavigation } from "../chassis/useStoryNavigation";

const { current, next, prev, nextCategory, prevCategory, goTo } = useStoryNavigation();
const route = useRoute();

const pageTitle = computed(() => String(route.meta.title ?? "Glass UI"));

/* The way the list moved: by the arrow pressed, else by where the two pages stand in it. */
const way = ref<"next" | "prev">("next");
let pressed = false;
function step(to: "next" | "prev"): void {
    pressed = true;
    way.value = to;
    (to === "next" ? next : prev)();
}
watch(
    current,
    (now, was) => {
        if (!pressed && now && was) {
            const by = now.categoryIndex - was.categoryIndex || now.storyIndex - was.storyIndex;
            way.value = by < 0 ? "prev" : "next";
        }
        pressed = false;
    },
    { flush: "sync" },
);

const categoryStories = computed(() => {
    const loc = current.value;
    if (!loc) return [];
    return loc.category.stories.map((story, index) => ({
        story,
        active: index === loc.storyIndex,
    }));
});

function goToStory(storyId: string): void {
    const loc = current.value;
    if (loc) goTo(loc.category.id, storyId);
}

const sheetOpen = ref(false);
// The rail's own condition (dock-nav.css).
const hasRail = useMediaQuery("(width > 48rem) and (orientation: landscape)");

// Hover opens the dock under a fine pointer; a coarse pointer opens it by a press.
const coarse = ref(false);
let mql: MediaQueryList | null = null;
const onPointerChange = (e: MediaQueryListEvent | MediaQueryList) => {
    coarse.value = e.matches;
};
onMounted(() => {
    mql = window.matchMedia("(pointer: coarse)");
    onPointerChange(mql);
    mql.addEventListener("change", onPointerChange);
});
onBeforeUnmount(() => mql?.removeEventListener("change", onPointerChange));
</script>

<template>
    <nav class="demo-bottom-dock" aria-label="Pages in this section">
        <GlassDock
            orientation="horizontal"
            fit-content
            collapse="closed"
            :expand-on="coarse ? 'press' : 'hover'"
            :collapsed-label="`${pageTitle}, pages in this section`"
            class="demo-bottom-dock__shell"
            data-testid="bottom-dock-collapsible"
        >
            <!-- The categories seat, only where there is no rail. -->
            <template v-if="!hasRail" #persistent>
                <div
                    class="contents"
                    data-shell-region="category-navigation"
                >
                    <Dialog v-model:open="sheetOpen">
                        <TooltipProvider :delay-duration="250">
                            <Tooltip>
                                <TooltipTrigger as-child>
                                    <DialogTrigger as-child>
                                        <DockControl
                                            type="button"
                                            class="demo-bottom-dock__menu"
                                            aria-label="Open category navigation"
                                        >
                                            <PanelLeft class="h-4 w-4" aria-hidden="true" />
                                        </DockControl>
                                    </DialogTrigger>
                                </TooltipTrigger>
                                <TooltipContent side="top" :side-offset="10">
                                    Categories
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                        <SheetContent
                            side="start"
                            class="demo-bottom-dock__sheet w-fit max-w-[18rem]"
                        >
                            <DialogHeader class="sr-only">
                                <DialogTitle>Category navigation</DialogTitle>
                                <DialogDescription>Jump to a category.</DialogDescription>
                            </DialogHeader>
                            <SidebarDock
                                :show-tooltips="false"
                                :folds="false"
                                @navigate="sheetOpen = false"
                            />
                        </SheetContent>
                    </Dialog>
                    <DockSeparator />
                </div>
            </template>

            <template #collapsed>
                <span class="demo-pager">
                    <span class="demo-pager-name" :data-way="way">
                        <Transition name="pager">
                            <span :key="pageTitle" class="demo-pager-title" data-pager-title>{{ pageTitle }}</span>
                        </Transition>
                    </span>
                    <ChevronUp class="demo-pager-more" aria-hidden="true" />
                </span>
            </template>

            <TooltipProvider :delay-duration="250">
                <FadingScroll axis="x" class="demo-bottom-dock__tabs">
                    <DockControl
                        v-for="entry in categoryStories"
                        :key="entry.story.id"
                        shape="tab"
                        :aria-current="entry.active ? 'page' : undefined"
                        :aria-label="entry.story.title"
                        @click="goToStory(entry.story.id)"
                    >
                        {{ entry.story.title }}
                    </DockControl>
                </FadingScroll>

                <DockSeparator v-if="categoryStories.length" />

                <div class="contents" role="group" aria-label="Sections">
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <DockControl
                                type="button"
                                aria-label="Previous section"
                                @click="prevCategory()"
                            >
                                <ChevronsLeft class="h-4 w-4" aria-hidden="true" />
                            </DockControl>
                        </TooltipTrigger>
                        <TooltipContent side="top" :side-offset="10">
                            Previous section · <kbd class="font-mono text-micro">{</kbd>
                        </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <DockControl
                                type="button"
                                aria-label="Next section"
                                @click="nextCategory()"
                            >
                                <ChevronsRight class="h-4 w-4" aria-hidden="true" />
                            </DockControl>
                        </TooltipTrigger>
                        <TooltipContent side="top" :side-offset="10">
                            Next section · <kbd class="font-mono text-micro">}</kbd>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </TooltipProvider>

            <!-- Previous and Next stay live while the dock is folded. -->
            <template #persistent-end>
                <DockSeparator />
                <TooltipProvider :delay-duration="250">
                    <div class="demo-pager-pair" role="group" aria-label="Pages">
                        <Tooltip>
                            <TooltipTrigger as-child>
                                <DockControl
                                    type="button"
                                    aria-label="Previous page"
                                    @click="step('prev')"
                                >
                                    <ChevronLeft class="h-4 w-4" aria-hidden="true" />
                                </DockControl>
                            </TooltipTrigger>
                            <TooltipContent side="top" :side-offset="10">
                                Previous page · <kbd class="font-mono text-micro">[</kbd>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger as-child>
                                <DockControl
                                    type="button"
                                    aria-label="Next page"
                                    @click="step('next')"
                                >
                                    <ChevronRight class="h-4 w-4" aria-hidden="true" />
                                </DockControl>
                            </TooltipTrigger>
                            <TooltipContent side="top" :side-offset="10">
                                Next page · <kbd class="font-mono text-micro">]</kbd>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                </TooltipProvider>
            </template>
        </GlassDock>
    </nav>
</template>

<style scoped>
/* The page strip scrolls sideways inside its port, so the dock stays one row. */
.demo-bottom-dock__tabs {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    min-inline-size: 0;
    max-inline-size: min(60vw, 42rem);
    flex: 1 1 auto;
    white-space: nowrap;
    /* The seats beside the strip stand closer than its feather is wide, so the feather is
       narrower and lies over the strip's own padding. */
    --fade-scroll-width: 0.5rem;
    margin-inline: 0;
}
.demo-bottom-dock__tabs > * {
    flex: 0 0 auto;
}

/* The folded face: the page's title, the strongest word in the dock, and a small chevron. It
   sizes to its words; a title past 24 characters stops there. */
.demo-pager {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding-inline: 0.75rem 0.625rem;
}
.demo-pager-name {
    position: relative;
    display: block;
}
.demo-pager-title {
    display: block;
    max-inline-size: 24ch;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.5;
    color: var(--dock-ink);
}
.demo-pager .demo-pager-more {
    inline-size: 0.75rem;
    block-size: 0.75rem;
    min-inline-size: 0;
    min-block-size: 0;
    stroke-width: 2.5;
    color: color-mix(in srgb, var(--dock-ink) 70%, transparent);
}
.demo-pager-pair {
    display: flex;
}

/* The titles trade: one goes the way the list moved, the other comes in from the far side. */
.demo-pager-name {
    --_to: -0.5rem;
}
.demo-pager-name[data-way="prev"] {
    --_to: 0.5rem;
}
.pager-leave-active {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    transition:
        opacity 90ms var(--ease-standard),
        translate 90ms var(--ease-standard);
}
.pager-enter-active {
    transition:
        opacity 120ms var(--ease-standard) 60ms,
        translate 230ms var(--ease-out) 60ms;
}
.pager-leave-to {
    opacity: 0;
    translate: var(--_to) 0;
}
.pager-enter-from {
    opacity: 0;
    translate: calc(-1 * var(--_to)) 0;
}
@media (prefers-reduced-motion: reduce) {
    :is(.pager-leave-active, .pager-enter-active) {
        transition: opacity 150ms var(--exit-curve);
    }
    :is(.pager-leave-to, .pager-enter-from) {
        translate: 0 0;
    }
}
</style>
