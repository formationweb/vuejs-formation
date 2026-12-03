import '@cnamts/synapse/synapse.css'
import '@picocss/pico/css/pico.min.css'
import 'vuetify/styles'
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router.ts'
import { createVuetify } from 'vuetify'
import { createVuetifyOptions } from '@cnamts/synapse/vuetifyOptions'
import { UserService } from './core/services/user.ts'
import { AUTH_SERVICE_TOKEN, USER_SERVICE_TOKEN } from './tokens.ts'
import { createPinia } from 'pinia'
import { AuthService } from './core/services/auth.ts'
import './interceptor.ts'

const app = createApp(App)

app.use(router)
app.use(createPinia())
app.use(createVuetify(createVuetifyOptions()))

app.provide(USER_SERVICE_TOKEN, new UserService())
app.provide(AUTH_SERVICE_TOKEN, new AuthService())

app.mount('#app')
