<template>
    <h1>Navbar</h1>
    <input type="text" v-model="localUserName">
    <button @click="search" v-if="localUserName != ''">Rechercher</button>
    <div v-else>Vide</div>

    <ul>
        <li v-for="(name, index) in namesFiltered" :key="name">
            {{ index }} - {{ name }}
        </li>
    </ul>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

// defineProps({
//     userName: {
//         type: String,
//         required: true
//     }
// }) // écriture JS

const props = defineProps<{
    userName: string
}>() // écriture JS/TS

const emits = defineEmits<{
    onSearch: [string]
}>()

const names = ref(['ana', 'ben', 'jim'])
const localUserName = ref(props.userName)
const namesFiltered = computed(() => {
    return names.value.filter(name => name.includes(localUserName.value))
})

function search() {
    emits('onSearch', localUserName.value)
}
</script>