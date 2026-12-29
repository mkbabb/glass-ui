import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-B6VBEKlI.js";import{t as s}from"./StoryPage-C5_0_5Gn.js";import{t as c}from"./carousel.stage-xHptVnag.js";var l=`<script setup lang="ts">
import { ref } from "vue";
import { Carousel, CarouselContent, CarouselItem } from "@mkbabb/glass-ui/carousel";
import { PagerDots } from "@mkbabb/glass-ui/pager-dots";
const active = ref(0);
<\/script>

<template>
    <Carousel v-model:active="active" aria-label="Photos">
        <CarouselContent>
            <CarouselItem v-for="(p, i) in photos" :key="p.id" :index="i">…</CarouselItem>
        </CarouselContent>
        <PagerDots v-model:active="active" :count="photos.length" aria-label="Photos" />
    </Carousel>
</template>`,u=t({__name:`carousel`,setup(t){return(t,u)=>(n(),i(s,null,{stage:r(()=>[e(a,{size:`tall`},{default:r(()=>[e(c)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};