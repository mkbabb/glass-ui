<script setup lang="ts">
import { ref } from "vue";
const dlg = ref<HTMLDialogElement>();
</script>
<template><div>
  <button popovertarget="pop" data-p="open">Open</button>
  <div id="pop" popover class="glass-top-layer glass-floating" style="padding:24px;inset:80px auto auto 80px;margin:0">Popover</div>
  <div style="position:absolute;transform:translate(200px,200px);inline-size:50px;block-size:50px;overflow:hidden"><div id="hosted" popover class="glass-top-layer glass-floating" style="padding:24px;inset:80px auto auto 80px;margin:0">Hosted</div></div>
  <button data-p="dialog" @click="dlg?.showModal()">Dialog</button>
  <dialog ref="dlg" id="dlg" class="glass-top-layer glass-floating" style="padding:24px">Dialog</dialog>
</div></template>
