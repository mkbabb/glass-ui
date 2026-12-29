import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{t as o}from"./command.stage-DA4w8wBx.js";import{n as s,t as c}from"./StoryCode-UyrP_1rV.js";import{t as l}from"./StoryPage-CHeUZ6wa.js";import{n as u,t as d}from"./StoryVariantRow-D1DMXeVr.js";var f=`<Command class="glass-floating">
    <CommandInput v-model="query" placeholder="Type a command" />
    <CommandList>
        <CommandEmpty>No commands match.</CommandEmpty>
        <CommandItem value="new" text-value="New file" @select="run">
            New file
            <CommandShortcut>⌘N</CommandShortcut>
        </CommandItem>
    </CommandList>
</Command>`,p=t({__name:`command`,setup(t){let p=a(`inline`),m=[{value:`inline`,label:`Inline`},{value:`dialog`,label:`In a dialog`}];return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(s,{size:`tall`},{default:r(()=>[e(o,{mode:p.value},null,8,[`mode`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Shown`,options:m},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(c,{code:f})]),_:1}))}});export{p as default};