<script setup lang="ts">
// PagerDots with its count: "3/7".
import { ref } from "vue";
import { PagerDots } from "@glass/components/pager-dots";
const active = ref(2);
</script>

<template>
    <div class="m-page m-center" data-ready>
        <PagerDots v-model:active="active" :count="7" data-w-pager>
            <template #count="{ active: a, count: n }">{{ a + 1 }}/{{ n }}</template>
        </PagerDots>
    </div>
</template>
