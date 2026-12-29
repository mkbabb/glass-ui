import{D as e,k as t,mt as n,qt as r,v as i}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{n as a,t as o}from"./StoryCode-D8uHN3oU.js";import{t as s}from"./auth-shell.stage-tj5FCnEG.js";import{t as c}from"./StoryPage-DppE30nk.js";var l=`<form @submit.prevent="signIn">
    <LabeledInput v-model="email" label="Email" type="email" autocomplete="email" />
    <LabeledInput
        v-model="password"
        label="Password"
        type="password"
        autocomplete="current-password"
    />
    <Button type="submit" emphasis="primary">Sign in</Button>
</form>`,u=t({__name:`auth-shell`,setup(t){return(t,u)=>(n(),i(c,null,{stage:r(()=>[e(a,{size:`tall`},{default:r(()=>[e(s)]),_:1})]),code:r(()=>[e(o,{code:l})]),_:1}))}});export{u as default};