<template>
    <h1 id="login-title">Login</h1>

    <div v-if="formInvalid && submitting">
        Formulaire invalide
    </div>

    <form @submit.prevent="login" novalidate>
        <label for="email">Email</label>
        <input type="text" name="email" id="email" v-model="form.email" required>

        <label for="password">Mot de passe</label>
        <input type="password" name="password" id="password" v-model="form.password">

        <button>Se connecter</button>
    </form>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';

const form = reactive({
    email: '',
    password: ''
})

const submitting = ref(false)

const formInvalid = computed(() => {
    return form.email == '' || form.password == '' 
})

const passwordLength = computed(() => {
    return form.password.length;
  });

function login() {
    submitting.value = true
    console.log({ ...form })
}
</script>


<style scoped>
input {
    border: 1px solid black;
}
</style>