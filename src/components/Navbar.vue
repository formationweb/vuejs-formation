<template>
    <h1>Navbar</h1>
    <input type="text" v-model="localUserName">
    <button @click="search" v-if="localUserName != ''">Rechercher</button>
    <div v-else>Vide</div>

    <ul>
        <li v-for="(name, index) in names" :key="name">
            {{ index }} - {{ name }}
        </li>
    </ul>
</template>

<script lang="ts">
export default {
    props: {
        userName: {
            type: String,
            required: true
        }
    },
    emits: ['onSearch'],
    data() {
        return {
           localUserName: this.userName,
           names: ['ana', 'ben', 'jim']
        }
    },
    methods: {
        search() {
            this.$emit('onSearch', this.localUserName)
        }
    }
}
</script>