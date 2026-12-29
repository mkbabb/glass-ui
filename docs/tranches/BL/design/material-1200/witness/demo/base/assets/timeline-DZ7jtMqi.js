import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-D8uHN3oU.js";import{t as c}from"./StoryPage-DppE30nk.js";import{n as l,t as u}from"./StoryVariantRow-D1DMXeVr.js";import{t as d}from"./timeline.stage-DDwmSu4H.js";var f=`<Timeline
    label="Release"
    current="build"
    :segments="[
        { key: 'design', label: 'Design', at: 0.4, state: 'completed' },
        { key: 'build', label: 'Build', at: 0.7, state: 'active', progress: 0.45 },
        { key: 'launch', label: 'Launch', at: 1 },
    ]"
/>`,p=t({__name:`timeline`,setup(t){let p=a(`running`),m=[{value:`running`,label:`Running`},{value:`indeterminate`,label:`Indeterminate`}];return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`tall`},{default:r(()=>[e(d,{mode:p.value},null,8,[`mode`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Progress`,options:m},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};