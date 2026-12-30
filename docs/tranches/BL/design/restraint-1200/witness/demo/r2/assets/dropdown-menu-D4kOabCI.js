import{D as e,On as t,k as n,mt as r,qt as i,v as a,vn as o}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{t as s}from"./ConfigProvider-dXyOAO4C.js";import{t as c}from"./dropdown-menu.stage-DUMftl06.js";import{n as l,t as u}from"./StoryCode-CA0hrzR5.js";import{t as d}from"./StoryPage-DYqfV5OQ.js";import{n as f,t as p}from"./StoryVariantRow-D6zQuHOf.js";var m=`<DropdownMenu>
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
</ContextMenu>`,h=n({__name:`dropdown-menu`,setup(n){let h=o(`dropdown`),g=[{value:`dropdown`,label:`Dropdown`},{value:`context`,label:`Context`}];return(n,o)=>(r(),a(d,null,{stage:i(()=>[e(l,{size:`tall`},{default:i(()=>[e(t(s),{"teleport-to":`#demo-main`},{default:i(()=>[e(c,{mode:h.value,"open-on-load":``},null,8,[`mode`])]),_:1})]),_:1})]),variants:i(()=>[e(f,null,{default:i(()=>[e(p,{modelValue:h.value,"onUpdate:modelValue":o[0]||=e=>h.value=e,label:`Opens by`,options:g},null,8,[`modelValue`])]),_:1})]),code:i(()=>[e(u,{code:m})]),_:1}))}});export{h as default};