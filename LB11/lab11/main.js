import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createMemoryHistory } from 'vue-router'
// Импортируем компоненты, которые будут отображаться при переходе по маршрутам.
import Home from './components/Home.vue'
import About from './components/About.vue'
import Contact from './components/Contact.vue'

// Массив routes сопоставляет пути URL с компонентами. 
// path указывает адрес в браузере, component — какой SFC-файл отрендерить.
const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/contact', component: Contact }
]

// createRouter создаёт экземпляр маршрутизатора.
// createMemoryHistory хранит историю переходов в памяти браузера, перезагрузка страницы не происходит.
// В реальном проекте обычно используют createWebHistory для чистых URL без #, но для лабораторной подходит createMemoryHistory.
const router = createRouter({
  history: createMemoryHistory(),
  routes
})

const app = createApp(App)
// app.use(router) регистрирует роутер как глобальный плагин.
// Это обязательно вызвать до app.mount('#app'), иначе компоненты RouterLink и RouterView не распознаются и навигация не заработает.
app.use(router)
app.mount('#app')