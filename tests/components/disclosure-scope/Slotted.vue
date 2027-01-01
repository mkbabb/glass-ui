<template>
    <div class="slotted"><slot /></div>
</template>

<style scoped>
.slotted :slotted(.held) {
    padding: 1px;
}
</style>
