import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { LoginPayload } from "../core/services/auth";

const KEY_TOKEN = 'vuejs'

export const useAuthStore = defineStore('auth', () => {
    const token = ref<null | string>(localStorage.getItem(KEY_TOKEN)) // state

    const isConnected = computed(() => !!token.value) // getter

    function setToken(str: string) { // action
        token.value = str // mutate
        localStorage.setItem(KEY_TOKEN, token.value)
    }

    return {
        token,
        setToken,
        isConnected
    }
})