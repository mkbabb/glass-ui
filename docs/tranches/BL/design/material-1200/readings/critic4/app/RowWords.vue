<script setup lang="ts">
defineProps<{ host: string; w: string }>();
</script>
<!-- One menu row's words: the coloured one, the row's own and its quieter shortcut. A row named self wears the red itself. -->
<template><span :data-t="`${host}|row-${w}`" :style="w === 'self' ? {} : { color: `var(--${w})` }">Word</span>&nbsp;<template v-if="w !== 'self'"><span :data-t="`${host}|row-own`">Own</span>&nbsp;<span :data-t="`${host}|row-shortcut`" style="color: var(--muted-foreground)">Cmd K</span></template></template>
