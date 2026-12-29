import{D as e,On as t,k as n,mt as r,qt as i,v as a,vn as o}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{t as s}from"./Slider-CNgm6Hgw.js";import{n as c,t as l}from"./StoryCode-yZFflabX.js";import{t as u}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as d}from"./StoryPage-DVcsFhNA.js";import{n as f,t as p}from"./StoryVariantRow-D1DMXeVr.js";import{t as m}from"./slider.stage-BGD4OsvP.js";var h=`<script setup lang="ts">
import { ref } from "vue";
import { Slider } from "@mkbabb/glass-ui/slider";

const volume = ref([42]);
<\/script>

<template>
    <Slider v-model="volume" :max="100" aria-label="Volume" />
</template>`,g=u(n({__name:`slider`,setup(n){let u=o([20,70]),g=o([55]),_={"--glass-slider-track-background":`linear-gradient(to right, var(--viz-fourier), var(--viz-legendre), var(--viz-chebyshev))`};return(n,o)=>(r(),a(d,null,{stage:i(()=>[e(c,{size:`fit`},{default:i(()=>[e(m)]),_:1})]),variants:i(()=>[e(f,null,{default:i(()=>[e(p,{label:`Kinds`},{default:i(()=>[e(t(s),{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,class:`slider-row-item`,max:100,"aria-label":`Range`},null,8,[`modelValue`]),e(t(s),{modelValue:g.value,"onUpdate:modelValue":o[1]||=e=>g.value=e,class:`slider-row-item`,variant:`spectrum`,max:100,style:_,"aria-label":`Spectrum`},null,8,[`modelValue`])]),_:1})]),_:1})]),code:i(()=>[e(l,{code:h})]),_:1}))}}),[[`__scopeId`,`data-v-d15da196`]]);export{g as default};