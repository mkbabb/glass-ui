import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-CNY2KcFJ.js";import{t as c}from"./StoryPage-DX-B3Bhp.js";import{n as l,t as u}from"./StoryVariantRow-D94EqKfw.js";import{t as d}from"./alert.stage-19_MYGKQ.js";var f=`<script setup lang="ts">
import { TriangleAlert } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@mkbabb/glass-ui";
<\/script>

<template>
    <Alert tone="warning">
        <TriangleAlert />
        <AlertTitle>Nearing your limit</AlertTitle>
        <AlertDescription>You have used most of this hour's quota.</AlertDescription>
    </Alert>
</template>`,p=t({__name:`alert`,setup(t){let p=a(`warning`),m=[{value:`neutral`,label:`Neutral`},{value:`info`,label:`Info`},{value:`success`,label:`Success`},{value:`warning`,label:`Warning`},{value:`destructive`,label:`Destructive`}];return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`fit`},{default:r(()=>[e(d,{tone:p.value},null,8,[`tone`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Tones`,options:m},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};