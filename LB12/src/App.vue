<template>
  <nav>
    <!-- RouterLink заменяет обычный <a>. Переход происходит без перезагрузки страницы (принцип SPA) -->
    <RouterLink to="/">Главная</RouterLink> |
    <RouterLink to="/api">API</RouterLink> |
    <RouterLink to="/form">Форма</RouterLink>
  </nav>

  <!-- RouterView отображает компонент текущего маршрута. 
       Vue Router подставляет нужный .vue файл в это место в зависимости от URL -->
  <RouterView />
</template>

<script setup>
// script setup автоматически делает все объявленные переменные доступными в template
</script>