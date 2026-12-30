<script setup lang="ts">
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
import { Command, CommandGroup, CommandItem, CommandList } from "@glass/components/command";
import { Accordion, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Card } from "@glass/components/card";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
</script>
<template>
    <div class="atk">
        <Button emphasis="text" icon-only class="swatch" data-k="value.js swatch"><span class="dot" /></Button>
        <Button emphasis="quiet" class="gone" data-k="static by site">Static</Button>
        <Button emphasis="quiet" class="thick" data-k="thick border">Thick</Button>
        <Button emphasis="quiet" class="dash" data-k="dashed">Dashed</Button>
        <Button emphasis="secondary" class="abs" data-k="absolute by site">Abs</Button>
        <Button emphasis="quiet" class="clip" data-k="clear words">Gilt words</Button>
        <Button emphasis="quiet" class="scroller" data-k="scrolls">One two three four five six seven</Button>
        <p style="width: 160px; line-height: 1.6">Words before <Button emphasis="text" class="inl" data-k="inline link">a link that runs over two lines of it</Button> and after.</p>
        <Button emphasis="secondary" data-k="glass metal" class="metal-gold-border">Metal</Button>
        <Button emphasis="secondary" disabled data-k="disabled">Off</Button>
        <Button emphasis="secondary" aria-disabled="true" data-k="aria-disabled">Off</Button>
        <Button emphasis="secondary" loading data-k="loading">Load</Button>
        <div class="glass-menu-row interactive-item" style="padding:10px;width:300px" data-k="row">Row <Button emphasis="secondary" data-k="nested">In</Button></div>
        <div class="stick"><div class="bar">Bar</div><Button emphasis="quiet" data-k="under bar">Under the bar, a quiet one</Button><div style="height: 300px" /></div>
        <Accordion type="single" collapsible><AccordionItem value="a"><AccordionTrigger data-k="trigger">Trigger</AccordionTrigger></AccordionItem></Accordion>
    </div>
</template>
<style>
.atk { display: flex; flex-wrap: wrap; gap: 14px; position: relative; padding: 20px; }
.atk .swatch { --button-size: 48px; position: relative; } .atk .dot { width: 100%; height: 100%; background: #c0392b; border-radius: 46% 54% 50% 50%; }
.atk .gone { position: static; }
.atk .thick { border: 6px solid #2e86de; background: #ffd; color: #222; }
.atk .dash { border: 3px dashed #2e86de; background: #dfd; color: #222; }
.atk .abs { position: absolute; right: 4px; top: 4px; }
.atk .clip { background: linear-gradient(90deg, #a07010, #604000); -webkit-background-clip: text; background-clip: text; color: transparent; }
.atk .scroller { width: 120px; overflow: auto; white-space: nowrap; display: block; }
.atk .inl { display: inline; padding: 0; min-height: 0; font: inherit; text-align: start; }
.atk .stick { width: 260px; height: 90px; overflow: auto; } .atk .bar { position: sticky; top: 0; height: 40px; background: #c33; color: #fff; }
</style>
