<script setup lang="ts">
import Inner from "./Inner.vue";
defineProps<{ show: boolean }>();
</script>
<template><Inner v-if="show" class="mid"><i>m</i></Inner><!-- c --></template>
<style scoped>.mid { color: green; }</style>
