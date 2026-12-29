import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-B6VBEKlI.js";import{t as c}from"./figure-tools.stage-DClar-xj.js";import{t as l}from"./StoryPage-C5_0_5Gn.js";import{n as u,t as d}from"./StoryVariantRow-Bxswst8r.js";var f=`<GlassDock
    collapse="closed"
    expand-on="press"
    fit-content
    collapsed-label="Tools for Revenue"
>
    <template #collapsed><MoreHorizontal /></template>
    <DockControl aria-label="Download"><Download /></DockControl>
    <DockControl aria-label="Enlarge"><Maximize2 /></DockControl>
    <template #persistent-end>
        <DockControl aria-label="Table view" :active="table"><Table2 /></DockControl>
    </template>
</GlassDock>`,p=t({__name:`figure-tools`,setup(t){let p=a(`handle`);return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(o,{size:`tall`,field:``},{default:r(()=>[e(c,{face:p.value},null,8,[`face`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Folded face`,options:[{value:`handle`,label:`Handle`},{value:`words`,label:`Words`}]},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};