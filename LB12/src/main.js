import { createApp } from 'vue'
import { createPinia } from 'pinia' // Импорт менеджера состояния
import App from './App.vue'
import router from './router'

const pinia = createPinia()
const app = createApp(App)

// [ЗАЩИТА]: Зачем app.use(pinia) и app.use(router) перед mount?
// Ответ: Мы подключаем Pinia и Vue Router как плагины к приложению.
// Это обязательно сделать до app.mount(), иначе компоненты не получат доступ к хранилищу и маршрутизации.
app.use(pinia)
app.use(router)
app.mount('#app')