import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  // State хранит исходные данные приложения (аналог data() в обычных компонентах)
  // Хранится в одном месте, доступно из любого компонента без передачи props
  state: () => ({
    count: 0,
    name: 'student',
    age: 30,
    aradata: [
      { name: 'name1', salary: 300, age: 28 },
      { name: 'name2', salary: 400, age: 29 },
      { name: 'name3', salary: 500, age: 30 },
    ],
    fetchdata: null, // Сюда попадут данные с API
    firstname: '',   // Поля формы (связываются через v-model)
    secondname: ''
  }),

  // Actions - методы для изменения state или выполнения запросов (аналог methods)
  actions: {
    // Асинхронное действие для получения данных с внешнего API
    async getApidata() {
      // fetch делает GET-запрос. await ждет ответа сервера, не блокируя поток
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      // Преобразуем ответ из JSON в JavaScript объект
      const result = await response.json()
      // Сохраняем результат в состояние хранилища. Vue автоматически обновит шаблон
      this.fetchdata = result
    },

    // Действие для отправки данных формы POST-запросом
    sendmessage() {
      let ContactForm = {
        title: this.firstname,
        body: this.secondname,
        userId: 1,
      }

      // [ЗАЩИТА]: Почему используем JSON.stringify?
      // Ответ: Сервер ожидает данные в виде текстовой строки JSON, а не JS-объекта. 
      // Этот метод преобразует объект в строку для корректной передачи.
      fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(ContactForm),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      })
      .then((response) => response.json())
      .then((json) => {
        console.log('Ответ сервера:', json)
        alert('Данные отправлены')
        // Очищаем поля формы после успешной отправки
        this.firstname = ''
        this.secondname = ''
      })
    }
  }
})