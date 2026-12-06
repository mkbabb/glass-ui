<script setup lang="ts">
// A DropdownMenu whose rows sit directly in it: two icon rows, a checkbox row with no icon, a checkbox row
// with an icon, a radio group with no icons, and a shortcut.
import { ref } from "vue";
import { Home, Sun } from "@lucide/vue";
import {
    DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioGroup,
    DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger,
} from "@glass/components/menu";
const open = ref(false);
const plain = ref(true);
const icon = ref(true);
const size = ref("m");
window.__m = { open: () => (open.value = true) };
</script>

<template>
    <div class="m-page" data-ready>
        <DropdownMenu v-model:open="open">
            <DropdownMenuTrigger as-child><button type="button" class="m-btn" data-t>Menu</button></DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem data-row="home"><Home aria-hidden="true" />Home<DropdownMenuShortcut>⌘H</DropdownMenuShortcut></DropdownMenuItem>
                <DropdownMenuCheckboxItem v-model="plain" data-row="plain">Wrap lines</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem v-model="icon" data-row="icon"><Sun aria-hidden="true" />Light<DropdownMenuShortcut>⌘L</DropdownMenuShortcut></DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup v-model="size" data-g="size">
                    <DropdownMenuRadioItem value="s" data-row="s">Small</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="m" data-row="m">Medium</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    </div>
</template>
