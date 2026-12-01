<template>
    <label>Opacité</label>
    <input type="range" min="0" max="1" 
    step="0.01" v-model="alpha" />
    <div :style="{ backgroundColor: color, opacity: alpha }"></div>
</template>

<script setup lang="ts">
import { ref, watch, watchEffect } from 'vue';

const props = defineProps<{
    color: string
    opacity: number
}>()

const emits = defineEmits<{
    change: [number]
}>()

const alpha = ref(props.opacity)

watchEffect(() => {
    emits('change', alpha.value)
})

watchEffect(() => {
    alpha.value = props.opacity
})

// watch(alpha, (value) => {
//     emits('change', value)
// })
</script>

<style scoped>
div {
    width: 100px;
    height: 100px;
}
</style>