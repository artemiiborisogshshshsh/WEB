<template>
  <h1>Hello App!</h1>
  <!-- $route.fullPath выводит текущий путь URL, чтобы наглядно показать работу маршрутизации.
       При переходе по ссылкам это значение будет меняться на /about, /contact и т.д. -->
  <p><strong>Current route path:</strong> {{ $route.fullPath }}</p>

  <nav>
    <!-- RouterLink заменяет обычный тег <a>.
         При клике на RouterLink Vue перехватывает событие, меняет URL в адресной строке и подгружает новый компонент.
         Страница при этом не перезагружается - это основной принцип SPA (Single Page Application).
         Если использовать обычный <a href="/about">, браузер отправит запрос на сервер и перезагрузит страницу. -->
    <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/about">Go to About</RouterLink>
    <RouterLink to="/contact">Go to Contact</RouterLink>
  </nav>

  <main>
    <!-- RouterView сообщает Vue, куда отрисовывать компонент текущего маршрута.
         Когда пользователь переходит по ссылке, Vue Router находит соответствующий компонент в объекте routes
         и вставляет его именно в это место вместо <RouterView />.
         Без этого тега страницы не отобразятся, так как роутер не будет знать, куда вставлять контент. -->
    <RouterView />
  </main>
</template>