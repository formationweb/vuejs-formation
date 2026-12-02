<template>
    <h1 id="login-title">Login</h1>

    <form @submit.prevent="login">
        <label for="email">Email</label>
        <input type="text" id="email" v-model="email" v-bind="emailAttrs">

        <label for="password">Mot de passe</label>
        <input type="password" id="password" v-model="password" v-bind="passwordAttrs">

        <button>Se connecter</button>
    </form>
</template>

<script setup lang="ts">
import { useForm } from 'vee-validate';

const { handleSubmit, defineField } = useForm()

const login = handleSubmit((values) => {
    console.log(values)
})

const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')
</script>


<style scoped>
input {
    border: 1px solid black;
}
</style>