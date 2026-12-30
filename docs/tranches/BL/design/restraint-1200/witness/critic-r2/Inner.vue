<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
defineProps<{ late?: boolean }>();
</script>
<template><CollapsibleContent class="inner"><slot /></CollapsibleContent></template>
<style scoped>.inner { color: red; }</style>
