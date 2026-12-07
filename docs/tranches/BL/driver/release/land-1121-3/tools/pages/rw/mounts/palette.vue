<script setup lang="ts">
// Row 146's palette ring: a CommandDialog's input row draws the house ring inside itself.
// Read on and off over the plate, in light and dark.
import { onMounted, ref } from "vue";
import { CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
const open = ref(true);
onMounted(() => {
    window.__m = { open: () => open.value };
});
</script>
<template>
    <div class="m-page" data-ready>
        <p class="m-text">A page behind the palette.</p>
        <CommandDialog v-model:open="open">
            <CommandInput id="p-input" placeholder="Search" />
            <CommandList>
                <CommandItem value="one">One</CommandItem>
                <CommandItem value="two">Two</CommandItem>
            </CommandList>
        </CommandDialog>
    </div>
</template>
