<template>
  <Navbar :userName="name" @onSearch="listenSearch" />
  <Users />
  <h1>{{ title }}</h1>
  <button v-on:click="changeTitle">Changer titre</button>
</template>

<script lang="ts">
import Navbar from './components/Navbar.vue';
import Users from './components/Users.vue';

export default {
  data() {
    return {
      title: 'Mon App',
      name: 'ben'
    }
  },
  methods: {
    changeTitle() {
      this.title = 'Nouveau titre'
    },
    listenSearch(userName: string) {
      console.log(userName)
    }
  },
  components: {
    Navbar,
    Users
  }
}
</script>