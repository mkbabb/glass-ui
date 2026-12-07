<script setup lang="ts">
// Round 5's cells (the round 4 critic's c4.vue page cells, with three Buttons more).
// tw: each frame's ink and fill as a pointer enters, presses, releases and leaves a destructive quiet
//     Button, as aria-pressed flips on a destructive and a neutral quiet toggle, as a secondary and a
//     primary Button are pressed from their hover, and as a destructive text Button is pressed.
// twc: the press from rest on a coarse pointer, a neutral and a destructive quiet Button.
// ring: a keyboard focus on a quiet Button, its outline colour each frame in and out.
// fc: forced colours, quiet toggles that are on beside ones that are off, live and disabled.
import { onMounted } from "vue";
import { Button } from "@glass/components/button";

onMounted(() => {
    window.__m = {
        flip: (id: unknown) => {
            const b = document.getElementById(String(id))!;
            b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
        },
    };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div class="r5-row">
            <Button id="t-dq-off" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete page</Button>
            <Button id="t-dq-tog" emphasis="quiet" tone="destructive" aria-pressed="false" style="inline-size: 9rem">Mute page</Button>
            <Button id="t-nq-off" emphasis="quiet" style="inline-size: 9rem">Pin page</Button>
            <Button id="t-nq-tog" emphasis="quiet" aria-pressed="false" style="inline-size: 9rem">Star page</Button>
            <Button id="t-sec" emphasis="secondary" style="inline-size: 9rem">Save page</Button>
            <Button id="t-pri" emphasis="primary" style="inline-size: 9rem">Send page</Button>
            <Button id="t-dt" emphasis="text" tone="destructive">Remove page</Button>
        </div>
        <div class="r5-row">
            <Button id="f-dq-on" emphasis="quiet" tone="destructive" aria-pressed="true" style="inline-size: 9rem">Muted</Button>
            <Button id="f-nq-on" emphasis="quiet" aria-pressed="true" style="inline-size: 9rem">Starred</Button>
            <Button id="f-nq-dis-on" emphasis="quiet" aria-pressed="true" disabled style="inline-size: 9rem">Locked on</Button>
            <Button id="f-nq-dis-off" emphasis="quiet" aria-pressed="false" disabled style="inline-size: 9rem">Locked off</Button>
        </div>
        <div class="glass-resting r5-card">
            <Button id="c-dq-off" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete card</Button>
            <Button id="c-nq-tog" emphasis="quiet" aria-pressed="false" style="inline-size: 9rem">Star card</Button>
        </div>
    </div>
</template>
<style>
.r5-row { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; padding: 24px; }
.r5-card { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; padding: 28px; border-radius: 24px; margin: 8px 24px; }
</style>
