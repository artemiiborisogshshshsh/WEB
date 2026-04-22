import { createApp } from 'vue'
import App from './App.vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import Home from './components/Home.vue'
import About from './components/About.vue'
import Contact from './components/Contact.vue'

// Объект routes сопоставляет URL-адрес с компонентом, который нужно отобразить.
// При переходе по пути '/' будет показан компонент Home, по '/about' - About и т.д.
const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
]

// createRouter создаёт экземпляр маршрутизатора.
// createMemoryHistory хранит историю переходов в памяти браузера, поэтому страница не перезагружается при клике на ссылки.
// Это ключевое отличие SPA от обычных сайтов - навигация происходит на клиенте без запросов к серверу.
const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

const app = createApp(App)
// app.use(router) регистрирует роутер как плагин Vue.
// Это обязательно вызвать до app.mount('#app'), иначе компоненты <RouterLink> и <RouterView> не распознаются и выдадут ошибку.
app.use(router)
app.mount('#app')