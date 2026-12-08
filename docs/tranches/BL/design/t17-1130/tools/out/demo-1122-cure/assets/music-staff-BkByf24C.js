import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-DV1ovFQy.js";import{t as c}from"./StoryPage-C0VXGE_o.js";import{n as l,t as u}from"./StoryVariantRow-D94EqKfw.js";import{t as d}from"./music-staff.stage-BFi2wg1b.js";var f=`<script setup lang="ts">
import { MusicStaff } from "@mkbabb/glass-ui/music-staff";

const notes = [
    { id: "a", midi: 64, beat: 0, beats: 1 },
    { id: "b", midi: 67, beat: 1, beats: 0.5 },
];
<\/script>

<template>
    <MusicStaff :notes="notes" label="Score" />
    <MusicStaff mode="loading" label="Loading" />
</template>`,p=t({__name:`music-staff`,setup(t){let p=a(`score`);return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`tall`},{default:r(()=>[e(d,{mode:p.value},null,8,[`mode`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Mode`,options:[{value:`score`,label:`Still`},{value:`loading`,label:`Streaming`}]},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};