<script setup lang="ts">
import { CollapsibleContent } from "@glass/components/collapsible";
</script>

<template>
    <!-- A wrapper with one root hands on the scope it stands in. -->
    <CollapsibleContent class="inner"><slot /></CollapsibleContent>
</template>

<style scoped>
.inner {
    padding: 1px;
}
</style>
