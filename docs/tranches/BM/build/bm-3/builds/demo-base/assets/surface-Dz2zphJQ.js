import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-Cbp4tAb0.js";import{t as c}from"./StoryPage-FuGW52ha.js";import{n as l,t as u}from"./StoryVariantRow-B8E3btPM.js";import{t as d}from"./surface.stage-B_E-iNIY.js";var f=`<script setup lang="ts">
import { Surface } from "@mkbabb/glass-ui/surface";
<\/script>

<template>
    <Surface tier="floating" surface="glass">
        <slot />
    </Surface>
</template>`,p=t({__name:`surface`,setup(t){let p=a(`resting`),m=a(`glass`),h=[{value:`wash`,label:`Wash`},{value:`quiet`,label:`Quiet`},{value:`resting`,label:`Resting`},{value:`floating`,label:`Floating`},{value:`overlay`,label:`Overlay`}],g=[{value:`glass`,label:`Glass`},{value:`veil`,label:`Veil`},{value:`opaque`,label:`Opaque`}];return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`tall`,field:``},{default:r(()=>[e(d,{tier:p.value,decoration:m.value},null,8,[`tier`,`decoration`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Prominence`,options:h},null,8,[`modelValue`]),e(u,{modelValue:m.value,"onUpdate:modelValue":a[1]||=e=>m.value=e,label:`Decoration`,options:g},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};