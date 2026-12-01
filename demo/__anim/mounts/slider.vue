<script setup lang="ts">
// Slider in its documented states. Test ids: slider-<cell>; the parts are reached
// inside each cell by class (.slider-track, .slider-range, .slider-thumb) and the
// teleported loupe and veil by body-level class (.glass-loupe, .glass-focus-veil).
import { ref } from "vue";
import { Slider } from "@glass/components/slider";

const a = ref([40]);
const sm = ref([30]);
const lg = ref([60]);
const range = ref([25, 75]);
const marks = ref([50]);
const spectrum = ref([50]);
const vertical = ref([40]);
const verticalInv = ref([40]);
const rtl = ref([30]);
const disabled = ref([50]);
const irregular = [0, 10, 25, 50, 80, 100];
</script>

<template>
    <div class="anim-cell" style="width: 520px">
        <span class="anim-label">slider-md · scrubber · 0..100 step 1</span>
        <div data-testid="slider-md" style="width: 460px">
            <Slider v-model="a" :max="100" :step="1" aria-label="md" />
        </div>
        <span class="anim-label" data-testid="slider-md-value">{{ a[0] }}</span>
    </div>
    <div class="anim-row">
        <div class="anim-cell" style="width: 300px">
            <span class="anim-label">slider-sm</span>
            <div data-testid="slider-sm" style="width: 260px">
                <Slider v-model="sm" size="sm" :max="100" aria-label="sm" />
            </div>
        </div>
        <div class="anim-cell" style="width: 300px">
            <span class="anim-label">slider-lg</span>
            <div data-testid="slider-lg" style="width: 260px">
                <Slider v-model="lg" size="lg" :max="100" aria-label="lg" />
            </div>
        </div>
        <div class="anim-cell" style="width: 300px">
            <span class="anim-label">slider-range · two thumbs</span>
            <div data-testid="slider-range" style="width: 260px">
                <Slider v-model="range" :max="100" aria-label="range" />
            </div>
        </div>
    </div>
    <div class="anim-row">
        <div class="anim-cell" style="width: 300px">
            <span class="anim-label">slider-marks · step 10 with marks</span>
            <div data-testid="slider-marks" style="width: 260px">
                <Slider v-model="marks" :max="100" :step="10" :marks="irregular" aria-label="marks" />
            </div>
        </div>
        <div class="anim-cell" style="width: 300px">
            <span class="anim-label">slider-spectrum</span>
            <div data-testid="slider-spectrum" style="width: 260px">
                <Slider v-model="spectrum" variant="spectrum" :max="100" aria-label="spectrum" />
            </div>
        </div>
        <div class="anim-cell" style="width: 300px">
            <span class="anim-label">slider-rtl</span>
            <div data-testid="slider-rtl" style="width: 260px">
                <Slider v-model="rtl" dir="rtl" :max="100" aria-label="rtl" />
            </div>
        </div>
        <div class="anim-cell" style="width: 300px">
            <span class="anim-label">slider-disabled</span>
            <div data-testid="slider-disabled" style="width: 260px">
                <Slider v-model="disabled" disabled :max="100" aria-label="disabled" />
            </div>
        </div>
    </div>
    <div class="anim-row">
        <div class="anim-cell" style="height: 280px">
            <span class="anim-label">slider-vertical</span>
            <div data-testid="slider-vertical" style="height: 220px">
                <Slider v-model="vertical" orientation="vertical" :max="100" aria-label="vertical" />
            </div>
        </div>
        <div class="anim-cell" style="height: 280px">
            <span class="anim-label">slider-vertical-inverted · spectrum</span>
            <div data-testid="slider-vertical-inverted" style="height: 220px">
                <Slider
                    v-model="verticalInv"
                    orientation="vertical"
                    variant="spectrum"
                    inverted
                    :max="100"
                    aria-label="vertical inverted"
                />
            </div>
        </div>
    </div>
</template>
