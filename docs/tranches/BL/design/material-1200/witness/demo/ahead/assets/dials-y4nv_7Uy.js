import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-B6VBEKlI.js";import{t as s}from"./StoryPage-C5_0_5Gn.js";import{t as c}from"./dials.stage-DSeQUKf0.js";var l=`<GlassDock :collapse="false" fit-content aria-label="Filters">
    <span>Range</span>
    <SegmentedTabs v-model="range" :options="ranges" aria-label="Range" />
    <DockSeparator />
    <span>Scale</span>
    <SegmentedTabs v-model="scale" :options="scales" aria-label="Scale" />
    <DockSeparator />
    <DockControl aria-label="Previous year" @click="year--"><ChevronLeft /></DockControl>
    <span>{{ year }}</span>
    <DockControl aria-label="Next year" @click="year++"><ChevronRight /></DockControl>
</GlassDock>`,u=t({__name:`dials`,setup(t){return(t,u)=>(n(),i(s,null,{stage:r(()=>[e(a,{size:`tall`,field:``},{default:r(()=>[e(c)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};