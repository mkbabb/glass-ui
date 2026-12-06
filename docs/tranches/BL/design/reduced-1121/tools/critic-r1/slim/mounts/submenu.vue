<script setup lang="ts">
// A dock's menu with a submenu, both opened by the probe (at 390 the menu wears the firm plate).
import { ref } from "vue";
import { GlassDock } from "@glass/components/dock";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@glass/components/menu";
const menu = ref(false);
const sub = ref(false);
window.__m = { menu: () => (menu.value = true), sub: () => (sub.value = true) };
</script>

<template>
    <div class="m-page m-center" data-ready>
        <GlassDock :collapse="false">
            <DropdownMenu v-model:open="menu">
                <DropdownMenuTrigger as-child><button type="button" class="dock-dropdown-trigger m-btn">More</button></DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem>Copy</DropdownMenuItem>
                    <DropdownMenuSub v-model:open="sub">
                        <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                            <DropdownMenuItem>Mail</DropdownMenuItem>
                            <DropdownMenuItem>Message</DropdownMenuItem>
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                </DropdownMenuContent>
            </DropdownMenu>
        </GlassDock>
    </div>
</template>
