<script setup lang="ts">
// The critic's copy of daraksha's scripture contents (src/scripture/Contents.vue at origin/master 2ae018b): a
// CommandDialog with no ignore-filter, a verse-jump row matched on the typed term, then 114 rows of number and name.
import { computed, ref } from "vue";
import { CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { DialogTitle } from "@glass/components/dialog";
const TR: string[] = ["Al-Faatiha", "Al-Baqara", "Aal-i-Imraan", "An-Nisaa", "Al-Maaida", "Al-An'aam", "Al-A'raaf", "Al-Anfaal", "At-Tawba", "Yunus", "Hud", "Yusuf", "Ar-Ra'd", "Ibrahim", "Al-Hijr", "An-Nahl", "Al-Israa", "Al-Kahf", "Maryam", "Taa-Haa", "Al-Anbiyaa", "Al-Hajj", "Al-Muminoon", "An-Noor", "Al-Furqaan", "Ash-Shu'araa", "An-Naml", "Al-Qasas", "Al-Ankaboot", "Ar-Room", "Luqman", "As-Sajda", "Al-Ahzaab", "Saba", "Faatir", "Yaseen", "As-Saaffaat", "Saad", "Az-Zumar", "Al-Ghaafir", "Fussilat", "Ash-Shura", "Az-Zukhruf", "Ad-Dukhaan", "Al-Jaathiya", "Al-Ahqaf", "Muhammad", "Al-Fath", "Al-Hujuraat", "Qaaf", "Adh-Dhaariyat", "At-Tur", "An-Najm", "Al-Qamar", "Ar-Rahmaan", "Al-Waaqia", "Al-Hadid", "Al-Mujaadila", "Al-Hashr", "Al-Mumtahana", "As-Saff", "Al-Jumu'a", "Al-Munaafiqoon", "At-Taghaabun", "At-Talaaq", "At-Tahrim", "Al-Mulk", "Al-Qalam", "Al-Haaqqa", "Al-Ma'aarij", "Nooh", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir", "Al-Qiyaama", "Al-Insaan", "Al-Mursalaat", "An-Naba", "An-Naazi'aat", "Abasa", "At-Takwir", "Al-Infitaar", "Al-Mutaffifin", "Al-Inshiqaaq", "Al-Burooj", "At-Taariq", "Al-A'laa", "Al-Ghaashiya", "Al-Fajr", "Al-Balad", "Ash-Shams", "Al-Lail", "Ad-Dhuhaa", "Ash-Sharh", "At-Tin", "Al-Alaq", "Al-Qadr", "Al-Bayyina", "Az-Zalzala", "Al-Aadiyaat", "Al-Qaari'a", "At-Takaathur", "Al-Asr", "Al-Humaza", "Al-Fil", "Quraish", "Al-Maa'un", "Al-Kawthar", "Al-Kaafiroon", "An-Nasr", "Al-Masad", "Al-Ikhlaas", "Al-Falaq", "An-Naas"];
const open = ref(true);
const term = ref("");
const jump = computed(() => {
    const m = term.value.trim().match(/^(\d+)(?::(\d+))?$/);
    if (!m) return null;
    return m[2] ? { s: Number(m[1]), a: Number(m[2]) } : { s: 1, a: Number(m[1]) };
});
window.__m = { type: (v: string) => (term.value = v) };
</script>

<template>
    <div class="m-page" data-ready>
        <CommandDialog v-model:open="open" surface="opaque" :model-value="1">
            <DialogTitle class="sr-only">Contents</DialogTitle>
            <CommandInput v-model="term" aria-label="Find a surah or a verse" placeholder="Surah or verse" />
            <CommandList class="surah-list" style="max-block-size: 26rem">
                <CommandItem v-if="jump" :key="`v${jump.s}:${jump.a}`" :value="`v${jump.s}:${jump.a}`" :text-value="term" data-jump>
                    <span class="num">{{ jump.s }}:{{ jump.a }}</span>
                    <span class="tr">Verse {{ jump.a }}</span>
                </CommandItem>
                <CommandItem v-for="(s, i) in TR" :key="i" :value="i + 1" :data-surah="i + 1">
                    <span class="num">{{ i + 1 }}</span>
                    <span class="tr">{{ s }}</span>
                </CommandItem>
            </CommandList>
        </CommandDialog>
    </div>
</template>
