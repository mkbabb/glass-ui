<script setup lang="ts">
// MEASURE-13 part H.2, RU-346: w-ha (Home Assistant's worded tabs, m12/dock-wi8.vue's cell) on a page that mounts only
// names both trees export (GlassDock and DockControl from the dock's index, DockTrigger from its trigger module, the
// menu family, lucide icons), so v11.2.2's tree (.m11-1122) builds it as the tip's does. `?ha=<id>` sets the current
// tab; `w=<px>` caps the dock's host (the room). window.__root, __ready as the witness page's main.ts sets them.
import { ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Gauge, Home, Image, Library } from "@lucide/vue";
const q = new URLSearchParams(window.location.search);
const haTabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "rooms", label: "Rooms", icon: Library },
    { id: "energy", label: "Energy", icon: Gauge },
    { id: "media", label: "Media", icon: Image },
];
const haCurrent = ref(q.get("ha") ?? "home");
const room = q.get("w");
</script>
<template>
    <main style="min-height: 100vh; padding: 24px; display: grid; place-items: end center">
        <div data-testid="w-ha-host" :style="{ display: 'flex', justifyContent: 'center', width: '100%', maxWidth: room ? `${room}px` : undefined }">
            <GlassDock data-testid="w-ha" aria-label="home" collapse="closed">
                <template v-for="t in haTabs" :key="t.id">
                    <DropdownMenu v-if="t.id === haCurrent" :modal="false">
                        <DockTrigger for="dropdown" class="is-active" :data-testid="`w-ha-${t.id}`" data-ha-seat aria-current="page">
                            <component :is="t.icon" /><span class="dock-word">{{ t.label }}</span>
                        </DockTrigger>
                        <DropdownMenuContent><DropdownMenuItem>Whole house</DropdownMenuItem><DropdownMenuItem>Ground floor</DropdownMenuItem></DropdownMenuContent>
                    </DropdownMenu>
                    <DockControl v-else shape="tab" :data-testid="`w-ha-${t.id}`" data-ha-seat @click="haCurrent = t.id"><component :is="t.icon" /><span class="dock-word">{{ t.label }}</span></DockControl>
                </template>
                <template #collapsed>
                    <Home aria-hidden="true" />
                </template>
            </GlassDock>
        </div>
    </main>
</template>
