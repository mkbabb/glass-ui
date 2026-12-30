<script setup lang="ts">
import { ref } from "vue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
const open = ref(true);
</script>
<template>
    <!-- sci-report's ToolBody: a grid with a gap, by a scoped class -->
    <Collapsible v-model:open="open"><CollapsibleTrigger>Files</CollapsibleTrigger>
        <CollapsibleContent class="files" data-t="files"><p style="margin:0;height:20px">one</p><p style="margin:0;height:20px">two</p></CollapsibleContent></Collapsible>
    <!-- value.js's debug overlay: the region shares a capped column -->
    <Collapsible v-model:open="open" class="overlay" data-t="overlay"><CollapsibleTrigger style="height:20px">Debug</CollapsibleTrigger>
        <CollapsibleContent class="debug-body"><div class="scroll" data-t="scroll"><p v-for="i in 30" :key="i" style="margin:0;height:20px">{{ i }}</p></div><div data-t="actions" style="height:24px">actions</div></CollapsibleContent></Collapsible>
</template>
<style scoped>
.files { display: grid; gap: 12px; padding: 10px; }
.overlay { width: 280px; max-height: 200px; display: flex; flex-direction: column; overflow: hidden; }
.debug-body { display: flex; flex-direction: column; flex: 1; min-height: 0; }
.scroll { flex: 1; min-height: 0; overflow-y: auto; }
</style>
