import { defineStore } from "pinia";
import { ref } from "vue";
import type { User } from "../core/interfaces/user";

export const useUserStore = defineStore('user', () => {
    const users = ref<User[]>([]);

    function setUsers(data: User[]) {
        users.value = data
    }

    return {
        users,
        setUsers
    }
})