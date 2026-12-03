import { inject, reactive, ref } from "vue";
import type { User } from "../core/interfaces/user";
import type { UserService } from "../core/services/user";
import { USER_SERVICE_TOKEN } from "../tokens";
import { useUserStore } from "../stores/user";

export function useFetchUsers() {
  const userStore = useUserStore()
  const loading = ref(false);
  const error = ref<null | ''>(null)
  const userService = inject<UserService>(USER_SERVICE_TOKEN)

  async function getAllUsers() {
    try {
      loading.value = true;
      const users = await userService?.getAll() ?? []
      userStore.setUsers(users)
    } catch (err: any) {
      error.value = err.message
    } finally {
      loading.value = false;
    }
  }

  return {
    error,
    loading,
    getAllUsers,
  };
}
