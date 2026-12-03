import { inject, type Ref } from "vue";
import type { User } from "../core/interfaces/user";
import { USER_SERVICE_TOKEN } from "../tokens";
import type { UserPayload, UserService } from "../core/services/user";
import { ref } from "vue";
import { useUserStore } from "../stores/user";

export function useUserManage() {
    const userService = inject<UserService>(USER_SERVICE_TOKEN)
    const loadingUserCreate = ref(false)
    const userStore = useUserStore()

    async function deleteUser(id: number) {
        await userService?.delete(id)
        userStore.removeUser(id)
    }

    async function createUser(payload: UserPayload) {
        loadingUserCreate.value = true
        const user = await userService?.create(payload)
        if (user) {
            userStore.addUser(user)
        }
        loadingUserCreate.value = false
    }

    async function getUser(id: number) {
        const user = await userService?.get(id)
        if (user) {
            userStore.setCurrentUser(user)
        }
    }

    async function updateUser(id: number, payload: UserPayload) {
        const user = await userService?.update(id, payload)
        if (user) {
            userStore.setCurrentUser(user)
        }
    }

    return {
        deleteUser,
        createUser,
        updateUser,
        getUser,
        loadingUserCreate
    }
}