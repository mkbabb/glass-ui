<script setup lang="ts">
import Collapsible from "../../src/components/collapsible/Collapsible.vue";
import CollapsibleTrigger from "../../src/components/collapsible/CollapsibleTrigger.vue";
import CollapsibleContent from "../../src/components/collapsible/CollapsibleContent.vue";
</script>
<template>
    <Collapsible default-open><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent class="mine"><p>words</p></CollapsibleContent></Collapsible>
</template>
<style scoped>
.mine { padding: 40px; }
</style>
