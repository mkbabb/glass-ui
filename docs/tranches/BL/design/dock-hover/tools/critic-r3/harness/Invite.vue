<script setup lang="ts">
// The invitation's dock, rebuilt in two forms. `v=refine` (the default) is the dock the preview on 127.0.0.1:4180
// serves, from ~/Programming/wedding/.worktrees/refine/src/parts/SiteDock.vue and the `site-dock` rules of its
// src/styles.css (glass-ui 11.1.3): one pill that never folds (`:collapse="false"`), static backdrop, Home (the
// couple's mark, a 30px disc here), Menu, RSVP and Theme as tabs, a separator, the DarkModeToggle drawn as the
// site's khatam and crescent, and the song. `v=main` is ~/Programming/wedding/src/dock/Dock.vue as its working tree
// stands (glass-ui 11.1.2): live backdrop, Welcome (the seal), Details, Menu, RSVP, a separator, the toggle, the song.
// Both carry every seat in the run. `end=1` moves the separator, the toggle and the song into `#persistent-end`.
// Query: v=refine|main, end=1, cur=<place id>.
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";

const q = new URLSearchParams(location.search);
const v = q.get("v") === "main" ? "main" : "refine";
const end = q.get("end") === "1";
const PLACES =
    v === "main"
        ? [
              { id: "details", name: "Details" },
              { id: "menu", name: "Menu" },
              { id: "rsvp", name: "RSVP" },
          ]
        : [
              { id: "menu", name: "Menu" },
              { id: "rsvp", name: "RSVP" },
              { id: "theme", name: "Theme" },
          ];
const cur = q.get("cur") ?? "home";
const NOTE = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.2 17.6V5.4l10-2.2v12.1a2.9 2.4 0 1 1-1.6-2.15V7.2L10.8 8.7v9.6a2.9 2.4 0 1 1-1.6-2.15Z"/></svg>`;
const paragraphs = Array.from({ length: 40 }, (_, i) => i);
</script>

<template>
    <main class="w-page">
        <h1 class="w-title">The invitation's dock</h1>
        <p v-for="i in paragraphs" :key="i" class="w-para">Paragraph {{ i + 1 }}: a card under the dock.</p>
    </main>
    <nav :class="['site-dock', `site-dock--${v}`]" aria-label="Site">
        <GlassDock fit-content :collapse="false" :backdrop-mode="v === 'main' ? 'live' : 'static'" shape="pill">
            <DockControl class="home-seat" as="a" href="#home" aria-label="Home" :aria-current="cur === 'home' ? 'page' : undefined" data-seat="home" @click.prevent>
                <span class="w-mark" aria-hidden="true"></span>
            </DockControl>
            <DockControl
                v-for="p in PLACES"
                :key="p.id"
                shape="tab"
                as="a"
                :href="`#${p.id}`"
                :aria-current="cur === p.id ? 'page' : undefined"
                :data-seat="p.id"
                @click.prevent
            >
                {{ p.name }}
            </DockControl>
            <template v-if="!end">
                <DockSeparator />
                <DarkModeToggle size="dock" class="theme-seat" data-seat="theme-toggle" />
                <DockControl class="song-seat" aria-pressed="false" aria-label="Play the wedding song" data-seat="song">
                    <span class="song-glyph" aria-hidden="true"><span class="to-note" v-html="NOTE"></span></span>
                </DockControl>
            </template>
            <template v-if="end" #persistent-end>
                <DockSeparator />
                <DarkModeToggle size="dock" class="theme-seat" data-seat="theme-toggle" />
                <DockControl class="song-seat" aria-pressed="false" aria-label="Play the wedding song" data-seat="song">
                    <span class="song-glyph" aria-hidden="true"><span class="to-note" v-html="NOTE"></span></span>
                </DockControl>
            </template>
        </GlassDock>
    </nav>
</template>
