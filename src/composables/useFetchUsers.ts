import { ref } from "vue";
import type { User } from "../core/interfaces/user";

export function useFetchUsers() {
  const users = ref<User[]>([]);
  const loading = ref(false);
  const error = ref<null | ''>(null)

  async function getAllUsers() {
    try {
      loading.value = true;
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      users.value = await res.json();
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
