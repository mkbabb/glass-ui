import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-CA0hrzR5.js";import{t as c}from"./StoryPage-DYqfV5OQ.js";import{n as l,t as u}from"./StoryVariantRow-D6zQuHOf.js";import{t as d}from"./card.stage-B6fbiCbm.js";var f=`<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from "@mkbabb/glass-ui/card";
<\/script>

<template>
    <Card size="sm">
        <CardHeader>
            <CardTitle>Weekly report</CardTitle>
        </CardHeader>
        <CardContent>Twelve reviews closed.</CardContent>
    </Card>
</template>`,p=t({__name:`card`,setup(t){let p=a(`md`),m=a(`no`);return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`tall`},{default:r(()=>[e(d,{size:p.value,selected:m.value===`yes`,"onUpdate:selected":a[0]||=e=>m.value=e?`yes`:`no`},null,8,[`size`,`selected`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:p.value,"onUpdate:modelValue":a[1]||=e=>p.value=e,label:`Density`,options:[{value:`md`,label:`Comfortable`},{value:`sm`,label:`Compact`}]},null,8,[`modelValue`]),e(u,{modelValue:m.value,"onUpdate:modelValue":a[2]||=e=>m.value=e,label:`Selected`,options:[{value:`no`,label:`No`},{value:`yes`,label:`Yes`}]},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};