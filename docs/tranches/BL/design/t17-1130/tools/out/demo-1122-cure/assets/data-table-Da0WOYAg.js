import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-DV1ovFQy.js";import{t as c}from"./StoryPage-C0VXGE_o.js";import{n as l,t as u}from"./StoryVariantRow-D94EqKfw.js";import{t as d}from"./data-table.stage-DGdE0bFo.js";var f=`<DataTable
    v-model:selected-row-id="selected"
    :columns="[
        { key: 'title', label: 'Title', sortable: true },
        { key: 'year', label: 'Year', sortable: true, align: 'right' },
    ]"
    :rows="books"
    :sort="sort"
    :status="loading ? 'loading' : 'ready'"
    selectable
    @update:sort="sort = $event"
>
</DataTable>`,p=t({__name:`data-table`,setup(t){let p=a(`loaded`),m=[{value:`loaded`,label:`Loaded`},{value:`loading`,label:`Loading`},{value:`empty`,label:`Empty`},{value:`error`,label:`Error`}];return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`tall`},{default:r(()=>[e(d,{state:p.value},null,8,[`state`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`State`,options:m},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};