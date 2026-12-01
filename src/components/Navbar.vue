<template>
    <h1>Navbar</h1>
    <v-input type="text" v-model="localUserName"></v-input>
    <v-btn @click="search" v-if="localUserName != ''">Rechercher</v-btn>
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

    <!-- <RouterLink :to="{ name: 'loginPage' }" custom v-slot="router">
        <button @click="router.navigate">Se connecter</button>
    </RouterLink> -->

    <v-btn @click="router.push({ name: 'loginPage' })">Se connecter</v-btn>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSearch } from '../composables/useSearch';
import { useRouter } from 'vue-router';

// defineProps({
//     userName: {
//         type: String,
//         required: true
//     }
// }) // écriture JS

const router = useRouter()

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