<script setup lang="ts">
// Row 139 (G11 (2) and (3)): a list opened by a pointer shows its highlight without the
// keyboard ring, and a pointer pick leaves the trigger without its ring. A Select, a
// DropdownMenu, and a dock's Select on DockTrigger.
import { onMounted, ref } from "vue";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { Button } from "@glass/components/button";
const a = ref("one");
const b = ref("one");
const picked: string[] = [];
onMounted(() => {
    window.__m = { a: () => a.value, b: () => b.value, picked: () => picked.slice() };
});
</script>
<template>
    <div class="m-page" data-ready>
        <Select v-model="a">
            <SelectTrigger id="p-select" aria-label="Pick" style="inline-size: 12rem"><SelectValue /></SelectTrigger>
            <SelectContent>
                <SelectItem value="one">One</SelectItem>
                <SelectItem value="two">Two</SelectItem>
                <SelectItem value="three">Three</SelectItem>
            </SelectContent>
        </Select>
        <DropdownMenu>
            <DropdownMenuTrigger as-child><Button id="p-menu" emphasis="secondary">Menu</Button></DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem @select="picked.push('x')">First</DropdownMenuItem>
                <DropdownMenuItem @select="picked.push('y')">Second</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <div style="position: relative; block-size: 72px; inline-size: 30rem">
            <GlassDock :collapse="false" fit-content aria-label="Tools" style="position: absolute; inset-inline-start: 0; inset-block-start: 0">
                <Select v-model="b">
                    <DockTrigger id="p-dock" for="select" aria-label="View"><SelectValue /></DockTrigger>
                    <SelectContent>
                        <SelectItem value="one">One</SelectItem>
                        <SelectItem value="two">Two</SelectItem>
                        <SelectItem value="three">Three</SelectItem>
                    </SelectContent>
                </Select>
            </GlassDock>
        </div>
    </div>
</template>
