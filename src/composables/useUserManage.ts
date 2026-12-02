import { inject, type Ref } from "vue";
import type { User } from "../core/interfaces/user";
import { USER_SERVICE_TOKEN } from "../tokens";
import type { UserPayload, UserService } from "../core/services/user";
import { ref } from "vue";

export function useUserManage(users: Ref<User[]>) {
    const userService = inject<UserService>(USER_SERVICE_TOKEN)
    const loadingUserCreate = ref(false)

    async function deleteUser(id: number) {
        await userService?.delete(id)
        users.value = users.value.filter(user => user.id != id)
    }

    async function createUser(payload: UserPayload) {
        loadingUserCreate.value = true
        const user = await userService?.create(payload)
        if (user) {
            users.value = [...users.value, user]
        }
        loadingUserCreate.value = false
    }

    return {
        deleteUser,
        createUser,
        loadingUserCreate
    }
}