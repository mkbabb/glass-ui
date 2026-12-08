import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-CNY2KcFJ.js";import{t as s}from"./canvas-tools.stage-C4EtBKjJ.js";import{t as c}from"./StoryPage-DX-B3Bhp.js";var l=`<GlassDock fit-content collapsed-label="Canvas tools">
    <template #collapsed>
        <PenTool />
        <StatusDot state="online" size="sm" label="Saved" />
    </template>
    <Tooltip v-for="t in tools" :key="t.id">
        <TooltipTrigger as-child>
            <DockControl :aria-label="t.label"><component :is="t.icon" /></DockControl>
        </TooltipTrigger>
        <TooltipContent>{{ t.label }}</TooltipContent>
    </Tooltip>
    <template #persistent-end>
        <DockControl aria-label="Draw" :active="drawing"><Pencil /></DockControl>
    </template>
</GlassDock>`,u=t({__name:`canvas-tools`,setup(t){return(t,u)=>(n(),i(c,null,{stage:r(()=>[e(a,{size:`tall`,field:``},{default:r(()=>[e(s)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};