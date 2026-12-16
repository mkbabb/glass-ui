import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-Cbp4tAb0.js";import{t as c}from"./corner-controls.stage-ufG_pp7X.js";import{t as l}from"./StoryPage-FuGW52ha.js";import{n as u,t as d}from"./StoryVariantRow-B8E3btPM.js";var f=`<GlassDock
    collapse="closed"
    expand-on="press"
    fit-content
    collapsed-label="Page controls"
>
    <template #collapsed><SlidersHorizontal /></template>
    <DockControl aria-label="Shuffle"><Shuffle /></DockControl>
    <DockControl aria-label="Undo"><Undo2 /></DockControl>
    <DockControl aria-label="Share"><Share2 /></DockControl>
</GlassDock>`,p=t({__name:`corner-controls`,setup(t){let p=a(`one`);return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(o,{size:`tall`,field:``},{default:r(()=>[e(c,{several:p.value===`several`},null,8,[`several`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Actions`,options:[{value:`one`,label:`One action`},{value:`several`,label:`Several`}]},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};