// cartMixin
// 對應 Vue 3 的 useCart composable
//
// Vue 3 composable 寫法：
//   const { items, totalPrice, itemCount, addItem, removeItem, updateQuantity, clearCart } = useCart()
//
// Vue 2 mixin 寫法：
//   mixins: [cartMixin]
//   → this.items / this.totalPrice / this.addItem() 自動可用
//
// 原理：mixin 的 computed / methods 會被合併進使用它的元件
import { mapState, mapGetters, mapActions } from 'vuex'

export const cartMixin = {
  computed: {
    // 對應 useCart 的：const items = computed(() => store.state.cart.items)
    ...mapState('cart', ['items']),
    // 對應 useCart 的：const totalPrice = computed(() => store.getters['cart/totalPrice'])
    ...mapGetters('cart', ['totalPrice', 'itemCount']),
  },

  methods: {
    // 對應 useCart 的：const addItem = (product) => store.dispatch('cart/addItem', product)
    ...mapActions('cart', ['addItem', 'removeItem', 'updateQuantity', 'clearCart']),
  },
}
