// Vue Router 3（供 Vue 2 使用）
// 對應 Vue 3 版：import { createRouter, createWebHistory } from 'vue-router'
//
// Vue 2 / Vue Router 3 差異：
//   1. 需要 Vue.use(VueRouter) 安裝插件
//   2. 用 new VueRouter({}) 取代 createRouter({})
//   3. history 模式用 mode: 'history' 取代 createWebHistory()
//   4. scrollBehavior 回傳 { x, y } 取代 { top, left }
import Vue from 'vue'
import VueRouter from 'vue-router'

// 安裝 Vue Router 插件（Vue 3 不需要這步）
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/products',
    name: 'ProductList',
    component: () => import('../views/ProductListView.vue'),
  },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: () => import('../views/ProductDetailView.vue'),
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('../views/CartView.vue'),
  },
  {
    path: '/order',
    name: 'Order',
    component: () => import('../views/OrderView.vue'),
  },
  {
    // Vue Router 3 的萬用路由用 * 取代 Vue Router 4 的 /:pathMatch(.*)*
    path: '*',
    redirect: '/',
  },
]

const router = new VueRouter({
  mode: 'history', // Vue Router 3 用 mode: 'history'，Vue Router 4 用 createWebHistory()
  routes,
  scrollBehavior: () => ({ x: 0, y: 0 }), // Vue Router 3 用 { x, y }，Vue Router 4 用 { top, left }
})

export default router
