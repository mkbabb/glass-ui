import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-Cbp4tAb0.js";import{t as c}from"./empty-states.stage-gNw1S8tm.js";import{t as l}from"./StoryPage-FuGW52ha.js";import{n as u,t as d}from"./StoryVariantRow-B8E3btPM.js";var f=`<Card>
    <CardContent class="flex flex-col items-center gap-3 text-center">
        <Inbox :size="36" aria-hidden="true" />
        <h2 class="text-heading">No projects yet</h2>
        <p>Projects you create will show up here.</p>
        <Button emphasis="secondary" size="sm">New project</Button>
    </CardContent>
</Card>`,p=t({__name:`empty-states`,setup(t){let p=a(`empty`),m=[{value:`empty`,label:`Empty`},{value:`loading`,label:`Loading`},{value:`error`,label:`Error`},{value:`no-results`,label:`No results`}];return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(o,{size:`tall`},{default:r(()=>[e(c,{state:p.value},null,8,[`state`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`State`,options:m},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};