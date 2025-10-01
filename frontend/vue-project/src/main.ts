import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// PrimeVue
// import 'primevue/resources/themes/lara-light-blue/theme.css'  // Thème clair moderne
// import 'primevue/resources/primevue.min.css'
// import 'primeicons/primeicons.css'
import PrimeVue from 'primevue/config'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(PrimeVue)

app.mount('#app')
