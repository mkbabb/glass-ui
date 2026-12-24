<script setup lang="ts">
import { Constellation } from "@glass/components/constellation";
const log: number[][] = ((window as unknown as { __warp: number[][] }).__warp = []);
function draw(_ctx: unknown, field: any, now: number) {
    const t = field.nodes[field.warp.targetIdx];
    log.push([now, field.warp.targetIdx, t ? Math.hypot(field.warp.x - t.x, field.warp.y - t.y) : -1]);
}
</script>
<template><div style="inline-size: 100%; block-size: 600px"><Constellation seed="warp" :count="60" warp-on-click :draw-overlay="draw" style="inline-size: 100%; block-size: 100%" /></div></template>
