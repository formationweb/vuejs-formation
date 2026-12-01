import '@cnamts/synapse/synapse.css'
import 'vuetify/styles'
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router.ts'
import { createVuetify } from 'vuetify'
import { createVuetifyOptions } from '@cnamts/synapse/vuetifyOptions'

const app = createApp(App)

app.use(router)
app.use(createVuetify(createVuetifyOptions()))

app.mount('#app')
