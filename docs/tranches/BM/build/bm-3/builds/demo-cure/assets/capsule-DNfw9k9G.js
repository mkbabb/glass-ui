import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-B96tLdIl.js";import{t as s}from"./capsule.stage-CJe6qGrM.js";import{t as c}from"./StoryPage-Djt1V_lp.js";var l=`<GlassDock collapse="open" fit-content aria-label="Cards, day and night, and the music">
    <DockControl
        v-for="c in cards"
        :key="c.id"
        :aria-label="c.label"
        :aria-current="c.id === card ? 'page' : undefined"
        @click="card = c.id"
    >
        <component :is="c.icon" />
    </DockControl>
    <template #collapsed>
        <component :is="current.icon" />
    </template>
    <template #capsule>
        <DarkModeToggle data-glass-dock-seat size="dock" />
        <DockControl aria-label="Music" :aria-pressed="playing" @click="playing = !playing">
            <Music />
        </DockControl>
    </template>
</GlassDock>`,u=t({__name:`capsule`,setup(t){return(t,u)=>(n(),i(c,null,{stage:r(()=>[e(a,{size:`tall`,field:``},{default:r(()=>[e(s)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};