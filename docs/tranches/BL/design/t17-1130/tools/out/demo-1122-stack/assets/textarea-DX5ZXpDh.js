import{D as e,On as t,k as n,mt as r,qt as i,v as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-4G_LoNbE.js";import{t as c}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as l}from"./StoryPage-BsiKHW3b.js";import{n as u,t as d}from"./StoryVariantRow-D94EqKfw.js";import{r as f,t as p}from"./textarea.stage-B4h7Qy2l.js";var m=`<script setup lang="ts">
import { ref } from "vue";
import { Textarea } from "@mkbabb/glass-ui/textarea";

const notes = ref("");
<\/script>

<template>
    <Textarea v-model="notes" rows="3" aria-label="Notes" />
</template>`,h=c(n({__name:`textarea`,setup(n){return(n,c)=>(r(),a(l,null,{stage:i(()=>[e(o,{size:`fit`},{default:i(()=>[e(p)]),_:1})]),variants:i(()=>[e(u,null,{default:i(()=>[e(d,{label:`Sizing`},{default:i(()=>[e(t(f),{class:`forms-row-field`,rows:`2`,resize:`none`,"model-value":`Fixed`,"aria-label":`Fixed`}),e(t(f),{class:`forms-row-field`,rows:`2`,resize:`vertical`,"model-value":`Drag to resize`,"aria-label":`Resizable`})]),_:1}),e(d,{label:`States`},{default:i(()=>[e(t(f),{class:`forms-row-field`,rows:`2`,"model-value":`Too short`,invalid:``,"aria-label":`Invalid`}),e(t(f),{class:`forms-row-field`,rows:`2`,"model-value":`Read only`,readonly:``,"aria-label":`Read only`}),e(t(f),{class:`forms-row-field`,rows:`2`,"model-value":`Disabled`,disabled:``,"aria-label":`Disabled`})]),_:1})]),_:1})]),code:i(()=>[e(s,{code:m})]),_:1}))}}),[[`__scopeId`,`data-v-cf98c721`]]);export{h as default};