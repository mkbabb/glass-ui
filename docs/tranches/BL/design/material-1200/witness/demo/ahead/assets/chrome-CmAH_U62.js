import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-cWIcB0VE.js";import{t as c}from"./chrome.stage-CSDeItkf.js";import{t as l}from"./StoryPage-4Qw3Zfh1.js";import{n as u,t as d}from"./StoryVariantRow-udr7Z94Y.js";var f=`<GlassDock ref="dock" collapse="closed" fit-content>
    <template #collapsed><Hexagon /></template>
    <DropdownMenu
        @update:open="(o) => (o ? dock.keepOpen() : dock.release())"
    >
        <DockTrigger for="dropdown">File</DockTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem>Export</DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
    <DarkModeToggle size="dock" />
</GlassDock>`,p=t({__name:`chrome`,setup(t){let p=a(`open`),m=a(`app`);return(t,a)=>(n(),i(l,null,{stage:r(()=>[e(o,{size:`tall`,field:``},{default:r(()=>[e(c,{"starts-open":p.value===`open`,face:m.value},null,8,[`starts-open`,`face`])]),_:1})]),variants:r(()=>[e(u,null,{default:r(()=>[e(d,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`On load`,options:[{value:`open`,label:`Open`},{value:`closed`,label:`Folded`}]},null,8,[`modelValue`]),e(d,{modelValue:m.value,"onUpdate:modelValue":a[1]||=e=>m.value=e,label:`Face`,options:[{value:`app`,label:`App`},{value:`page`,label:`Page`}]},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};