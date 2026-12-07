<script setup lang="ts">
// The round 5 critic's cells. rm: frame reads under Reduce Motion (pointer, aria-pressed, disabled,
// keyboard ring). fc: forced colours, a quiet toggle on beside one off. tp: the computed transition list.
import { onMounted } from "vue";
import { Button } from "@glass/components/button";

onMounted(() => {
    window.__m = {
        flip: (id: unknown) => {
            const b = document.getElementById(String(id))!;
            b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
        },
        dis: (id: unknown) => {
            const b = document.getElementById(String(id)) as HTMLButtonElement;
            b.disabled = !b.disabled;
        },
    };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div class="c5-row">
            <Button id="dq" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete row</Button>
            <Button id="nq-tog" emphasis="quiet" aria-pressed="false" style="inline-size: 9rem">Star row</Button>
            <Button id="dq-tog" emphasis="quiet" tone="destructive" aria-pressed="false" style="inline-size: 9rem">Mute row</Button>
            <Button id="sec" emphasis="secondary" style="inline-size: 9rem">Save row</Button>
            <Button id="pri" emphasis="primary" style="inline-size: 9rem">Send row</Button>
            <Button id="pri-dis" emphasis="primary" style="inline-size: 9rem">Lock row</Button>
            <Button id="dt" emphasis="text" tone="destructive">Drop row</Button>
        </div>
        <div class="c5-row">
            <Button id="fc-off" emphasis="quiet" aria-pressed="false" style="inline-size: 9rem">Off</Button>
            <Button id="fc-on" emphasis="quiet" aria-pressed="true" style="inline-size: 9rem">On</Button>
            <Button id="fc-don" emphasis="quiet" tone="destructive" aria-pressed="true" style="inline-size: 9rem">Red on</Button>
            <Button id="fc-plain" emphasis="quiet" style="inline-size: 9rem">Plain</Button>
        </div>
    </div>
</template>
<style>
.c5-row { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; padding: 24px; }
</style>
