<template>
    <h1 id="login-title">Login</h1>

    <div v-show="!meta.valid">
        Formulaire invalide
        <div v-for="(value, key) in errors" v-show="value">
            {{ value }}
        </div>
    </div>

    <form @submit.prevent="login">
        <label for="email">Email</label>
        <input type="text" id="email" v-model="email" v-bind="emailAttrs" required>

        <label for="password">Mot de passe</label>
        <input type="password" id="password" v-model="password" v-bind="passwordAttrs">

        <button>Se connecter</button>
    </form>
</template>

<script setup lang="ts">
import { useForm } from 'vee-validate';
import { object, string } from 'yup';

function domainValidator(domainName: string) {
    return (value: string) => {
        return !value.endsWith(domainName)
    }
}

const { handleSubmit, defineField, meta, errors } = useForm({
    validationSchema: object({
        email: string().required('Email obligatoire').min(5).email()
            .test('domain', 'Domain interdit', domainValidator('gmail.com')),
        password: string().required()
    })
})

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