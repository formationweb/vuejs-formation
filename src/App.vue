<template>
  <!-- <Navbar :userName="name" @onSearch="listenSearch" />
  <Users />
  
   -->
  <Navbar :userName="name" @onSearch="listenSearch" />
  <Users />
  <h1>{{ title }}</h1>
  <button @click="changeTitle">Changer titre</button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Users from './components/Users.vue';
import Navbar from './components/Navbar.vue';

const title = ref('Mon App')
const name = ref('ben')

function changeTitle() {
  title.value = 'Nouveau titre'
}

function listenSearch(userName: string) {
  console.log(userName)
}
</script>