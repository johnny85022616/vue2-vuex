// Vuex 3 主 store 入口
// 對應 Vue 3 版：import { createStore } from 'vuex'
//
// Vue 2 / Vuex 3 差異：
//   1. 需要 Vue.use(Vuex) 安裝插件
//   2. 用 new Vuex.Store({}) 取代 createStore({})
import Vue from 'vue'
import Vuex from 'vuex'
import cart from './modules/cart'

// 安裝 Vuex 插件（Vue 3 不需要這步，直接 createStore）
Vue.use(Vuex)

const store = new Vuex.Store({
  modules: {
    cart,
  },
})

export default store
