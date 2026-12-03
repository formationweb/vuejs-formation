import { createRouter, createWebHistory } from "vue-router";
import Users from "./components/Users.vue";
import Login from "./pages/Login.vue";
import Main from "./layouts/Main.vue";
import { useAuthStore } from "./stores/auth.ts";

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: Main,
            name: 'home',
            meta: {
                requiredAuth: true
            }
        },
        {
            path: '/login',
            component: Login,
            name: 'loginPage'
        }
    ]
})

router.beforeEach((to, from) => {
    const authStore = useAuthStore()
    
    if (to.meta.requiredAuth && !authStore.isConnected) {
        return { name: 'loginPage' }
    }
})