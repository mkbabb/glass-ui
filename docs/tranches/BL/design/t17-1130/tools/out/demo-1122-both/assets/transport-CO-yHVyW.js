import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-CNY2KcFJ.js";import{t as s}from"./StoryPage-DX-B3Bhp.js";import{t as c}from"./transport.stage-BoBbEhTU.js";var l=`<GlassDock collapse="closed" fit-content>
    <template #persistent>
        <DockControl :aria-label="playing ? 'Pause' : 'Play'" @click="playing = !playing">
            <Pause v-if="playing" /><Play v-else />
        </DockControl>
    </template>
    <template #collapsed>
        <Progress :model-value="time" :max="length" size="sm" />
    </template>
    <DockControl aria-label="Reset" @click="time = 0"><RotateCcw /></DockControl>
    <span>{{ clock }}</span>
</GlassDock>`,u=t({__name:`transport`,setup(t){return(t,u)=>(n(),i(s,null,{stage:r(()=>[e(a,{size:`tall`,field:``},{default:r(()=>[e(c)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};