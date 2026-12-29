import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-UyrP_1rV.js";import{t as c}from"./scroll.stage-B5tXfQhS.js";import{t as l}from"./StoryPage-CHeUZ6wa.js";import{n as u,t as d}from"./StoryVariantRow-D1DMXeVr.js";import{t as f}from"./StageSwap-BbVHDW5_.js";var p=`<script setup>
import { ref } from "vue";
import { ScrollProgressRim } from "@mkbabb/glass-ui/scroll-progress-rim";

const progress = ref(0);
const onScroll = ({ target: el }) =>
    (progress.value = el.scrollTop / (el.scrollHeight - el.clientHeight));
<\/script>

<template>
    <div class="relative">
        <div class="h-80 overflow-y-auto" @scroll="onScroll"><slot /></div>
        <ScrollProgressRim :value="progress" />
    </div>
</template>`,m=`<script setup>
import { ref } from "vue";
import { useScrollLatch, vLatch } from "@mkbabb/glass-ui/motion-core";

const column = ref(null);
useScrollLatch({ root: column });
<\/script>

<template>
    <div ref="column" class="h-80 overflow-y-auto">
        <section v-for="c in chapters" :key="c.id" v-latch>…</section>
    </div>
</template>`,h=t({__name:`scroll`,setup(t){let h=a(`rim`);return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(o,{size:`tall`},{default:r(()=>[e(f,{"swap-key":h.value},{default:r(()=>[e(c,{mode:h.value},null,8,[`mode`])]),_:1},8,[`swap-key`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:h.value,"onUpdate:modelValue":a[0]||=e=>h.value=e,label:`Progress`,options:[{value:`bar`,label:`Bar`},{value:`rim`,label:`Rim`},{value:`reveal`,label:`Reveal`},{value:`latch`,label:`Latch`}]},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:h.value===`latch`?m:p},null,8,[`code`])]),_:1}))}});export{h as default};