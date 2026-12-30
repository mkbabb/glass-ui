import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-TSh7cGj4.js";import{t as s}from"./sortable-list.stage-Cja5mW7p.js";import{t as c}from"./StoryPage-DDPJV8YR.js";var l=`<SortableList
    :items="tasks"
    :get-id="(t) => t.id"
    :get-label="(t) => t.label"
    @reorder="tasks = $event"
>
    <SortableItem v-for="t in tasks" :key="t.id" :id="t.id">
        <SortableHandle />
        {{ t.label }}
    </SortableItem>
</SortableList>`,u=t({__name:`sortable-list`,setup(t){return(t,u)=>(n(),i(c,null,{stage:r(()=>[e(a,{size:`tall`},{default:r(()=>[e(s)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};