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
import { inject } from 'vue';
import { object, string } from 'yup';
import { AUTH_SERVICE_TOKEN, USER_SERVICE_TOKEN } from '../tokens';
import { UserService } from '../core/services/user';
import { useAuthStore } from '../stores/auth';
import type { AuthService, LoginPayload } from '../core/services/auth';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vuetify/lib/composables/router.mjs';

function domainValidator(domainName: string) {
    return (value: string) => {
        return !value.endsWith(domainName)
    }
}

const { handleSubmit, defineField, meta, errors, setValues } = useForm({
    validationSchema: object({
        email: string().required('Email obligatoire').min(5).email()
            .test('domain', 'Domain interdit', domainValidator('gmail.com')),
        password: string().required()
    })
})

setValues({
    email: 'dodzzd@aa.net',
    password: 'dzdz'
})

const authService = inject<AuthService>(AUTH_SERVICE_TOKEN)
const authStore = useAuthStore()
const { token } = storeToRefs(authStore)
const router = useRouter()

const login = handleSubmit(async (values) => {
    const res = await authService?.login(values as LoginPayload)
    if (res) authStore.setToken(res.token)
    router?.push({ name: 'home' })
})

const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')
</script>