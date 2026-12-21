<script setup lang="ts">
// Both directions, one section per `which`, `-ltr` or `-rtl` naming the direction, and
// `-css` for rtl by a CSS `direction` with no `dir` attribute anywhere:
//   paint-*    ten solid tabs with no padding in a 320 px box, so the port's content runs
//              edge to edge and the feather reads by pixels
//   first-*    eight labelled tabs, the first chosen
//   last-*     eight labelled tabs, the last chosen
//   rail-*     the README's rail on useStripOverflow (where the ref exports it);
//              window.__dir reads its ends and scroll and pans it
//   bridge-*   two triggers with hints long enough to reach their cap, one placed on each
//              side, the document and reka's ConfigProvider in the direction named (the
//              popper wrapper takes its `dir` from the provider)
import { defineAsyncComponent, onMounted } from "vue";
import { ConfigProvider } from "reka-ui";
import { SegmentedTabs } from "@glass/components/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Button } from "@glass/components/button";

const props = defineProps<{ which: string }>();
const [kind, dir] = props.which.split("-") as [string, "ltr" | "rtl" | "css"];

const labels = ["Overview", "Figures", "Methods", "Results", "Discussion", "Sources", "Appendix", "Errata", "Notes", "Index"];
const opts = (n: number) => labels.slice(0, n).map((label, i) => ({ value: `t${i}`, label }));
const chosen = kind === "first" ? "t0" : kind === "last" ? "t7" : "t4";
const long = Array.from(
    { length: 40 },
    (_, i) => `Line ${i + 1} of a hint that runs past its height, so its tail scrolls.`,
).join(" ");

// The rail imports useStripOverflow, which v11.3.0 does not export, so it loads only here.
const rails = import.meta.glob("./dir-rail.vue");
const Rail = rails["./dir-rail.vue"] ? defineAsyncComponent(rails["./dir-rail.vue"] as never) : null;

onMounted(() => {
    if (kind === "bridge" && dir !== "css") document.documentElement.dir = dir;
});
</script>

<template>
    <section
        class="dd-section"
        :dir="dir === 'css' ? undefined : dir"
        :style="dir === 'css' ? { direction: 'rtl' } : undefined"
    >
        <div v-if="kind === 'paint'" data-testid="box" class="dd-box">
            <SegmentedTabs :model-value="chosen" :options="opts(10)" class="dd-paint" aria-label="Solid">
                <template #option="{ option }">
                    <span class="dd-solid">{{ option.label }}</span>
                </template>
            </SegmentedTabs>
        </div>
        <div v-else-if="kind === 'first' || kind === 'last'" data-testid="box" class="dd-box">
            <SegmentedTabs :model-value="chosen" :options="opts(8)" aria-label="Sections" />
        </div>
        <component :is="Rail" v-else-if="kind === 'rail' && Rail" />
        <ConfigProvider v-else-if="kind === 'bridge'" :dir="dir">
            <TooltipProvider>
                <div class="dd-bridge">
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <Button data-testid="to-left" emphasis="quiet">Its hint on the left</Button>
                        </TooltipTrigger>
                        <TooltipContent side="left" data-hint="left">{{ long }}</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <Button data-testid="to-right" emphasis="quiet">Its hint on the right</Button>
                        </TooltipTrigger>
                        <TooltipContent side="right" data-hint="right">{{ long }}</TooltipContent>
                    </Tooltip>
                </div>
            </TooltipProvider>
        </ConfigProvider>
    </section>
</template>

<style>
.dd-section {
    margin: 220px auto 0;
    width: fit-content;
    display: grid;
    gap: 24px;
}
.dd-box {
    width: 320px;
    display: flex;
}
.dd-paint .segmented-tab {
    padding: 0;
}
.dd-solid {
    display: block;
    padding: 0.25rem 1rem;
    background: rgb(200 30 30);
    color: white;
}
/* The two triggers stand left and right of the middle in either direction, each with
   room for its hint on its outer side. */
.dd-bridge {
    display: flex;
    gap: 160px;
    direction: ltr;
}
</style>
