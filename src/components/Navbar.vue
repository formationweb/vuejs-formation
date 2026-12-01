<template>
    <h1>Navbar</h1>
    <input type="text" v-model="localUserName">
    <button @click="search" v-if="localUserName != ''">Rechercher</button>
    <div v-else>Vide</div>

    <ul>
        <li v-for="(name, index) in namesFiltered" 
        :key="name" 
        :class="{ red: index % 2 == 0 }" class="bold">
            {{ index }} - {{ name }}
        </li>
    </ul>

    <div :style="{ color: 'red', fontWeight: 'bold' }">
        un texte
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSearch } from '../composables/useSearch';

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

const { localUserName, search, namesFiltered } = useSearch(props, emits)
</script>

<style scoped>
.red {
    color: red;
}

.bold {
    font-weight: bold;
}
</style>