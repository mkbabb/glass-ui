<script setup lang="ts">
// A DropdownMenu: a nav group with glyphs (one row the current page), a choice group whose rows carry a
// glyph and a check, a shortcut, and (with ?long=N) N plain rows. ?at=top|bottom|right places the
// trigger; ?behind=1 sets a headline behind the plate; ?tall=1 makes the page scroll.
import { ref } from "vue";
import { Home, Search, Settings, Sun, Moon } from "@lucide/vue";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@glass/components/menu";
const q = new URLSearchParams(location.search);
const long = Number(q.get("long") ?? 0);
const at = q.get("at") ?? "top";
const open = ref(false);
const light = ref(true);
const dark = ref(false);
const picks: string[] = [];
window.__m = { open: () => (open.value = true), close: () => (open.value = false), picks: () => picks };
</script>

<template>
    <div class="m-page" :class="{ 'm-tall': q.get('tall') }" data-ready :style="at === 'bottom' ? 'align-content: end' : at === 'right' ? 'justify-items: end' : ''">
        <div v-if="q.get('behind')" class="m-behind" aria-hidden="true">
            A headline the page sets behind the menu, in heavy type, line after line. A headline the page sets behind the menu, in heavy type, line after line. A headline the page sets behind the menu.
        </div>
        <div class="m-front">
            <DropdownMenu v-model:open="open">
                <DropdownMenuTrigger as-child><button type="button" class="m-btn" data-t>Open the menu</button></DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuGroup data-g="nav">
                        <DropdownMenuItem aria-current="page" data-row="home" @select="picks.push('home')"><Home aria-hidden="true" />Home</DropdownMenuItem>
                        <DropdownMenuItem data-row="search" @select="picks.push('search')"><Search aria-hidden="true" />Search<DropdownMenuShortcut>⌘K</DropdownMenuShortcut></DropdownMenuItem>
                        <DropdownMenuItem data-row="settings" @select="picks.push('settings')"><Settings aria-hidden="true" />Settings</DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup data-g="pick">
                        <DropdownMenuCheckboxItem v-model="light" data-row="light"><Sun aria-hidden="true" />Light</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem v-model="dark" data-row="dark"><Moon aria-hidden="true" />Dark</DropdownMenuCheckboxItem>
                    </DropdownMenuGroup>
                    <template v-if="long">
                        <DropdownMenuSeparator />
                        <DropdownMenuItem v-for="i in long" :key="i" :data-row="`n${i}`">Row {{ i }}</DropdownMenuItem>
                    </template>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    </div>
</template>
