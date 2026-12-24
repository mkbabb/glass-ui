<script setup lang="ts">
import { Button } from "@glass/components/button";
import { Input } from "@glass/components/input";
import { Checkbox } from "@glass/components/checkbox";
import { Switch } from "@glass/components/switch";
import { Chip } from "@glass/components/chip";
const GROUNDS = {
    page: "background: var(--background)",
    card: "background: var(--card)",
    muted: "background: var(--muted)",
    secondary: "background: var(--secondary)",
    popover: "background: var(--popover)",
    resting: "",
    floating: "",
    overlay: "",
};
const cls = (g: string) => (["resting", "floating", "overlay"].includes(g) ? `glass-${g}` : "");
</script>
<template>
    <div style="padding: 24px; display: grid; gap: 24px; background: var(--background)">
        <section v-for="(style, g) in GROUNDS" :key="g" :data-ground="g" :class="cls(g)" :style="style" style="padding: 24px; display: flex; flex-wrap: wrap; gap: 28px; align-items: center">
            <Button data-r="primary" emphasis="primary">Save</Button>
            <Button data-r="secondary" emphasis="secondary">Cancel</Button>
            <Button data-r="quiet" emphasis="quiet">Skip</Button>
            <Chip data-r="chip" mode="selectable">Recent</Chip>
            <Switch data-r="switch" aria-label="On" />
            <Checkbox data-r="checkbox" aria-label="Pick" />
            <a data-r="link" class="focus-ring" href="#x">A link</a>
            <span data-r="input-host"><Input aria-label="Name" data-r="input" /></span>
        </section>
    </div>
</template>
