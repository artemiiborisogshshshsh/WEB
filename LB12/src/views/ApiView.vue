<template>
  <h1>Страница с API</h1>
  <!-- Кнопка вызывает action из хранилища. Данные сохраняются в store.fetchdata -->
  <button @click="store.getApidata()">Загрузить данные</button>

  <!-- v-if проверяет, загрузились ли данные (не равны ли null) -->
  <ul v-if="store.fetchdata">
    <li v-for="user in store.fetchdata" :key="user.id">
      {{ user.name }} - {{ user.email }}
    </li>
  </ul>
  <p v-else>Данные не загружены</p>
</template>

<script setup>
import { useCounterStore } from '@/store/store'
import { onMounted } from 'vue'

const store = useCounterStore()

// [ЗАЩИТА]: Зачем нужен onMounted?
// Ответ: Это хук жизненного цикла Vue. Код внутри выполнится сразу после отрисовки компонента в DOM.
// Используется для запуска побочных эффектов, например, автоматических запросов к API при открытии страницы.
onMounted(() => {
  store.getApidata()
})
</script>