import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-DV1ovFQy.js";import{t as c}from"./StoryPage-C0VXGE_o.js";import{n as l,t as u}from"./StoryVariantRow-D94EqKfw.js";import{t as d}from"./sheet.stage-DUC5tzIo.js";var f=`<Dialog>
    <DialogTrigger as-child>
        <Button>Edit details</Button>
    </DialogTrigger>
    <SheetContent side="bottom" :detents="[0.4, 0.7, 1]" v-model:detent="rung">
        <DialogHeader>
            <DialogTitle>Details</DialogTitle>
        </DialogHeader>
    </SheetContent>
</Dialog>`,p=t({__name:`sheet`,setup(t){let p=a(`right`),m=a(`off`),h=[{value:`top`,label:`Top`},{value:`right`,label:`Right`},{value:`bottom`,label:`Bottom`},{value:`left`,label:`Left`}],g=[{value:`off`,label:`Off`},{value:`on`,label:`On`}];return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`fit`},{default:r(()=>[e(d,{side:p.value,detented:m.value===`on`,"open-on-load":``},null,8,[`side`,`detented`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Edge`,options:h},null,8,[`modelValue`]),e(u,{modelValue:m.value,"onUpdate:modelValue":a[1]||=e=>m.value=e,label:`Detents`,options:g},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};