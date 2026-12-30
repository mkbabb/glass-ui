<script setup lang="ts">
import { h } from "vue";
import Floor from "./Floor.vue";
import { Chip, chipVariants } from "@glass/components/chip";
import { Button } from "@glass/components/button";
/* Home Assistant frontend/src/tiles/chip.ts and tile.ts, their attributes word for word, without `tap-squish` as its letter asks where `old` is off */
const old = new URLSearchParams(location.search).has("old");
const chipAttrs = (shape: "icon" | "pill", on: boolean, tone?: string) => { const toned = tone ?? "var(--primary)"; return {
    class: `${chipVariants({ interactive: true, shape, size: "lg" })} ${old ? "tap-squish " : ""}chip-form bubble`, "data-mode": "selectable", "data-shape": shape, "data-state": on ? "on" : "off", "data-surface": "glass", "data-backdrop-mode": "static",
    style: on ? { "--tone": toned, "--glass-fill-tint": toned, "--glass-fill-strength": "var(--chip-glass-strength, 12%)" } : { "--tone": toned } }; };
const Tile = (p: { on: boolean; k: string }) => h("button", { ...chipAttrs("icon", p.on, "#e0a030"), type: "button", "aria-pressed": p.on, "data-k": p.k }, "T");
Tile.props = ["on", "k"];
</script>
<template><main style="padding: 40px; display: flex; gap: 24px">
    <Tile :on="false" k="tile off" /><Tile :on="true" k="tile on" />
    <Chip selectable shape="icon" size="lg" data-k="chip off">T</Chip><Chip action shape="icon" size="lg" data-k="chip action">T</Chip>
    <Floor style="width: 300px" />
</main></template>
