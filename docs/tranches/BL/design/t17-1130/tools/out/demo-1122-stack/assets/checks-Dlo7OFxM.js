import{D as e,E as t,On as n,_ as r,k as i,mt as a,qt as o,v as s}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{r as c,t as l}from"./checks.stage-BQW7QroI.js";import{t as u}from"./Label-CRa_Wnyx.js";import{t as d}from"./Switch-Bg1JvMum.js";import{n as f,t as p}from"./StoryCode-4G_LoNbE.js";import{t as m}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as h}from"./StoryPage-BsiKHW3b.js";import{n as g,t as _}from"./StoryVariantRow-D94EqKfw.js";var v={class:`checks-row-bit`},y={class:`checks-row-bit`},b={class:`checks-row-bit`},x={class:`checks-row-bit`},S={class:`checks-row-bit checks-row-switch`},C=`<script setup lang="ts">
import { ref } from "vue";
import { Checkbox } from "@mkbabb/glass-ui/checkbox";
import { Label } from "@mkbabb/glass-ui/label";

const basil = ref(true);
<\/script>

<template>
    <Checkbox id="basil" v-model="basil" />
    <Label for="basil">Basil</Label>
</template>`,w=m(i({__name:`checks`,setup(i){return(i,m)=>(a(),s(h,null,{stage:o(()=>[e(f,{size:`fit`},{default:o(()=>[e(l)]),_:1})]),variants:o(()=>[e(g,null,{default:o(()=>[e(_,{label:`States`},{default:o(()=>[r(`span`,v,[e(n(c),{id:`checks-disabled`,disabled:``}),e(n(u),{for:`checks-disabled`,disabled:``},{default:o(()=>[...m[0]||=[t(`Disabled`,-1)]]),_:1})]),r(`span`,y,[e(n(c),{id:`checks-disabled-on`,"model-value":!0,disabled:``}),e(n(u),{for:`checks-disabled-on`,disabled:``},{default:o(()=>[...m[1]||=[t(`Disabled`,-1)]]),_:1})]),r(`span`,b,[e(n(c),{id:`checks-mixed`,"model-value":`indeterminate`}),e(n(u),{for:`checks-mixed`},{default:o(()=>[...m[2]||=[t(`Mixed`,-1)]]),_:1})]),r(`span`,x,[e(n(c),{id:`checks-invalid`,invalid:``}),e(n(u),{for:`checks-invalid`},{default:o(()=>[...m[3]||=[t(`Invalid`,-1)]]),_:1})]),r(`span`,S,[e(n(d),{id:`checks-switch-off`,disabled:``}),e(n(u),{for:`checks-switch-off`,disabled:``},{default:o(()=>[...m[4]||=[t(`Disabled`,-1)]]),_:1})])]),_:1})]),_:1})]),code:o(()=>[e(p,{code:C})]),_:1}))}}),[[`__scopeId`,`data-v-953fe0c3`]]);export{w as default};