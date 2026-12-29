import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{t as a}from"./atoms.stage-DcSjWD80.js";import{n as o,t as s}from"./StoryCode-yZFflabX.js";import{t as c}from"./StoryPage-DVcsFhNA.js";var l=`<script setup lang="ts">
import { Avatar, AvatarFallback } from "@mkbabb/glass-ui";
import { StatusDot } from "@mkbabb/glass-ui/status-dot";
<\/script>

<template>
    <Avatar label="Grace Hopper">
        <AvatarFallback>GH</AvatarFallback>
        <template #status>
            <StatusDot state="online" label="Online" />
        </template>
    </Avatar>
</template>`,u=t({__name:`atoms`,setup(t){return(t,u)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`fit`},{default:r(()=>[e(a)]),_:1})]),code:r(()=>[e(s,{code:l})]),_:1}))}});export{u as default};