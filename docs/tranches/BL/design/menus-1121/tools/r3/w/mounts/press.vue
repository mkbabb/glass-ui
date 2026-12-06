<script setup lang="ts">
// Round 2's press cell (row 114): a plain Button, and a Button that opens a DropdownMenu on the press.
import { Button } from "@glass/components/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
</script>

<template>
    <div class="m-page" data-ready style="display: flex; gap: 48px; padding: 120px">
        <Button data-plain>Plain</Button>
        <DropdownMenu>
            <DropdownMenuTrigger as-child>
                <Button data-menu-btn>Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem>One</DropdownMenuItem>
                <DropdownMenuItem>Two</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    </div>
</template>
