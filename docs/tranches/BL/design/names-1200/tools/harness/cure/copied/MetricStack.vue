<script setup lang="ts">
import "./metric-stack.css";

withDefaults(defineProps<{ density?: "default" | "compact" }>(), { density: "default" });
</script>

<template>
    <div class="metric-stack" :data-density="density"><slot /></div>
</template>
