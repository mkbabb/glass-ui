<script setup lang="ts">
import { Button } from "@mkbabb/glass-ui/button";
import { Card } from "@mkbabb/glass-ui/card";
</script>
<template><div style="display:grid;gap:20px;justify-items:start">
  <button class="focus-ring" data-p="ring">Ring</button>
  <button class="focus-ring" data-p="own" style="--focus-ring-offset: 5px">Own offset</button>
  <Button data-p="button">Button</Button>
  <Card data-p="card" style="inline-size:240px;padding:16px">Card</Card>
  <div data-p="glasscard" class="glass-card" style="inline-size:240px;padding:16px">Card</div>
</div></template>
