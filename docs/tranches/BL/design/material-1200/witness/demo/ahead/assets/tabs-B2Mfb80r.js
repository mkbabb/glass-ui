import{D as e,On as t,k as n,mt as r,qt as i,v as a,vn as o}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as s,t as c}from"./StoryCode-cWIcB0VE.js";import{t as l}from"./SegmentedTabs-Drmbto9f.js";import{t as u}from"./StoryPage-4Qw3Zfh1.js";import{n as d,t as f}from"./StoryVariantRow-udr7Z94Y.js";import{t as p}from"./StageSwap-BbVHDW5_.js";import{t as m}from"./tabs.stage-DRzqi36U.js";var h=`<script setup lang="ts">
import { ref } from "vue";
import { SegmentedTabs } from "@mkbabb/glass-ui/tabs";

const view = ref("grid");
const views = [
    { label: "Grid", value: "grid" },
    { label: "List", value: "list" },
];
<\/script>

<template>
    <SegmentedTabs v-model="view" :options="views" aria-label="View" />
</template>`,g=n({__name:`tabs`,setup(n){let g=o(`horizontal`),_=o(`notes`),v=[{label:`Notes`,value:`notes`},{label:`Specs`,value:`specs`},{label:`Logs`,value:`logs`}];return(n,o)=>(r(),a(u,null,{stage:i(()=>[e(s,{size:`fit`},{default:i(()=>[e(p,{"swap-key":g.value},{default:i(()=>[e(m,{orientation:g.value},null,8,[`orientation`])]),_:1},8,[`swap-key`])]),_:1})]),variants:i(()=>[e(d,null,{default:i(()=>[e(f,{modelValue:g.value,"onUpdate:modelValue":o[0]||=e=>g.value=e,label:`Orientation`,options:[{value:`horizontal`,label:`Horizontal`},{value:`vertical`,label:`Vertical`}]},null,8,[`modelValue`]),e(f,{label:`Underline`},{default:i(()=>[e(t(l),{modelValue:_.value,"onUpdate:modelValue":o[1]||=e=>_.value=e,options:v,variant:`underline`,"aria-label":`Document`},null,8,[`modelValue`])]),_:1})]),_:1})]),code:i(()=>[e(c,{code:h})]),_:1}))}});export{g as default};