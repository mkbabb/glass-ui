import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-DV1ovFQy.js";import{t as s}from"./StoryPage-C0VXGE_o.js";import{t as c}from"./infinite-scroll.stage-VKkggfmO.js";var l=`<InfiniteScroll
    class="max-h-96 overflow-y-auto"
    :has-more="hasMore"
    :is-loading="loading"
    @load-more="loadMore"
>
    <FeedRow v-for="entry in entries" :key="entry.id" :entry="entry" />
    <template #end>That is everything.</template>
</InfiniteScroll>`,u=t({__name:`infinite-scroll`,setup(t){return(t,u)=>(n(),i(s,null,{stage:r(()=>[e(a,{size:`tall`},{default:r(()=>[e(c)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};