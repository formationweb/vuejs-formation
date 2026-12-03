import { defineStore } from "pinia";
import { ref } from "vue";
import type { User } from "../core/interfaces/user";

export const useUserStore = defineStore('user', () => {
    const users = ref<User[]>([]);

    function setUsers(data: User[]) {
        users.value = data
    }

    function addUser(user: User) {
        users.value = [...users.value, user]
    }

    function removeUser(id: number) {
         users.value = users.value.filter(user => user.id != id)
    }

    return {
        users,
        setUsers,
        addUser,
        removeUser
    }
})