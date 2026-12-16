import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{t as o}from"./popover.stage-C9acZ-ZP.js";import{n as s,t as c}from"./StoryCode-Cbp4tAb0.js";import{t as l}from"./StoryPage-FuGW52ha.js";import{n as u,t as d}from"./StoryVariantRow-B8E3btPM.js";var f=`<Popover>
    <PopoverTrigger as-child>
        <Button>Dimensions</Button>
    </PopoverTrigger>
    <PopoverContent class="w-72">
        <Label for="w">Width</Label>
        <Input id="w" model-value="8" />
    </PopoverContent>
</Popover>

<Popover trigger="hover">…</Popover>`,p=t({__name:`popover`,setup(t){let p=a(`press`),m=[{value:`press`,label:`Press`},{value:`hover`,label:`Hover`},{value:`card`,label:`Hover card`}];return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(s,{size:`tall`},{default:r(()=>[e(o,{mode:p.value,"open-on-load":``},null,8,[`mode`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Opens on`,options:m},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(c,{code:f})]),_:1}))}});export{p as default};