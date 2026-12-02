import { inject, reactive, ref } from "vue";
import type { User } from "../core/interfaces/user";
import type { UserService } from "../core/services/user";
import { USER_SERVICE_TOKEN } from "../tokens";

export function useFetchUsers() {
  const users = ref<User[]>([]);
  const loading = ref(false);
  const error = ref<null | ''>(null)
  const userService = inject<UserService>(USER_SERVICE_TOKEN)

  async function getAllUsers() {
    try {
      loading.value = true;
      users.value = await userService?.getAll() ?? []
    } catch (err: any) {
      error.value = err.message
    } finally {
      loading.value = false;
    }
  }

  return {
    users,
    error,
    loading,
    getAllUsers,
  };
}
