// Vuex cart 模組（Vuex 3，供 Vue 2 使用）
// 模組結構與 Vuex 4 完全相同，差異在於外部使用方式：
//
//   Vue 3（useStore composable）：
//     const store = useStore()
//     store.state.cart.items
//     store.dispatch('cart/addItem', product)
//
//   Vue 2（Options API）：
//     this.$store.state.cart.items
//     this.$store.dispatch('cart/addItem', product)
//     或使用 mapState / mapGetters / mapActions

const cartModule = {
  namespaced: true,

  // ── State ─────────────────────────────────────────────────
  state: () => {
    const savedCart = localStorage.getItem('cart')
    let items = []
    if (savedCart) {
      try {
        items = JSON.parse(savedCart)
      } catch (e) {
        console.error('Failed to parse cart from localStorage:', e)
        items = []
      }
    }
    return { items }
  },

  // ── Mutations ──────────────────────────────────────────────
  mutations: {
    ADD_ITEM(state, product) {
      const existing = state.items.find((i) => i.id === product.id)
      if (existing) {
        existing.quantity += product.quantity || 1
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image || product.thumbnail,
          quantity: product.quantity || 1,
        })
      }
      localStorage.setItem('cart', JSON.stringify(state.items))
    },

    REMOVE_ITEM(state, productId) {
      state.items = state.items.filter((i) => i.id !== productId)
      localStorage.setItem('cart', JSON.stringify(state.items))
    },

    UPDATE_QUANTITY(state, { productId, quantity }) {
      const item = state.items.find((i) => i.id === productId)
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter((i) => i.id !== productId)
        } else {
          item.quantity = quantity
        }
        localStorage.setItem('cart', JSON.stringify(state.items))
      }
    },

    CLEAR_CART(state) {
      state.items = []
      localStorage.setItem('cart', JSON.stringify([]))
    },
  },

  // ── Actions ────────────────────────────────────────────────
  // Actions 透過 commit 呼叫 mutation，結構與 Vuex 4 完全相同
  actions: {
    addItem({ commit }, product) {
      commit('ADD_ITEM', product)
    },

    removeItem({ commit }, productId) {
      commit('REMOVE_ITEM', productId)
    },

    updateQuantity({ commit }, { productId, quantity }) {
      commit('UPDATE_QUANTITY', { productId, quantity })
    },

    clearCart({ commit }) {
      commit('CLEAR_CART')
    },
  },

  // ── Getters ────────────────────────────────────────────────
  getters: {
    totalPrice(state) {
      return state.items.reduce((total, item) => total + item.price * item.quantity, 0)
    },

    itemCount(state) {
      return state.items.reduce((count, item) => count + item.quantity, 0)
    },
  },
}

export default cartModule
