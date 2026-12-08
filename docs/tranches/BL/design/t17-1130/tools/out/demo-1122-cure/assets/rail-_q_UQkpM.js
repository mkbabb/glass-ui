import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-DV1ovFQy.js";import{t as c}from"./rail.stage-BZblU8d_.js";import{t as l}from"./StoryPage-C0VXGE_o.js";import{n as u,t as d}from"./StoryVariantRow-D94EqKfw.js";var f=`<GlassDock orientation="vertical" collapse="closed" aria-label="Sections">
    <template #persistent><Crest /></template>
    <DockControl
        v-for="s in sections"
        :key="s.id"
        :active="s.id === section"
        :aria-label="s.label"
        @click="section = s.id"
    >
        <component :is="s.icon" />
    </DockControl>
    <template #persistent-end>
        <DarkModeToggle size="dock" />
    </template>
</GlassDock>`,p=t({__name:`rail`,setup(t){let p=a(`folds`);return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(o,{size:`tall`,field:``},{default:r(()=>[e(c,{folds:p.value===`folds`},null,8,[`folds`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Posture`,options:[{value:`folds`,label:`Folds`},{value:`pinned`,label:`Pinned open`}]},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};