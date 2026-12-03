<template>
    <h1>{{ userModifying.name }}</h1>

     <form @submit.prevent="editUserSubmit">
        <label for="email">Email</label>
        <input type="text" id="email" v-model="email" v-bind="emailAttrs" required>

        <label for="name">Nom</label>
        <input type="text" id="name" v-model="name" v-bind="nameAttrs">

        <button>Modifier utilisateur</button>
    </form>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useUserManage } from '../composables/useUserManage';
import { useUserStore } from '../stores/user';
import { storeToRefs } from 'pinia';
import { useForm } from 'vee-validate';
import { watchEffect } from 'vue';
import type { UserPayload } from '../core/services/user';

const { params } = useRoute()
const { getUser, updateUser } = useUserManage()
const userStore = useUserStore()
const { userModifying } = storeToRefs(userStore)
const userId = params.id !== undefined ? +params.id : null

async function run() {
    if (userId) await getUser(userId)
}

run()

const { handleSubmit, defineField, setValues } = useForm()

const editUserSubmit = handleSubmit(async (values) => {
    await updateUser(userModifying.value.id, values as UserPayload)
})

const [email, emailAttrs] = defineField('email')
const [name, nameAttrs] = defineField('name')

watchEffect(() => {
    setValues(userModifying.value)
})
</script>