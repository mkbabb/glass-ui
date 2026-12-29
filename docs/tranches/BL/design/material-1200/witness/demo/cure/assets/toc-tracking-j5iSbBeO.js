import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-UyrP_1rV.js";import{t as s}from"./StoryPage-CHeUZ6wa.js";import{t as c}from"./toc-tracking.stage-Bcwlg5z3.js";var l=`<script setup lang="ts">
import { ref } from "vue";
import { useScrollTracker, useTreeIndex } from "@mkbabb/glass-ui/sidebar";

const doc = ref<HTMLElement | null>(null);
const { index } = useTreeIndex(sections);
const { activeId } = useScrollTracker(() => sections, () => index, {
    scrollContainer: doc,
});
<\/script>

<template>
    <a v-for="s in sections" :key="s.id" :data-active="activeId === s.id">{{ s.title }}</a>
    <div ref="doc"><section v-for="s in sections" :id="s.id" :key="s.id">…</section></div>
</template>`,u=t({__name:`toc-tracking`,setup(t){return(t,u)=>(n(),i(s,null,{stage:r(()=>[e(a,{size:`tall`},{default:r(()=>[e(c)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};