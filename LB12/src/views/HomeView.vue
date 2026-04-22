<template>
  <h1>Главная страница</h1>
  <!-- Выводим данные напрямую из хранилища Pinia -->
  <p>Имя: {{ store.name }}</p>
  <p>Возраст: {{ store.age }}</p>

  <!-- v-for рендерит список элементов из массива aradata -->
  <ul>
    <li v-for="item in store.aradata" :key="item.name">
      {{ item.name }} - Зарплата: {{ item.salary }}
    </li>
  </ul>
</template>

<script setup>
// Импортируем хранилище. Путь '@' указывает на папку src/
import { useCounterStore } from '@/store/store'
const store = useCounterStore()
</script>