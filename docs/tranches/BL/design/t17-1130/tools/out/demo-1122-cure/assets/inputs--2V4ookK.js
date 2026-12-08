import{D as e,On as t,k as n,mt as r,qt as i,v as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-DV1ovFQy.js";import{t as c}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as l}from"./Input-DomsrDo3.js";import{t as u}from"./StoryPage-C0VXGE_o.js";import{n as d,t as f}from"./StoryVariantRow-D94EqKfw.js";import{t as p}from"./inputs.stage-DVb1Svxa.js";var m=`<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@mkbabb/glass-ui/input";
import { Label } from "@mkbabb/glass-ui/label";

const email = ref("");
<\/script>

<template>
    <Label for="email">Email</Label>
    <Input id="email" v-model="email" type="email" required />
</template>`,h=c(n({__name:`inputs`,setup(n){return(n,c)=>(r(),a(u,null,{stage:i(()=>[e(o,{size:`fit`},{default:i(()=>[e(p)]),_:1})]),variants:i(()=>[e(d,null,{default:i(()=>[e(f,{label:`Types`},{default:i(()=>[e(t(l),{class:`forms-row-field`,type:`password`,"model-value":`correct horse`,"aria-label":`Password`}),e(t(l),{class:`forms-row-field`,type:`search`,placeholder:`Search`,"aria-label":`Search`}),e(t(l),{class:`forms-row-field`,type:`date`,"model-value":`2026-11-15`,"aria-label":`Date`}),e(t(l),{class:`forms-row-field`,type:`time`,"model-value":`09:30`,"aria-label":`Time`})]),_:1}),e(f,{label:`States`},{default:i(()=>[e(t(l),{class:`forms-row-field`,"model-value":`Read only`,readonly:``,"aria-label":`Read only`}),e(t(l),{class:`forms-row-field`,"model-value":`Disabled`,disabled:``,"aria-label":`Disabled`})]),_:1})]),_:1})]),code:i(()=>[e(s,{code:m})]),_:1}))}}),[[`__scopeId`,`data-v-16ce3a1f`]]);export{h as default};