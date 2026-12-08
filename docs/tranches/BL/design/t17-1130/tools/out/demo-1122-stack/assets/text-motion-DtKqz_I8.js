import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-4G_LoNbE.js";import{t as s}from"./StoryPage-BsiKHW3b.js";import{t as c}from"./text-motion.stage-B3-noX7b.js";var l=`<script setup lang="ts">
import { ref } from "vue";
import { TypewriterText } from "@mkbabb/glass-ui/typewriter";
import { useAnimatedNumber } from "@mkbabb/glass-ui/motion";

const target = ref(0);
const { current } = useAnimatedNumber(target);
<\/script>

<template>
    <p>Built on <TypewriterText :words="[{ text: 'warm cream' }]" /></p>
    <button @click="target = 1280">{{ Math.round(current) }}</button>
</template>`,u=t({__name:`text-motion`,setup(t){return(t,u)=>(n(),i(s,null,{stage:r(()=>[e(a,{size:`fit`},{default:r(()=>[e(c)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};