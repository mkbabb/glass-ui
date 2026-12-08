<script setup lang="ts">
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Popover, PopoverTrigger, PopoverContent } from "@glass/components/popover";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@glass/components/tooltip";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@glass/components/select";
const props = defineProps<{ opaque: boolean; which: string }>();
const s = props.opaque ? { "data-surface": "opaque" } : {};
</script>

<template>
    <TooltipProvider>
        <main style="display: grid; grid-template-columns: repeat(4, 16rem); gap: 2rem; padding: 2rem">
            <DropdownMenu v-if="which === 'all'" :open="true" :modal="false">
                <DropdownMenuTrigger>Menu</DropdownMenuTrigger>
                <DropdownMenuContent id="p-menu" v-bind="s"><DropdownMenuItem>One</DropdownMenuItem><DropdownMenuItem>Two</DropdownMenuItem></DropdownMenuContent>
            </DropdownMenu>
            <Popover v-if="which !== 'select'" :open="true">
                <PopoverTrigger>Popover</PopoverTrigger>
                <PopoverContent id="p-popover" v-bind="s">A popover's words.</PopoverContent>
            </Popover>
            <Tooltip v-if="which === 'all'" :open="true">
                <TooltipTrigger>Tip</TooltipTrigger>
                <TooltipContent id="p-tooltip" v-bind="s">A hint.</TooltipContent>
            </Tooltip>
            <Select v-if="which !== 'popover'" :open="true" model-value="a">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent id="p-select" v-bind="s"><SelectItem value="a">Alpha</SelectItem><SelectItem value="b">Beta</SelectItem></SelectContent>
            </Select>
        </main>
    </TooltipProvider>
</template>
