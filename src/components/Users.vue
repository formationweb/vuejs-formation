<template>
    <h1>Utilisateurs</h1>

    <Opacity :opacity="parentOpacity" color="black" @change="console.log" />

    <select v-model="extSelected">
        <option value="">Tous</option>
        <option v-for="ext in extensions" :key="ext">{{ ext }}</option>
    </select>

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

const { users, getAllUsers, loading } = useFetchUsers()
const { deleteUser } = useUserManage(users)
const { extensions, extSelected, usersFiltered } = useExtensionFilter(users)

const parentOpacity = ref(0.2)

 getAllUsers()

setTimeout(() => {
    parentOpacity.value = 0.7
}, 1000)
</script>