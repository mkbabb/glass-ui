import{D as e,k as t,mt as n,qt as r,v as i,vn as a}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as o,t as s}from"./StoryCode-Cbp4tAb0.js";import{t as c}from"./StoryPage-FuGW52ha.js";import{n as l,t as u}from"./StoryVariantRow-B8E3btPM.js";import{t as d}from"./dialog.stage-WngErj0r.js";var f=`<Dialog>
    <DialogTrigger as-child>
        <Button tone="destructive">Delete project</Button>
    </DialogTrigger>
    <DialogContent dismiss="deliberate">
        <DialogHeader>
            <DialogTitle>Delete this project?</DialogTitle>
        </DialogHeader>
        <DialogFooter>
            <DialogClose as-child>
                <Button tone="destructive">Delete</Button>
            </DialogClose>
        </DialogFooter>
    </DialogContent>
</Dialog>`,p=t({__name:`dialog`,setup(t){let p=a(`free`),m=a(`default`),h=[{value:`free`,label:`Free`},{value:`deliberate`,label:`Deliberate`},{value:`locked`,label:`Locked`}],g=[{value:`subtle`,label:`Subtle`},{value:`default`,label:`Default`},{value:`strong`,label:`Strong`}];return(t,a)=>(n(),i(c,null,{stage:r(()=>[e(o,{size:`fit`},{default:r(()=>[e(d,{dismiss:p.value,scrim:m.value,"open-on-load":``},null,8,[`dismiss`,`scrim`])]),_:1})]),variants:r(()=>[e(l,null,{default:r(()=>[e(u,{modelValue:p.value,"onUpdate:modelValue":a[0]||=e=>p.value=e,label:`Dismissal`,options:h},null,8,[`modelValue`]),e(u,{modelValue:m.value,"onUpdate:modelValue":a[1]||=e=>m.value=e,label:`Scrim`,options:g},null,8,[`modelValue`])]),_:1})]),code:r(()=>[e(s,{code:f})]),_:1}))}});export{p as default};