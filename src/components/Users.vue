<template>
    <h1>Utilisateurs</h1>

    <Opacity :opacity="parentOpacity" color="black" @change="console.log" />

    <select v-model="extSelected">
        <option value="">Tous</option>
        <option v-for="ext in extensions" :key="ext">{{ ext }}</option>
    </select>

    <form @submit.prevent="createUserSubmit">
        <label for="email">Email</label>
        <input type="text" id="email" v-model="email" v-bind="emailAttrs" required>

        <label for="name">Nom</label>
        <input type="text" id="name" v-model="name" v-bind="nameAttrs">

        <button :disabled="loadingUserCreate" id="btn-create">
            {{ loadingUserCreate ? 'Chargement' : 'Créer utilisateur' }}
        </button>
    </form>

    <Loader :loading="loading">
        <UserCard v-for="u in usersFiltered" :user="u" :key="u.id" @onDelete="deleteUser">
            <template #header>
                <header>entête</header>
            </template>
            <template #default>
                    contenu
            </template>
            <template #footer="{ active, name }">
                <footer>L'utilisateur {{ name }} est {{ active }}</footer>
            </template>
        </UserCard>

        <!-- <PaginatedTable :headers="[
            {
                text: 'Nom',
                value: 'name'
            },
            {
                text: 'Email',
                value: 'email'
            }
        ]" :items="users" :items-per-page="5">
        </PaginatedTable> -->
    </Loader>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { User } from '../core/interfaces/user.ts';
import UserCard from './UserCard.vue';
import Loader from '../atomics/Loader.vue';
import Opacity from '../atomics/Opacity.vue';
import { useExtensionFilter } from '../composables/useExtensionFilter.ts';
import { PaginatedTable } from '@cnamts/synapse';
import { useFetchUsers } from '../composables/useFetchUsers.ts';
import { useUserManage } from '../composables/useUserManage.ts';
import { useForm } from 'vee-validate';
import { object, string } from 'yup';
import type { UserPayload } from '../core/services/user.ts';
import { useUserStore } from '../stores/user.ts';
import { storeToRefs } from 'pinia';

const userStore = useUserStore()
const { users } = storeToRefs(userStore) 
const { getAllUsers, loading } = useFetchUsers()
const { deleteUser, createUser, loadingUserCreate } = useUserManage()
const { extensions, extSelected, usersFiltered } = useExtensionFilter(users)

const parentOpacity = ref(0.2)

 getAllUsers()


const { handleSubmit, defineField, meta, resetForm } = useForm({
    validationSchema: object({
        email: string().required('Email obligatoire'),
        name: string().required()
    })
})

const createUserSubmit = handleSubmit(async (values) => {
    await createUser(values as UserPayload)
    resetForm()
})

const [email, emailAttrs] = defineField('email')
const [name, nameAttrs] = defineField('name')
</script>