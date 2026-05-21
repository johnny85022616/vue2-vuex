// Vue 2 入口檔案
// 對應 Vue 3：import { createApp } from 'vue'
// Vue 2 直接 import Vue，再用 new Vue() 掛載
import Vue from 'vue'
import store from './store'   // Vuex 3 store
import router from './router' // Vue Router 3
import './style.css'
import App from './App.vue'

// Vue 2：new Vue({ store, router, render }) 取代 Vue 3 的 createApp().use().mount()
new Vue({
  store,   // 等同 app.use(store)
  router,  // 等同 app.use(router)
  render: h => h(App),
}).$mount('#app')
