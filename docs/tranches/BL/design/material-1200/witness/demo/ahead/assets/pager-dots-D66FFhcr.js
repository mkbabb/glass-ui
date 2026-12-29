import{D as e,On as t,b as n,bt as r,k as i,mt as a,o,qt as s,v as c,vn as l}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as u,t as d}from"./StoryCode-cWIcB0VE.js";import{t as f}from"./StoryPage-4Qw3Zfh1.js";import{n as p,t as m}from"./StoryVariantRow-udr7Z94Y.js";import{t as h}from"./PagerDots-DUjH-Qiy.js";import{t as g}from"./pager-dots.stage-CEtGrcH8.js";var _=`<script setup lang="ts">
import { ref } from "vue";
import { PagerDots } from "@mkbabb/glass-ui/pager-dots";

const page = ref(0);
<\/script>

<template>
    <PagerDots v-model:active="page" :count="8" aria-label="Pages" />
</template>`,v=i({__name:`pager-dots`,setup(i){let v=[{count:3,windowFit:void 0},{count:7,windowFit:void 0},{count:20,windowFit:7}],y=l([0,3,9]);return(i,l)=>(a(),c(f,null,{stage:s(()=>[e(u,{size:`fit`},{default:s(()=>[e(g)]),_:1})]),variants:s(()=>[e(p,null,{default:s(()=>[e(m,{label:`Counts`},{default:s(()=>[(a(),n(o,null,r(v,(n,r)=>e(t(h),{key:n.count,active:y.value[r],"onUpdate:active":e=>y.value[r]=e,count:n.count,"window-fit":n.windowFit,"aria-label":`${n.count} pages`},null,8,[`active`,`onUpdate:active`,`count`,`window-fit`,`aria-label`])),64))]),_:1})]),_:1})]),code:s(()=>[e(d,{code:_})]),_:1}))}});export{v as default};