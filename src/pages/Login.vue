<template>
    <h1 id="login-title">Login</h1>

    <!-- <div v-if="formInvalid && submitting">
        Formulaire invalide
    </div> -->

    <form @submit.prevent="submit(login)" novalidate ref="form">
        <label for="email">Email</label>
        <input type="text" name="email" id="email" required>

        <label for="password">Mot de passe</label>
        <input type="password" name="password" id="password">

        <button>Se connecter</button>
        <button @click="reset">Reset</button>
    </form>
</template>

<script setup lang="ts">
import { useForm } from '../composables/useForm';

// import { computed, reactive, ref } from 'vue';

// const form = reactive({
//     email: '',
//     password: ''
// })

// const submitting = ref(false)

// const formInvalid = computed(() => {
//     return form.email == '' || form.password == '' 
// })

// const passwordLength = computed(() => {
//     return form.password.length;
//   });

// function login() {
//     submitting.value = true
//     console.log({ ...form })
// }

const { submit, reset } = useForm()

function login(values: Record<string, any>) {
    console.log(values)
}
</script>


<style scoped>
input {
    border: 1px solid black;
}
</style>