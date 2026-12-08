import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-CNY2KcFJ.js";import{t as c}from"./StoryPage-DX-B3Bhp.js";import{n as l,t as u}from"./StoryVariantRow-D94EqKfw.js";import{t as d}from"./StageSwap-BFXRMnTa.js";import{t as f}from"./scroll.stage-46w-WCTm.js";var p=`<script setup>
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
</template>`,m=t({__name:`scroll`,setup(t){let m=a(`rim`);return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`tall`},{default:r(()=>[e(d,{"swap-key":m.value},{default:r(()=>[e(f,{mode:m.value},null,8,[`mode`])]),_:1},8,[`swap-key`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:m.value,"onUpdate:modelValue":a[0]||=e=>m.value=e,label:`Progress`,options:[{value:`bar`,label:`Bar`},{value:`rim`,label:`Rim`},{value:`reveal`,label:`Reveal`}]},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:p})]),_:1}))}});export{m as default};