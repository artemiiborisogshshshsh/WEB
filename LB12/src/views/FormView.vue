<template>
  <h1>Форма отправки</h1>
  <!-- v-model создает двустороннюю связь: ввод в поле сразу обновляет store.firstname -->
  <div>
    <label>Имя:</label>
    <input type="text" v-model="store.firstname" placeholder="Введите имя">
  </div>
  <div>
    <label>Фамилия:</label>
    <input type="text" v-model="store.secondname" placeholder="Введите фамилию">
  </div>
  <!-- @click вызывает метод отправки из хранилища -->
  <button @click="store.sendmessage()">Отправить</button>
</template>

<script setup>
import { useCounterStore } from '@/store/store'
const store = useCounterStore()
</script>