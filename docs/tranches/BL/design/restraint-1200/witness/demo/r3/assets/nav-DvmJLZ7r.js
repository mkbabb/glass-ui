import{D as e,g as t,k as n,mt as r,qt as i,v as a,vn as o}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as s,t as c}from"./StoryCode-TSh7cGj4.js";import{t as l}from"./nav.stage-CUOSWF2H.js";import{t as u}from"./StoryPage-DDPJV8YR.js";import{n as d,t as f}from"./StoryVariantRow-D6zQuHOf.js";var p=`<GlassDock :collapse="false" fit-content aria-label="Site">
    <DockControl
        v-for="p in pages"
        :key="p.id"
        shape="tab"
        :aria-current="p.id === page ? 'page' : undefined"
        @click="page = p.id"
    >
        {{ p.label }}
    </DockControl>
    <template #persistent-end>
        <DockSeparator />
        <DarkModeToggle size="dock" />
    </template>
</GlassDock>`,m=n({__name:`nav`,setup(n){let m=o(`words`),h=t(()=>m.value===`icons`);return(t,n)=>(r(),a(u,null,{stage:i(()=>[e(s,{size:`tall`,field:``},{default:i(()=>[e(l,{icons:h.value},null,8,[`icons`])]),_:1})]),variants:i(()=>[e(d,null,{default:i(()=>[e(f,{modelValue:m.value,"onUpdate:modelValue":n[0]||=e=>m.value=e,label:`Tabs`,options:[{value:`words`,label:`Words`},{value:`icons`,label:`Icons and words`}]},null,8,[`modelValue`])]),_:1})]),code:i(()=>[e(c,{code:p})]),_:1}))}});export{m as default};