import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-B6VBEKlI.js";import{t as s}from"./StoryPage-C5_0_5Gn.js";import{t as c}from"./deck.stage-CRo6Yguq.js";var l=`<script setup lang="ts">
import { DeckSlide, DeckStage, useDeck, useDeckKeyboard } from "@mkbabb/glass-ui/deck";

const slides = [{ id: "one", title: "One" }, { id: "two", title: "Two" }];
const deck = useDeck(slides.length, { label: (i) => slides[i].title });
useDeckKeyboard(deck);
<\/script>

<template>
    <DeckStage :deck="deck" aria-label="Slides">
        <DeckSlide v-for="(s, i) in slides" :key="s.id" :index="i" :entry="s">
            <h2>{{ s.title }}</h2>
        </DeckSlide>
    </DeckStage>
</template>`,u=t({__name:`deck`,setup(t){return(t,u)=>(n(),i(s,null,{stage:r(()=>[e(a,{size:`tall`},{default:r(()=>[e(c)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};