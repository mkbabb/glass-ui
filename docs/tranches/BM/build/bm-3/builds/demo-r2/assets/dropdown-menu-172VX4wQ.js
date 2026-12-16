import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{t as o}from"./dropdown-menu.stage-D7DIyx1C.js";import{n as s,t as c}from"./StoryCode-u3CAjjKK.js";import{t as l}from"./StoryPage-C3CPVlcG.js";import{n as u,t as d}from"./StoryVariantRow-BIm7mpms.js";var f=`<DropdownMenu>
    <DropdownMenuTrigger as-child>
        <Button>Options</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem class="text-destructive">Delete</DropdownMenuItem>
    </DropdownMenuContent>
</DropdownMenu>

<ContextMenu>
    <DropdownMenuTrigger as-child><div class="canvas" /></DropdownMenuTrigger>
    <DropdownMenuContent>…</DropdownMenuContent>
</ContextMenu>`,p=t({__name:`dropdown-menu`,setup(t){let p=a(`dropdown`),m=[{value:`dropdown`,label:`Dropdown`},{value:`context`,label:`Context`}];return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(s,{size:`tall`},{default:r(()=>[e(o,{mode:p.value,"open-on-load":``},null,8,[`mode`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Opens by`,options:m},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(c,{code:f})]),_:1}))}});export{p as default};